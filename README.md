# JobPrep – Placement Preparation Platform 🚀

**JobPrep** is a comprehensive, production-ready web platform engineered for college students and fresh graduates preparing for campus placements and technical software engineering interviews.

---

## 🌟 Key Features

1. **🔐 Firebase Authentication & Cloud Storage**:
   - Secure Email & Password Sign Up and Sign In.
   - Interactive Password Reset Modal (`sendPasswordResetEmail`).
   - Centralized `auth-guard.js` module ensuring complete route protection and seamless profile synchronization across all preparation modules.
   - User-specific Cloud Firestore data isolation for solved coding problems, personal revision notes, bookmarked favorites, today's goals, and quiz scores.

2. **💻 Coding & DSA (Data Structures & Algorithms)**:
   - 180+ curated problems across 16 DSA topics (Arrays, Two Pointers, Sliding Window, Trees, Graphs, DP, Heap, Backtracking, etc.).
   - Multi-dimensional filters: Topic, Difficulty (Easy/Medium/Hard), Status (Completed/Incomplete/Favorites), and Company (Amazon, Google, Microsoft, Meta, Apple, etc.).
   - Problem Detail Modal with strategy hints and time/space complexity analysis.
   - Direct Solve links to LeetCode, personal note-taking per problem, and instant completion toggling.

3. **🛢 SQL & Database Management**:
   - Covers DDL, DML, DCL, TCL, Constraints, Joins, Aggregations, Subqueries, Views, Indexes, Stored Procedures, Triggers, Window Functions, and CTEs.
   - Complete SQL syntax highlights, example queries, top interview questions, and interactive notes modal.

4. **☕ Object Oriented Programming (OOPS in Java)**:
   - 4 Pillars (Encapsulation, Abstraction, Inheritance, Polymorphism), Constructors, Interfaces, Abstract Classes, SOLID Principles, and Exception Handling.
   - Live Java code examples, interview questions, and interactive notes modal.

5. **🌐 Computer Networks**:
   - 20 complete modules: OSI 7-Layer Model, TCP/IP Suite, IPv4 & IPv6 Subnetting, MAC & ARP, Routing & Switching, TCP 3-Way Handshake, UDP, HTTP/HTTPS/HTTP3, DNS, DHCP, FTP, Email protocols, and CLI troubleshooting commands (`ping`, `traceroute`, `netstat`).

6. **💻 Operating Systems (OS)**:
   - Processes vs Threads, CPU Scheduling algorithms, Process Synchronization (Critical Section, Mutex, Semaphores), Deadlocks (Coffman conditions, Banker's Algorithm), Memory Management, Virtual Memory, Paging, TLB, Page Replacement (FIFO, LRU, Optimal), Disk Scheduling, and IPC.

7. **📚 Aptitude, Logical Reasoning & Verbal Ability**:
   - **Quantitative**: Number System, Percentages, Profit & Loss, SI/CI, Ratio & Proportion, Time & Work, Time Speed Distance, Permutation/Combination, Probability, Clocks & Calendars.
   - **Logical Reasoning**: Blood Relations, Seating Arrangement, Coding-Decoding, Series, Direction Sense, Syllogisms, and Venn Diagrams.
   - **Verbal Ability**: Reading Comprehension, Error Spotting, Sentence Correction, Vocabulary, and Para Jumbles.

8. **🏢 Company-Wise Preparation**:
   - Roadmaps for 40+ job profiles across top product companies (Amazon, Microsoft, Google) and service companies (TCS, Infosys, Accenture, Deloitte).
   - Hiring process, eligibility criteria, required skills, round-by-round breakdown, and recommended projects.

9. **🧪 Interactive Technical Quizzes**:
   - Topic-wise timed MCQ quizzes with dynamic countdown timers.
   - Instant step-by-step explanations on submission.
   - Score percentage calculator and automatic persistence to student profile.

10. **👤 Student Profile & Real-Time Analytics**:
    - Editable student profile (Name, College, Branch, Year, CGPA, Target Company, Target Role, Skills).
    - Dynamic analytics metrics: Problems Solved, Quizzes Attempted, Average Quiz Score, Bookmarked Favorites list, and Personal Revision Notebook.

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (Modern Flexbox, Grid, CSS Variables), Vanilla ES6 JavaScript Modules.
- **Authentication**: Firebase Auth v12.17.1 (Browser CDN ES Modules).
- **Database**: Cloud Firestore.
- **Icons**: Font Awesome 6.5.2.
- **Deployment**: GitHub Pages / Firebase Hosting.

---

## 🚀 Getting Started

1. Clone or download the repository:
   ```bash
   git clone https://github.com/keerthipalliboyina/JobPrep.git
   ```
2. Open `index.html` or `login.html` in any modern web browser or run with a local static server:
   ```bash
   npx serve .
   # or using Python
   python -m http.server 8000
   ```
3. Register a new account or log in with existing credentials to begin preparing.

---

## 🔒 Security Rules

Deploy the included `firestore.rules` file to your Firebase console to ensure strict student data isolation:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      match /{allSubcollections=**} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

---

## 📄 License
MIT License. Built for students preparing for campus placements.
