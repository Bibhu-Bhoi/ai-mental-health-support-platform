import pandas as pd
import os
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report

# Ensure directories
os.makedirs("models_store/emotion_model", exist_ok=True)
os.makedirs("models_store/risk_model", exist_ok=True)

# Load Data
print("Loading data...")
try:
    train_df = pd.read_csv("datasets/processed/train.csv")
    test_df = pd.read_csv("datasets/processed/test.csv")
except FileNotFoundError:
    print("Data not found. Run generate_data.py first.")
    exit(1)

# --- Train Emotion Model ---
print("\nTraining Emotion Model...")
emotion_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=1000)),
    ("clf", LogisticRegression(random_state=42, max_iter=1000))
])

emotion_pipeline.fit(train_df["text"], train_df["emotion"])
y_pred_emo = emotion_pipeline.predict(test_df["text"])
print("Emotion Classification Report:")
print(classification_report(test_df["emotion"], y_pred_emo))

joblib.dump(emotion_pipeline, "models_store/emotion_model/emotion_clf.joblib")
print("Saved emotion_clf.joblib")

# --- Train Risk Model ---
print("\nTraining Risk Model...")
risk_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=1000, ngram_range=(1,2))),
    ("clf", LogisticRegression(random_state=42, class_weight='balanced'))
])

risk_pipeline.fit(train_df["text"], train_df["risk_label"])
y_pred_risk = risk_pipeline.predict(test_df["text"])
print("Risk Classification Report:")
print(classification_report(test_df["risk_label"], y_pred_risk))

joblib.dump(risk_pipeline, "models_store/risk_model/risk_clf.joblib")
print("Saved risk_clf.joblib")
