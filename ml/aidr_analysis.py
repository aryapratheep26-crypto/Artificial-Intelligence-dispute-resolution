import json
import re

def tokenize(text):
    return re.findall(r"[a-z0-9]+", text.lower())

def load_model(path):
    with open(path, "r", encoding="utf-8") as file:
        return json.load(file)

category_model = load_model("models/aidr_model.json")
severity_model = load_model("models/severity_model.json")

def predict(text, model):
    words = tokenize(text)
    scores = {}

    for label, data in model["categories"].items():
        score = data["prior"]

        for word in words:
            score += data["words"].get(word, data["unknown"])

        scores[label] = score

    return max(scores, key=scores.get)

print("\n===== AIDR INTELLIGENT DISPUTE ANALYSIS =====")

dispute = input("\nEnter your dispute description: ")

category = predict(dispute, category_model)
severity = predict(dispute, severity_model)

print("\n========== ANALYSIS RESULT ==========")
print("Dispute Category :", category)
print("Dispute Severity :", severity)
print("=====================================")
print("\nNote: AI predictions are preliminary and require human review.")
