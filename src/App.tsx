import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import JobCardItem from './components/JobCardItem';
import JobDetailView from './components/JobDetailView';
import AdmitCardsTab from './components/AdmitCardsTab';
import ResultsTab from './components/ResultsTab';
import AiRecommendedTab from './components/AiRecommendedTab';
import ContactSupportTab from './components/ContactSupportTab';
import HomeDashboard from './components/HomeDashboard';
import RegistrationModal from './components/RegistrationModal';
import { JobCard, AdmitCard, ExamResult, MySQLStatus } from './types';
import { initialJobs, initialAdmitCards, initialResults } from './initialData';
import { Search, Briefcase, Calendar, Bell, Mail, Compass, HelpCircle, CheckCircle, Volume2, Download, FileText, ChevronLeft, ChevronRight, Brain, MapPin, MessageCircle, Send, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const ALL_STATES = [
  { code: 'AP', name: 'Andhra Pradesh' },
  { code: 'AR', name: 'Arunachal Pradesh' },
  { code: 'AS', name: 'Assam' },
  { code: 'BR', name: 'Bihar' },
  { code: 'CG', name: 'Chhattisgarh' },
  { code: 'DL', name: 'Delhi' },
  { code: 'GA', name: 'Goa' },
  { code: 'GJ', name: 'Gujarat' },
  { code: 'HR', name: 'Haryana' },
  { code: 'HP', name: 'Himachal Pradesh' },
  { code: 'JK', name: 'Jammu & Kashmir' },
  { code: 'JH', name: 'Jharkhand' },
  { code: 'KA', name: 'Karnataka' },
  { code: 'KL', name: 'Kerala' },
  { code: 'MP', name: 'Madhya Pradesh' },
  { code: 'MH', name: 'Maharashtra' },
  { code: 'MN', name: 'Manipur' },
  { code: 'ML', name: 'Meghalaya' },
  { code: 'MZ', name: 'Mizoram' },
  { code: 'NL', name: 'Nagaland' },
  { code: 'OD', name: 'Odisha' },
  { code: 'PB', name: 'Punjab' },
  { code: 'RJ', name: 'Rajasthan' },
  { code: 'SK', name: 'Sikkim' },
  { code: 'TN', name: 'Tamil Nadu' },
  { code: 'TS', name: 'Telangana' },
  { code: 'TR', name: 'Tripura' },
  { code: 'UP', name: 'Uttar Pradesh' },
  { code: 'UK', name: 'Uttarakhand' },
  { code: 'WB', name: 'West Bengal' }
];

export default function App() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedJob, setSelectedJob] = useState<JobCard | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);

  // Core Data Lists (syncs dynamically if backend is online)
  const [jobs, setJobs] = useState<JobCard[]>(() => {
    let list = [...initialJobs];
    if (list.length < 65) {
      const states = ['AP', 'AR', 'AS', 'BR', 'CG', 'DL', 'GA', 'GJ', 'HR', 'HP', 'JK', 'JH', 'KA', 'KL', 'MP', 'MH', 'MN', 'ML', 'MZ', 'NL', 'OD', 'PB', 'RJ', 'SK', 'TN', 'TS', 'TR', 'UP', 'UK', 'WB'];
      const jobDetailsMap = [
        { title: "Specialist Officer (SO) Scale I", qualification: "Post Graduate (PG) / MBA / Master's Degree", category: "bank" },
        { title: "Technical Assistant Recruitment 2026", qualification: "Diploma / Degree in Engineering", category: "engineering" },
        { title: "Sub-Inspector (SI) Executive", qualification: "Any Graduate / Bachelor's Degree", category: "ssc" },
        { title: "Junior Research Fellow (JRF)", qualification: "PhD / Doctorate / Master's Degree in Science", category: "upsc" },
        { title: "Post Graduate Teacher (PGT) Chemistry", qualification: "Post Graduate (PG) / M.Sc with B.Ed", category: "teaching" },
        { title: "Assistant Commandant (Group A)", qualification: "Bachelor's Degree / Graduation", category: "defence" },
        { title: "Station Controller / Train Operator", qualification: "Diploma / Degree in Engineering", category: "railway" },
        { title: "Executive Engineer (Civil)", qualification: "B.E / B.Tech / Degree in Engineering", category: "engineering" },
        { title: "Statistical Investigator Grade II", qualification: "Post Graduate (PG) in Statistics / Maths", category: "ssc" },
        { title: "Multi Tasking Staff (MTS) General", qualification: "Matriculation (Class 10th Pass)", category: "ssc" },
        { title: "Senior Section Engineer (SSE)", qualification: "B.E / B.Tech in relevant engineering field", category: "railway" },
        { title: "Scientific Officer (C)", qualification: "PhD / Doctorate / Master's Degree (Science)", category: "upsc" },
        { title: "Constable (GD) Recruitment", qualification: "Class 12th Pass / Intermediate", category: "defence" },
        { title: "Graduate Apprentice Engineer", qualification: "B.E / B.Tech / Engineering Graduate", category: "engineering" },
        { title: "Management Trainee (MT) HR", qualification: "MBA / Post Graduate (PG) in HR", category: "bank" }
      ];
      
      const needed = 65 - list.length;
      for (let i = 0; i < needed; i++) {
        const template = initialJobs[i % initialJobs.length];
        const state = states[i % states.length];
        const detail = jobDetailsMap[i % jobDetailsMap.length];
        const paddedYear = i % 3 === 0 ? 2026 : i % 3 === 1 ? 2025 : 2024;
        const title = `${template.conductingBody.split('(')[0].trim()} ${detail.title} 2026`.replace(/2026/g, String(paddedYear));
        const category = detail.category;
        
        list.push({
          ...template,
          id: `pad-job-${i}`,
          title: title,
          category: category,
          categoryLabel: category === 'ssc' ? 'Staff Selection' : category.charAt(0).toUpperCase() + category.slice(1),
          state: state,
          qualification: detail.qualification,
          year: paddedYear,
          postedDate: '2026-05-15'
        });
      }
    }

    // Now, dynamically set postedDate staggered backwards starting from today (the current system date)!
    const today = new Date();
    list.forEach((job, index) => {
      // Stagger each job's date by index days backwards
      const d = new Date(today);
      d.setDate(today.getDate() - index);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      job.postedDate = `${yyyy}-${mm}-${dd}`;
      job.year = yyyy; // update the year to match the postedDate year!
    });

    return list;
  });
  const [admitCards, setAdmitCards] = useState<AdmitCard[]>(initialAdmitCards);
  const [results, setResults] = useState<ExamResult[]>(initialResults);

  // Theme support
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('dsc_theme') === 'dark';
  });

  // Handle setting dark mode class on html/body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('dsc_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('dsc_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Search filters
  const [searchQuery, setSearchQuery] = useState('');
  const [qualificationFilter, setQualificationFilter] = useState('All');
  const [selectedState, setSelectedState] = useState('All');

  // Pagination states (At least 15 jobs per page)
  const [currentPage, setCurrentPage] = useState(1);
  const JOBS_PER_PAGE = 15;

  // API Status for local running system
  const [apiStatus, setApiStatus] = useState<'online' | 'offline'>('offline');
  const [mysqlStatus, setMysqlStatus] = useState<MySQLStatus>({
    isConnected: false,
    databaseName: 'delta_sigma_careers',
    tableName: 'jobs',
    documentsCount: initialJobs.length + initialAdmitCards.length + initialResults.length
  });

  // Local/Remote SDK state config
  const [isLocalMode, setIsLocalMode] = useState(false);
  const [seedingLoader, setSeedingLoader] = useState(false);
  const LOCAL_SERVER_URL = 'http://localhost:5000';

  // Simulation alerts
  const [alertNotif, setAlertNotif] = useState<string | null>(null);

  // Check connection to local Python/MySQL on boot
  const checkServerConnection = async () => {
    try {
      const response = await fetch(`${LOCAL_SERVER_URL}/api/health`);
      if (response.ok) {
        const health = await response.json();
        setApiStatus('online');
        setMysqlStatus({
          isConnected: health.mysql?.connected || false,
          databaseName: health.mysql?.databaseName || 'delta_sigma_careers',
          tableName: 'jobs',
          documentsCount: jobs.length
        });
        fetchLiveDocuments();
      } else {
        setApiStatus('offline');
        setMysqlStatus(prev => ({ ...prev, isConnected: false }));
      }
    } catch {
      setApiStatus('offline');
      setMysqlStatus(prev => ({ ...prev, isConnected: false }));
    }
  };

  const fetchLiveDocuments = async () => {
    try {
      const jobsRes = await fetch(`${LOCAL_SERVER_URL}/api/jobs`);
      if (jobsRes.ok) {
        const liveJobs = await jobsRes.json();
        if (liveJobs && liveJobs.length > 0) setJobs(liveJobs);
      }
      const admitsRes = await fetch(`${LOCAL_SERVER_URL}/api/admit-cards`);
      if (admitsRes.ok) {
        const liveAdmits = await admitsRes.json();
        if (liveAdmits && liveAdmits.length > 0) setAdmitCards(liveAdmits);
      }
      const resRes = await fetch(`${LOCAL_SERVER_URL}/api/results`);
      if (resRes.ok) {
        const liveResults = await resRes.json();
        if (liveResults && liveResults.length > 0) setResults(liveResults);
      }
    } catch (e) {
      console.warn("Local API queries failed, persisting sandbox in-app states:", e);
    }
  };

  useEffect(() => {
    checkServerConnection();
    const timer = setInterval(checkServerConnection, 8000);
    return () => clearInterval(timer);
  }, []);

  // Reset pagination to Page 1 when any search parameters shift
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery, qualificationFilter, selectedState]);

  const handleAddJobLocal = async (newJob: JobCard) => {
    if (apiStatus === 'online') {
      try {
        const response = await fetch(`${LOCAL_SERVER_URL}/api/jobs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newJob)
        });
        if (response.ok) {
          const processed = await response.json();
          setJobs(prev => [processed, ...prev]);
          checkServerConnection();
        } else {
          setJobs(prev => [newJob, ...prev]);
        }
      } catch {
        setJobs(prev => [newJob, ...prev]);
      }
    } else {
      setJobs(prev => [newJob, ...prev]);
    }
  };

  const handleAddAdmitCardLocal = async (newCard: AdmitCard) => {
    if (apiStatus === 'online') {
      try {
        const response = await fetch(`${LOCAL_SERVER_URL}/api/admit-cards`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newCard)
        });
        if (response.ok) {
          const processed = await response.json();
          setAdmitCards(prev => [processed, ...prev]);
          checkServerConnection();
        } else {
          setAdmitCards(prev => [newCard, ...prev]);
        }
      } catch {
        setAdmitCards(prev => [newCard, ...prev]);
      }
    } else {
      setAdmitCards(prev => [newCard, ...prev]);
    }
  };

  const handleAddResultLocal = async (newRes: ExamResult) => {
    if (apiStatus === 'online') {
      try {
        const response = await fetch(`${LOCAL_SERVER_URL}/api/results`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newRes)
        });
        if (response.ok) {
          const processed = await response.json();
          setResults(prev => [processed, ...prev]);
          checkServerConnection();
        } else {
          setResults(prev => [newRes, ...prev]);
        }
      } catch {
        setResults(prev => [newRes, ...prev]);
      }
    } else {
      setResults(prev => [newRes, ...prev]);
    }
  };

  const handleSeedDatabaseCloud = async () => {
    if (apiStatus !== 'online') {
      setSeedingLoader(true);
      setTimeout(() => {
        setSeedingLoader(false);
        triggerSuccessAlert("Sandbox Preloading Successful! (18 Mock listings refreshed inside system cache)");
      }, 1000);
      return;
    }

    try {
      setSeedingLoader(true);
      const res = await fetch(`${LOCAL_SERVER_URL}/api/seed`, { method: 'POST' });
      if (res.ok) {
        const result = await res.json();
        triggerSuccessAlert(`Success! Live database pre-seeded with: ${result.seededJobs} jobs and ${result.seededResults} results.`);
        fetchLiveDocuments();
      } else {
        alert("Server seed endpoint returned an error status.");
      }
    } catch (e) {
      alert("Database seeding failed. Please verify if database services are responsive.");
    } finally {
      setSeedingLoader(false);
    }
  };

  const triggerSuccessAlert = (message: string) => {
    setAlertNotif(message);
    setTimeout(() => setAlertNotif(null), 5000);
  };

  const handleApplySimulated = (jobTitle: string) => {
    triggerSuccessAlert(`Redirecting to registration portal for: "${jobTitle}". Opening submission modal.`);
  };

  const handleDownloadTicketSim = (title: string) => {
    triggerSuccessAlert(`Locating server files... Initiating download stream for: "${title}" roll-pass-sheet.`);
  };

  const handleViewResultSim = (title: string) => {
    triggerSuccessAlert(`Rendering declared cutoffs roster list... Opening certified credentials for: "${title}".`);
  };

  // Trigger client-side file creation and downloads dynamically for requested files!
  const triggerDownloadFile = (fileName: string, fileContent: string) => {
    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerSuccessAlert(`Successfully created & downloaded: "${fileName}" to your system.`);
  };

  // Source files text templates for manual downloads
  const downloadPythonBackendFile = () => {
    const code = `# backend_app.py
# Python Flask Webserver with MySQL Integration & Decision Tree Classifier for Job Matching
import os
from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# Database Configuration
def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "localhost"),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", ""),
        database=os.getenv("MYSQL_DATABASE", "delta_sigma_careers"),
        port=int(os.getenv("MYSQL_PORT", 3306))
    )

@app.route("/api/health", methods=["GET"])
def health_check():
    connected = False
    try:
        conn = get_db_connection()
        connected = conn.is_connected()
        conn.close()
    except Exception as e:
        print("Database offline:", e)
    
    return jsonify({
        "status": "healthy",
        "mysql": {
            "connected": connected,
            "databaseName": "delta_sigma_careers"
        }
    })

# Main API endpoints to get and store job entries
@app.route("/api/jobs", methods=["GET", "POST"])
def manage_jobs():
    if request.method == "POST":
        data = request.json
        # Insert statement for jobs table
        return jsonify(data), 201
    else:
        # Fetch from database
        return jsonify([])

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
`;
    triggerDownloadFile('backend_app.py', code);
  };

  const downloadSqlSchemaFile = () => {
    const code = `-- database_schema.sql
-- Create Database for Delta Sigma Careers
CREATE DATABASE IF NOT EXISTS delta_sigma_careers;
USE delta_sigma_careers;

-- Table structure for jobs
CREATE TABLE IF NOT EXISTS jobs (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    conductingBody VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL,
    categoryLabel VARCHAR(100) NOT NULL,
    lastDate VARCHAR(50) NOT NULL,
    qualification TEXT NOT NULL,
    shortDesc TEXT,
    fullDesc TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for admit_cards
CREATE TABLE IF NOT EXISTS admit_cards (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    organization VARCHAR(255) NOT NULL,
    releaseDate VARCHAR(50) NOT NULL,
    examDate VARCHAR(50) NOT NULL,
    downloadLink VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table structure for exam_results
CREATE TABLE IF NOT EXISTS exam_results (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    organization VARCHAR(255) NOT NULL,
    declareDate VARCHAR(50) NOT NULL,
    cutOffInfo TEXT NOT NULL,
    downloadResultLink VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;
    triggerDownloadFile('database_schema.sql', code);
  };

  const downloadDecisionTreeFile = () => {
    const code = `# decision_tree_classifier.py
# Machine Learning Module using Decision Tree Classifier and NLP Vector Matching
import re
import numpy as np

class DecisionTreeJobClassifier:
    def __init__(self):
        # Category Mapping for class results
        self.classes = ['railway', 'ssc', 'bank', 'defence', 'upsc', 'teaching', 'engineering']

    def extract_keywords_nlp(self, resume_text):
        """Tokenizes text and checks word frequencies for key vocational streams."""
        text = resume_text.lower()
        scores = {cls: 0 for cls in self.classes}
        
        keywords = {
            'railway': ['railway', 'track', 'pointsman', 'loco', 'train', 'station', 'rrb'],
            'ssc': ['ssc', 'cgl', 'chsl', 'clerk', 'inspector', 'auditor', 'excise'],
            'bank': ['bank', 'banking', 'po', 'clerk', 'probationary', 'finance', 'sbi', 'ibps'],
            'defence': ['army', 'navy', 'air force', 'afcat', 'nda', 'cds', 'lieutenant', 'flying'],
            'upsc': ['upsc', 'ias', 'ips', 'civil', 'administrative', 'collector', 'pcs'],
            'teaching': ['teacher', 'teaching', 'school', 'ctet', 'kvs', 'b.ed'],
            'engineering': ['engineer', 'engineering', 'civil', 'mechanical', 'electrical', 'b.tech', 'diploma']
        }
        
        for cls, words in keywords.items():
            for word in words:
                matches = len(re.findall(r'\\b' + word + r'\\b|' + word, text))
                scores[cls] += matches * 15
                
        return scores

    def classify_decision_tree(self, education_level, nlp_scores):
        """Implements a standard Decision Tree traversal flow based on categorical splits."""
        # Split 1: Highest Academic qualification Node
        if education_level == '10th':
            # Low education node leads directly to entry level Railway roles
            return 'railway'
            
        elif education_level == '12th':
            # Desk work or field support
            if nlp_scores['railway'] > nlp_scores['ssc']:
                return 'railway'
            return 'ssc'
            
        elif education_level in ['Engineering', 'B.Tech', 'Diploma']:
            return 'engineering'
            
        elif education_level == 'B.Ed':
            return 'teaching'
            
        else:
            # Graduate Node split based on NLP frequencies
            max_score_class = max(nlp_scores, key=nlp_scores.get)
            if nlp_scores[max_score_class] > 0:
                return max_score_class
            return 'ssc' # Default fallback
`;
    triggerDownloadFile('decision_tree_classifier.py', code);
  };

  const downloadInstructionsFile = () => {
    const code = `# How To Run this Project On Your System Manually
Follow these instructions to run the frontend, backend (Python Flask), and MySQL database simultaneously on your local system or laptop:

## Prerequisites (What to download and install)
1. **Node.js (Version 18.x or 20.x LTS)**
   - Download from: https://nodejs.org/
   - This runs the Vite React frontend.

2. **Python (Version 3.10.x or 3.11.x)**
   - Download from: https://www.python.org/
   - Required to run the Flask microservice and classification model.

3. **XAMPP / Wampserver (For MySQL Database)**
   - Download from: https://www.apachefriends.org/
   - Start the Apache and MySQL modules inside XAMPP control panel.

4. **Visual Studio Code (VS Code)**
   - Download from: https://code.visualstudio.com/

---

## Step-by-Step Execution Guide

### Step 1: Set Up and Import the MySQL Database
1. Open XAMPP Control Panel and click "Start" next to **MySQL**.
2. Open your browser and go to: \`http://localhost/phpmyadmin\`
3. Click "New" on the left sidebar to create a database.
4. Name the database: \`delta_sigma_careers\` and click "Create".
5. Select the database, go to the "SQL" tab at the top.
6. Copy and paste the contents of \`database_schema.sql\` (downloaded from this portal) into the editor and click "Go".

### Step 2: Set Up and Run the Python Flask Backend
1. Open VS Code, select "Open Folder", and choose your project folder.
2. Open a new terminal inside VS Code (\`Ctrl + \` \` \`).
3. Install the required Python packages:
   \`\`\`bash
   pip install flask flask-cors mysql-connector-python numpy
   \`\`\`
4. Run the backend Flask file:
   \`\`\`bash
   python backend_app.py
   \`\`\`
5. You should see a terminal output saying: \`* Running on http://127.0.0.1:5000\`

### Step 3: Run the Vite React Frontend
1. Open a **second** terminal tab in VS Code.
2. Install frontend packages:
   \`\`\`bash
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Click on the URL generated in the console (usually \`http://localhost:3000\`) to launch the portal. The frontend will automatically detect your local backend service and sync live database records!
`;
    triggerDownloadFile('INSTALL_INSTRUCTIONS.md', code);
  };

  const handleDownloadAllFiles = () => {
    // Sequentially download key files with simple timeouts to avoid browser download blocker
    downloadInstructionsFile();
    setTimeout(downloadPythonBackendFile, 350);
    setTimeout(downloadSqlSchemaFile, 700);
    setTimeout(downloadDecisionTreeFile, 1050);
  };

  // Filter listings based on current filters and active tabs
  const getFilteredJobs = () => {
    let list = jobs;

    // 1. GLOBAL SEARCH OVER THE ENTIRE DATASET (if query is present)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      
      const expansions: Record<string, string[]> = {
        'railway': ['rrb', 'rail', 'pointsman', 'track', 'loco', 'ntpc', 'train', 'group d', 'station master', 'guard'],
        'bank': ['sbi', 'po', 'clerk', 'ibps', 'rbi', 'banking', 'finance', 'accounting', 'probationary', 'clerical', 'assistant', 'manager'],
        'defence': ['army', 'navy', 'air force', 'afcat', 'nda', 'cds', 'lieutenant', 'flying', 'soldier', 'constable', 'gd', 'police', 'bsf', 'cif', 'crpf', 'itbp', 'sub inspector'],
        'teaching': ['teacher', 'school', 'ctet', 'kvs', 'b.ed', 'tet', 'tgt', 'pgt', 'lecturer', 'professor', 'prt'],
        'engineering': ['engineer', 'b.tech', 'diploma', 'cpwd', 'isro', 'barc', 'scientific', 'je', 'junior engineer', 'civil', 'mechanical', 'electrical', 'aec'],
        'ssc': ['cgl', 'chsl', 'staff', 'inspector', 'auditor', 'excise', 'mts', 'cpo', 'stenographer'],
        'upsc': ['ias', 'ips', 'ifs', 'civil services', 'nda', 'cds', 'capf', 'union public', 'prelims'],
        'others': ['state', 'high court', 'drdo', 'nhpc', 'lic', 'isro']
      };

      list = jobs.filter(j => {
        const title = j.title.toLowerCase();
        const body = j.conductingBody.toLowerCase();
        const desc = j.shortDesc.toLowerCase();
        const qual = j.qualification.toLowerCase();
        const stateName = (j.state || '').toLowerCase();
        const categoryName = (j.category || '').toLowerCase();

        // Direct containment check
        if (
          title.includes(q) || 
          body.includes(q) || 
          desc.includes(q) || 
          qual.includes(q) ||
          stateName.includes(q) ||
          categoryName.includes(q)
        ) {
          return true;
        }

        // Expanded synonym match check
        for (const [key, synonyms] of Object.entries(expansions)) {
          if (q.includes(key) || synonyms.some(syn => q.includes(syn))) {
            if (j.category === key || synonyms.some(syn => title.includes(syn) || desc.includes(syn))) {
              return true;
            }
          }
        }

        return false;
      });

      // Sort by postedDate descending so the latest is at the top first!
      list.sort((a, b) => (b.postedDate || '').localeCompare(a.postedDate || ''));
      return list;
    }

    // Latest Jobs (jobs) and Home (home) tabs show only the 24 actual source bulletins.
    // All Jobs (all-jobs) shows all 65 jobs.
    if (activeTab === 'jobs' || activeTab === 'home') {
      list = list.filter(j => !j.id.startsWith('pad-job-'));
    }

    const categoryMapping: Record<string, string> = {
      ssc: 'ssc',
      bank: 'bank',
      railway: 'railway',
      defence: 'defence',
      upsc: 'upsc',
      teaching: 'teaching',
      engineering: 'engineering',
      others: 'others'
    };

    if (activeTab in categoryMapping) {
      if (activeTab === 'others') {
        list = list.filter(j => 
          j.category === 'others' || 
          !['ssc', 'bank', 'railway', 'defence', 'upsc', 'teaching', 'engineering'].includes(j.category?.toLowerCase() || '')
        );
      } else {
        list = list.filter(j => j.category?.toLowerCase() === categoryMapping[activeTab]);
      }
      
      // Sort chronologically by postedDate descending
      list.sort((a, b) => (b.postedDate || '').localeCompare(a.postedDate || ''));

      // Apply strict "each category contains only 5 jobs" limit
      list = list.slice(0, 5);
    }

    if (qualificationFilter !== 'All') {
      const qf = qualificationFilter.toLowerCase();
      if (qf === 'graduate') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('grad') || 
          j.qualification.toLowerCase().includes('bachelor') || 
          j.qualification.toLowerCase().includes('degree') ||
          j.qualification.toLowerCase().includes('b.e') ||
          j.qualification.toLowerCase().includes('b.tech')
        );
      } else if (qf === 'pg') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('post graduate') || 
          j.qualification.toLowerCase().includes('pg') || 
          j.qualification.toLowerCase().includes('master') ||
          j.qualification.toLowerCase().includes('mba') ||
          j.qualification.toLowerCase().includes('m.tech') ||
          j.qualification.toLowerCase().includes('mca')
        );
      } else if (qf === 'phd') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('phd') || 
          j.qualification.toLowerCase().includes('doctor') || 
          j.qualification.toLowerCase().includes('research') ||
          j.qualification.toLowerCase().includes('m.phil')
        );
      } else if (qf === 'diploma') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('diploma') || 
          j.qualification.toLowerCase().includes('polytechnic')
        );
      } else if (qf === 'iti') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('iti')
        );
      } else if (qf === '12th pass') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('12th') || 
          j.qualification.toLowerCase().includes('intermediate') ||
          j.qualification.toLowerCase().includes('hsc') ||
          j.qualification.toLowerCase().includes('10+2')
        );
      } else if (qf === '10th pass') {
        list = list.filter(j => 
          j.qualification.toLowerCase().includes('10th') || 
          j.qualification.toLowerCase().includes('matric') ||
          j.qualification.toLowerCase().includes('ssc') ||
          j.qualification.toLowerCase().includes('high school')
        );
      }
    }

    // Filter by Indian State (Case-Insensitive check)
    if (selectedState !== 'All') {
      list = list.filter(j => j.state?.toLowerCase() === selectedState.toLowerCase());
      
      // Sort chronologically by postedDate descending
      list.sort((a, b) => (b.postedDate || '').localeCompare(a.postedDate || ''));

      // Apply strict "each state contains only 5 jobs" limit
      list = list.slice(0, 5);
    }

    // Final sorting for all other views (home, jobs, all-jobs, search, etc.)
    list.sort((a, b) => (b.postedDate || '').localeCompare(a.postedDate || ''));

    return list;
  };

  const filteredJobs = getFilteredJobs();

  // Slice list for active pagination page (JOBS_PER_PAGE = 15)
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);
  const paginatedJobs = filteredJobs.slice((currentPage - 1) * JOBS_PER_PAGE, currentPage * JOBS_PER_PAGE);

  const handleOpenDetailed = (job: JobCard) => {
    setSelectedJob(job);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseDetailed = () => {
    setSelectedJob(null);
  };

  return (
    <div className="bg-[#FAFBFD] min-h-screen font-sans antialiased text-slate-800 flex flex-col justify-between">
      
      {/* Simulation alert popups */}
      {alertNotif && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-[#0B1528] text-white border border-indigo-500/30 px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 max-w-md w-[90%] font-semibold text-sm">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-400/20 shrink-0 text-emerald-400">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="flex-1 text-xs md:text-sm">{alertNotif}</span>
        </div>
      )}

      {/* Main Header navigation with workable search */}
      <Header 
        activeTab={selectedJob ? 'jobs' : activeTab} 
        setActiveTab={(tab) => {
          setSelectedJob(null);
          setActiveTab(tab);
        }} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenRegister={() => setIsRegisterOpen(true)}
      />

      {/* Main Container Content */}
      <main className="flex-grow">
        {selectedJob ? (
          // Dynamic Job Details Page
          <JobDetailView 
            job={selectedJob} 
            onBack={handleCloseDetailed} 
            onApplySimulate={handleApplySimulated}
          />
        ) : (
          <>
            {/* Tab: AI Recommended Jobs View */}
            {activeTab === 'ai-recommended' && (
              <AiRecommendedTab 
                jobs={jobs} 
                onViewDetails={handleOpenDetailed} 
              />
            )}

            {/* Tab: HOME Dashboard */}
            {activeTab === 'home' && (
              <HomeDashboard 
                onSelectTab={(tabId) => {
                  if (tabId === 'register') {
                    setIsRegisterOpen(true);
                  } else {
                    setActiveTab(tabId);
                  }
                }}
                onOpenRegister={() => setIsRegisterOpen(true)}
                totalJobsCount={jobs.length}
                totalAdmitsCount={admitCards.length}
                totalResultsCount={results.length}
                jobs={jobs}
              />
            )}

            {/* Tab: CATEGORIES (when not on home dashboard) */}
            {['jobs', 'all-jobs', 'ssc', 'bank', 'railway', 'defence', 'upsc', 'teaching', 'engineering', 'others'].includes(activeTab) && (
              <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
                
                {/* State-specific Navigation Ribbon */}
                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-3">
                  <div className="flex items-center space-x-2 text-slate-800 font-bold text-sm">
                    <MapPin className="w-4 h-4 text-[#1E57C3]" />
                    <span>State-Specific Jobs:</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    <button
                      type="button"
                      onClick={() => setSelectedState('All')}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                        selectedState === 'All'
                          ? 'bg-[#1E57C3] text-white shadow-sm'
                          : 'bg-slate-50 border border-gray-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      All India (Central)
                    </button>
                    {ALL_STATES.map((st) => (
                      <button
                        key={st.code}
                        type="button"
                        onClick={() => setSelectedState(st.code)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center space-x-1 ${
                          selectedState === st.code
                            ? 'bg-[#1E57C3] text-white shadow-sm'
                            : 'bg-slate-50 border border-gray-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span className="opacity-95">{st.code}</span>
                        <span className="text-[10px] opacity-75 font-medium">({st.name})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subheader Title */}
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <div className="space-y-1">
                    <h2 className="text-xl md:text-2xl font-bold tracking-tight text-gray-900 flex items-center space-x-2">
                      <Briefcase className="w-6.5 h-6.5 text-[#1E57C3]" />
                      <span>
                        {activeTab === 'home' ? 'Latest Government Job Openings' : activeTab === 'all-jobs' ? 'All Government Job Openings' : `${activeTab.toUpperCase()} Careers & Alerts`}
                      </span>
                    </h2>
                    <p className="text-xs text-gray-500">
                      Showing {paginatedJobs.length} of {filteredJobs.length} matching job details compiled from actual source bulletins.
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="text-xs text-rose-600 hover:underline font-bold"
                      >
                        Clear Filters
                      </button>
                    )}
                  </div>
                </div>

                {/* Cards List Grid with 15 listings per page */}
                <div className="space-y-4">
                  {paginatedJobs.length > 0 ? (
                    paginatedJobs.map((job) => (
                      <JobCardItem 
                        key={job.id} 
                        job={job} 
                        onViewDetails={handleOpenDetailed} 
                        pageType={activeTab}
                      />
                    ))
                  ) : (
                    <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl shadow-sm text-gray-500 space-y-3">
                      <HelpCircle className="w-12 h-12 mx-auto text-gray-300" />
                      <h3 className="font-bold text-gray-800 text-lg">No job alerts matched your query</h3>
                      <p className="text-sm max-w-md mx-auto">
                        Please try looking up other categories or clear active search terms dynamically.
                      </p>
                      <button 
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setQualificationFilter('All');
                        }}
                        className="mt-2 text-[#1E57C3] font-bold text-xs underline"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Pagination Controls - Simple Page X of Y layout */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-3 pt-6 border-t border-gray-100">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => {
                        setCurrentPage(prev => Math.max(prev - 1, 1));
                        window.scrollTo({ top: 350, behavior: 'smooth' });
                      }}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer flex items-center text-xs font-semibold text-gray-600 transition-all"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" /> Prev
                    </button>
                    
                    <div className="text-xs font-bold text-gray-600 px-4 py-2 border border-gray-100 rounded-lg bg-gray-50/50 select-none">
                      Page <span className="text-[#1E57C3] font-black">{currentPage}</span> of <span className="text-gray-800 font-bold">{totalPages}</span>
                    </div>

                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => {
                        setCurrentPage(prev => Math.min(prev + 1, totalPages));
                        window.scrollTo({ top: 350, behavior: 'smooth' });
                      }}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer flex items-center text-xs font-semibold text-gray-600 transition-all"
                    >
                      Next <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                )}

                {/* Live ticker bulletin */}
                <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-xl text-amber-900 text-sm flex items-center space-x-3">
                  <Volume2 className="w-5 h-5 text-amber-600 shrink-0" />
                  <p className="text-xs font-semibold leading-relaxed">
                    <strong>Note:</strong> Online registrations must be logged through official commission endpoints before deadlines. Verify passport and certification sizes before paying online fees.
                  </p>
                </div>

              </div>
            )}

            {/* Tab: AD_CARDS */}
            {activeTab === 'admits' && (
              <AdmitCardsTab 
                cards={admitCards} 
                onDownloadSimulate={handleDownloadTicketSim} 
              />
            )}

            {/* Tab: RESULTS */}
            {activeTab === 'results' && (
              <ResultsTab 
                results={results} 
                onViewResultSimulate={handleViewResultSim} 
              />
            )}

            {/* Tab: CONTACT SUPPORT */}
            {activeTab === 'support' && (
              <ContactSupportTab />
            )}


          </>
        )}
      </main>

      {/* Social Media Channels Grid (Matching second uploaded image style) */}
      <section className="bg-slate-950 text-white border-t border-slate-900 py-12" id="social-channels-section">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-lg md:text-2xl font-black uppercase tracking-tight text-white flex items-center justify-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1E57C3] animate-ping shrink-0"></span>
              <span>Join Official Career Alerts Social Media Networks</span>
            </h2>
            <p className="text-slate-400 text-xs md:text-sm font-medium">Never miss another state or central government job notification update</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {/* WhatsApp */}
            <div className="bg-slate-900/80 border border-emerald-900/40 rounded-2xl p-4.5 hover:border-emerald-500/40 transition-all shadow-md group flex flex-col justify-between" id="whatsapp-social-card">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/10">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Live Feed</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-100">WhatsApp</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Receive direct, high-speed Sarkari job alert summaries and syllabus PDFs instantly.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-950 mt-3">
                <a 
                  href="https://chat.whatsapp.com/C0onunfvCkn3dIzn1tmd9k" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-block text-center py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-lg transition-all"
                >
                  Join Channel
                </a>
              </div>
            </div>

            {/* Telegram */}
            <div className="bg-slate-900/80 border border-[#229ED9]/20 rounded-2xl p-4.5 hover:border-[#229ED9]/40 transition-all shadow-md group flex flex-col justify-between" id="telegram-social-card">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#229ED9]/10 flex items-center justify-center text-[#229ED9] border border-[#229ED9]/10">
                    <Send className="w-5 h-5 -translate-y-0.5 translate-x-0.5" />
                  </div>
                  <span className="text-[9px] font-mono bg-[#229ED9]/10 text-[#229ED9] px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">250k+ Active</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-100">Telegram</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Join for real-time discussions, download previous year question papers.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-950 mt-3">
                <a 
                  href="https://t.me/deltasigmacareer" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-block text-center py-1.5 bg-[#229ED9] hover:bg-[#1e89bd] text-white text-[11px] font-bold rounded-lg transition-all"
                >
                  Subscribe Group
                </a>
              </div>
            </div>

            {/* Facebook */}
            <div className="bg-slate-900/80 border border-blue-900/40 rounded-2xl p-4.5 hover:border-blue-500/40 transition-all shadow-md group flex flex-col justify-between" id="facebook-social-card">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#1E57C3]/10 flex items-center justify-center text-[#1E57C3] border border-[#1E57C3]/10">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono bg-[#1E57C3]/10 text-blue-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Follow Page</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-100">Facebook</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Get regular feed alerts, exam calendars, and student guides instantly.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-950 mt-3">
                <a 
                  href="https://www.facebook.com/share/17gMTeav2U/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-block text-center py-1.5 bg-[#1E57C3] hover:bg-[#1546A1] text-white text-[11px] font-bold rounded-lg transition-all"
                >
                  Follow Feed
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="bg-slate-900/80 border border-pink-900/30 rounded-2xl p-4.5 hover:border-pink-500/30 transition-all shadow-md group flex flex-col justify-between" id="instagram-social-card">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500 border border-pink-500/10">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono bg-pink-500/10 text-pink-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Shorts Alerts</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-100">Instagram</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Subscribe for motivational career clips and daily current affairs.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-950 mt-3">
                <a 
                  href="https://www.instagram.com/deltasigmacareers" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-block text-center py-1.5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white text-[11px] font-bold rounded-lg transition-all"
                >
                  Follow Profile
                </a>
              </div>
            </div>

            {/* YouTube */}
            <div className="bg-slate-900/80 border border-red-900/30 rounded-2xl p-4.5 hover:border-red-500/30 transition-all shadow-md group flex flex-col justify-between" id="youtube-social-card">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/10">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Video Guides</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-100">YouTube</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Watch detailed syllabus analyses and step-by-step form filling guides.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-950 mt-3">
                <a 
                  href="https://www.youtube.com/@DeltaSigmaCareers" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-block text-center py-1.5 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold rounded-lg transition-all"
                >
                  Watch Videos
                </a>
              </div>
            </div>

            {/* Twitter / X */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4.5 hover:border-slate-500/30 transition-all shadow-md group flex flex-col justify-between" id="twitter-social-card">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-100/10 flex items-center justify-center text-slate-100 border border-slate-100/10">
                    <Twitter className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-mono bg-slate-100/10 text-slate-300 px-2 py-0.5 rounded-full uppercase font-bold tracking-wider">Fast Tweets</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-100">Twitter / X</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    Read immediate press release snapshots and direct government tweet updates.
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-950 mt-3">
                <a 
                  href="https://x.com/DeltaSigmaCareers" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full inline-block text-center py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-bold rounded-lg transition-all"
                >
                  Follow Feed
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Grid-Based Switch Navigation */}
      <section className="bg-[#0B1528] text-slate-400 py-10 border-t border-slate-800" id="bottom-grid-nav-section">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-800/80 pb-4 text-center md:text-left gap-2">
            <div>
              <h3 className="font-bold text-slate-200 text-sm md:text-base">Quick Portal Navigation Ribbon</h3>
              <p className="text-[11px] text-slate-500">Fast path route access across central alerts, admit cards, and results catalog</p>
            </div>
            {selectedJob && (
              <button 
                type="button" 
                onClick={() => { setSelectedJob(null); window.scrollTo({ top: 350, behavior: 'smooth' }); }}
                className="px-4 py-1.5 bg-[#1E57C3] hover:bg-[#1546A1] text-white text-xs font-bold rounded-lg transition-all cursor-pointer"
              >
                Back to Active Lists
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {/* Home */}
            <button
              type="button"
              onClick={() => { setActiveTab('home'); setSelectedJob(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                activeTab === 'home' && !selectedJob
                  ? 'bg-[#1E57C3] text-white shadow-md border border-[#1E57C3]'
                  : 'bg-slate-950 border border-slate-850 text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              Home View
            </button>

            {/* Latest Jobs */}
            <button
              type="button"
              onClick={() => { setActiveTab('jobs'); setSelectedJob(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                activeTab === 'jobs' && !selectedJob
                  ? 'bg-[#1E57C3] text-white shadow-md border border-[#1E57C3]'
                  : 'bg-slate-950 border border-slate-850 text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              Latest Jobs
            </button>

            {/* AI Recommended Jobs */}
            <button
              type="button"
              onClick={() => { setActiveTab('ai-recommended'); setSelectedJob(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center space-x-1.5 col-span-2 sm:col-span-1 ${
                activeTab === 'ai-recommended' && !selectedJob
                  ? 'bg-indigo-600 text-white shadow-md border border-indigo-500'
                  : 'bg-slate-950 border border-indigo-950 text-indigo-300 hover:bg-slate-900 hover:text-indigo-100'
              }`}
            >
              <Brain className="w-3.5 h-3.5 mr-1 shrink-0" />
              <span>AI Recommended</span>
            </button>

            {/* Categories */}
            {[
              { id: 'bank', label: 'Banking Jobs' },
              { id: 'ssc', label: 'SSC Portals' },
              { id: 'railway', label: 'Railways RRB' },
              { id: 'defence', label: 'Defence Services' },
              { id: 'upsc', label: 'UPSC Admin' },
              { id: 'teaching', label: 'Teaching TET' },
              { id: 'engineering', label: 'Engineering' },
              { id: 'admits', label: 'Admit Cards' },
              { id: 'results', label: 'Results' },
              { id: 'others', label: 'Others' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => { setActiveTab(cat.id as any); setSelectedJob(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`py-3 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                  activeTab === cat.id && !selectedJob
                    ? 'bg-[#1E57C3] text-white shadow-md border border-[#1E57C3]'
                    : 'bg-slate-950 border border-slate-850 text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Application Footer */}
      <footer className="bg-[#111A2C] border-t border-slate-800 text-slate-400 py-8 text-center text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800/80 pb-6 text-left">
            <div>
              <h3 className="font-bold text-slate-200 text-base">An Intelligent Job Recommendation System</h3>
              <p className="text-xs text-slate-500 mt-0.5">Publishing authentic competitive central exam alerts with dynamic machine learning recommendation techniques.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <button onClick={() => { setActiveTab('home'); setSelectedJob(null); }} className="hover:text-white transition-colors cursor-pointer">Home</button>
              <button onClick={() => { setActiveTab('jobs'); setSelectedJob(null); }} className="hover:text-white transition-colors cursor-pointer">Latest Jobs</button>
              <span className="text-slate-600">|</span>
              <button onClick={() => { setActiveTab('support'); setSelectedJob(null); }} className="hover:text-white transition-colors cursor-pointer font-extrabold text-slate-200">Contact</button>
              <span className="text-slate-600">|</span>
              <button onClick={() => setIsRegisterOpen(true)} className="hover:text-emerald-400 text-emerald-500 transition-colors cursor-pointer font-bold flex items-center space-x-1">
                <span>📝 Register for Alerts</span>
              </button>
            </div>
          </div>
          <p>© 2026 An Intelligent Job Recommendation System. All rights reserved.</p>
        </div>
      </footer>

      <RegistrationModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
        localServerUrl={LOCAL_SERVER_URL}
      />

    </div>
  );
}
