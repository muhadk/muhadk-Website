/*
 * Single source of truth for the Projects section (index.html).
 * Rendered by assets/js/projects.js - add/edit projects here only.
 *
 * Fields: title, description, category[], status, tech[], links[{label,url}], featured
 * - category values must match a filter key in projects.js (full-stack, ai-cv, data-research, open-source)
 * - optional role: shown as a small line on the card
 * - optional privateNote: shown as a label instead of link buttons (private / company work)
 * - category key ai-cv is labelled "AI & Computer Vision" (use it for every AI project)
 * - empty tech[] hides the tech row
 * - a link with pending:true is NOT rendered (and a console.info line says why);
 *   remove the flag once the target exists
 * - order here = display order (featured projects are shown first, order kept)
 */
window.PROJECTS = [
    {
        title: "BuildCore ERP (Construction ERP with AI Agents)",
        role: "Full Stack AI Engineer",
        description: "A construction ERP covering operations, HR, finance, inventory and procurement, with AI agents that work on live company data through an MCP server.",
        category: ["full-stack", "ai-cv"],
        status: "Live, ongoing development",
        tech: ["React", "Next.js", "Node.js", "Fastify", "MCP", "RAG", "Claude"], // TODO(owner): database not provided
        links: [],
        privateNote: "Private / company project", // no company name, figures, screenshots or URLs by owner's instruction
        featured: true
    },
    {
        title: "Dartle AMS (Academy Management System)",
        role: "Full Stack Engineer",
        description: "A sports academy management platform that helps academies run daily operations, track player development and manage revenue in one place.",
        category: ["full-stack"],
        status: "Completed",
        tech: ["React", "Go", "PostgreSQL", "MongoDB", "Tailwind CSS", "Bootstrap", "REST API", "Docker"],
        links: [], // TODO(owner): public website link - until then the private label is shown
        privateNote: "Private / company project",
        featured: true
    },
    {
        title: "Football Club Management System (FMS)",
        description: "A platform to run a football club on data, bringing club operations, a unified football data layer and AI-driven scouting intelligence into one system for players, staff, training and recruitment.",
        category: ["full-stack", "ai-cv"],
        status: "Ongoing",
        tech: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "React", "TanStack Start", "Tailwind CSS"],
        links: [
            // Hidden: assets/fms-showcase.pdf does not exist yet (owner asked to hide until added).
            { label: "View Showcase", url: "assets/fms-showcase.pdf", pending: true }
        ],
        featured: true
    },
    {
        title: "SendBot - Job Application Automation",
        description: "A mobile-first PWA that emails job applications through Gmail with the right template and resume, and tracks application history and stats.",
        category: ["full-stack"],
        status: "Completed",
        tech: ["React", "TypeScript", "Go", "PostgreSQL", "Gmail OAuth"],
        links: [
            { label: "GitHub", url: "https://github.com/muhadkprsnl/sendBot" }
        ],
        featured: false
    },
    {
        title: "AI Football Player Tracking System",
        description: "Computer vision system that turns match video into structured data: player and ball detection, tracking, team classification and pitch-level visualisation.",
        category: ["ai-cv"],
        status: "Completed",
        tech: ["Python", "YOLOv11", "ByteTrack", "OpenCV", "Scikit-learn", "Pandas", "NumPy", "Plotly", "FastAPI"],
        links: [
            { label: "GitHub", url: "https://github.com/muhadkprsnl/Player-tracking" }
        ],
        featured: true
    },
    {
        title: "Project & Issue Tracking System",
        description: "A lightweight, Jira-inspired project management and bug-tracking platform with custom workflows, reporting and role-based access.",
        category: ["full-stack"],
        status: "Completed",
        tech: ["React", "Go (Mux)", "MongoDB", "REST API", "JWT"],
        links: [], // no public link yet - card shows no buttons
        featured: false
    },
    {
        title: "Water Management System",
        description: "An app for tracking water usage, collections, expenses and monthly balances.",
        category: ["full-stack"],
        status: "Completed",
        tech: ["React Native", "Expo", "TypeScript"], // TODO(owner): tech marked "check with me"
        links: [
            { label: "GitHub", url: "https://github.com/muhadkprsnl/WMS" }
        ],
        featured: false
    },
    {
        title: "Juggling Ball Counter",
        description: "Counts football juggles from video using YOLO. After tuning, it reached about 98% accuracy on the tested segment.",
        category: ["ai-cv"],
        status: "Completed",
        tech: ["Python", "YOLO"], // TODO(owner): exact YOLO version
        links: [
            { label: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7420731152098811904/" }
        ],
        featured: false
    },
    {
        title: "Jumping Jack Counter",
        description: "Rep counter built with MediaPipe pose estimation and tested at different camera distances.",
        category: ["ai-cv"],
        status: "Completed",
        tech: ["Python", "MediaPipe"],
        links: [
            { label: "Medium", url: "https://medium.com/@muhadk123/i-built-a-jumping-jack-counter-with-pose-estimation-heres-what-actually-broke-and-how-i-fixed-76c6f23ba7ce" }
        ],
        featured: false
    },
    {
        title: "Kloppy - Open Source Contribution",
        description: "Fixed three crashes in the Wyscout V2 deserializer of kloppy, PySport's open-source football data library.",
        category: ["open-source"],
        status: "Completed (PR #613 merged)",
        tech: ["Python"],
        links: [
            { label: "Pull Request", url: "https://github.com/PySport/kloppy/pull/613" },
            { label: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7513462562525642753/" }
        ],
        featured: false
    },
    {
        title: "Football Player Comparison Radar Chart",
        description: "Visualises and compares football player performance metrics using interactive radar charts.",
        category: ["data-research"],
        status: "Completed",
        tech: ["Python"],
        links: [
            { label: "GitHub", url: "https://github.com/muhadkprsnl/Radar-chart-using-python" },
            { label: "LinkedIn", url: "https://www.linkedin.com/feed/update/urn:li:activity:7448427195410362368/" }
        ],
        featured: false
    }
];
