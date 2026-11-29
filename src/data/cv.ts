export interface CVRole {
    title: string;
    date: string;
    details?: string[];
}

// An entry has either a single title/details, or several roles at the same institution.
export interface CVEntry {
    date: string;
    institution: string;
    title?: string;
    details?: string[];
    roles?: CVRole[];
}

export const cvData: {
    education: CVEntry[];
    experience: CVEntry[];
    skills: { category: string; items: string }[];
    certifications: string[];
    languages: { name: string; level: string }[];
} = {

    education: [
        {
            date: "2021 - 2026",
            title: "BSc in Software Engineering",
            institution: "Izmir University of Economics",
            details: [
                "Relevant courses: Object Oriented Programming, Data Structures & Algorithms, Database Systems, Concepts of Programming Languages, Software Architecture, Systems Programming, Artificial Intelligence & Expert Systems, Software Project Management, Software Verification & Validation, Data Science, Digital Image Processing",
                "GPA: 3.94/4.0",
            ],
        },
        {
            date: "2017 - 2021",
            title: "High School Diploma",
            institution: "İzmir Atatürk High School",
        },
    ],

    experience: [
        {
            date: "January 2026 - Present",
            institution: "HubX",
            roles: [
                {
                    title: "Machine Learning Engineer",
                    date: "July 2026 - Present",
                    details: [
                        "Build and deploy GPU inference services for generative image and video models.",
                        "Scale model serving across multiple cloud providers with Terraform.",
                        "Develop the platform's backend and API, including request routing, monitoring and analytics.",
                    ],
                },
                {
                    title: "Intern",
                    date: "January 2026 - July 2026",
                },
            ],
        },
        {
            date: "April 2025 - June 2026",
            title: "Undergraduate Teaching Assistant",
            institution: "Izmir University of Economics",
            details: ["Assisted students during laboratory sessions in \"Introduction to Programming\", \"Concepts of Programming Languages\" and \"Software Architecture\" courses.",
                "Collaborated with course instructors to deliver lab activities.",
                "Assisted courses: <a href='https://se.ieu.edu.tr/en/syllabus/type/read/id/SE+113' target='_blank' rel='noopener noreferrer'>SE 113</a>, <a href='https://se.ieu.edu.tr/en/syllabus/type/read/id/SE+115' target='_blank' rel='noopener noreferrer'>SE 115</a>, <a href='https://se.ieu.edu.tr/en/syllabus/type/read/id/SE+323' target='_blank' rel='noopener noreferrer'>SE 323</a>, <a href='https://se.ieu.edu.tr/en/syllabus/type/read/id/SE+311' target='_blank' rel='noopener noreferrer'>SE 311</a>."],
        },
        {
            date: "June 2025 - July 2025",
            title: "Intern",
            institution: "ASELSAN",
        },
    ],

    skills: [
        { category: "Languages", items: "Python, TypeScript, JavaScript, Java, C/C++, SQL" },
        { category: "ML & AI", items: "PyTorch, vLLM, TensorRT-LLM" },
        { category: "Infrastructure", items: "Docker, Kubernetes, Terraform, AWS, Grafana, OpenTelemetry, CI/CD" },
        { category: "Backend", items: "FastAPI, Node.js, PostgreSQL, MongoDB" },
        { category: "Frontend", items: "React, Next.js, Tailwind CSS" },
        { category: "Tools", items: "Git, Linux" },
    ],

    certifications: [
        // "AWS Certified Developer - Associate (2023)",
        // "Google Cloud Professional (2022)",
    ],

    languages: [
        { name: "Turkish", level: "Native" },
        { name: "English", level: "Fluent" },
    ],
};
