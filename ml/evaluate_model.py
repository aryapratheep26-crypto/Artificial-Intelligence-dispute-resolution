import csv
import json
import re
import random
from collections import defaultdict, Counter

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

with open("dataset/aidr_cleaned_dataset.csv", "r", encoding="utf-8") as file:
    records = list(csv.DictReader(file))

random.seed(42)
random.shuffle(records)

split = int(len(records) * 0.8)
train_data = records[:split]
test_data = records[split:]

def train(data):
    counts = Counter()
    words = defaultdict(Counter)
    totals = Counter()

    for row in data:
        label = row["category"]
        counts[label] += 1

        for word in tokenize(row["clean_text"]):
            words[label][word] += 1
            totals[label] += 1

    vocabulary = set()
    for label in words:
        vocabulary.update(words[label])

    return counts, words, totals, vocabulary, len(data)

def predict(text, model):
    counts, words, totals, vocabulary, total = model
    scores = {}

    for label in counts:
        score = __import__("math").log(counts[label] / total)
        denominator = totals[label] + len(vocabulary)

        for word in tokenize(text):
            score += __import__("math").log(
                (words[label][word] + 1) / denominator
            )

        scores[label] = score

    return max(scores, key=scores.get)

model = train(train_data)

correct = 0
results = defaultdict(lambda: [0, 0])

for row in test_data:
    actual = row["category"]
    predicted = predict(row["clean_text"], model)

    results[actual][1] += 1

    if actual == predicted:
        correct += 1
        results[actual][0] += 1

accuracy = correct / len(test_data) * 100

print("\n===== AIDR MODEL EVALUATION =====")
print("Training records:", len(train_data))
print("Testing records:", len(test_data))
print("Correct predictions:", correct)
print("Accuracy:", round(accuracy, 2), "%")

print("\nCATEGORY-WISE RESULTS:")

for category, values in results.items():
    score = values[0] / values[1] * 100
    print(category, ":", round(score, 2), "%")
