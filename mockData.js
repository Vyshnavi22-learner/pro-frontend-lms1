/* eslint-disable no-script-url */
export const MOCK_COURSES = [
  { id: 1, title: "Complete Python Bootcamp", description: "Go from zero to hero in Python. Learn variables, functions, OOP, file I/O, and build 5 real projects.", category: "Programming", level: "Beginner", lessonCount: 42, enrolledCount: 3241, instructorName: "Dr. Sarah Chen", emoji: "🐍", coverColor: "linear-gradient(135deg,#3b82f6,#1d4ed8)", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=340&fit=crop&q=80", rating: 4.9 },
  { id: 2, title: "UI/UX Design Masterclass", description: "Learn Figma from scratch, design systems, user research, and ship beautiful products people love.", category: "Design", level: "Intermediate", lessonCount: 38, enrolledCount: 2187, instructorName: "Marco Vitelli", emoji: "🎨", coverColor: "linear-gradient(135deg,#ec4899,#9333ea)", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=340&fit=crop&q=80", rating: 4.8 },
  { id: 3, title: "Data Science with Pandas", description: "Master data wrangling, visualization, and machine learning pipelines using Python's most powerful library.", category: "Data Science", level: "Intermediate", lessonCount: 55, enrolledCount: 1890, instructorName: "Prof. Aiko Tanaka", emoji: "📊", coverColor: "linear-gradient(135deg,#10b981,#059669)", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop&q=80", rating: 4.7 },
  { id: 4, title: "React & Next.js Complete Guide", description: "Build full-stack web apps with React hooks, context, server components, and deploy to production.", category: "Programming", level: "Advanced", lessonCount: 61, enrolledCount: 4102, instructorName: "James O'Brien", emoji: "⚛️", coverColor: "linear-gradient(135deg,#06b6d4,#0284c7)", image: "https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=600&h=340&fit=crop&q=80", rating: 5.0 },
  { id: 5, title: "Digital Marketing Fundamentals", description: "SEO, social media strategy, paid ads, email funnels — everything you need to grow any business online.", category: "Marketing", level: "Beginner", lessonCount: 29, enrolledCount: 1560, instructorName: "Priya Nair", emoji: "📱", coverColor: "linear-gradient(135deg,#f59e0b,#d97706)", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop&q=80", rating: 4.6 },
  { id: 6, title: "Music Theory for Producers", description: "Understand scales, chords, rhythm, and harmony so you can write and produce music that moves people.", category: "Music", level: "Beginner", lessonCount: 33, enrolledCount: 987, instructorName: "Leon Baptiste", emoji: "🎵", coverColor: "linear-gradient(135deg,#8b5cf6,#7c3aed)", image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=340&fit=crop&q=80", rating: 4.8 },
  { id: 7, title: "JavaScript: The Complete Guide", description: "Master modern JavaScript — ES6+, async/await, DOM manipulation, and build interactive web apps from scratch.", category: "Programming", level: "Beginner", lessonCount: 58, enrolledCount: 5320, instructorName: "Alex Rivera", emoji: "🟨", coverColor: "linear-gradient(135deg,#f59e0b,#d97706)", image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=340&fit=crop&q=80", rating: 4.9 },
  { id: 8, title: "Brand Identity Design", description: "Create stunning logos, brand guidelines, and visual identities. Master typography, color theory, and Adobe Illustrator.", category: "Design", level: "Beginner", lessonCount: 31, enrolledCount: 1420, instructorName: "Sofia Mendes", emoji: "✏️", coverColor: "linear-gradient(135deg,#f43f5e,#e11d48)", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=340&fit=crop&q=80", rating: 4.7 },
  { id: 9, title: "Machine Learning A–Z", description: "From linear regression to neural networks. Build and deploy real ML models using scikit-learn and TensorFlow.", category: "Data Science", level: "Advanced", lessonCount: 74, enrolledCount: 2980, instructorName: "Prof. Aiko Tanaka", emoji: "🤖", coverColor: "linear-gradient(135deg,#0ea5e9,#0284c7)", image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=340&fit=crop&q=80", rating: 4.8 },
  { id: 10, title: "Startup Business Fundamentals", description: "Validate your idea, build an MVP, find product-market fit, and pitch to investors with confidence.", category: "Business", level: "Beginner", lessonCount: 27, enrolledCount: 1875, instructorName: "David Park", emoji: "🚀", coverColor: "linear-gradient(135deg,#6366f1,#4f46e5)", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=340&fit=crop&q=80", rating: 4.6 },
  { id: 11, title: "Content Marketing & SEO", description: "Drive organic traffic with strategic content. Learn keyword research, on-page SEO, blogging, and link building.", category: "Marketing", level: "Intermediate", lessonCount: 34, enrolledCount: 2100, instructorName: "Priya Nair", emoji: "✍️", coverColor: "linear-gradient(135deg,#10b981,#059669)", image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=340&fit=crop&q=80", rating: 4.7 },
  { id: 12, title: "Guitar for Beginners", description: "Learn to play your first chords, strumming patterns, and songs within weeks. Acoustic and electric covered.", category: "Music", level: "Beginner", lessonCount: 28, enrolledCount: 1340, instructorName: "Leon Baptiste", emoji: "🎸", coverColor: "linear-gradient(135deg,#f97316,#ea580c)", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=340&fit=crop&q=80", rating: 4.9 },
  { id: 13, title: "Node.js & Express API Development", description: "Build scalable REST APIs with Node.js, Express, MongoDB, authentication, and deploy to AWS.", category: "Programming", level: "Intermediate", lessonCount: 47, enrolledCount: 2650, instructorName: "James O'Brien", emoji: "🟢", coverColor: "linear-gradient(135deg,#22c55e,#16a34a)", image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=340&fit=crop&q=80", rating: 4.8 },
  { id: 14, title: "Motion Design with After Effects", description: "Create jaw-dropping animations, kinetic typography, and motion graphics for film, social, and apps.", category: "Design", level: "Intermediate", lessonCount: 44, enrolledCount: 980, instructorName: "Sofia Mendes", emoji: "🎬", coverColor: "linear-gradient(135deg,#a855f7,#7c3aed)", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=340&fit=crop&q=80", rating: 4.6 },
  { id: 15, title: "Financial Modeling & Valuation", description: "Build Excel models used by Wall Street analysts. DCF, LBO, M&A, and comparable company analysis.", category: "Business", level: "Advanced", lessonCount: 52, enrolledCount: 1460, instructorName: "David Park", emoji: "💹", coverColor: "linear-gradient(135deg,#14b8a6,#0d9488)", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop&q=80", rating: 4.9 },
  { id: 16, title: "SQL & Database Design", description: "Write complex queries, design normalized schemas, and work with PostgreSQL, MySQL, and cloud databases.", category: "Data Science", level: "Beginner", lessonCount: 36, enrolledCount: 3100, instructorName: "Dr. Sarah Chen", emoji: "🗄️", coverColor: "linear-gradient(135deg,#f59e0b,#b45309)", image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&h=340&fit=crop&q=80", rating: 4.7 },
];

export const CATEGORIES = ["All", "Programming", "Design", "Business", "Marketing", "Data Science", "Music"];

export const STATS = [
  { num: "48K+", label: "Active Students", icon: "👩‍🎓" },
  { num: "1.2K+", label: "Expert Instructors", icon: "🏫" },
  { num: "12K+", label: "Courses Available", icon: "📚" },
  { num: "94%", label: "Completion Rate", icon: "🏆" },
];

export const TESTIMONIALS = [
  { name: "Aisha Patel", role: "Frontend Dev @ Stripe", text: "LearnHub completely changed my career. I went from marketing to frontend in 8 months using courses here.", avatar: "A", color: "#6C63FF" },
  { name: "Tom Eriksson", role: "Data Analyst @ Spotify", text: "The Data Science courses are genuinely world-class. Better than anything I found on other platforms.", avatar: "T", color: "#10b981" },
  { name: "Nina Okonkwo", role: "UX Lead @ Figma", text: "Marco's Design Masterclass is the reason I got my job. The projects in the course built my whole portfolio.", avatar: "N", color: "#ec4899" },
];

export const SEED_LESSONS = {
  1: [
    { title: "Introduction & Environment Setup", content: "Install Python 3.12 and VS Code. Run your first script and explore the REPL.", duration: "12 min" },
    { title: "Variables, Data Types & Operators", content: "Learn int, float, str, bool, and None. Practice arithmetic and comparison operators.", duration: "18 min" },
    { title: "Control Flow: if / elif / else", content: "Write conditional logic using if, elif, and else. Explore truthy and falsy values.", duration: "15 min" },
    { title: "Loops: for & while", content: "Iterate over lists and ranges with for loops. Use while with break and continue.", duration: "20 min" },
    { title: "Functions & Scope", content: "Define functions with def. Use positional, keyword, default arguments, and *args.", duration: "22 min" },
  ],
  2: [
    { title: "Introduction to UX Thinking", content: "Learn the difference between UI and UX. Understand user goals, pain points, and empathy mapping.", duration: "14 min" },
    { title: "Figma Interface & Basics", content: "Navigate Figma's workspace. Create frames, shapes, and text. Use auto-layout for responsive designs.", duration: "20 min" },
    { title: "User Research Methods", content: "Conduct user interviews and surveys. Synthesize findings into personas and journey maps.", duration: "18 min" },
    { title: "Wireframing & Prototyping", content: "Build low-fidelity wireframes quickly. Link screens into a clickable prototype for user testing.", duration: "22 min" },
    { title: "Design Systems & Components", content: "Create reusable components, color styles, and text styles. Build a consistent design system.", duration: "25 min" },
  ],
  3: [
    { title: "Setting Up Your Data Environment", content: "Install Anaconda and Jupyter Notebook. Import pandas and load your first CSV dataset.", duration: "12 min" },
    { title: "DataFrames & Series", content: "Understand the core pandas data structures. Select, filter, and slice rows and columns.", duration: "20 min" },
    { title: "Cleaning Messy Data", content: "Handle missing values, duplicates, and wrong data types. Use fillna, dropna, and astype.", duration: "22 min" },
    { title: "Grouping & Aggregation", content: "Use groupby to summarize data. Apply aggregate functions like sum, mean, and count.", duration: "18 min" },
    { title: "Data Visualization with Matplotlib", content: "Plot bar charts, line graphs, and histograms using matplotlib directly from a DataFrame.", duration: "20 min" },
  ],
  4: [
    { title: "React Fundamentals Review", content: "Recap JSX, components, props, and state. Refactor a class component to hooks.", duration: "16 min" },
    { title: "useState & useEffect Deep Dive", content: "Understand hook rules, dependency arrays, cleanup functions, and common pitfalls.", duration: "24 min" },
    { title: "Context API & useReducer", content: "Lift state out of prop-drilling. Create a global theme and auth context from scratch.", duration: "28 min" },
    { title: "Next.js 14 App Router", content: "File-based routing with the App Router. Server vs Client Components, layouts, and error.tsx.", duration: "32 min" },
  ],
  5: [
    { title: "What Is Digital Marketing?", content: "Overview of channels: SEO, paid ads, email, and social. Understand the marketing funnel.", duration: "10 min" },
    { title: "SEO Fundamentals", content: "Learn how search engines index pages. Optimize titles, meta descriptions, and on-page content.", duration: "18 min" },
    { title: "Running Google Ads", content: "Set up a Google Ads campaign. Choose keywords, write ad copy, and set a daily budget.", duration: "20 min" },
    { title: "Social Media Strategy", content: "Pick the right platforms for your audience. Plan a content calendar and measure engagement.", duration: "16 min" },
    { title: "Email Marketing & Funnels", content: "Build an email list with a lead magnet. Create a welcome sequence that converts subscribers.", duration: "18 min" },
  ],
  6: [
    { title: "How Music Works", content: "Understand pitch, rhythm, and tempo. Learn how notes are organized into scales.", duration: "12 min" },
    { title: "Major & Minor Scales", content: "Build major and minor scales from any root note. Understand whole and half steps.", duration: "16 min" },
    { title: "Chords & Chord Progressions", content: "Construct triads and seventh chords. Use the I–IV–V–I progression as your creative foundation.", duration: "18 min" },
    { title: "Rhythm & Time Signatures", content: "Read and write rhythms in 4/4 and 3/4 time. Understand note values and rests.", duration: "14 min" },
    { title: "Applying Theory in Your DAW", content: "Use your DAW's piano roll to compose a 4-bar loop applying scales and chords.", duration: "22 min" },
  ],
  7: [
    { title: "JavaScript Basics", content: "Variables with let and const, data types, and basic operators. Write your first JS program.", duration: "14 min" },
    { title: "Functions & Arrow Functions", content: "Declare functions and use arrow function syntax. Understand scope, hoisting, and closures.", duration: "18 min" },
    { title: "Arrays & Objects", content: "Work with arrays using map, filter, and reduce. Create and destructure objects.", duration: "20 min" },
    { title: "DOM Manipulation", content: "Select elements with querySelector. Add event listeners and update content dynamically.", duration: "22 min" },
    { title: "Async JavaScript & Fetch", content: "Understand promises and async/await. Fetch data from an API and display it on the page.", duration: "24 min" },
  ],
  8: [
    { title: "What Makes a Strong Brand?", content: "Study iconic logos and brand identities. Understand what makes a brand memorable and trustworthy.", duration: "12 min" },
    { title: "Typography Fundamentals", content: "Learn serif vs sans-serif, type hierarchy, and pairing fonts. Practice in Adobe Illustrator.", duration: "18 min" },
    { title: "Color Theory for Branding", content: "Understand color psychology and how to build a cohesive brand palette using color wheels.", duration: "16 min" },
    { title: "Logo Design Process", content: "Sketch concepts, refine in Illustrator, and deliver logo variations for different use cases.", duration: "24 min" },
    { title: "Building Brand Guidelines", content: "Compile usage rules for logo, color, typography, and tone of voice into a brand guide document.", duration: "20 min" },
  ],
  9: [
    { title: "ML Workflow Overview", content: "Understand the end-to-end ML pipeline: data, model, training, evaluation, deployment.", duration: "14 min" },
    { title: "Linear & Logistic Regression", content: "Build your first models with scikit-learn. Evaluate with MSE, accuracy, and confusion matrices.", duration: "22 min" },
    { title: "Decision Trees & Random Forests", content: "Learn tree-based models. Tune max_depth and n_estimators to avoid overfitting.", duration: "20 min" },
    { title: "Neural Networks with TensorFlow", content: "Build a simple neural network using Keras. Understand layers, activation functions, and backprop.", duration: "30 min" },
    { title: "Model Deployment", content: "Save your trained model and serve it via a REST API using Flask or FastAPI.", duration: "25 min" },
  ],
  10: [
    { title: "Finding a Problem Worth Solving", content: "Use customer discovery to find real pain points. Validate demand before building anything.", duration: "14 min" },
    { title: "Building Your MVP", content: "Define the smallest version of your product. Use no-code tools or a simple prototype to test fast.", duration: "18 min" },
    { title: "Product-Market Fit", content: "Learn the signs of PMF. Use retention data and user interviews to know when you've found it.", duration: "16 min" },
    { title: "Business Models & Revenue", content: "Explore SaaS, marketplace, and service models. Build a simple revenue projection spreadsheet.", duration: "20 min" },
    { title: "Pitching to Investors", content: "Structure a compelling pitch deck. Tell your story: problem, solution, traction, ask.", duration: "22 min" },
  ],
  11: [
    { title: "Content Strategy Basics", content: "Define your audience, goals, and content pillars. Learn the difference between owned and earned media.", duration: "12 min" },
    { title: "Keyword Research", content: "Use free tools to find high-value keywords. Understand search intent and keyword difficulty.", duration: "18 min" },
    { title: "Writing SEO-Friendly Content", content: "Structure posts with proper headings, internal links, and optimized meta tags.", duration: "16 min" },
    { title: "Link Building Tactics", content: "Earn backlinks through guest posts, resource pages, and digital PR outreach.", duration: "20 min" },
    { title: "Measuring Content Performance", content: "Track organic traffic, rankings, and conversions using Google Search Console and Analytics.", duration: "16 min" },
  ],
  12: [
    { title: "Getting to Know Your Guitar", content: "Learn the parts of the guitar, how to hold it, and how to tune with a clip-on tuner.", duration: "10 min" },
    { title: "Your First Chords: G, C, D", content: "Learn three essential open chords. Practice clean finger placement and smooth switching.", duration: "16 min" },
    { title: "Strumming Patterns", content: "Master downstrokes and basic up-down patterns. Play in time using a metronome.", duration: "14 min" },
    { title: "Your First Song", content: "Combine G, C, and D into a real song. Focus on smooth chord transitions and steady rhythm.", duration: "18 min" },
    { title: "Barre Chords Intro", content: "Understand the barre chord shape and how it moves up the fretboard to any key.", duration: "20 min" },
  ],
  13: [
    { title: "Node.js & the Event Loop", content: "Understand how Node handles async I/O. Set up a project with npm and write your first server.", duration: "14 min" },
    { title: "Building Routes with Express", content: "Create GET, POST, PUT, DELETE routes. Use route parameters and query strings.", duration: "18 min" },
    { title: "Connecting MongoDB", content: "Use Mongoose to define schemas and models. Perform CRUD operations on a MongoDB database.", duration: "22 min" },
    { title: "Authentication with JWT", content: "Implement register and login endpoints. Hash passwords with bcrypt and sign JWT tokens.", duration: "26 min" },
    { title: "Deploying to AWS", content: "Package your app and deploy to EC2. Set up environment variables and PM2 for process management.", duration: "24 min" },
  ],
  14: [
    { title: "After Effects Interface", content: "Navigate the timeline, composition panel, and effects library. Create your first composition.", duration: "14 min" },
    { title: "Keyframe Animation", content: "Animate position, scale, and opacity with keyframes. Use easing curves for smooth motion.", duration: "20 min" },
    { title: "Kinetic Typography", content: "Animate text layer by layer. Use text animators to create dynamic word and letter effects.", duration: "22 min" },
    { title: "Motion Graphics Templates", content: "Build reusable MOGRT templates for titles and lower thirds. Export for Premiere Pro.", duration: "18 min" },
    { title: "Exporting for Social & Web", content: "Render with Adobe Media Encoder. Choose the right format and compression for each platform.", duration: "16 min" },
  ],
  15: [
    { title: "Excel for Finance", content: "Master shortcuts, named ranges, and financial formatting. Build clean, professional spreadsheets.", duration: "16 min" },
    { title: "Discounted Cash Flow (DCF)", content: "Project free cash flows, build a WACC, and calculate terminal value to find intrinsic value.", duration: "28 min" },
    { title: "Comparable Company Analysis", content: "Pull EV/EBITDA and P/E multiples from comps to benchmark a target company's valuation.", duration: "22 min" },
    { title: "Leveraged Buyout (LBO) Model", content: "Build a simple LBO from scratch. Model debt schedules, returns, and IRR for a PE acquisition.", duration: "30 min" },
    { title: "Mergers & Acquisitions", content: "Model accretion/dilution for a stock-for-stock deal. Understand synergies and goodwill.", duration: "26 min" },
  ],
  16: [
    { title: "Introduction to Databases", content: "Understand relational databases, tables, rows, and columns. Install PostgreSQL locally.", duration: "10 min" },
    { title: "Basic SQL Queries", content: "Write SELECT, WHERE, ORDER BY, and LIMIT queries to retrieve and filter data.", duration: "16 min" },
    { title: "Joins & Relationships", content: "Use INNER, LEFT, and RIGHT JOINs to combine data across multiple tables.", duration: "20 min" },
    { title: "Aggregates & Grouping", content: "Use COUNT, SUM, AVG with GROUP BY and HAVING to summarize large datasets.", duration: "18 min" },
    { title: "Database Design & Normalization", content: "Design schemas in 1NF, 2NF, and 3NF. Use primary and foreign keys to enforce integrity.", duration: "22 min" },
  ],
};
