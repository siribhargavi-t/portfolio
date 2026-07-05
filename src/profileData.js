export const profileData = {
  name: "T.Siribhargavi",
  title: "Full Stack Web Developer & CS Undergraduate",
  taglines: [
    "Full Stack MERN Architect",
    "Computer Science Student",
    "Web Application Developer",
    "Interactive UI/UX Designer"
  ],
  bio: "Computer Science undergraduate passionate about Full-Stack Web Development and problem-solving. I build modern web applications using the MERN stack and enjoy turning ideas into responsive, user-friendly, and scalable solutions while continuously strengthening my Computer Science fundamentals.",
  stats: [
    { label: "LeetCode Solved", value: "140+", icon: "code" },
    { label: "GeeksforGeeks Solved", value: "25+", icon: "award" }
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 95 },
        { name: "JavaScript (JS)", level: 70 },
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
      id: "placify",
      title: "Placify",
      subtitle: "Campus Placement & Recruitment Portal",
      category: "MERN Stack",
      tags: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "Role-Based Access", "Nodemailer"],
      image: "placify_mockup",
      summary: "A full-stack MERN-based Campus Recruitment & Placement Management Platform that streamlines the placement process by connecting students, Training & Placement Officers (TPOs), and administrators.",
      description: "Placify is a full-stack MERN-based Campus Recruitment & Placement Management Platform that streamlines the placement process by connecting students, Training & Placement Officers (TPOs), and administrators. It features secure JWT authentication, role-based access control, placement drive management, eligibility checks, application tracking, email notifications, and analytics through an intuitive dashboard.",
      links: {
        github: "https://github.com/siribhargavi-t/Placify.git",
        live: "https://placify-f81j.onrender.com"
      }
    },
    {
      id: "attendancemanagement",
      title: "Attendance Management System",
      subtitle: "MERN-based Digital Attendance & Cohort Tracker",
      category: "MERN Stack",
      tags: ["React", "Node.js", "Express", "MongoDB", "Automated Reports", "Auth"],
      image: "attendance_mockup",
      summary: "A full-stack Attendance Management System using the MERN stack for efficient student cohort management, secure logins, and automated attendance logs.",
      description: "Developed a full-stack Attendance Management System using the MERN stack for efficient attendance tracking. It supports seamless admin and teacher controls, secure JWT-based endpoint validations, database updates, and comprehensive daily and monthly PDF/CSV report generation.",
      links: {
        github: "https://github.com/siribhargavi-t/attendance-system.git",
        live: "https://attendance-system-270ey8xo0-siribhargavi-ts-projects.vercel.app"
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
      links: {
        github: "https://github.com/siribhargavi-t/simon-game.git"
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
