from flask import Flask, request, jsonify
import joblib
import pandas as pd
import os
app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model = joblib.load(os.path.join(BASE_DIR, "scoring_model.pkl"))
@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    try:
        money = float(data["moneyAmount"])
        price = float(data["price"])
        popularity = int(data["popularity"])
        credibility = float(data["credibility"])
        price_ratio = money / price
        input_df = pd.DataFrame([{

            "price_ratio": price_ratio,
            "popularity": popularity,
            "credibility": credibility}])
        prediction = model.predict(input_df)[0]
        print("INPUT:", data)
        print("PREDICTED:", prediction)

        return jsonify({"score": round(float(prediction), 2)})
    except Exception as e:
        return jsonify({"error": str(e)}), 400



if __name__ == "__main__":
    app.run(port=5000)
