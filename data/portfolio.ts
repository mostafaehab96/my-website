export const portfolioData = {
    personal: {
        name: "Mostafa Ehab", //[cite: 1, 2]
        title: "Software Engineer - Backend Specialist", //[cite: 1, 2]
        email: "mostafa96ehab@gmail.com", //[cite: 1, 2]
        phone: "+201146260031", //[cite: 1, 2]
        location: "Cairo, Egypt", //[cite: 1, 2]
        github: "github.com/mostafaehab96", //[cite: 1, 2]
        linkedin: "linkedin.com/in/mostafaehab", //[cite: 1]
        languages: "Arabic (Native), English (Fluent)", //[cite: 1, 2]
        photo: "/IMG-20250331-WA0043.jpg" // Referenced verbatim
    },
    summary: "Backend Developer and Software Engineer with production experience building and maintaining scalable REST APIs and relational data layers using Node.js, TypeScript, Express, NestJS, and PostgreSQL. Focused on writing clean backend code, improving existing systems, refactoring legacy architecture, and documenting technical workflows.", //[cite: 1, 2]
    experience: [
        {
            company: "Helpoo", //[cite: 1, 2]
            role: "Backend Engineer", //[cite: 1, 2]
            period: "Dec 2024 - Present", //[cite: 1, 2]
            location: "Cairo, Egypt", //[cite: 1, 2]
            achievements: [
                "Implemented sophisticated database operations, geolocation-based sorting, and complex queries using Sequelize ORM and raw SQL in PostgreSQL.", //[cite: 1, 2]
                "Built robust RESTful APIs using Node.js/Express with role-based access control (RBAC), data validation, and error handling.", //[cite: 1, 2]
                "Designed and built Redis-based job scheduling systems (BullMQ) for time-sensitive operations and background processing.", //[cite: 1, 2]
                "Refactored undocumented legacy codebases toward a layered architecture and led modernization efforts using NestJS and TypeORM.", //[cite: 1, 2]
                "Diagnosed and resolved critical server outages, reducing downtime, and collaborated with operations to maintain high service uptime.", //[cite: 1, 2]
                "Automated CI/CD deployment pipelines and configured Linux-based servers using DeployHQ, Cloudflare, NGINX, and Certbot.", //[cite: 1, 2]
                "Integrated third-party APIs such as WATI to automate critical business workflows.", //[cite: 1]
                "Transformed Excel data into JSON utilizing Python and Pandas, ensuring robust encoding for multilingual support." //[cite: 2]
            ]
        },
        {
            company: "ALX SE Program", //[cite: 2]
            role: "Software Engineering Intern", //[cite: 2]
            period: "Nov 2022 - Mar 2024", //[cite: 1, 2]
            location: "Remote",
            achievements: [
                "Completed an intensive software engineering program covering low-level C programming, algorithms, Unix systems, and web development.", //[cite: 1, 2]
                "Built foundational system tools including a custom printf project, a simple Unix shell, and a Monty bytecode interpreter.", //[cite: 2]
                "Developed full-stack portfolio applications, including an Airbnb clone utilizing Python, Flask, and SQLAlchemy.", //[cite: 2]
                "Collaborated on team projects utilizing the MERN stack (MongoDB, Express, React, Node.js) and Mongoose." //[cite: 2]
            ]
        }
    ],
    projects: [
        {
            title: "Job-Queue-Go", //[cite: 1]
            description: "Concurrent, type-safe background job queue system in Go, designed for high throughput, predictable retry backoff, and graceful shutdown.", //[cite: 1]
            tech: ["Go", "Concurrency", "Background Jobs"]
        },
        {
            title: "Order Management System", //[cite: 1]
            description: "Service built with NestJS and TypeORM using PostgreSQL for persistence, Redis for rate limiting, and BullMQ for background email processing.", //[cite: 1]
            tech: ["NestJS", "TypeScript", "PostgreSQL", "Redis"]
        },
        {
            title: "Airbnb Clone", //[cite: 2]
            description: "End-to-end full-stack property management application engineered utilizing Python frameworks and relational data modeling.", //[cite: 2]
            tech: ["Python", "Flask", "SQLAlchemy", "MySQL"]
        }
    ],
    skills: [
        { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Go", "C", "Bash"] }, //[cite: 1, 2]
        { category: "Frameworks & Backend", items: ["Node.js", "Express.js", "NestJS", "Flask", "REST API", "RBAC"] }, //[cite: 1, 2]
        { category: "Databases & Caching", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Sequelize", "TypeORM", "SQLAlchemy", "Mongoose"] }, //[cite: 1, 2]
        { category: "DevOps & Tools", items: ["Docker", "Git", "GitHub", "DeployHQ", "NGINX", "Certbot", "Cloudflare", "Linux"] } //[cite: 1, 2]
    ],
    certifications: [
        "Practical Software Architecture Training - Eng. Hassan Ibrahim", //[cite: 1, 2]
        "ALX Software Engineering Programme - Back-End Specialization", //[cite: 2]
        "JavaScript Pro: Mastering Advanced Concepts and Techniques", //[cite: 2]
        "100 Days of Code: The Complete Python Pro Bootcamp - Udemy", //[cite: 2]
        "Introduction to Computer Science and Programming Using Python - MIT edX", //[cite: 2]
        "CS50: Introduction to Computer Science - Harvard University" //[cite: 2]
    ],
    education: [
        {
            degree: "Bachelor of Dental Surgery (BDS)", //[cite: 1, 2]
            institution: "Zagazig University", //[cite: 1, 2]
            year: "Jun 2024" //[cite: 1, 2]
        }
    ]
};