# Face-API Models Directory

To enable automatic detection on the web (Backend Option A), you need to download the following models and place them in this directory:

1.  **Tiny Face Detector**:
    *   `tiny_face_detector_model-weights_manifest.json`
    *   `tiny_face_detector_model-shard1`
2.  **Face Landmarks 68**:
    *   `face_landmark_68_model-weights_manifest.json`
    *   `face_landmark_68_model-shard1`

### Where to get models?
You can download them from the official [face-api.js weights repository](https://github.com/justadudewhohacks/face-api.js/tree/master/weights).

**Note**: If these models are missing, the backend will automatically fall back to manual positioning mode on the web.
