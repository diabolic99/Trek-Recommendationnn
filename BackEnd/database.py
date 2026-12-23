import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",      # Leave blank if you have no MySQL password
        database="trek_recommendation",
        port=3306
    )