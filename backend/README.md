# Delta Sigma Careers - Python & MySQL Full-Stack Playbook

This directory contains a full-stack job notification portal consisting of a fast, production-ready Python backend leveraging Flask & MySQL, and a beautiful React + Tailwind CSS client dashboard.

---

## Technical Prerequisites

To compile and launch this Career Portal on your local system, ensure you have:
1. **Python 3.8+** installed on your computer.
2. **MySQL Server** installed (such as through **XAMPP**, **WAMP**, **laragon**, or standalone MySQL Community Server).
3. **Node.js 18+** & **npm** for running the Vite-powered React client.

---

## Step 1: Run your Database (MySQL)

### Option A: Quickest Setup using XAMPP (Highly Recommended for Beginners)
1. Download and install [XAMPP for your Operating System](https://www.apachefriends.org/index.html).
2. Open the **XAMPP Control Panel** on your computer.
3. Click the **Start** button next to **MySQL** (and optionally **Apache** if you'd like to use phpMyAdmin browser viewer).
4. Go to [http://localhost/phpmyadmin/](http://localhost/phpmyadmin/) in your browser.
5. Create a blank database named exactly: `delta_sigma_careers`. Our Python app will automatically create and build all necessary tables!

### Option B: MySQL Command Line / Terminal
1. Log into your mysql console (default has no password):
   ```bash
   mysql -u root -p
   ```
2. Run the SQL instruction to create your database:
   ```sql
   CREATE DATABASE IF NOT EXISTS delta_sigma_careers;
   ```

---

## Step 2: Set up and Run the Python Backend Server

1. Open your terminal/command prompt and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a pristine Python virtual environment (this keeps dependencies isolated):
   ```bash
   # On Windows
   python -m venv venv
   .\venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install the required libraries specified in `requirements.txt`:
   ```bash
   pip install -r requirements.txt
   ```
4. Configuration Environment variables (Optional — If your MySQL database username or password differs from defaults):
   * **Windows Console**: 
     ```cmd
     set MYSQL_HOST=localhost
     set MYSQL_USER=root
     set MYSQL_PASSWORD=your_mysql_password
     ```
   * **macOS/Linux Terminal**:
     ```bash
     export MYSQL_HOST="localhost"
     export MYSQL_USER="root"
     export MYSQL_PASSWORD="your_mysql_password"
     ```
5. Run your server entry file:
   ```bash
   python app.py
   ```
6. The Python microservice starts on `http://localhost:5000`. You can visit `http://localhost:5000/api/health` to confirm standard online statuses!

---

## Step 3: Run the React Frontend App Locally

1. Open a new terminal window / command prompt tab.
2. Navigate to the root directory where `package.json` is located.
3. Install the frontend packages:
   ```bash
   npm install
   ```
4. Run the development environment:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:3000` (or the local link printed in your terminal console) to interact with the fully finished application!

---

## Database Seeding

To populate your blanks tables instantly with standard realistic government exam alerts (UPSC, Banking, SSC, and the detailed **RRB Group D Recruitment 2025**):
* Head over to the **Developer Sandbox Admin Console** tab inside our portal.
* Click the **"Seed Real DB"** button to automatically run the insert pipeline!
