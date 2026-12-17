from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "AIDR Backend is running successfully!"
    })

@app.route("/analyze", methods=["POST"])
def analyze_dispute():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No dispute data received"}), 400

    description = data.get("description", "")
    category = data.get("category", "General")

    if not description.strip():
        return jsonify({"error": "Dispute description is required"}), 400

    analysis = {
        "category": category,
        "summary": description,
        "strength": "Requires further review",
        "recommendation": "Both parties should review the evidence and attempt mediation.",
        "status": "Analysis completed"
    }

    return jsonify(analysis)

if __name__ == "__main__":
    app.run(debug=True, port=5000)