from flask import Flask, jsonify, request, session
import os

from flask_cors import CORS

from werkzeug.security import generate_password_hash, check_password_hash

from database import create_database, get_all_courses, get_connection


app = Flask(__name__)

app.secret_key = os.environ.get(
    "SECRET_KEY",
    "eduspace-development-secret-key"
)

app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=False
)

CORS(app, supports_credentials=True, origins=["http://localhost:5173"])


# Home route

@app.route("/")
def home():

    return jsonify({

        "message": "Welcome to EduSpace Backend!",

        "status": "Backend is running successfully"

    })


# Get all courses

@app.route("/api/courses")
def courses():

    course_list = get_all_courses()

    return jsonify(course_list)


# Student Registration

@app.route("/api/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()

    email = data.get("email", "").strip().lower()

    password = data.get("password", "")


    # Check empty fields

    if not name or not email or not password:

        return jsonify({

            "message": "All fields are required!"

        }), 400


    # Validate name

    if len(name) < 2:

        return jsonify({

            "message": "Name must contain at least 2 characters!"

        }), 400


    # Validate email

    if "@" not in email or "." not in email.split("@")[-1]:

        return jsonify({

            "message": "Enter a valid email address!"

        }), 400


    # Validate password

    if len(password) < 8:

        return jsonify({

            "message": "Password must contain at least 8 characters!"

        }), 400


    # Hash password

    hashed_password = generate_password_hash(password)


    conn = get_connection()

    cursor = conn.cursor()


    try:

        cursor.execute("""

            INSERT INTO users (name, email, password_hash)

            VALUES (?, ?, ?)

        """, (name, email, hashed_password))


        conn.commit()

        return jsonify({

            "message": "Registration successful!",

            "student": {

                "name": name,

                "email": email

            }

        }), 201


    except Exception as e:

        if "UNIQUE constraint failed" in str(e):

            return jsonify({

                "message": "Email already registered!"

            }), 409

        return jsonify({

            "message": "Registration failed!"

        }), 500


    finally:

        conn.close()


# Student Login

@app.route("/api/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()

    password = data.get("password", "")


    if not email or not password:

        return jsonify({

            "message": "Email and password are required!"

        }), 400


    conn = get_connection()

    cursor = conn.cursor()


    cursor.execute("""

        SELECT * FROM users WHERE email = ?

    """, (email,))


    student = cursor.fetchone()

    conn.close()


    if student is None:

        return jsonify({

            "message": "Invalid email or password!"

        }), 401


    if not check_password_hash(student["password_hash"], password):

        return jsonify({

            "message": "Invalid email or password!"

        }), 401


    session.clear()
    session["student_id"] = student["id"]

    return jsonify({
        "message": "Login successful!",
        "student": {
            "id": student["id"],
            "name": student["name"],
            "email": student["email"]
        }
    }), 200

@app.route("/api/me")
def current_student():

    student_id = session.get("student_id")

    if student_id is None:
        return jsonify({
            "message": "Please login first!"
        }), 401

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT id, name, email
        FROM users
        WHERE id = ?
    """, (student_id,))

    student = cursor.fetchone()
    conn.close()

    if student is None:
        session.clear()

        return jsonify({
            "message": "Student not found!"
        }), 401

    return jsonify({
        "student": {
            "id": student["id"],
            "name": student["name"],
            "email": student["email"]
        }
    }), 200


@app.route("/api/logout", methods=["POST"])
def logout():

    session.clear()

    return jsonify({
        "message": "Logged out successfully!"
    }), 200


if __name__ == "__main__":

    create_database()

    app.run(debug=True, port=5000)