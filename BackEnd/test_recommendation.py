from recommendation import get_recommendations

recommendations = get_recommendations("Mardi Himal")

print("Recommended Treks:\n")

for trek in recommendations:
    print("-", trek)