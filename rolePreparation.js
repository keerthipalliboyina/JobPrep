const baseRoleProfiles = {
    "Software Development Engineer": {
        eligibility: ["B.E / B.Tech / MCA / M.Tech in CS/IT/ECE", "Minimum 60% or 6.5 CGPA in 10th, 12th, and Graduation", "No active backlogs at the time of interview"],
        hiringProcess: ["Round 1: Online Assessment (Coding + Aptitude + CS Fundamentals)", "Round 2: Technical Interview 1 (Data Structures & Algorithms)", "Round 3: Technical Interview 2 (Core CS - OS, DBMS, Networks, OOPS)", "Round 4: System Design & Project Deep Dive", "Round 5: HR / Behavioral / Leadership Principles"],
        skills: ["Data Structures & Algorithms", "OOPS Concepts", "DBMS & SQL", "Operating Systems", "Computer Networks", "Java / C++ / Python", "Git & Problem Solving"],
        rounds: [
            { round: "Round 1", title: "Online Assessment (OA)", topics: ["DSA Coding Questions (Medium/Hard)", "Quantitative Aptitude", "Logical Reasoning", "Core CS MCQs"] },
            { round: "Round 2", title: "Technical Interview - DSA", topics: ["Arrays, Strings, Two Pointers", "Trees & Graphs", "Dynamic Programming", "Time & Space Complexity Analysis"] },
            { round: "Round 3", title: "Technical Interview - Core CS", topics: ["OOPS 4 Pillars & Design Patterns", "SQL Joins, Normalization & ACID", "OS Deadlocks, Paging & Scheduling", "Networking OSI & TCP/IP"] },
            { round: "Round 4", title: "Projects & Architecture", topics: ["Major College Project Architecture", "Database Schema Design", "REST APIs & Scalability", "Edge Case Handling"] },
            { round: "Round 5", title: "HR & Behavioral Round", topics: ["STAR Method Situational Questions", "Why this company?", "Strengths, Weaknesses, Career Goals"] }
        ],
        projects: ["Full-Stack E-Commerce Platform", "Real-Time Collaborative Code Editor", "Distributed Task Queue System", "Campus Placement Management System"],
        resources: ["LeetCode Top 150 Interview Problems", "GeeksforGeeks Core CS Roadmaps", "NeetCode DSA Roadmap", "JobPrep Mock Assessment"],
        mockTests: ["Aptitude Mock Test 1", "DSA Coding Round 1", "Technical Quiz - Core CS", "HR Mock Interview"]
    },

    "Frontend Developer": {
        eligibility: ["B.E / B.Tech / MCA / BCA in CS/IT or related fields", "Minimum 60% aggregate across academics", "Strong portfolio or GitHub projects"],
        hiringProcess: ["Round 1: Online Coding & HTML/CSS/JS Assessment", "Round 2: Frontend Machine Coding Round (Live UI component build)", "Round 3: JavaScript & Framework Deep Dive (React / Vue)", "Round 4: System Design (Web Architecture & Performance)", "Round 5: HR & Cultural Fit"],
        skills: ["HTML5, CSS3, Modern ES6+ JavaScript", "React.js / Vue.js / Angular", "Responsive Design & Tailwind CSS", "Web Performance & Core Web Vitals", "RESTful APIs & State Management (Redux/Context)", "Git & Version Control"],
        rounds: [
            { round: "Round 1", title: "Online Coding Test", topics: ["JavaScript Array/Object manipulation", "DOM manipulation", "CSS Flexbox/Grid MCQs", "Basic DSA"] },
            { round: "Round 2", title: "Machine Coding Round", topics: ["Build an Autocomplete Search Bar", "Infinite Scroll Feed", "Shopping Cart UI with state", "Responsive Dashboard"] },
            { round: "Round 3", title: "JavaScript Core Concepts", topics: ["Event Loop, Promises & Async/Await", "Closures, Prototypes & Hoisting", "Debounce & Throttle Implementation", "Custom Hooks in React"] },
            { round: "Round 4", title: "Frontend Architecture", topics: ["Component Lifecycle & Optimization", "State Management architecture", "Client-Side Caching & Lazy Loading", "Web Security (XSS, CSRF, CORS)"] },
            { round: "Round 5", title: "HR & Behavioral", topics: ["Project walk-through", "Collaboration with UX designers", "Handling production bugs under pressure"] }
        ],
        projects: ["Interactive Placement Preparation Portal", "Streaming App Clone with Video Player", "Kanban Task Board with Drag-and-Drop", "Weather & Maps Dashboard with Live APIs"],
        resources: ["JavaScript.info Core Guide", "Frontend Masters / FreeCodeCamp", "Namaste JavaScript by Akshay Saini", "JobPrep Frontend Modules"],
        mockTests: ["JS Output Based MCQs Test", "Frontend Machine Coding Test", "React Architecture Quiz"]
    },

    "Backend Developer": {
        eligibility: ["B.E / B.Tech / MCA in CS/IT/ECE", "Minimum 60% or 6.5 CGPA", "Strong understanding of Server-side programming and Databases"],
        hiringProcess: ["Round 1: Online DSA & Backend MCQs", "Round 2: Low-Level Design (LLD) & API Coding", "Round 3: Database Optimization, Caching & Concurrency", "Round 4: High-Level System Design (HLD)", "Round 5: HR Interview"],
        skills: ["Java (Spring Boot) / Node.js (Express) / Python (Django/FastAPI)", "Relational Databases (PostgreSQL/MySQL)", "NoSQL (MongoDB/Redis)", "REST APIs & Microservices Architecture", "Docker, CI/CD & Cloud Basics", "Concurrency, Multi-threading & Kafka"],
        rounds: [
            { round: "Round 1", title: "Online Assessment", topics: ["DSA Coding (Medium)", "SQL Query Writing", "API Design MCQs", "OOPs & Concurrency"] },
            { round: "Round 2", title: "LLD & API Machine Coding", topics: ["Design a Parking Lot / Library System", "Implement Rate Limiter API", "Authentication & JWT Token Flow", "CRUD Endpoints with Error Handling"] },
            { round: "Round 3", title: "Database & Backend Internals", topics: ["Database Indexing & B-Trees", "Transactions & ACID Isolation Levels", "Redis Caching Strategies", "Multi-threading & Thread Pools"] },
            { round: "Round 4", title: "System Architecture", topics: ["Monolith vs Microservices", "Message Queues (Kafka / RabbitMQ)", "Load Balancing & Horizontal Scaling", "Database Sharding & Replication"] },
            { round: "Round 5", title: "HR Round", topics: ["Teamwork & Problem Solving", "Why Backend Engineering?", "Work Ethic & Growth Mindset"] }
        ],
        projects: ["Scalable Payment Gateway API", "URL Shortener with Analytics (Bitly Clone)", "Real-Time Chat Microservice with WebSockets", "Job Board API with Elasticsearch"],
        resources: ["Designing Data-Intensive Applications", "Baeldung Spring Boot Guide", "System Design Primer by Donne Martin", "JobPrep SQL & OOPS Modules"],
        mockTests: ["SQL Queries Mock Test", "Backend Architecture Assessment", "DSA Medium Problem Set"]
    },

    "Data Engineer & Analyst": {
        eligibility: ["B.E / B.Tech / MCA / B.Sc in CS, IT, Data Science, Math, or Statistics", "Minimum 60% aggregate across degree", "Proficiency in SQL, Python, and Data Visualization"],
        hiringProcess: ["Round 1: SQL Assessment & Python Data Manipulation Test", "Round 2: Advanced SQL, ETL & Data Warehousing Interview", "Round 3: Python/Pandas Data Processing & Machine Learning Basics", "Round 4: Business Case Study & Data Storytelling", "Round 5: HR Round"],
        skills: ["Advanced SQL (Window Functions, CTEs, Aggregations)", "Python (Pandas, NumPy, PySpark)", "Data Warehousing (Snowflake, BigQuery, Redshift)", "Data Pipelines & ETL (Airflow, dbt, Spark)", "BI Tools (Power BI, Tableau)", "Statistics & Probability"],
        rounds: [
            { round: "Round 1", title: "Online Data & SQL Test", topics: ["Complex SQL Joins & Window Queries", "Python Data Manipulation questions", "Aptitude & Statistical Reasoning"] },
            { round: "Round 2", title: "SQL & Data Pipeline Interview", topics: ["Writing recursive CTEs", "Star Schema vs Snowflake Schema", "Optimizing slow running SQL queries", "Data Lake vs Data Warehouse"] },
            { round: "Round 3", title: "Python & Big Data Engineering", topics: ["Data Cleaning with Pandas", "Spark RDD vs DataFrames", "Handling Nulls, Duplicates, and Skew", "Batch vs Streaming Data (Kafka)"] },
            { round: "Round 4", title: "Business Intelligence & Case Study", topics: ["Design KPI Dashboard for E-commerce", "Cohort Analysis & Retention Rates", "A/B Testing Statistical Significance"] },
            { round: "Round 5", title: "HR Interview", topics: ["Business Communication", "Presentation of Projects", "Culture Fit"] }
        ],
        projects: ["Automated End-to-End Stock Market ETL Pipeline", "Customer Churn Prediction & Tableau Dashboard", "E-Commerce Sales Analytics on BigQuery", "Twitter Sentiment Analysis Pipeline"],
        resources: ["Mode Analytics SQL Tutorial", "LeetCode Database Hard 50", "StatQuest Statistics Roadmap", "JobPrep SQL Practice"],
        mockTests: ["SQL Advanced Mock Exam", "Data Analytics Quiz", "Python for Data Science Test"]
    },

    "Cloud & DevOps Engineer": {
        eligibility: ["B.E / B.Tech / MCA in CS/IT/ECE", "Minimum 60% aggregate", "Knowledge of Linux, Networking, Docker, and Cloud (AWS/GCP/Azure)"],
        hiringProcess: ["Round 1: Linux, Networking & Scripting Assessment", "Round 2: Containerization (Docker, Kubernetes) & CI/CD Pipeline Build", "Round 3: Cloud Architecture (AWS/GCP), IaC (Terraform) & Security", "Round 4: System Troubleshooting & Incident RCA", "Round 5: HR Round"],
        skills: ["Linux Command Line & Bash Scripting", "Cloud Platforms (AWS, Azure, GCP)", "Docker & Kubernetes (K8s)", "CI/CD (GitHub Actions, Jenkins)", "Infrastructure as Code (Terraform)", "Monitoring & Observability (Prometheus, Grafana)"],
        rounds: [
            { round: "Round 1", title: "Online Assessment", topics: ["Linux Terminal Commands", "Networking Subnetting & Ports", "Python/Bash Scripting", "Cloud Architecture MCQs"] },
            { round: "Round 2", title: "DevOps Practical Interview", topics: ["Write a multi-stage Dockerfile", "Kubernetes Pod, Service & Ingress setup", "Configure GitHub Actions CI/CD pipeline", "Git Branching Strategies"] },
            { round: "Round 3", title: "Cloud Infrastructure & IaC", topics: ["AWS VPC, EC2, S3, IAM & Lambda", "Terraform state management & modules", "Cloud Security & Least Privilege Access", "Zero-Downtime Deployment (Blue/Green)"] },
            { round: "Round 4", title: "Reliability & Troubleshooting", topics: ["Debugging high CPU / memory server load", "Log analysis with ELK stack", "Disaster Recovery & High Availability", "Root Cause Analysis (RCA)"] },
            { round: "Round 5", title: "HR Round", topics: ["Ownership & On-call Readiness", "Collaboration with Dev Teams", "Career Roadmap"] }
        ],
        projects: ["Automated Kubernetes Deployment with Helm & ArgoCD", "Multi-Region AWS Infrastructure with Terraform", "Serverless Image Processing Pipeline on AWS Lambda", "Centralized Logging & Prometheus Dashboard"],
        resources: ["Linux Survival Guide", "KodeKloud DevOps Roadmap", "AWS Certified Solutions Architect Course", "JobPrep Networking & OS Modules"],
        mockTests: ["Linux & Networking Assessment", "Cloud Architecture Quiz", "Docker & K8s Mock Test"]
    },

    "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)": {
        eligibility: ["B.E / B.Tech / MCA / M.Sc / BCA / B.Sc in any branch", "60% or 6.0 CGPA throughout 10th, 12th, and Graduation", "Up to 1 active backlog permitted in some drives"],
        hiringProcess: ["Round 1: Cognitive & Technical Assessment (Aptitude + Reasoning + Verbal + Pseudo-code)", "Round 2: Coding Test (1-2 Fundamental / Intermediate Problems)", "Round 3: Technical Interview (Resume, Basics of Java/Python/C++, SQL, OOPS)", "Round 4: HR & Managerial Interview"],
        skills: ["Quantitative Aptitude & Logical Reasoning", "Verbal Ability & Grammar", "Fundamental Programming (C/C++/Java/Python)", "Basic SQL Queries & DDL/DML", "OOPS Fundamentals (Class, Object, Inheritance)", "Strong Communication & Resume Clarity"],
        rounds: [
            { round: "Round 1", title: "Cognitive Assessment", topics: ["Percentages, Profit & Loss, Time & Work", "Blood Relations, Seating, Series", "Reading Comprehension & Grammar", "Pseudo-code & Output Prediction"] },
            { round: "Round 2", title: "Coding Assessment", topics: ["Array Manipulation (Reverse, Frequency, Search)", "String Matching & Palindrome", "Number Theory (Prime, Fibonacci, Factorial)", "Basic Matrix operations"] },
            { round: "Round 3", title: "Technical Interview", topics: ["Explain your Academic Project", "Basic OOPS with real-life examples", "SQL SELECT, WHERE, GROUP BY, Joins", "Difference between C++ and Java / Python"] },
            { round: "Round 4", title: "HR & Managerial Round", topics: ["Self-Introduction & Family Background", "Willingness to relocate & work in shifts", "Strengths, Weaknesses, and Hobby discussion"] }
        ],
        projects: ["Online Examination System", "Student Attendance & Marks Tracker", "Hospital Appointment Booking System", "ATM Simulation Application"],
        resources: ["IndiaBIX Aptitude & Reasoning Bank", "PrepInsta Top 100 Company Codes", "JobPrep Aptitude & Coding Tracks", "GeeksforGeeks Basic Java Track"],
        mockTests: ["Company National Qualifier Test Mock", "Quantitative Speed Test", "Basic Coding Mock 1", "HR Interview Checklist"]
    }
};

// Aliases mapping every role to its comprehensive profile
const roleMapping = {
    // SDE & Core Dev
    "Software Development Engineer": "Software Development Engineer",
    "Software Engineer": "Software Development Engineer",
    "Developer": "Software Development Engineer",
    "Java Developer": "Software Development Engineer",
    "Python Developer": "Software Development Engineer",
    "Specialist Programmer": "Software Development Engineer",
    "Digital Specialist Engineer": "Software Development Engineer",
    "Specialist Engineer": "Software Development Engineer",
    "Digital Engineer": "Software Development Engineer",
    "Embedded Software Engineer": "Software Development Engineer",
    "Android Developer": "Software Development Engineer",
    "iOS Developer": "Software Development Engineer",
    "Intern": "Software Development Engineer",

    // Frontend
    "Frontend Developer": "Frontend Developer",
    "UI/UX Designer": "Frontend Developer",

    // Backend & Fullstack
    "Backend Developer": "Backend Developer",
    "Full Stack Developer": "Backend Developer",
    "Application Developer": "Backend Developer",
    "Solutions Architect": "Backend Developer",

    // Data
    "Data Engineer": "Data Engineer & Analyst",
    "Data Analyst": "Data Engineer & Analyst",
    "Business Analyst": "Data Engineer & Analyst",
    "Data Scientist": "Data Engineer & Analyst",
    "Machine Learning Engineer": "Data Engineer & Analyst",
    "AI Engineer": "Data Engineer & Analyst",
    "Analyst": "Data Engineer & Analyst",

    // Cloud & DevOps
    "Cloud Engineer": "Cloud & DevOps Engineer",
    "DevOps Engineer": "Cloud & DevOps Engineer",
    "Site Reliability Engineer": "Cloud & DevOps Engineer",
    "Security Engineer": "Cloud & DevOps Engineer",
    "Cyber Security Analyst": "Cloud & DevOps Engineer",

    // Service & Associate
    "System Engineer": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Associate Software Engineer": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "QA Engineer": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Automation Test Engineer": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Support Engineer": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Technical Solutions Engineer": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Consultant": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "SAP Consultant": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Technical Program Manager": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Program Manager": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)",
    "Product Manager": "Associate Software Engineer / Service Companies (TCS, Infosys, Accenture, Wipro)"
};

// Export full dictionary
const rolePreparation = new Proxy(baseRoleProfiles, {
    get: function(target, prop) {
        if (target[prop]) return target[prop];
        const mappedKey = roleMapping[prop];
        if (mappedKey && target[mappedKey]) return target[mappedKey];
        return target["Software Development Engineer"];
    }
});