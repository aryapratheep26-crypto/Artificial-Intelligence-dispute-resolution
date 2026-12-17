import csv
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

DATASET = Path("dataset/aidr_cleaned_dataset.csv")
MODEL_FILE = Path("models/aidr_model.json")

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

# Load dataset
with open(DATASET, "r", encoding="utf-8") as file:
    records = list(csv.DictReader(file))

if not records:
    raise ValueError("Dataset is empty!")

category_counts = Counter()
word_counts = defaultdict(Counter)
total_words = Counter()

# Train using word frequencies
for row in records:
    category = row["category"]
    words = tokenize(row["clean_text"])

    category_counts[category] += 1

    for word in words:
        word_counts[category][word] += 1
        total_words[category] += 1

# Create vocabulary
vocabulary = set()

for category in word_counts:
    vocabulary.update(word_counts[category].keys())

vocab_size = len(vocabulary)
total_records = len(records)

model = {
    "categories": {},
    "vocabulary_size": vocab_size
}

# Calculate probabilities
for category in category_counts:

    prior = math.log(category_counts[category] / total_records)

    denominator = total_words[category] + vocab_size

    probabilities = {}

    for word in vocabulary:
        probability = (
            word_counts[category][word] + 1
        ) / denominator

        probabilities[word] = math.log(probability)

    model["categories"][category] = {
        "prior": prior,
        "words": probabilities,
        "unknown": math.log(1 / denominator)
    }

# Save model
MODEL_FILE.parent.mkdir(parents=True, exist_ok=True)

with open(MODEL_FILE, "w", encoding="utf-8") as file:
    json.dump(model, file, indent=4)

print("\nMODEL TRAINING COMPLETED")
print("Training Records:", total_records)
print("Categories:", list(category_counts.keys()))
print("Vocabulary Size:", vocab_size)
print("Model Saved:", MODEL_FILE)
