// js/data.js
const COURSES_DATA = [
  // Web Development 1
  {
    id: 1,
    title: "Complete Web Development Bootcamp 2025",
    instructor: "Sarah Johnson",
    rating: 4.8,
    reviews: 52340,
    price: 89.99,
    oldPrice: 199.99,
    hours: 42,
    level: "Beginner",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    bestseller: true,
    // --- Подробная информация для страницы курса ---
    description: "Master the MERN stack (MongoDB, Express, React, Node) and build stunning, modern web applications. This is the only course you need to become a full-stack developer.",
    requirements: [
        "No prior coding experience is necessary.",
        "A computer with internet access.",
        "Willingness to learn new technologies."
    ],
    learn: [
        "Build 16+ real-world projects, including an e-commerce site.",
        "Master front-end development with React and JavaScript.",
        "Understand back-end development with Node.js and MongoDB.",
        "Deploy your web apps live on the internet."
    ],
    lessons: 280,
    sections: 42
  },
  // Business 1
  {
    id: 2,
    title: "Business Strategy & Entrepreneurship",
    instructor: "Michael Chen",
    rating: 4.9,
    reviews: 38920,
    price: 79.99,
    oldPrice: 149.99,
    hours: 28,
    level: "Intermediate",
    category: "Business",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
    bestseller: false,
    // --- Подробная информация для страницы курса ---
    description: "Learn how to build, launch, and scale a successful business from industry experts. Develop a winning strategy and secure funding.",
    requirements: [
        "Basic understanding of business concepts.",
        "A clear business idea (optional but recommended).",
        "Motivation to succeed."
    ],
    learn: [
        "Develop a professional business plan and financial model.",
        "Master market sizing and competitive analysis.",
        "Learn effective pitch deck creation for investors.",
        "Build and lead high-performing teams."
    ],
    lessons: 150,
    sections: 28
  },
  // Design 1
  {
    id: 3,
    title: "UI/UX Design Masterclass (Figma & Adobe XD)",
    instructor: "Emily Rodriguez",
    rating: 4.9,
    reviews: 45678,
    price: 94.99,
    oldPrice: 179.99,
    hours: 36,
    level: "Beginner",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80",
    bestseller: true,
    // --- Подробная информация для страницы курса ---
    description: "Learn essential UI/UX principles, use modern design tools (Figma, XD), and create beautiful, user-friendly digital products from scratch.",
    requirements: [
        "No prior design experience is needed.",
        "Access to Figma (free) or Adobe XD.",
        "A desire to create stunning interfaces."
    ],
    learn: [
        "Design and prototype high-fidelity mobile and web interfaces.",
        "Conduct user research and usability testing.",
        "Create a professional portfolio of UX/UI projects.",
        "Master typography, color theory, and accessibility principles."
    ],
    lessons: 180,
    sections: 30
  },
  // Data Science 1
  {
    id: 4,
    title: "Data Science Fundamentals with Python and R",
    instructor: "Dr. Alan Grant",
    rating: 4.7,
    reviews: 12000,
    price: 69.99,
    oldPrice: 129.99,
    hours: 50,
    level: "Advanced",
    category: "Data Science",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    bestseller: false,
    // --- Подробная информация для страницы курса ---
    description: "Deep dive into data analysis, machine learning algorithms, and statistical modeling using the industry-leading languages, Python and R.",
    requirements: [
        "Basic high-school level math knowledge.",
        "No prior programming experience required."
    ],
    learn: [
        "Perform data cleaning, manipulation, and visualization.",
        "Implement machine learning algorithms like K-Means and Linear Regression.",
        "Use popular libraries like Pandas, NumPy, and Scikit-learn.",
        "Build predictive models for real-world datasets."
    ],
    lessons: 220,
    sections: 40
  },
  // Web Development 2 (React)
  {
    id: 5,
    title: "React - The Complete Guide (Hooks, Redux & Router)",
    instructor: "Maximilian Schwarzmüller",
    rating: 4.7,
    reviews: 150000,
    price: 99.99,
    oldPrice: 159.99,
    hours: 55,
    level: "Intermediate",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1593720216276-0f7324c46f5e?auto=format&fit=crop&w=600&q=80",
    bestseller: true,
    description: "Go from Zero to an advanced React developer. Learn React Hooks, Redux, React Router, and build large-scale web applications.",
    requirements: [ "Good grasp of JavaScript basics (ES6+)." ],
    learn: [
        "Build single-page applications (SPAs) with React.",
        "Manage complex state using Redux and the Context API.",
        "Master functional components and React Hooks.",
        "Optimize performance and deploy professional apps."
    ],
    lessons: 300,
    sections: 50
  },
  // Web Development 3 (JS)
  {
    id: 6,
    title: "JavaScript Fundamentals for Absolute Beginners",
    instructor: "Andrew Mead",
    rating: 4.6,
    reviews: 87000,
    price: 49.99,
    oldPrice: 99.99,
    hours: 20,
    level: "Beginner",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1581472722159-f24458b8131e?auto=format&fit=crop&w=600&q=80",
    bestseller: false,
    description: "Learn the core concepts of JavaScript, the language of the web. This course is perfect for those who have never coded before.",
    requirements: [ "Basic knowledge of HTML and CSS is helpful but not required." ],
    learn: [
        "Understand variables, data types, loops, and functions.",
        "Work with the Document Object Model (DOM).",
        "Write clean, organized, and effective JavaScript code.",
        "Build a few simple interactive web elements."
    ],
    lessons: 120,
    sections: 25
  },
  // Business 2 (Finance)
  {
    id: 7,
    title: "Financial Modeling and Valuation Analyst (FMVA)",
    instructor: "CFI Team",
    rating: 4.8,
    reviews: 12000,
    price: 129.99,
    oldPrice: 299.99,
    hours: 90,
    level: "Advanced",
    category: "Business",
    image: "https://images.unsplash.com/photo-1582213782176-6997607dd6e7?auto=format&fit=crop&w=600&q=80",
    bestseller: true,
    description: "Become an expert in financial modeling, valuation, and Excel. Essential for investment banking, private equity, and corporate finance roles.",
    requirements: [ "Proficiency in Excel is required.", "Basic accounting and finance knowledge." ],
    learn: [
        "Build 3-statement financial models from scratch.",
        "Master Discounted Cash Flow (DCF) valuation.",
        "Learn advanced Excel functions and shortcuts.",
        "Create professional financial pitch decks."
    ],
    lessons: 450,
    sections: 60
  },
  // Design 2 (Photoshop)
  {
    id: 8,
    title: "Photoshop 2024 Master Course: From Beginner to Pro",
    instructor: "Chad Neuman",
    rating: 4.5,
    reviews: 31000,
    price: 59.99,
    oldPrice: 119.99,
    hours: 18,
    level: "Beginner",
    category: "Design",
    image: "https://images.unsplash.com/photo-1627843075276-8575084930d6?auto=format&fit=crop&w=600&q=80",
    bestseller: false,
    description: "The most comprehensive Photoshop course available. Learn photo manipulation, graphic design, and digital painting.",
    requirements: [ "Adobe Photoshop subscription." ],
    learn: [
        "Retouch photos like a professional.",
        "Create stunning visual effects and compositions.",
        "Design graphics for web and print.",
        "Master layers, masks, and blending modes."
    ],
    lessons: 110,
    sections: 20
  },
  // Data Science 2 (SQL)
  {
    id: 9,
    title: "Complete SQL Bootcamp 2025: Go from Zero to Hero",
    instructor: "Jose Portilla",
    rating: 4.6,
    reviews: 65000,
    price: 49.99,
    oldPrice: 99.99,
    hours: 15,
    level: "Beginner",
    category: "Data Science",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9491?auto=format&fit=crop&w=600&q=80",
    bestseller: true,
    description: "Learn the fundamentals of SQL and database management quickly and efficiently. Essential for data analysts and developers.",
    requirements: [ "No prior database experience is necessary." ],
    learn: [
        "Write complex queries using JOINs and aggregates.",
        "Understand database design and normalization.",
        "Master CRUD operations (Create, Read, Update, Delete).",
        "Work with PostgreSQL, MySQL, and other popular databases."
    ],
    lessons: 80,
    sections: 15
  },
  // Photography 1
  {
    id: 10,
    title: "Photography Masterclass: A Complete Guide",
    instructor: "Phil Ebiner",
    rating: 4.7,
    reviews: 180000,
    price: 39.99,
    oldPrice: 79.99,
    hours: 25,
    level: "Beginner",
    category: "Photography",
    image: "https://images.unsplash.com/photo-1502945015242-adac5434133b?auto=format&fit=crop&w=600&q=80",
    bestseller: true,
    description: "Learn how to use your DSLR or mirrorless camera to take amazing photos. Covers lighting, composition, and post-processing.",
    requirements: [ "Any digital camera (DSLR, mirrorless, or even a modern smartphone)." ],
    learn: [
        "Master the exposure triangle (Aperture, Shutter Speed, ISO).",
        "Take professional-quality photos in various settings (portraits, landscapes).",
        "Edit and enhance your images using software.",
        "Understand advanced composition rules."
    ],
    lessons: 130,
    sections: 22
  }
];