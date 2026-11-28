# DentRay Model Files

The trained U-Net weights are not included in this repository.

Expected file:

```text
dentray_unet_model.keras
```

Without it (or with only a Git LFS pointer), `GET /health` reports `model_missing` and
`POST /predict` returns HTTP 503. The backend does not train models; it only loads the
`.keras` file for inference.
