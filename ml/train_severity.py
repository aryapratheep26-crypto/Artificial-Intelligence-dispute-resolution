import csv
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

DATASET = "dataset/aidr_cleaned_dataset.csv"
MODEL_FILE = "models/severity_model.json"

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

with open(DATASET, "r", encoding="utf-8") as file:
    records = list(csv.DictReader(file))

class_counts = Counter()
word_counts = defaultdict(Counter)
total_words = Counter()

for row in records:
    label = row["severity"]
    words = tokenize(row["clean_text"])

    class_counts[label] += 1

    for word in words:
        word_counts[label][word] += 1
        total_words[label] += 1

vocabulary = set()

for label in word_counts:
    vocabulary.update(word_counts[label])

vocab_size = len(vocabulary)
total_records = len(records)

model = {"categories": {}, "vocabulary_size": vocab_size}

for label in class_counts:
    denominator = total_words[label] + vocab_size

    probabilities = {
        word: math.log((word_counts[label][word] + 1) / denominator)
        for word in vocabulary
    }

    model["categories"][label] = {
        "prior": math.log(class_counts[label] / total_records),
        "words": probabilities,
        "unknown": math.log(1 / denominator)
    }

Path("models").mkdir(exist_ok=True)

with open(MODEL_FILE, "w", encoding="utf-8") as file:
    json.dump(model, file, indent=4)

print("SEVERITY MODEL TRAINED SUCCESSFULLY")
print("Records:", total_records)
print("Severity classes:", list(class_counts.keys()))
print("Saved:", MODEL_FILE)
