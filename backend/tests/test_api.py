"""Runs without the real model: the loader is checked against a missing file and an
LFS pointer, and /predict uses a stub model. TensorFlow is never imported."""
import io
import logging

import numpy as np
import pytest
from fastapi.testclient import TestClient
from PIL import Image

from app.core.config import settings
from app.core.constants import IMAGE_SIZE, MAX_UPLOAD_BYTES
from app.routes import predict as predict_route
from app.services import model_loader
from main import app

client = TestClient(app)


def png_bytes(size=(32, 32)) -> bytes:
    buffer = io.BytesIO()
    Image.new("RGB", size, (200, 180, 160)).save(buffer, format="PNG")
    return buffer.getvalue()


@pytest.fixture(autouse=True)
def clear_model_cache():
    model_loader.load_unet_model.cache_clear()
    yield
    model_loader.load_unet_model.cache_clear()


def test_missing_model_fails_closed(monkeypatch, tmp_path):
    monkeypatch.setattr(settings, "model_path", str(tmp_path / "absent.keras"))
    assert client.get("/health").json()["status"] == "model_missing"
    response = client.post("/predict", files={"file": ("a.png", png_bytes(), "image/png")})
    assert response.status_code == 503
    assert "belum tersedia" in response.json()["detail"]


def test_lfs_pointer_treated_as_missing(monkeypatch, tmp_path):
    pointer = tmp_path / "dentray_unet_model.keras"
    pointer.write_text("version https://git-lfs.github.com/spec/v1\noid sha256:abc\nsize 1\n")
    monkeypatch.setattr(settings, "model_path", str(pointer))
    assert client.get("/health").json()["model_exists"] is False
    with pytest.raises(FileNotFoundError):
        model_loader.load_unet_model()


@pytest.mark.parametrize(
    "name,ctype,data,code",
    [
        ("a.gif", "image/gif", b"GIF89a", 400),
        ("a.png", "image/png", b"not an image", 400),
        ("a.png", "image/png", b"", 400),
        ("a.png", "image/png", b"\x89PNG" + b"0" * MAX_UPLOAD_BYTES, 413),
    ],
)
def test_upload_validation(name, ctype, data, code):
    response = client.post("/predict", files={"file": (name, data, ctype)})
    assert response.status_code == code


def test_content_must_match_allowed_format():
    buffer = io.BytesIO()
    Image.new("RGB", (8, 8)).save(buffer, format="BMP")
    response = client.post("/predict", files={"file": ("a.png", buffer.getvalue(), "image/png")})
    assert response.status_code == 400


class StubModel:
    def predict(self, batch, verbose=0):
        assert batch.shape == (1, *IMAGE_SIZE, 3)
        mask = np.zeros((1, *IMAGE_SIZE, 1), dtype=np.float32)
        mask[0, :16, :16, 0] = 1.0
        return mask


def test_predict_with_stub_model_does_not_persist_or_log(monkeypatch, tmp_path, caplog):
    monkeypatch.setattr(predict_route, "load_unet_model", lambda: StubModel())
    monkeypatch.chdir(tmp_path)
    caplog.set_level(logging.DEBUG)
    response = client.post("/predict", files={"file": ("pasien-budi.png", png_bytes(), "image/png")})
    assert response.status_code == 200
    body = response.json()
    assert body["segmented_area_pixels"] == 256
    assert body["overlay"].startswith("data:image/png;base64,")
    assert list(tmp_path.iterdir()) == []  # nothing written to disk
    assert "pasien-budi" not in caplog.text
