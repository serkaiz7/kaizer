#!/usr/bin/env bash
set -euo pipefail

FA_VER="1.7.15"
BASE="https://cdn.jsdelivr.net/npm/@vladmandic/face-api@${FA_VER}/model"
mkdir -p models/face-api

echo "Downloading TinyFaceDetector (193 KB)..."
curl -fL "${BASE}/tiny_face_detector_model-weights_manifest.json" -o models/face-api/tiny_face_detector_model-weights_manifest.json
curl -fL "${BASE}/tiny_face_detector_model.bin" -o models/face-api/tiny_face_detector_model.bin

echo "Downloading FaceLandmark68TinyNet (77 KB)..."
curl -fL "${BASE}/face_landmark_68_tiny_model-weights_manifest.json" -o models/face-api/face_landmark_68_tiny_model-weights_manifest.json
curl -fL "${BASE}/face_landmark_68_tiny_model.bin" -o models/face-api/face_landmark_68_tiny_model.bin

echo "Downloading FaceRecognitionNet 128-D ResNet-34 (6.4 MB)..."
curl -fL "${BASE}/face_recognition_model-weights_manifest.json" -o models/face-api/face_recognition_model-weights_manifest.json
curl -fL "${BASE}/face_recognition_model.bin" -o models/face-api/face_recognition_model.bin

echo "Done! Commit ./models/face-api/ to your GitHub repo for zero-CDN offline loading."
