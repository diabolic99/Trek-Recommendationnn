from recommendation import recommend_by_preferences

recommendations = recommend_by_preferences(
    "Moderate",
    "Autumn",
    25000,
    8
)

print("Recommended Treks:\n")

for trek in recommendations:
    print("-", trek)