import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import logging

logger = logging.getLogger(__name__)

class AIPredictionEngine:
    def __init__(self):
        # Initialize and train the model with synthetic clinical-like data
        self.model = RandomForestClassifier(n_estimators=50, random_state=42)
        self._train_initial_model()

    def _train_initial_model(self):
        logger.info("Generating synthetic clinical dataset and training model...")
        np.random.seed(42)
        num_samples = 1000

        # Generate features
        age = np.random.randint(18, 90, size=num_samples)
        heart_rate = np.random.randint(50, 150, size=num_samples)
        spo2 = np.random.randint(85, 100, size=num_samples)
        temperature = np.random.uniform(35.5, 40.0, size=num_samples)

        # Build training dataframe
        df = pd.DataFrame({
            'age': age,
            'heart_rate': heart_rate,
            'spo2': spo2,
            'temperature': temperature
        })

        # Define simple risk heuristic to label dataset
        def calculate_risk_label(row):
            score = 0
            # Age penalty
            if row['age'] > 60: score += 1
            if row['age'] > 75: score += 1
            
            # Heart rate penalty
            if row['heart_rate'] > 100 or row['heart_rate'] < 55: score += 1
            if row['heart_rate'] > 120 or row['heart_rate'] < 45: score += 1
            
            # SpO2 penalty
            if row['spo2'] < 95: score += 1
            if row['spo2'] < 90: score += 2
            
            # Temp penalty
            if row['temperature'] > 38.0 or row['temperature'] < 36.0: score += 1
            if row['temperature'] > 39.2: score += 1
            
            # Classify label: 0=Low, 1=Moderate, 2=High, 3=Critical
            if score <= 1: return 0
            elif score <= 3: return 1
            elif score <= 5: return 2
            else: return 3

        df['label'] = df.apply(calculate_risk_label, axis=1)

        # Train model
        X = df[['heart_rate', 'spo2', 'temperature', 'age']]
        y = df['label']
        self.model.fit(X, y)
        logger.info("AI Prediction Model trained successfully.")

    def predict(self, heart_rate: float, spo2: float, temperature: float, age: int):
        # Format feature array
        features = pd.DataFrame([{
            'heart_rate': heart_rate,
            'spo2': spo2,
            'temperature': temperature,
            'age': age
        }])

        # Predict risk class probabilities
        probs = self.model.predict_proba(features)[0]
        
        # Calculate Risk Percentage (weighted average of classes)
        # Low=0%, Moderate=33%, High=66%, Critical=100%
        weights = np.array([0.0, 0.33, 0.66, 1.0])
        risk_percentage = float(np.dot(probs, weights) * 100)

        # Get risk level label
        pred_class = int(np.argmax(probs))
        risk_levels = ["Low", "Moderate", "High", "Critical"]
        risk_level = risk_levels[pred_class]

        # Calculate Confidence Score (highest class probability)
        confidence_score = float(probs[pred_class] * 100)

        # Generate Recommendations
        recs = []
        if risk_level == "Low":
            recs.append("Maintain your current healthy routines.")
            recs.append("Ensure you get at least 150 minutes of moderate activity weekly.")
        elif risk_level == "Moderate":
            if spo2 < 95:
                recs.append("Oxygen levels are slightly low. Practice deep breathing exercises.")
            if heart_rate > 90:
                recs.append("Rest and re-measure your heart rate in 10 minutes.")
            recs.append("Ensure optimal hydration and avoid excessive caffeine.")
        elif risk_level == "High":
            recs.append("Avoid physical exertion. Rest immediately.")
            recs.append("Schedule a consultation with your primary care cardiologist.")
            if temperature > 38.0:
                recs.append("Fever detected. Monitor temperature closely and rest.")
        elif risk_level == "Critical":
            recs.append("CRITICAL: Seek immediate emergency medical care.")
            recs.append("SOS alert has been armed. Notify emergency contacts.")

        return {
            "risk_percentage": round(risk_percentage, 1),
            "risk_level": risk_level,
            "confidence_score": round(confidence_score, 1),
            "recommendations": recs
        }

# Singleton instance
prediction_engine = AIPredictionEngine()
