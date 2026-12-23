import mysql.connector

# Connect to MySQL
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",          # Leave blank if you don't have a password
    database="trek_recommendation",
    port=3306
)

cursor = conn.cursor()

# Trek data
treks = [
    ("Ghorepani Poon Hill", 5, "Easy", 3210, 12000, "Spring", "Kaski"),
    ("Annapurna Base Camp", 10, "Moderate", 4130, 25000, "Spring", "Kaski"),
    ("Mardi Himal", 6, "Moderate", 4500, 18000, "Autumn", "Kaski"),
    ("Everest Base Camp", 14, "Hard", 5364, 60000, "Autumn", "Solukhumbu"),
    ("Langtang Valley", 8, "Moderate", 3800, 20000, "Spring", "Rasuwa"),
    ("Pikey Peak", 7, "Easy", 4065, 17000, "Autumn", "Solukhumbu"),
    ("Khopra Ridge", 9, "Moderate", 3660, 22000, "Spring", "Myagdi"),
    ("Gosaikunda", 7, "Hard", 4380, 19000, "Autumn", "Rasuwa"),
    ("Upper Mustang", 12, "Hard", 3840, 45000, "Summer", "Mustang"),
    ("Helambu", 6, "Easy", 3650, 15000, "Spring", "Sindhupalchok")
]

sql = """
INSERT INTO treks
(trek_name, duration, difficulty, max_altitude, cost, season, district)
VALUES (%s, %s, %s, %s, %s, %s, %s)
"""

cursor.executemany(sql, treks)

conn.commit()

print(cursor.rowcount, "rows inserted successfully!")

cursor.close()
conn.close()