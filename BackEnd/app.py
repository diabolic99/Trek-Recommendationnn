from flask import Flask, jsonify, request
from flask_cors import CORS
from admin import (
    admin_login,
    add_trek,
    get_all_treks,
    delete_trek,
    update_trek
)
from auth import register_user, login_user

from recommendation import (
    get_recommendations,
    recommend_by_preferences,
    get_trek_by_id,
)

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "🏔 Trek Recommendation API is Running!"


@app.route("/recommend/<trek_name>")
def recommend(trek_name):
    recommendations = get_recommendations(trek_name)
    return jsonify(recommendations)

@app.route("/admin/delete-trek/<int:trek_id>", methods=["DELETE"])
def delete_trek_route(trek_id):

    result = delete_trek(trek_id)

    return jsonify(result)

@app.route("/preferences/<difficulty>/<season>/<int:budget>/<int:duration>")
def preferences(difficulty, season, budget, duration):

    result = recommend_by_preferences(
        difficulty,
        season,
        budget,
        duration,
    )

    return jsonify(result)


@app.route("/trek/<int:trek_id>")
def trek_details(trek_id):

    trek = get_trek_by_id(trek_id)

    return jsonify(trek)


# -------------------------
# Register
# -------------------------

@app.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    result = register_user(
        data["name"],
        data["email"],
        data["password"]
    )

    return jsonify(result)


# -------------------------
# Login
# -------------------------

@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    result = login_user(
        data["email"],
        data["password"]
    )

    return jsonify(result)

@app.route("/admin/login", methods=["POST"])
def admin():

    data = request.get_json()

    result = admin_login(
        data["username"],
        data["password"]
    )

    return jsonify(result)
@app.route("/admin/add-trek", methods=["POST"])
def add_new_trek():

    data = request.get_json()

    result = add_trek(
        data["trek_name"],
        data["difficulty"],
        data["duration"],
        data["max_altitude"],
        data["cost"],
        data["season"],
        data["district"]
    )

    return jsonify(result)
@app.route("/admin/treks")
def admin_treks():

    treks = get_all_treks()

    return jsonify(treks)
@app.route("/admin/update-trek/<int:trek_id>", methods=["PUT"])
def update_trek_route(trek_id):

    data = request.get_json()

    result = update_trek(
        trek_id,
        data["trek_name"],
        data["difficulty"],
        data["duration"],
        data["max_altitude"],
        data["cost"],
        data["season"],
        data["district"]
    )

    return jsonify(result)
if __name__ == "__main__":
    app.run(debug=True)