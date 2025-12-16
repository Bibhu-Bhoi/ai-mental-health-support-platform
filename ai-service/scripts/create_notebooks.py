import json
import os

os.makedirs("notebooks", exist_ok=True)

def create_notebook(filename, cells):
    nb = {
        "cells": [],
        "metadata": {
            "kernelspec": {
                "display_name": "Python 3",
                "language": "python",
                "name": "python3"
            },
            "language_info": {
                "codemirror_mode": {
                    "name": "ipython",
                    "version": 3
                },
                "file_extension": ".py",
                "mimetype": "text/x-python",
                "name": "python",
                "nbconvert_exporter": "python",
                "pygments_lexer": "ipython3",
                "version": "3.8.5"
            }
        },
        "nbformat": 4,
        "nbformat_minor": 4
    }
    
    for source in cells:
        nb["cells"].append({
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": source
        })
        
    with open(f"notebooks/{filename}", "w") as f:
        json.dump(nb, f, indent=2)
    print(f"Created notebooks/{filename}")

# Define content for each notebook
notebooks = {
    "01_data_exploration.ipynb": [
        ["import pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns"],
        ["# Load Data\ntrain = pd.read_csv('../datasets/processed/train.csv')\nprint(train.head())"],
        ["# Label Distribution\nsns.countplot(x='emotion', data=train)\nplt.title('Emotion Distribution')\nplt.show()"],
        ["# Text Length Analysis\ntrain['len'] = train['text'].apply(len)\nsns.histplot(train['len'])\nplt.title('Text Length Distribution')\nplt.show()"]
    ],
    "02_emotion_model_training.ipynb": [
        ["import pandas as pd\nimport joblib\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.metrics import classification_report"],
        ["train = pd.read_csv('../datasets/processed/train.csv')\ntest = pd.read_csv('../datasets/processed/test.csv')"],
        ["# Train Pipeline\npipe = Pipeline([\n    ('tfidf', TfidfVectorizer(max_features=2000)),\n    ('clf', LogisticRegression())\n])\n\npipe.fit(train['text'], train['emotion'])"],
        ["# Evaluate\ny_pred = pipe.predict(test['text'])\nprint(classification_report(test['emotion'], y_pred))"],
        ["# Save Model\nimport os\nos.makedirs('../models_store/emotion_model', exist_ok=True)\njoblib.dump(pipe, '../models_store/emotion_model/emotion_clf.joblib')"]
    ],
    "03_risk_detection_experiments.ipynb": [
        ["import pandas as pd\nimport joblib\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import classification_report, confusion_matrix"],
        ["train = pd.read_csv('../datasets/processed/train.csv')\ntest = pd.read_csv('../datasets/processed/test.csv')"],
        ["# Train Binary Classifier\nrisk_pipe = Pipeline([\n    ('tfidf', TfidfVectorizer(ngram_range=(1,2))),\n    ('clf', LogisticRegression(class_weight='balanced'))\n])\n\nrisk_pipe.fit(train['text'], train['risk_label'])"],
        ["# Evaluate\ny_pred = risk_pipe.predict(test['text'])\nprint(classification_report(test['risk_label'], y_pred))"],
        ["# Save\nos.makedirs('../models_store/risk_model', exist_ok=True)\njoblib.dump(risk_pipe, '../models_store/risk_model/risk_clf.joblib')"]
    ],
    "04_evaluation_metrics.ipynb": [
        ["import joblib\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.metrics import plot_confusion_matrix, roc_curve, auc"],
        ["# Load Models and Data\nemo_model = joblib.load('../models_store/emotion_model/emotion_clf.joblib')\nrisk_model = joblib.load('../models_store/risk_model/risk_clf.joblib')\ntest_df = pd.read_csv('../datasets/processed/test.csv')"],
        ["# Emotion Confusion Matrix\nplot_confusion_matrix(emo_model, test_df['text'], test_df['emotion'], cmap='Blues', xticks_rotation='vertical')\nplt.title('Emotion Confusion Matrix')\nplt.show()"]
    ],
    "05_ablation_study.ipynb": [
        ["# Compare TF-IDF vs CountVectorizer vs Embeddings (Simulated)\nprint('Running ablation study...')"]
    ],
    "06_visualizations.ipynb": [
        ["# Generate final figures for the paper\nimport matplotlib.pyplot as plt\n# ... plotting code ..."]
    ]
}

for name, cells in notebooks.items():
    create_notebook(name, cells)
