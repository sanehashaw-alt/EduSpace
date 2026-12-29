import sqlite3
from pathlib import Path

# Database file location
BASE_DIR = Path(__file__).resolve().parent

DB_PATH = BASE_DIR / "eduspace.db"


# Connect to database
def get_connection():

    conn = sqlite3.connect(DB_PATH)

    conn.row_factory = sqlite3.Row

    return conn


# Create database and table
def create_database():

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute("""

        CREATE TABLE IF NOT EXISTS courses (

            id INTEGER PRIMARY KEY,

            name TEXT NOT NULL,

            category TEXT NOT NULL,

            level TEXT NOT NULL,

            description TEXT NOT NULL,

            icon TEXT

        )

    """)

    cursor.execute("""

    CREATE TABLE IF NOT EXISTS users (

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT NOT NULL,

        email TEXT NOT NULL UNIQUE,

        password_hash TEXT NOT NULL

    )

    """)

    # Sample course data

    courses = [

        (
            1,
            "Python Programming",
            "Programming",
            "Beginner",
            "Learn Python programming from basics to advanced concepts.",
            "🐍"
        ),

        (
            2,
            "Web Development",
            "Web Development",
            "Beginner",
            "Learn HTML, CSS and JavaScript to build websites.",
            "💻"
        ),

        (
            3,
            "Database Management",
            "Database",
            "Intermediate",
            "Understand SQL, database design and management.",
            "🗄️"
        ),

        (
            4,
            "Machine Learning",
            "Programming",
            "Advanced",
            "Explore machine learning algorithms and applications.",
            "🤖"
        ),

        (
            5,
            "Java Programming",
            "Programming",
            "Beginner",
            "Learn object-oriented programming using Java.",
            "☕"
        ),

        (
            6,
            "Data Structures",
            "Programming",
            "Intermediate",
            "Understand arrays, linked lists, stacks and queues.",
            "📊"
        )

    ]

    cursor.executemany("""

        INSERT OR IGNORE INTO courses
        (id, name, category, level, description, icon)

        VALUES (?, ?, ?, ?, ?, ?)

    """, courses)

    conn.commit()

    conn.close()

    print("EduSpace database created successfully!")


# Get all courses
def get_all_courses():

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute("SELECT * FROM courses")

    courses = cursor.fetchall()

    conn.close()

    return [dict(course) for course in courses]
