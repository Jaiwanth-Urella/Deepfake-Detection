# Deepfake Detection Web App

A modern, AI-powered web application for detecting deepfake images using three state-of-the-art neural networks: XceptionNet, MesoNet, and CapsuleNet.

## Features

- **Multi-Model Detection**: Uses three pretrained models for accurate deepfake detection
- **Modern UI**: Beautiful, futuristic design with smooth animations
- **Real-time Analysis**: Upload images and get instant detection results
- **Confidence Scoring**: See individual confidence scores from each model
- **Detection History**: Automatically stores detection results in Supabase database
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development and building
- TailwindCSS for styling
- React Router for navigation
- Lucide React for icons
- Supabase for database storage

### Backend
- Flask (Python)
- TensorFlow/PyTorch for model inference
- Flask-CORS for cross-origin requests
- Pillow for image processing

## Project Structure

```
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── AnimatedBackground.tsx
│   │   ├── ModelCard.tsx
│   │   └── ScanningAnimation.tsx
│   ├── pages/              # Page components
│   │   ├── Home.tsx
│   │   └── Detection.tsx
│   ├── lib/                # Utilities
│   │   └── supabase.ts
│   ├── App.tsx
│   └── main.tsx
├── backend/
│   ├── app.py              # Flask server
│   ├── requirements.txt
│   └── README.md
└── public/
    └── low-poly-female-human-face-260nw-1293991954.webp
```

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Supabase account (already configured)

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with Supabase credentials (already configured):
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - macOS/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the Flask server:
```bash
python app.py
```

The backend will be available at `http://localhost:5000`

## Usage

1. Navigate to the home page to learn about the detection system
2. Click "Start Detection" or navigate to the "Detect" page
3. Upload an image (JPG, JPEG, or PNG)
4. Click "Analyze Image" to start the detection process
5. View the final prediction and individual model results
6. All detections are automatically saved to the database

## Database Schema

The app uses Supabase with the following schema:

### `detection_history` table
- `id` (uuid): Primary key
- `image_url` (text): Name of uploaded image
- `final_prediction` (text): Final prediction (Real/Deepfake)
- `final_confidence` (numeric): Final confidence score
- `xception_confidence` (numeric): XceptionNet confidence
- `xception_prediction` (text): XceptionNet prediction
- `mesonet_confidence` (numeric): MesoNet confidence
- `mesonet_prediction` (text): MesoNet prediction
- `capsule_confidence` (numeric): CapsuleNet confidence
- `capsule_prediction` (text): CapsuleNet prediction
- `created_at` (timestamptz): Timestamp
- `user_ip` (text): Optional user IP

## API Endpoints

### POST `/api/detect`
Upload an image for deepfake detection.

**Request:**
- Content-Type: multipart/form-data
- Body: image file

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

## Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Model Integration

The current implementation uses placeholder models for demonstration purposes. To integrate real pretrained models:

1. Download pretrained weights for XceptionNet, MesoNet, and CapsuleNet
2. Load the models in `backend/app.py`
3. Replace the placeholder prediction functions with actual model inference code

## Design Features

- Futuristic cyan and blue gradient color scheme
- Animated particle background
- Smooth hover effects and transitions
- 3D scanning animation during analysis
- Responsive layout for all screen sizes
- Custom scrollbar styling
- Loading states and error handling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License
