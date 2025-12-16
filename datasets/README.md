# Datasets for AI-Enabled Mental Health & Emotional Support Platform

This folder contains all datasets used for:

- Training and evaluating the **emotion classification** model
- Training and evaluating the **suicidal / self-harm risk detection** model
- Supporting experiments for the research paper (ablation, evaluation, visualizations)

## Folder Structure

```text
datasets/
├── raw/
│   ├── reddit_suicidewatch.csv
│   ├── mental_health_chat_data.csv
│   ├── emotion_dataset.csv
├── processed/
│   ├── train.csv
│   ├── val.csv
│   ├── test.csv
└── README.md
```

### 1. Raw Datasets

⚠️ **Note**: In an actual project, you must respect copyright, terms of service, and privacy.
The CSVs below are synthetic examples / structure templates, not real user data.

#### 1.1 reddit_suicidewatch.csv

Source: Synthetic schema inspired by the r/SuicideWatch style of posts.

**Columns**:

| Column | Type | Description |
| :--- | :--- | :--- |
| id | int | Unique numeric ID |
| text | string | Post content |
| risk_label | int | 0 = low, 1 = medium, 2 = high risk |
| source | string | Constant: reddit_suicidewatch |

#### 1.2 mental_health_chat_data.csv

**Columns**:

| Column | Type | Description |
| :--- | :--- | :--- |
| id | int | Unique numeric ID |
| text | string | Chat message |
| emotion | string | e.g., joy, sadness, anxiety, anger, neutral |
| risk_label | int | 0 / 1 / 2 |
| source | string | Constant: chat |

#### 1.3 emotion_dataset.csv

**Columns**:

| Column | Type | Description |
| :--- | :--- | :--- |
| id | int | Unique numeric ID |
| text | string | Message / sentence |
| emotion | string | Emotion label |
| source | string | Constant: emotion_corpus |

### 2. Processed Datasets

These are merged and cleaned from `raw/` and used by the notebooks.

#### 2.1 train.csv, val.csv, test.csv

**Common schema**:

| Column | Type | Description |
| :--- | :--- | :--- |
| text | string | Final cleaned text used for ML models |
| emotion | string | Target label for emotion classifier |
| risk_label | int | Target label for risk model (0/1/2) |

- **train.csv** – used to train models
- **val.csv** – used for tuning / validation
- **test.csv** – used for final evaluation & reporting (paper)

### 3. Preprocessing Pipeline (High Level)

1. Collect text samples from raw CSVs
2. Clean text (lowercase, remove URLs, extra spaces, etc.)
3. Map raw labels → standardized emotion and risk_label
4. Shuffle and split into train/val/test

The Jupyter notebooks in `notebooks/` assume that these processed CSV files already exist with the schema described above.
