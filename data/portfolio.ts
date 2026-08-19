export const portfolioData = {
    personal: {
        name: "Mostafa Ehab",
        title: "Software Engineer - Backend Specialist",
        email: "contact@mostafaehab.site",
        phone: "+201146260031",
        location: "Cairo, Egypt",
        github: "github.com/mostafaehab96",
        linkedin: "linkedin.com/in/mostafaehab",
        languages: "Arabic (Native), English (Fluent)",
        photo: "/IMG-20250331-WA0043.jpg"
    },
    summary: "Backend Developer and Software Engineer with production experience building and maintaining scalable REST APIs and relational data layers using Node.js, TypeScript, Express, NestJS, and PostgreSQL. Focused on writing clean backend code, improving existing systems, refactoring legacy architecture, and documenting technical workflows.",
    experience: [
        {
            company: "Helpoo",
            role: "Backend Engineer",
            period: "Dec 2024 - Present",
            location: "Cairo, Egypt",
            achievements: [
                "Implemented sophisticated database operations, geolocation-based sorting, and complex queries using Sequelize ORM and raw SQL in PostgreSQL.",
                "Built robust RESTful APIs using Node.js/Express with role-based access control (RBAC), data validation, and error handling.",
                "Designed and built Redis-based job scheduling systems (BullMQ) for time-sensitive operations and background processing.",
                "Refactored undocumented legacy codebases toward a layered architecture and led modernization efforts using NestJS and TypeORM.",
                "Diagnosed and resolved critical server outages, reducing downtime, and collaborated with operations to maintain high service uptime.",
                "Automated CI/CD deployment pipelines and configured Linux-based servers using DeployHQ, Cloudflare, NGINX, and Certbot.",
                "Integrated third-party APIs such as WATI to automate critical business workflows.",
                "Transformed Excel data into JSON utilizing Python and Pandas, ensuring robust encoding for multilingual support."
            ]
        },
        {
            company: "ALX SE Program",
            role: "Software Engineering Intern",
            period: "Nov 2022 - Mar 2024",
            location: "Remote",
            achievements: [
                "Completed an intensive software engineering program covering low-level C programming, algorithms, Unix systems, and web development.",
                "Built foundational system tools including a custom printf project, a simple Unix shell, and a Monty bytecode interpreter.",
                "Developed full-stack portfolio applications, including an Airbnb clone utilizing Python, Flask, and SQLAlchemy.",
                "Collaborated on team projects utilizing the MERN stack (MongoDB, Express, React, Node.js) and Mongoose."
            ]
        }
    ],
    projects: [
        {
            title: "Job-Queue-Go",
            link: "https://github.com/mostafaehab96/job-queue",
            description: "Concurrent, type-safe background job queue system in Go, designed for high throughput, predictable retry backoff, and graceful shutdown.",
            tech: ["Go", "Concurrency", "Background Jobs"]
        },
        {
            title: "Order Management System",
            link: "https://github.com/mostafaehab96/Order-Inventory-Manager",
            description: "Service built with NestJS and TypeORM using PostgreSQL for persistence, Redis for rate limiting, and BullMQ for background email processing.",
            tech: ["NestJS", "TypeScript", "PostgreSQL", "Redis"]
        },
        {
            title: "Airbnb Clone",
            link: "https://github.com/mostafaehab96/AirBnB_clone_v4",
            description: "End-to-end full-stack property management application engineered utilizing Python frameworks and relational data modeling.",
            tech: ["Python", "Flask", "SQLAlchemy", "MySQL"]
        }
    ],
    skills: [
        { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Go", "C", "Bash"] },
        { category: "Frameworks & Backend", items: ["Node.js", "Express.js", "NestJS", "Flask", "REST API", "RBAC"] },
        { category: "Databases & Caching", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Sequelize", "TypeORM", "SQLAlchemy", "Mongoose"] },
        { category: "DevOps & Tools", items: ["Docker", "Git", "GitHub", "DeployHQ", "NGINX", "Certbot", "Cloudflare", "Linux"] }
    ],
    certifications: [
        { name: "Practical Software Architecture Training - Eng. Hassan Ibrahim", link: "https://www.udemy.com/certificate/UC-f1b36f53-fb40-4928-aef9-8a31964ae386/" },
        { name: "ALX Software Engineering Programme - Back-End Specialization", link: "https://savanna.alxafrica.com/certificates/9yhnZmMc6J" },
        { name: "100 Days of Code: The Complete Python Pro Bootcamp - Udemy", link: "https://www.udemy.com/certificate/UC-7e73eef3-2235-4de9-b313-b24e61e0a89f/" },
        { name: "Introduction to Computer Science and Programming Using Python - MIT edX", link: "https://courses.edx.org/certificates/43560dd412f74bafa71db8402896065f" },
    ],
    education: [
        {
            degree: "Bachelor of Dental Surgery (BDS)",
            institution: "Zagazig University",
            year: "Jun 2024"
        }
    ]
};