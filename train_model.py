import joblib
import numpy as np
from sklearn.ensemble import IsolationForest

# Generate sample data
np.random.seed(42)
normal_data = np.random.rand(1000, 4) * 100  # Normal traffic
anomalous_data = np.random.rand(100, 4) * 100 + 200  # Anomalous traffic
data = np.vstack([normal_data, anomalous_data])

# Train IsolationForest
model = IsolationForest(contamination=0.1, random_state=42)
model.fit(data)

# Save model
joblib.dump(model, 'model.pkl')
print("Model saved as model.pkl")
