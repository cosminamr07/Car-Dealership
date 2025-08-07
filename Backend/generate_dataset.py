import pandas as pd
import numpy as np

np.random.seed(42)
generated = []

def calculate_score(money, price, popularity, credibility):
    price_factor = money / price
    popularity_factor = 1 / (1 + popularity)
    score = (0.6 * price_factor + 0.2 * popularity_factor + 0.2 * credibility) * 10
    return np.clip(score, 0, 10)

for _ in range(200):
    price = np.random.randint(8000, 20000)
    money = np.random.randint(int(price * 0.6), int(price * 1.1))
    popularity = np.random.randint(0, 6)
    credibility = np.random.choice([0.5, 0.8, 1.0], p=[0.3, 0.5, 0.2])

    score = calculate_score(money, price, popularity, credibility)

    generated.append([money, price, popularity, credibility, round(score, 2)])

df = pd.DataFrame(generated, columns=["moneyAmount", "price", "popularity", "credibility", "score"])
df.to_csv("ofers_dataset.csv", index=False)

print("✅ offers_dataset.csv generat cu succes.")
