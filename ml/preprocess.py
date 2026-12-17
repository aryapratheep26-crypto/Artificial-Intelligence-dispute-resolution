import csv
import re
from collections import Counter

# Dataset paths
INPUT_FILE = "dataset/aidr_dispute_dataset.csv"
OUTPUT_FILE = "dataset/aidr_cleaned_dataset.csv"

# Allowed categories
VALID_CATEGORIES = {
    "Rental",
    "Employment",
    "Consumer",
    "Neighbour",
    "Contract",
    "Business"
}

VALID_SEVERITIES = {"Low", "Medium", "High"}

VALID_RESOLUTIONS = {
    "Mediation",
    "Negotiation",
    "Refund",
    "Replacement",
    "Legal Consultation",
    "Arbitration"
}


# Text cleaning function
def clean_text(text):

    text = text.lower()

    # Remove special characters
    text = re.sub(r"[^a-z0-9\s]", "", text)

    # Remove extra spaces
    text = re.sub(r"\s+", " ", text)

    return text.strip()


# Read dataset
with open(INPUT_FILE, "r", encoding="utf-8") as file:

    reader = csv.DictReader(file)

    records = list(reader)


print("Original Records:", len(records))


# Data cleaning
cleaned_records = []
seen = set()

for row in records:

    dispute = row["dispute_text"].strip()
    category = row["category"].strip()
    severity = row["severity"].strip()
    resolution = row["resolution"].strip()

    # Check missing values
    if not all([dispute, category, severity, resolution]):
        continue

    # Check valid labels
    if category not in VALID_CATEGORIES:
        continue

    if severity not in VALID_SEVERITIES:
        continue

    if resolution not in VALID_RESOLUTIONS:
        continue

    cleaned_text = clean_text(dispute)

    # Remove duplicate records
    if cleaned_text in seen:
        continue

    seen.add(cleaned_text)

    cleaned_records.append({
        "dispute_text": dispute,
        "clean_text": cleaned_text,
        "category": category,
        "severity": severity,
        "resolution": resolution
    })


# Save cleaned dataset
with open(OUTPUT_FILE, "w", newline="", encoding="utf-8") as file:

    fieldnames = [
        "dispute_text",
        "clean_text",
        "category",
        "severity",
        "resolution"
    ]

    writer = csv.DictWriter(file, fieldnames=fieldnames)

    writer.writeheader()
    writer.writerows(cleaned_records)


# Display results
print("\nDATA CLEANING COMPLETED")

print("Original Records:", len(records))
print("Cleaned Records:", len(cleaned_records))
print("Removed Records:", len(records) - len(cleaned_records))

print("\nCATEGORY DISTRIBUTION:")

category_counts = Counter(
    row["category"] for row in cleaned_records
)

for category, count in category_counts.items():
    print(category, ":", count)

print("\nCleaned dataset saved successfully!")