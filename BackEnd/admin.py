from database import get_connection

# ----------------------------
# Admin Login
# ----------------------------

def admin_login(username, password):

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM admins WHERE username=%s AND password=%s",
        (username, password)
    )

    admin = cursor.fetchone()

    conn.close()

    if admin:
        return {
            "success": True,
            "message": "Login Successful"
        }

    return {
        "success": False,
        "message": "Invalid Username or Password"
    }


# ----------------------------
# Add Trek
# ----------------------------

def add_trek(
    trek_name,
    difficulty,
    duration,
    max_altitude,
    cost,
    season,
    district
):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO treks
        (trek_name, difficulty, duration, max_altitude, cost, season, district)
        VALUES (%s,%s,%s,%s,%s,%s,%s)
        """,
        (
            trek_name,
            difficulty,
            duration,
            max_altitude,
            cost,
            season,
            district
        )
    )

    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": "Trek Added Successfully"
    }


# ----------------------------
# Update Trek
# ----------------------------

def update_trek(
    trek_id,
    trek_name,
    difficulty,
    duration,
    max_altitude,
    cost,
    season,
    district
):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        UPDATE treks
        SET trek_name=%s,
            difficulty=%s,
            duration=%s,
            max_altitude=%s,
            cost=%s,
            season=%s,
            district=%s
        WHERE id=%s
        """,
        (
            trek_name,
            difficulty,
            duration,
            max_altitude,
            cost,
            season,
            district,
            trek_id
        )
    )

    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": "Updated Successfully"
    }


# ----------------------------
# Get All Treks
# ----------------------------

def get_all_treks():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM treks ORDER BY id")

    treks = cursor.fetchall()

    conn.close()

    return treks


# ----------------------------
# Delete Trek
# ----------------------------

def delete_trek(trek_id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM treks WHERE id=%s",
        (trek_id,)
    )

    conn.commit()
    conn.close()

    return {
        "success": True,
        "message": "Trek Deleted Successfully"
    }