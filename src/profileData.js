export const profileData = {
  name: "Siri Bhargavi",
  title: "Full Stack Web Developer & CS Undergraduate",
  taglines: [
    "Full Stack MERN Architect",
    "Computer Science Student",
    "Web Application Developer",
    "Interactive UI/UX Designer"
  ],
  bio: "Passionate Computer Science student and aspiring Web Developer. I specialize in engineering high-performance web systems using MongoDB, Express.js, React, and Node.js. Dedicated to combining solid Computer Science fundamentals with premium frontend aesthetics and optimized backend architectures.",
  stats: [
    { label: "LeetCode Solved", value: "70+", icon: "code" },
    { label: "GitHub Commits", value: "90+", icon: "git-commit" },
    { label: "Projects Completed", value: "5+", icon: "briefcase" }
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 95 },
        { name: "JavaScript (JS)", level: 85 },
        { name: "React", level: 40 }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", level: 40 },
        { name: "Express.js", level: 40 }
      ]
    },
    {
      category: "Databases & Caching",
      items: [
        { name: "MongoDB", level: 40 },
        { name: "Mongoose ODM", level: 30 },
        { name: "SQL Database", level: 80 }
      ]
    },
    {
      category: "DevOps & Tools",
      items: [
        { name: "Git / GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Vercel", level: 85 },
        { name: "Data Structures & Algorithms (DSA)", level: 75 }
      ]
    }
  ],
  projects: [
    {
      id: "attendancemanagement",
      title: "Attendance Management System",
      subtitle: "MERN-based Digital Attendance & Cohort Tracker",
      category: "MERN Stack",
      tags: ["React", "Node.js", "Express", "MongoDB", "Automated Reports", "Auth"],
      image: "attendance_mockup",
      summary: "A full-stack Attendance Management System using the MERN stack for efficient student cohort management, secure logins, and automated attendance logs.",
      description: "Developed a full-stack Attendance Management System using the MERN stack for efficient attendance tracking. It supports seamless admin and teacher controls, secure JWT-based endpoint validations, database updates, and comprehensive daily and monthly PDF/CSV report generation.",
      architecture: {
        frontend: "React.js with contextual cohort dashboards, responsive form tables, state-driven calendars, and seamless REST API integrations.",
        backend: "Node.js and Express.js implementing secure JSON Web Token (JWT) routing, password hashing, and visual dataset parsing logic.",
        database: "MongoDB with specific index locks on Student and Log collections to support real-time attendance recordings and report updates.",
        features: [
          "Developed a full-stack Attendance Management System using the MERN stack for efficient attendance tracking.",
          "Implemented student management, attendance recording, and secure authentication functionalities.",
          "Generated automated daily and monthly attendance reports with real-time database updates.",
          "Built a responsive and user-friendly interface with seamless frontend-backend integration."
        ]
      },
      links: {
        github: "https://github.com/siribhargavi-t/attendance-system",
        live: "https://attendance-system.vercel.app"
      }
    },
    {
      id: "simongame",
      title: "Simon Game",
      subtitle: "Classic Pattern Sequence Game",
      category: "Frontend",
      tags: ["HTML", "CSS", "JavaScript", "DOM Manipulation", "Audio Synthesis"],
      image: "simon_mockup",
      summary: "An interactive pattern-matching game testing cognitive memory sequences with dynamic styling and custom auditory signals.",
      description: "Developed an interactive Simon Game implementing sequence memory logic and dynamic gameplay. Utilizing pure client-side event tracking, the application plays distinct sounds and animations in response to sequence progression and button activations.",
      architecture: {
        frontend: "HTML5 structural elements styled with custom vanilla CSS3 animations representing color flashes, state transitions, and responsive grid centering.",
        backend: "Pure JavaScript DOM event-listeners, queue data structure memory arrays, timing loops, and HTML5 Audio interface components.",
        database: "Local Storage memory allocations caching all-time session record high-scores to incentivize recurring user play.",
        features: [
          "Developed an interactive Simon Game implementing sequence memory logic and dynamic gameplay.",
          "Used JavaScript event handling, DOM manipulation, and sound effects for real-time user interaction.",
          "Designed a responsive UI with animations and increasing difficulty levels for enhanced user experience."
        ]
      },
      links: {
        github: "https://github.com/siribhargavi-t/simon-game",
        live: "https://simon-game.vercel.app"
      }
    },
    {
      id: "todolist",
      title: "To-Do List",
      subtitle: "Interactive Task Tracker with Confetti Sparkles",
      category: "Frontend",
      tags: ["HTML", "CSS", "JavaScript", "Local Storage", "Canvas Confetti", "Responsive Design"],
      image: "todo_mockup",
      summary: "A simple and interactive To-Do List web application built with HTML, CSS, and JavaScript featuring progress tracking and confetti animations.",
      description: "A simple and interactive To-Do List web application built with HTML, CSS, and JavaScript. This app allows users to add, edit, and delete tasks dynamically, track their progress in real-time with an interactive progress bar, and store tasks persistently in the browser's local storage. It also includes satisfying confetti animations to celebrate task completions.",
      architecture: {
        frontend: "Responsive HTML5 layouts, modern CSS3 animations, and progress bar coordinate bindings.",
        backend: "Pure JavaScript client-side controls managing DOM creation, task lifecycle nodes, and progress indicators.",
        database: "Persistent Local Storage caching tasks array data structures to preserve lists across browser sessions.",
        features: [
          "Add, edit, and delete tasks dynamically",
          "Mark tasks as complete with a checkbox",
          "Progress bar updates based on task completion",
          "Confetti animation when all tasks are completed",
          "Persistent storage using Local Storage",
          "Responsive design for desktop and mobile"
        ]
      },
      links: {
        github: "https://github.com/siribhargavi-t/todo-list",
        live: "https://todo-list.vercel.app"
      }
    }
  ],
  timeline: [
    {
      id: 1,
      type: "work",
      title: "Front-End Software Engineering Virtual Experience",
      subtitle: "Skyscanner Simulation (Forage)",
      duration: "Completed May 2026",
      details: [
        "Created a React app using create-react-app inside the simulation",
        "Installed and integrated Skyscanner's Backpack UI component library",
        "Designed and embedded custom Backpack Button and layout components",
        "Applied Backpack's base CSS modules for clean, production-grade styling",
        "Ran the application locally and verified seamless module compilation",
        "Gained hands-on experience working with production-grade enterprise UI packages"
      ]
    },
    {
      id: 2,
      type: "education",
      title: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
      subtitle: "Kakatiya Institute of Technology and Science, Warangal",
      duration: "2023– Present",
      details: [
        "CGPA: 9.52 till 5th semester",
        "Excellent academic foundations in Data Structures & Algorithms, Object-Oriented Programming, and Database Systems."
      ]
    },
    {
      id: 3,
      type: "education",
      title: "Senior Secondary (Class XII)",
      subtitle: "Telangana State Residential Junior College",
      duration: "2021– 2023",
      details: [
        "Percentage: 96.0",
        "Focus on Mathematics, Physics, and Chemistry core fields."
      ]
    },
    {
      id: 4,
      type: "education",
      title: "Secondary (Class X)",
      subtitle: "Sarali High School",
      duration: "Completed 2021",
      details: [
        "CGPA: 10.0",
        "Comprehensive foundational secondary education curriculum."
      ]
    }
  ]
};
