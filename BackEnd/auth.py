import bcrypt
from database import get_connection


def register_user(name, email, password):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM users WHERE email=%s",
        (email,)
    )

    user = cursor.fetchone()

    if user:
        conn.close()
        return {"success": False, "message": "Email already exists"}

    hashed_password = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    cursor.execute(
        """
        INSERT INTO users(name, email, password)
        VALUES(%s,%s,%s)
        """,
        (name, email, hashed_password)
    )

    conn.commit()
    conn.close()

    return {"success": True, "message": "Registration Successful"}


def login_user(email, password):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM users WHERE email=%s",
        (email,)
    )

    user = cursor.fetchone()

    conn.close()

    if not user:
        return {"success": False}

    if bcrypt.checkpw(
        password.encode("utf-8"),
        user["password"].encode("utf-8")
    ):
        return {
            "success": True,
            "message": "Login Successful",
            "user": {
                "id": user["id"],
                "name": user["name"],
                "email": user["email"]
            }
        }

    return {"success": False}