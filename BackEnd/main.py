import mysql.connector
import pandas as pd
from sklearn.preprocessing import LabelEncoder, MinMaxScaler
from sklearn.metrics.pairwise import cosine_similarity

# Connect to MySQL
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="trek_recommendation"
)

# Read data
query = "SELECT * FROM treks"
treks = pd.read_sql(query, conn)

conn.close()

# Encode text columns
encoder = LabelEncoder()

treks["difficulty"] = encoder.fit_transform(treks["difficulty"])
treks["season"] = encoder.fit_transform(treks["season"])
treks["district"] = encoder.fit_transform(treks["district"])

# Features for recommendation
features = treks[
    ["duration", "difficulty", "max_altitude", "cost", "season", "district"]
]

# Calculate similarity
scaler = MinMaxScaler()
scaled_features = scaler.fit_transform(features)

similarity = cosine_similarity(scaled_features)

# Ask user for trek name
trek_name = input("Enter Trek Name: ")

# Check if trek exists
if trek_name not in treks["trek_name"].values:
    print("Trek not found!")
else:
    index = treks[treks["trek_name"] == trek_name].index[0]

    scores = list(enumerate(similarity[index]))
    scores = sorted(scores, key=lambda x: x[1], reverse=True)

    print("\nTop 5 Recommended Treks:\n")

    count = 0
    for i in scores:
        if i[0] != index:
            print("-", treks.iloc[i[0]]["trek_name"])
            count += 1

        if count == 5:
            break