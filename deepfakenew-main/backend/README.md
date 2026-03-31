# Deepfake Detection Backend

## Setup Instructions

### 1. Create a virtual environment

```bash
python -m venv venv
```

### 2. Activate the virtual environment

**Windows:**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Flask server

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### POST /api/detect
Upload an image for deepfake detection.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: image file (JPG, JPEG, or PNG)

**Response:**
```json
{
  "final_prediction": "Real",
  "final_confidence": 0.95,
  "model_results": [
    {
      "model_name": "XceptionNet",
      "confidence": 0.95,
      "prediction": "Real"
    },
    {
      "model_name": "MesoNet",
      "confidence": 0.89,
      "prediction": "Real"
    },
    {
      "model_name": "CapsuleNet",
      "confidence": 0.92,
      "prediction": "Real"
    }
  ]
}
```

### GET /health
Check server health status.

## Models

The current implementation uses placeholder models for demonstration. To integrate real pretrained models:

1. Download pretrained weights for XceptionNet, MesoNet, and CapsuleNet
2. Load the models in app.py
3. Replace the placeholder prediction functions with actual model inference

## Note

This is a demo implementation with simulated model predictions. For production use, replace with actual trained models.
