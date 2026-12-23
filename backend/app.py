import os
import json
from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
# Enable Cross-Origin Resource Sharing so our React frontend can connect local port 3000 -> 5000
CORS(app)
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "success",
        "message": "GovtJobPortal Backend is running!",
        "server": "Flask",
        "deployment": "Live"
    })


#Add Helath check here
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "message": "Backend is working"
    })

# MySQL Connection Configuration (Configurable via Environment Variables)
MYSQL_HOST = os.getenv("MYSQL_HOST", "localhost")
MYSQL_USER = os.getenv("MYSQL_USER", "root")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "VadaiBhaskar*123#")  # Configured user MySQL password
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "My_Mini_Database")

def get_db_connection(use_database=True):
    if use_database:
        return mysql.connector.connect(
            host=MYSQL_HOST,
            user=MYSQL_USER,
            password=MYSQL_PASSWORD,
            database=MYSQL_DATABASE
        )
    else:
        return mysql.connector.connect(
            host=MYSQL_HOST,
            user=MYSQL_USER,
            password=MYSQL_PASSWORD
        )

# Automatically initialize MySQL database and tables on startup
def init_db():
    try:
        # Create Database if it does not exist
        conn = get_db_connection(use_database=False)
        cursor = conn.cursor()
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {MYSQL_DATABASE}")
        cursor.close()
        conn.close()

        # Connect to database and create tables
        conn = get_db_connection(use_database=True)
        cursor = conn.cursor()
        
        # 1. Create table `jobs`
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS jobs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            conductingBody VARCHAR(255) NOT NULL,
            category VARCHAR(100) NOT NULL,
            categoryLabel VARCHAR(100) NOT NULL,
            lastDate VARCHAR(100) NOT NULL,
            qualification VARCHAR(255) NOT NULL,
            shortDesc TEXT,
            fullDesc TEXT,
            importantDates TEXT,
            applicationFee TEXT,
            ageLimit TEXT,
            vacancies TEXT,
            howToApply TEXT,
            physicalEligibility TEXT,
            importantLinks TEXT,
            applyLink TEXT,
            notificationLink TEXT,
            officialWebsite TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)

        # 2. Create table `admit_cards`
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS admit_cards (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            organization VARCHAR(255) NOT NULL,
            releaseDate VARCHAR(100) NOT NULL,
            examDate VARCHAR(100) NOT NULL,
            downloadLink TEXT,
            category VARCHAR(100) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)

        # 3. Create table `results`
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS results (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            organization VARCHAR(255) NOT NULL,
            declareDate VARCHAR(100) NOT NULL,
            cutOffInfo TEXT,
            downloadResultLink TEXT,
            category VARCHAR(100) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)

        # 4. Create table `subscriptions`
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS subscriptions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            academic_level VARCHAR(100),
            tuning VARCHAR(255),
            channels VARCHAR(255),
            phone VARCHAR(100),
            state VARCHAR(100),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """)

        try:
            cursor.execute("ALTER TABLE subscriptions ADD COLUMN state VARCHAR(100)")
        except Exception:
            pass # already exists

        conn.commit()
        cursor.close()
        conn.close()
        print("✔ MySQL Database & Tables initialized successfully!")
    except Exception as e:
        print(f"⚠ Warning: Could not complete auto-migration on boot: {e}")

# Helper to load and deserialize JSON strings to standard Python structures
def deserialize_job(row):
    if not row:
        return None
    
    # helper loader
    def parse_field(val, default_type):
        if not val:
            return default_type
        try:
            return json.loads(val)
        except Exception:
            return default_type

    return {
        "id": str(row[0]),
        "title": row[1],
        "conductingBody": row[2],
        "category": row[3],
        "categoryLabel": row[4],
        "lastDate": row[5],
        "qualification": row[6],
        "shortDesc": row[7] or "",
        "fullDesc": row[8] or "",
        "importantDates": parse_field(row[9], {}),
        "applicationFee": parse_field(row[10], {}),
        "ageLimit": parse_field(row[11], {}),
        "vacancies": parse_field(row[12], []),
        "howToApply": parse_field(row[13], []),
        "physicalEligibility": parse_field(row[14], {}),
        "importantLinks": parse_field(row[15], []),
        "applyLink": row[16] or "",
        "notificationLink": row[17] or "",
        "officialWebsite": row[18] or ""
    }

def deserialize_admit(row):
    if not row:
        return None
    return {
        "id": str(row[0]),
        "title": row[1],
        "organization": row[2],
        "releaseDate": row[3],
        "examDate": row[4],
        "downloadLink": row[5] or "",
        "category": row[6]
    }

def deserialize_result(row):
    if not row:
        return None
    return {
        "id": str(row[0]),
        "title": row[1],
        "organization": row[2],
        "declareDate": row[3],
        "cutOffInfo": row[4] or "",
        "downloadResultLink": row[5] or "",
        "category": row[6]
    }

# =====================================================================
# API Endpoints: Jobs
# =====================================================================

@app.route("/api/jobs", methods=["GET"])
def get_jobs():
    """Retrieve all active job listings, optional query by category"""
    category = request.args.get("category")
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        if category:
            cursor.execute("SELECT * FROM jobs WHERE category = %s ORDER BY id DESC", (category,))
        else:
            cursor.execute("SELECT * FROM jobs ORDER BY id DESC")
        
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify([deserialize_job(r) for r in rows])
    except Exception as e:
        return jsonify({"error": f"Database query failed: {str(e)}"}), 500

@app.route("/api/jobs/<job_id>", methods=["GET"])
def get_job_by_id(job_id):
    """Retrieve details for a single specific job advertisement"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM jobs WHERE id = %s", (job_id,))
        row = cursor.fetchone()
        cursor.close()
        conn.close()
        
        if row:
            return jsonify(deserialize_job(row))
        return jsonify({"error": "Job listing not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/jobs", methods=["POST"])
def create_job():
    """Add a brand-new government or career job opening to the database"""
    data = request.json
    if not data or "title" not in data or "conductingBody" not in data:
        return jsonify({"error": "Missing required fields (title, conductingBody)"}), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        query = """
        INSERT INTO jobs (
            title, conductingBody, category, categoryLabel, lastDate, qualification,
            shortDesc, fullDesc, importantDates, applicationFee, ageLimit, vacancies,
            howToApply, physicalEligibility, importantLinks, applyLink, notificationLink, officialWebsite
        ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        
        params = (
            data.get("title"),
            data.get("conductingBody"),
            data.get("category", "others"),
            data.get("categoryLabel", "Others"),
            data.get("lastDate", "N/A"),
            data.get("qualification", "Any Graduate"),
            data.get("shortDesc", ""),
            data.get("fullDesc", ""),
            json.dumps(data.get("importantDates", {})),
            json.dumps(data.get("applicationFee", {})),
            json.dumps(data.get("ageLimit", {})),
            json.dumps(data.get("vacancies", [])),
            json.dumps(data.get("howToApply", [])),
            json.dumps(data.get("physicalEligibility", {})),
            json.dumps(data.get("importantLinks", [])),
            data.get("applyLink", ""),
            data.get("notificationLink", ""),
            data.get("officialWebsite", "")
        )
        
        cursor.execute(query, params)
        conn.commit()
        new_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        data["id"] = str(new_id)
        return jsonify(data), 201
    except Exception as e:
        return jsonify({"error": f"Failed inserting Job item: {str(e)}"}), 500

# =====================================================================
# API Endpoints: Admit Cards
# =====================================================================

@app.route("/api/admit-cards", methods=["GET"])
def get_admit_cards():
    """Fetch list of latest active Admit Cards"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM admit_cards ORDER BY id DESC")
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify([deserialize_admit(r) for r in rows])
    except Exception as e:
        return jsonify([])

@app.route("/api/admit-cards", methods=["POST"])
def create_admit_card():
    """Publish a new Admit Card notification"""
    data = request.json
    if not data or "title" not in data or "organization" not in data:
         return jsonify({"error": "Missing key details"}), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO admit_cards (title, organization, releaseDate, examDate, downloadLink, category)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (
            data.get("title"),
            data.get("organization"),
            data.get("releaseDate", "Today"),
            data.get("examDate", "Announced soon"),
            data.get("downloadLink", ""),
            data.get("category", "Others")
        ))
        conn.commit()
        new_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        data["id"] = str(new_id)
        return jsonify(data), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# =====================================================================
# API Endpoints: Results
# =====================================================================

@app.route("/api/results", methods=["GET"])
def get_results():
    """Fetch declared competitive exam results"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM results ORDER BY id DESC")
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify([deserialize_result(r) for r in rows])
    except Exception as e:
        return jsonify([])

@app.route("/api/results", methods=["POST"])
def create_result():
    """Publish a newly announced result"""
    data = request.json
    if not data or "title" not in data:
         return jsonify({"error": "Title required"}), 400
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO results (title, organization, declareDate, cutOffInfo, downloadResultLink, category)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (
            data.get("title"),
            data.get("organization", "N/A"),
            data.get("declareDate", "Today"),
            data.get("cutOffInfo", "As specified in official list"),
            data.get("downloadResultLink", ""),
            data.get("category", "Others")
        ))
        conn.commit()
        new_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        data["id"] = str(new_id)
        return jsonify(data), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# =====================================================================
# Database Seeder (Adds default documents if database is clean)
# =====================================================================

@app.route("/api/seed", methods=["POST"])
def seed_database():
    """Seed MySQL database tables with fresh Group D and other reference entries"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check counts
        cursor.execute("SELECT COUNT(*) FROM jobs")
        cnt_jobs = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) FROM admit_cards")
        cnt_admits = cursor.fetchone()[0]
        
        cursor.execute("SELECT COUNT(*) FROM results")
        cnt_results = cursor.fetchone()[0]
        
        seeded_jobs_count = 0
        seeded_admits_count = 0
        seeded_results_count = 0
        
        if cnt_jobs == 0:
            # Seed standard mock Careers including the detailed Group D alert
            sample_jobs = [
                # Job 1: RRB Group D (Detailed)
                (
                    "RRB Group D Recruitment 2025",
                    "Railway Recruitment Board (RRB)",
                    "railway",
                    "Railway",
                    "22-02-2025",
                    "Matriculation (Class 10th) / ITI Certification",
                    "Railway Recruitment Board has announced massive Group D vacancies including Pointsman, Track Maintainer, and Assistant roles across departments.",
                    "Indian Railways invites applications for CEN 2025 Group D recruitment. Total vacancies are 32,438. Eligibility is class 10th matriculation standard or ITI trade certificate.",
                    json.dumps({"appStart": "23-01-2025", "lastDateToApply": "22-02-2025", "feePaymentLastDate": "22-02-2025", "examDate": "Announced Soon", "admitCardRelease": "Available 10 days before exam"}),
                    json.dumps({"generalObcEws": "₹500/- (For general applicants)", "scStPh": "₹250/- (For reserved/exempt classes)", "allCategoryFemale": "₹250/- (For females)", "paymentMode": "Online credit/debit/UPI gateways"}),
                    json.dumps({"asOfDate": "01-01-2025", "minAge": "18 Years", "maxAge": "36 Years", "relaxationNote": "Age relaxation applies as per government rules"}),
                    json.dumps([
                        {"postName": "Pointsman-B", "totalPosts": "5058", "eligibility": "Class 10th or ITI"},
                        {"postName": "Track Maintainer Gr. IV", "totalPosts": "13187", "eligibility": "Class 10th or ITI"},
                        {"postName": "Assistant (C&W)", "totalPosts": "2587", "eligibility": "Class 10th or ITI"}
                    ]),
                    json.dumps([
                        "Read full official notification before applying.",
                        "Visit the regional RRB home pages.",
                        "Submit basic identity info and educational certificates.",
                        "Pay application fees online and print receipt."
                    ]),
                    json.dumps({
                        "maleLift": "Lift and carry 35 Kg for 100 meters in 2 minutes in 1 attempt. Run 1000m in 4m 15s.",
                        "femaleLift": "Lift and carry 20 Kg for 100 meters in 2 minutes in 1 attempt. Run 1000m in 5m 40s."
                    }),
                    json.dumps([
                        {"title": "Apply Online", "linkUrl": "https://rrbcdg.gov.in"},
                        {"title": "Download Notification", "linkUrl": "#download-rrb-notification"},
                        {"title": "conducting Website", "linkUrl": "https://rrbcdg.gov.in"}
                    ]),
                    "https://rrbcdg.gov.in",
                    "#download-rrb-notification",
                    "https://rrbcdg.gov.in"
                ),
                # Job 2: SSC CGL
                (
                    "SSC CGL 2026",
                    "Staff Selection Commission (SSC)",
                    "ssc",
                    "Staff Selection",
                    "Oct 15, 2026",
                    "Any Graduate",
                    "SSC Combined Graduate Level Exam 2026 for various ministry offices.",
                    "Staff Selection Commission (SSC) has released details of CGL 2026.",
                    json.dumps({"appStart": "Sep 10, 2026", "lastDateToApply": "Oct 15, 2026", "examDate": "Dec 2026"}),
                    json.dumps({"generalObcEws": "₹100/-", "scStPh": "₹0/-", "allCategoryFemale": "₹0/-"}),
                    json.dumps({"minAge": "18 Years", "maxAge": "32 Years"}),
                    json.dumps([{"postName": "Assistant Section Officer", "totalPosts": "1200", "eligibility": "Graduation"}]),
                    json.dumps(["Open ssc.gov.in", "Register profile", "Submit parameters"]),
                    json.dumps({}),
                    json.dumps([]),
                    "https://ssc.gov.in",
                    "#download-pdf",
                    "https://ssc.gov.in"
                )
            ]
            for job in sample_jobs:
                cursor.execute("""
                    INSERT INTO jobs (
                        title, conductingBody, category, categoryLabel, lastDate, qualification,
                        shortDesc, fullDesc, importantDates, applicationFee, ageLimit, vacancies,
                        howToApply, physicalEligibility, importantLinks, applyLink, notificationLink, officialWebsite
                    ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """, job)
            seeded_jobs_count = len(sample_jobs)
            
        if cnt_admits == 0:
            sample_admits = [
                ("SSC CGL 2026 Tier 1 Admit Card", "Staff Selection Commission (SSC)", "May 20, 2026", "Jun 05-15, 2026", "https://ssc.gov.in", "SSC"),
                ("SBI Clerk Main Exam Admit Card 2026", "State Bank of India (SBI)", "May 28, 2026", "Jun 10, 2026", "https://sbi.co.in", "Banking")
            ]
            for admit in sample_admits:
                cursor.execute("""
                    INSERT INTO admit_cards (title, organization, releaseDate, examDate, downloadLink, category)
                    VALUES (%s, %s, %s, %s, %s, %s)
                """, admit)
            seeded_admits_count = len(sample_admits)
            
        if cnt_results == 0:
            sample_results = [
                ("SSC GD Constable Written Result 2026", "Staff Selection Commission (SSC)", "May 25, 2026", "Gen: 122.5, OBC: 118", "https://ssc.gov.in", "SSC"),
                ("IBPS Clerk XII Selected List", "Institute of Banking Personnel Selection (IBPS)", "May 18, 2026", "Varying across state lines", "https://ibps.in", "Banking")
            ]
            for result in sample_results:
                cursor.execute("""
                    INSERT INTO results (title, organization, declareDate, cutOffInfo, downloadResultLink, category)
                    VALUES (%s, %s, %s, %s, %s, %s)
                """, result)
            seeded_results_count = len(sample_results)
            
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({
            "status": "Seeding complete!",
            "seededJobs": seeded_jobs_count,
            "seededAdmitCards": seeded_admits_count,
            "seededResults": seeded_results_count
        })
    except Exception as e:
        return jsonify({"error": f"Seeding failed: {str(e)}"}), 505

# =====================================================================
# API Endpoints: Subscriptions / Registrations
# =====================================================================

@app.route("/api/subscribe", methods=["POST"])
def register_subscription():
    """Register or update a user for real-time government job alerts"""
    data = request.json
    if not data or "name" not in data or "email" not in data:
        return jsonify({"error": "Name and email are required fields"}), 400
    
    name = data.get("name")
    email = data.get("email")
    academic_level = data.get("qualification", "Graduate")
    tuning = data.get("tuning", "Same Day Alerts Only")
    channels = ",".join(data.get("alertChannels", ["email"]))
    phone = data.get("phone", "")
    state = data.get("state", "")
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check if already exists, if so update details
        cursor.execute("SELECT id FROM subscriptions WHERE email = %s", (email,))
        row = cursor.fetchone()
        
        if row:
            cursor.execute("""
                UPDATE subscriptions 
                SET name = %s, academic_level = %s, tuning = %s, channels = %s, phone = %s, state = %s
                WHERE email = %s
            """, (name, academic_level, tuning, channels, phone, state, email))
            action = "updated"
        else:
            cursor.execute("""
                INSERT INTO subscriptions (name, email, academic_level, tuning, channels, phone, state)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
            """, (name, email, academic_level, tuning, channels, phone, state))
            action = "registered"
            
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({
            "status": "success",
            "action": action,
            "message": f"Successfully {action} real-time job alerts for {name} ({email})"
        }), 200
    except Exception as e:
        return jsonify({"error": f"Failed to subscribe: {str(e)}"}), 500

@app.route("/api/unsubscribe", methods=["POST"])
def stop_subscription():
    """Opt-out and stop receiving real-time job notifications"""
    data = request.json
    if not data or "email" not in data:
        return jsonify({"error": "Email is required to stop notifications"}), 400
        
    email = data.get("email")
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute("SELECT id, name FROM subscriptions WHERE email = %s", (email,))
        row = cursor.fetchone()
        
        if not row:
            cursor.close()
            conn.close()
            return jsonify({"error": f"No active subscription found for email: {email}"}), 404
            
        user_name = row[1]
        cursor.execute("DELETE FROM subscriptions WHERE email = %s", (email,))
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({
            "status": "success",
            "message": f"Notifications successfully stopped. Subscriptions removed for {user_name} ({email})"
        }), 200
    except Exception as e:
        return jsonify({"error": f"Failed to unsubscribe: {str(e)}"}), 500

@app.route("/api/subscriptions", methods=["GET"])
def get_subscriptions():
    """Retrieve all registered real-time alerts subscribers (Admin access)"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT id, name, email, academic_level, tuning, channels, phone, state, created_at FROM subscriptions ORDER BY id DESC")
        rows = cursor.fetchall()
        cursor.close()
        conn.close()
        
        subscribers = []
        for r in rows:
            subscribers.append({
                "id": str(r[0]),
                "name": r[1],
                "email": r[2],
                "qualification": r[3],
                "tuning": r[4],
                "channels": r[5].split(",") if r[5] else [],
                "phone": r[6],
                "state": r[7] or "",
                "created_at": r[8].isoformat() if r[8] else ""
            })
        return jsonify(subscribers)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Status / health-check API
@app.route("/api/health", methods=["GET"])
def health_check():
    """Assess active health status and MySQL connectivity metrics"""
    mysql_ok = True
    connection_error = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        cursor.fetchall()
        cursor.close()
        conn.close()
    except Exception as ex:
        mysql_ok = False
        connection_error = str(ex)
        
    return jsonify({
        "server": "online",
        "language": "Python (Flask)",
        "mysql": {
            "connected": mysql_ok,
            "databaseName": MYSQL_DATABASE,
            "error": connection_error
        }
    })

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=5000, debug=True)
