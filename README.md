# Shubh Thakur — Developer Portfolio Website

A premium, modern, recruiter-focused portfolio website for **Shubh Thakur**, B.Tech Computer Science & Engineering (AI/ML) student.

---

## 🚀 Live Links & Profiles
- **LinkedIn**: [https://www.linkedin.com/in/shubh-thakur-267242381/](https://www.linkedin.com/in/shubh-thakur-267242381/)
- **GitHub**: [https://github.com/shubhthakur363-oss](https://github.com/shubhthakur363-oss)
- **LeetCode**: [https://leetcode.com/u/Shubh_Thakur/](https://leetcode.com/u/Shubh_Thakur/)
- **Featured Repo**: [https://github.com/shubhthakur363-oss/terra-dashboard](https://github.com/shubhthakur363-oss/terra-dashboard)

---

## 🛠️ How to Update Your Information in 30 Seconds

All dynamic values and statistics are cleanly centralized in one file: **`js/portfolio-data.js`**.

### 1. Update LeetCode Stats
When you solve more problems on LeetCode, open `js/portfolio-data.js` and update:
```javascript
problemSolving: {
  totalSolved: 33, // e.g. 50
  totalDisplay: "33+", // e.g. "50+"
  breakdown: [
    { language: "Python", count: 22, color: "#38bdf8", percentage: 67 },
    { language: "Java", count: 11, color: "#f97316", percentage: 33 }
  ],
  ...
}
```

### 2. Add Your College Name & Graduation Year
In `js/portfolio-data.js`:
```javascript
education: [
  {
    degree: "B.Tech in Computer Science & Engineering (AI/ML)",
    institution: "Your University / College Name",
    timeline: "Current — 3rd Semester",
    expectedGraduation: "2027", // Your grad year
    ...
  }
]
```

### 3. Add Your Real Email Address
In `js/portfolio-data.js`:
```javascript
profile: {
  email: "your.email@example.com",
  ...
}
```

### 4. Add New Projects or Certifications
Simply add new entries to the `projects` or `certifications` arrays in `js/portfolio-data.js`.

---

## 📁 Project Structure
```
c:\portfolio\
├── index.html              # Main HTML5 semantic structure
├── css\
│   ├── style.css           # Core styling, variables, layout, responsive design
│   └── animations.css      # Keyframes, smooth scroll-reveals, glowing accents
├── js\
│   ├── portfolio-data.js   # Centralized data store for stats & content
│   ├── canvas-bg.js        # Interactive AI/Neural network background canvas
│   └── main.js             # UI interactions, code tab switcher, scroll spy
└── README.md               # Quick customization guide
```

---

## 🌐 How to Run Locally
You can view the website directly:
1. Double-click `index.html` in your file explorer to open it in your browser.
2. Or run a simple local web server with Python:
   ```bash
   python -m http.server 8000
   ```
   and open `http://localhost:8000`.
