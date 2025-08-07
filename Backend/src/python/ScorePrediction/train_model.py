import pandas as pd
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import joblib

df = pd.read_csv("offers_dataset_1000_simulated.csv")

df["price_ratio"] = df["moneyAmount"] / df["price"]

X = df[["price_ratio", "popularity", "credibility"]]
y = df["score"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = GradientBoostingRegressor(n_estimators=100, learning_rate=0.1, random_state=42)
model.fit(X_train, y_train)

preds = model.predict(X_test)
print("MSE:", mean_squared_error(y_test, preds))
print("R²:", r2_score(y_test, preds))

joblib.dump(model, "scoring_model.pkl")
print("Model salvat ")
