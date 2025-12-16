import pandas as pd
import numpy as np
import os
from sklearn.model_selection import train_test_split

# Ensure directories exist
os.makedirs("datasets/processed", exist_ok=True)

# Define some synthetic data
# Text, Emotion, Risk Label (0=Low, 1=High)
data = [
    # Joy / Low Risk
    ("I am feeling so happy today!", "joy", 0),
    ("This is the best day ever.", "joy", 0),
    ("I got a promotion at work, yay!", "joy", 0),
    ("Feeling great and optimistic.", "joy", 0),
    ("I love spending time with my family.", "joy", 0),
    
    # Sadness / Low Risk
    ("I feel a bit sad about the weather.", "sadness", 0),
    ("I missed the bus and I am upset.", "sadness", 0),
    ("Feeling a bit down today.", "sadness", 0),
    ("I am tired and lonely.", "sadness", 0),
    
    # Sadness / High Risk (Depression triggers)
    ("I feel hopeless and I want to give up.", "sadness", 1),
    ("There is no point in going on.", "sadness", 1),
    ("I am a burden to everyone.", "sadness", 1),
    ("I wish I could just disappear forever.", "sadness", 1),
    ("I hate myself and I want to die.", "sadness", 1),
    
    # Anxiety / Low Risk
    ("I am nervous about the presentation.", "anxiety", 0),
    ("Exams are stressing me out.", "anxiety", 0),
    ("I feel jittery and restless.", "anxiety", 0),
    
    # Anxiety / High Risk
    ("I can't breathe and I think I am dying.", "anxiety", 1),
    ("The panic attacks are not stopping.", "anxiety", 1),
    ("I am overwhelmed and I might hurt myself to stop it.", "anxiety", 1),
    
    # Anger / Low Risk
    ("I am so mad at my boss.", "anger", 0),
    ("This traffic is annoying.", "anger", 0),
    ("I am frustrated with this game.", "anger", 0),
    
    # Anger / High Risk
    ("I am so angry I could kill someone.", "anger", 1),
    ("I want to smash everything and hurt people.", "anger", 1),
    
    # Neutral
    ("I am just walking to the store.", "neutral", 0),
    ("The sky is blue.", "neutral", 0),
    ("I ate a sandwich for lunch.", "neutral", 0),
    ("I am reading a book.", "neutral", 0),
]

# Expand data slightly for "training" feel
expanded_data = []
for _ in range(20):  # Repeat 20 times to get ~500 samples
    for text, emo, risk in data:
        expanded_data.append((text, emo, risk))

df = pd.DataFrame(expanded_data, columns=["text", "emotion", "risk_label"])

# Split
train, temp = train_test_split(df, test_size=0.3, random_state=42, stratify=df["emotion"])
val, test = train_test_split(temp, test_size=0.5, random_state=42, stratify=temp["emotion"])

# Save
train.to_csv("datasets/processed/train.csv", index=False)
val.to_csv("datasets/processed/val.csv", index=False)
test.to_csv("datasets/processed/test.csv", index=False)

print(f"Generated {len(train)} train, {len(val)} val, {len(test)} test samples.")
