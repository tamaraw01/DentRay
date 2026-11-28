from io import BytesIO

from PIL import Image, UnidentifiedImageError

ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG"}


def decode_image_to_rgb(image_bytes: bytes) -> Image.Image:
    try:
        image = Image.open(BytesIO(image_bytes))
        image.verify()
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as exc:
        raise ValueError("File gambar rusak atau tidak dapat dibaca.") from exc
    # Filename and Content-Type come from the client; trust only the decoded format.
    if image.format not in ALLOWED_IMAGE_FORMATS:
        raise ValueError("Isi file harus berupa gambar JPEG atau PNG.")

    try:
        return Image.open(BytesIO(image_bytes)).convert("RGB")
    except (UnidentifiedImageError, OSError) as exc:
        raise ValueError("File gambar tidak dapat dikonversi ke RGB.") from exc
