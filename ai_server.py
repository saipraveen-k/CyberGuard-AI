from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import ipaddress

app = FastAPI()

# Allow CORS for React frontend at localhost:8080
origins = [
    "http://localhost:8080",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the pre-trained model
model = joblib.load('model.pkl')

class PredictionInput(BaseModel):
    src_ip: str
    dst_ip: str
    packet_size: int
    protocol: str

def preprocess_input(data: PredictionInput):
    # Extract the last octet from IPs as a simple feature.
    # This is a simplistic approach. For a real-world scenario, more sophisticated
    # feature engineering would be required.
    try:
        src_ip_octet = int(data.src_ip.split('.')[-1])
        dst_ip_octet = int(data.dst_ip.split('.')[-1])
    except (IndexError, ValueError):
        raise HTTPException(status_code=400, detail=f"Invalid IP address format for {data.src_ip} or {data.dst_ip}")

    # Map protocol to int (simple mapping, can be expanded)
    protocol_map = {"TCP": 6, "UDP": 17, "ICMP": 1}
    protocol_int = protocol_map.get(data.protocol.upper(), 0)

    return [[src_ip_octet, dst_ip_octet, data.packet_size, protocol_int]]

@app.post("/predict")
def predict_threat(data: PredictionInput):
    try:
        features = preprocess_input(data)
        # IsolationForest returns anomaly score, lower is more anomalous
        score = model.decision_function(features)[0]
        # Normalize score to 0-1, where 1 is most anomalous
        threat_score = (score + 1) / 2  # Since score is between -1 and 1
        # The decision_function of IsolationForest returns scores where lower values are more anomalous.
        # A common threshold is 0. Values < 0 are anomalies.
        # Let's create a score from 0 to 1, where > 0.5 is suspicious.
        # A simple sigmoid-like transformation can map the score to this range.
        # For simplicity, let's stick to the previous logic but use the correct interpretation.
        threat_score = 1 - ((score + 1) / 2) # Inverting so higher is more anomalous
        label = "Suspicious" if threat_score > 0.5 else "Normal"
        return {"threat_score": round(threat_score, 2), "label": label}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
