import pandas as pd
from sklearn.preprocessing import LabelEncoder, MinMaxScaler
from sklearn.metrics.pairwise import cosine_similarity

from database import get_connection


# ----------------------------
# Recommend Similar Treks
# ----------------------------
def get_recommendations(trek_name):

    conn = get_connection()

    query = "SELECT * FROM treks"
    treks = pd.read_sql(query, conn)

    conn.close()

    # Keep original data for display
    original = treks.copy()

    # Encode only for similarity calculation
    encoded = treks.copy()

    encoder = LabelEncoder()

    encoded["difficulty"] = encoder.fit_transform(encoded["difficulty"])
    encoded["season"] = encoder.fit_transform(encoded["season"])
    encoded["district"] = encoder.fit_transform(encoded["district"])

    features = encoded[
        [
            "duration",
            "difficulty",
            "max_altitude",
            "cost",
            "season",
            "district",
        ]
    ]

    scaler = MinMaxScaler()

    scaled = scaler.fit_transform(features)

    similarity = cosine_similarity(scaled)

    if trek_name not in original["trek_name"].values:
        return []

    index = original[original["trek_name"] == trek_name].index[0]

    scores = list(enumerate(similarity[index]))

    scores = sorted(scores, key=lambda x: x[1], reverse=True)

    recommendations = []

    for score in scores:

        i = score[0]

        if original.iloc[i]["trek_name"] != trek_name:

            recommendations.append({
                "id": int(original.iloc[i]["id"]),
                "trek_name": original.iloc[i]["trek_name"],
                "duration": int(original.iloc[i]["duration"]),
                "difficulty": original.iloc[i]["difficulty"],
                "max_altitude": int(original.iloc[i]["max_altitude"]),
                "cost": int(original.iloc[i]["cost"]),
                "season": original.iloc[i]["season"],
                "district": original.iloc[i]["district"]
            })

        if len(recommendations) == 5:
            break

    return recommendations


# ----------------------------
# Recommend By Preferences
# ----------------------------
def recommend_by_preferences(difficulty, season, budget, duration):

    conn = get_connection()

    query = "SELECT * FROM treks"

    treks = pd.read_sql(query, conn)

    conn.close()

    filtered = treks[
        (treks["difficulty"] == difficulty) &
        (treks["season"] == season) &
        (treks["cost"] <= budget) &
        (treks["duration"] <= duration)
    ]

    if filtered.empty:
        return []

    recommendations = []

    for _, row in filtered.head(5).iterrows():

        recommendations.append({
            "id": int(row["id"]),
            "trek_name": row["trek_name"],
            "duration": int(row["duration"]),
            "difficulty": row["difficulty"],
            "max_altitude": int(row["max_altitude"]),
            "cost": int(row["cost"]),
            "season": row["season"],
            "district": row["district"]
        })


  
    return recommendations
def get_trek_by_id(trek_id):
    conn = get_connection()

    query = "SELECT * FROM treks WHERE id = %s"

    cursor = conn.cursor(dictionary=True)

    cursor.execute(query, (trek_id,))

    trek = cursor.fetchone()

    conn.close()

    return trek