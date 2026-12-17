import csv
import random
import re
import math
from collections import Counter, defaultdict

with open("dataset/aidr_cleaned_dataset.csv", encoding="utf-8") as f:
    records = list(csv.DictReader(f))

random.seed(42)
random.shuffle(records)

train = records[:36]
test = records[36:]

counts = Counter()
words = defaultdict(Counter)
totals = Counter()

for row in train:
    label = row["category"]
    tokens = re.findall(r"[a-z0-9]+", row["clean_text"].lower())
    counts[label] += 1

    for word in tokens:
        words[label][word] += 1
        totals[label] += 1

vocabulary = set()
for label in words:
    vocabulary.update(words[label])

def predict(text):
    scores = {}

    for label in counts:
        score = math.log(counts[label] / len(train))
        denominator = totals[label] + len(vocabulary)

        for word in re.findall(r"[a-z0-9]+", text.lower()):
            score += math.log((words[label][word] + 1) / denominator)

        scores[label] = score

    return max(scores, key=scores.get)

labels = sorted(counts.keys())
matrix = {actual: Counter() for actual in labels}

for row in test:
    actual = row["category"]
    predicted = predict(row["clean_text"])
    matrix[actual][predicted] += 1

print("\n===== CONFUSION MATRIX =====")
print("Actual / Predicted")

print(f"{'Category':15}", end="")
for label in labels:
    print(f"{label[:8]:>10}", end="")
print()

for actual in labels:
    print(f"{actual:15}", end="")
    for predicted in labels:
        print(f"{matrix[actual][predicted]:10}", end="")
    print()
