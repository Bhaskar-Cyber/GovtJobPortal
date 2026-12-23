# Delta Sigma Careers - Government Job Alerts Portal

A modern, highly polished, real-time Government Job Alerts portal designed with React 19, TypeScript, and Tailwind CSS v4. This portal delivers responsive gazette summaries, syllabus reviews, and custom alert subscription services directly to candidates.

## 🚀 How to Run in Your System (Local Setup)

Follow these simple steps to set up and run the application on your computer:

### 1. Prerequisites
Ensure you have **Node.js** installed on your system:
* **Node.js**: Version 18.x or higher is recommended.
* **npm**: (Included with Node.js) or **yarn**.

You can verify your installation by running these commands in your command prompt or terminal:
```bash
node -v
npm -v
```


---

### 2. Installation Steps

1. **Extract/Download the Project**:
   If you exported this project as a ZIP file, extract it to a folder on your computer (e.g., `C:\projects\delta-sigma-careers` or `~/projects/delta-sigma-careers`).

2. **Open Command Terminal**:
   Open your system terminal (or Command Prompt / VS Code Terminal) and navigate to the extracted folder:
   ```bash
   cd /path/to/extracted-folder
   ```

3. **Install Dependencies**:
   Run the following command to download and install all the required packages (React, Lucide icons, Tailwind CSS, etc.):
   ```bash
   npm install
   ```

---

### 3. Run the Development Server

To launch the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```

Once the terminal prints the server address, open your web browser and navigate to:
```
http://localhost:3000
```

---

### 4. Build for Production

If you want to package the application for live hosting or production deployment:

1. **Build the Application**:
   ```bash
   npm run build
   ```
   This compiles and optimizes all assets, generating a static, ready-to-host `dist` directory.

2. **Preview Production Build**:
   To test the production build locally:
   ```bash
   npm run preview
   ```

---

## 📂 Key Project Structure

* `/src/App.tsx` - Main application shell, containing pagination, search engine, state-by-state lists, and dynamic tab control.
* `/src/components/JobCardItem.tsx` - High-fidelity job card renderer with custom tab-specific themes (Home, Latest, Archive).
* `/src/components/JobDetailView.tsx` - Comprehensive job specifications, official website redirection, and workable notification PDF simulator.
* `/src/components/CompactAlertsWidget.tsx` - Custom alerts setup box featuring qualification controls, frequency filters, and contact registrations.
* `/src/components/ContactSupportTab.tsx` - Enquiry forms and official social support hubs.
* `/src/initialData.ts` - Primary data files containing the database of jobs, admit cards, and results.
* `package.json` - Configuration of dependencies and start scripts.
