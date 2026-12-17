import json
import re
import math

MODEL_FILE = "models/aidr_model.json"

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

with open(MODEL_FILE, "r", encoding="utf-8") as file:
    model = json.load(file)

def predict_dispute(text):
    words = tokenize(text)
    results = {}

    for category, data in model["categories"].items():
        score = data["prior"]

        for word in words:
            score += data["words"].get(word, data["unknown"])

        results[category] = score

    predicted = max(results, key=results.get)

    max_score = max(results.values())

    probabilities = {
        category: math.exp(score - max_score)
        for category, score in results.items()
    }

    total = sum(probabilities.values())

    print("\nPredicted Category:", predicted)
    print("\nCategory Scores:")

    for category, value in sorted(
        probabilities.items(),
        key=lambda x: x[1],
        reverse=True
    ):
        print(f"{category}: {value / total * 100:.2f}%")

print("\n===== AIDR DISPUTE CLASSIFIER =====")

dispute = input("\nEnter your dispute description: ")

predict_dispute(dispute)
