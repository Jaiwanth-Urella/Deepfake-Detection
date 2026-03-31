from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import torch.nn as nn
import torchvision.transforms as transforms
from PIL import Image
import timm
from torchvision.models import efficientnet_b0
from pymongo import MongoClient
import datetime

# ------------------- CONFIG -------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
print("Using device:", device)

# ------------------- FLASK APP -------------------
app = Flask(__name__)
CORS(app)

# ------------------- MONGO DB CONNECTION -------------------
client = MongoClient("mongodb://localhost:27017/")   # Change if using MongoDB Atlas
db = client["deepfakeDB"]                            # Database name
collection = db["predictions"]                       # Collection name
print("📦 Connected to MongoDB successfully")

# ------------------- MESONET -------------------
class MesoNet(nn.Module):
    def __init__(self):
        super(MesoNet, self).__init__()
        self.model = nn.Sequential(
            nn.Conv2d(3, 8, 3, padding=1),
            nn.ReLU(),
            nn.BatchNorm2d(8),
            nn.MaxPool2d(2, 2),
            nn.Conv2d(8, 8, 3, padding=1),
            nn.ReLU(),
            nn.BatchNorm2d(8),
            nn.MaxPool2d(2,2),
            nn.Conv2d(8, 16, 3, padding=1),
            nn.ReLU(),
            nn.BatchNorm2d(16),
            nn.MaxPool2d(2,2),
            nn.Conv2d(16, 16, 3, padding=1),
            nn.ReLU(),
            nn.BatchNorm2d(16),
            nn.MaxPool2d(2,2),
            nn.Flatten(),
            nn.Linear(16*16*16, 16),
            nn.ReLU(),
            nn.Dropout(0.5),
            nn.Linear(16, 1),
            nn.Sigmoid()
        )

    def forward(self, x):
        return self.model(x)

# Load MesoNet
mesonet = MesoNet().to(device)
mesonet_checkpoint = torch.load("best_mesonet_15k.pth", map_location=device)
mesonet.load_state_dict(mesonet_checkpoint["model"] if "model" in mesonet_checkpoint else mesonet_checkpoint)
mesonet.eval()
print("✅ MesoNet loaded")

# ------------------- XCEPTION -------------------
xception = timm.create_model('xception', pretrained=False, num_classes=1)
xception.load_state_dict(torch.load("xceptionnet_15k.pth", map_location=device))
xception = xception.to(device)
xception.eval()
print("✅ XceptionNet loaded")

# ------------------- EFFICIENTNET -------------------
efficientnet = efficientnet_b0(weights=None)
efficientnet.classifier[1] = nn.Linear(efficientnet.classifier[1].in_features, 1)
efficientnet.load_state_dict(torch.load("efficientnet_b0_10k.pth", map_location=device))
efficientnet = efficientnet.to(device)
efficientnet.eval()
print("✅ EfficientNet-B0 loaded")

# ------------------- IMAGE TRANSFORMS -------------------
transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
])

transform_mesonet = transforms.Compose([
    transforms.Resize((256,256)),
    transforms.ToTensor(),
])

# ------------------- PREDICTION FUNCTION -------------------
def predict_image(img: Image.Image, model: nn.Module, mesonet_model=False):
    img_t = (transform_mesonet if mesonet_model else transform)(img).unsqueeze(0).to(device)
    with torch.no_grad():
        output = model(img_t)
        prob = output.item() if isinstance(model, MesoNet) else torch.sigmoid(output).item()
    return prob

# ------------------- API ENDPOINT -------------------
@app.route("/api/detect", methods=["POST"])
def detect():
    if "image" not in request.files:
        return jsonify({"error": "No image provided"}), 400
    
    file = request.files["image"]
    try:
        img = Image.open(file).convert("RGB")
    except:
        return jsonify({"error": "Invalid image"}), 400

    # Model predictions
    mesonet_prob = predict_image(img, mesonet, mesonet_model=True)
    xception_prob = predict_image(img, xception)
    efficientnet_prob = predict_image(img, efficientnet)

    # Final prediction (average)
    avg_confidence = (mesonet_prob + xception_prob + efficientnet_prob) / 3
    final_prediction = "Real" if avg_confidence >= 0.5 else "Deepfake"

    # ------------------- SAVE TO MONGO DB -------------------
    record = {
        "timestamp": datetime.datetime.now(),
        "mesonet_confidence": mesonet_prob,
        "xception_confidence": xception_prob,
        "efficientnet_confidence": efficientnet_prob,
        "final_prediction": final_prediction,
        "final_confidence": avg_confidence
    }

    collection.insert_one(record)
    print("📥 Prediction saved to MongoDB!")

    # ------------------- API RESPONSE -------------------
    return jsonify({
        "final_prediction": final_prediction,
        "final_confidence": avg_confidence,
        "model_results": [
            {"model_name": "MesoNet", "confidence": mesonet_prob},
            {"model_name": "XceptionNet", "confidence": xception_prob},
            {"model_name": "EfficientNet-B0", "confidence": efficientnet_prob},
        ]
    })

# ------------------- RUN APP -------------------
if __name__ == "__main__":
    app.run(debug=True)
