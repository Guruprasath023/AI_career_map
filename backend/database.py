import sqlite3

# Create connection
connection = sqlite3.connect("skills.db", check_same_thread=False)

# Create table
def create_table():
    with connection:
        connection.execute("""
        CREATE TABLE IF NOT EXISTS analysis (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            skills TEXT,
            technical INTEGER,
            creative INTEGER,
            analytical INTEGER,
            interpersonal INTEGER
        )
        """)

# Insert analysis result
def insert_analysis(skills, technical, creative, analytical, interpersonal):
    with connection:
        connection.execute(
            """
            INSERT INTO analysis (skills, technical, creative, analytical, interpersonal)
            VALUES (?, ?, ?, ?, ?)
            """,
            (skills, technical, creative, analytical, interpersonal)
        )

# Fetch all records
def get_all_analysis():
    cursor = connection.cursor()
    cursor.execute("SELECT * FROM analysis")
    rows = cursor.fetchall()
    return rows


# Initialize table when file runs
create_table()
