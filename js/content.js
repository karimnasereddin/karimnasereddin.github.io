// =========================================================================
// CONTENT.JS: ALL EDITABLE WEBSITE CONTENT LIVES IN THIS FILE.
//
// To change any text on the site (bio, projects, jobs, skills, links,
// photos), edit the values below, save, and refresh the browser
// (Cmd + Shift + R). You never need to touch the .html or .css files.
//
// Rules for editing safely:
//   • Only change text inside the quotes " ".
//   • Keep the { } [ ] , : characters exactly where they are.
//   • To ADD an entry (a project, job, photo...), copy an existing
//     { ... } block in the same list, paste it after a comma, and edit it.
//   • An empty list [] or empty text "" simply hides that piece. Nothing
//     shows up as an empty box.
//
// Every spot meant for editing is marked "EDIT HERE".
// Text that still needs checking is marked "DRAFT".
//
// NOTE: keep this a plain script (no import/export). It loads before main.js.
// =========================================================================

const siteContent = {

  // ---------------------------------------------------------------------
  // SITE-WIDE: header, footer, contact details used everywhere
  // ---------------------------------------------------------------------
  site: {
    name: "Karim Nasereddin",
    shortName: "KN",
    role: "BBA Student · Wilfrid Laurier University", // EDIT HERE
    location: "Waterloo, Ontario, Canada", // EDIT HERE
    email: "karimnasereddin7@gmail.com", // EDIT HERE
    phone: "(905) 616-2565", // EDIT HERE. Set to "" to hide it everywhere.
    linkedin: "https://www.linkedin.com/in/karimnasereddin/", // EDIT HERE
    github: "https://github.com/karimnasereddin", // EDIT HERE
    // Is Karim currently open to opportunities? Shows a small status line.
    availability: "Open to internships and new opportunities", // EDIT HERE. "" hides it.
  },

  // ---------------------------------------------------------------------
  // RESUMES: every "Resume" button opens a menu with these two PDFs.
  // To update one: replace its file in assets/ (keep the same name),
  // then change lastUpdated. The first one is listed first everywhere.
  // (assets/resume.pdf is an extra copy of the Finance resume, so older
  // links people already have keep working. Replace it too when updating.)
  // ---------------------------------------------------------------------
  resume: {
    lastUpdated: "December 2026", // EDIT HERE
    versions: [ // EDIT HERE
      {
        label: "Finance",
        note: "Finance, strategy and client-facing roles",
        pdf: "assets/resume-finance.pdf",
        downloadName: "Karim-Nasereddin-Resume-Finance.pdf",
      },
      {
        label: "Data Analytics",
        note: "Data, modelling and analytics roles",
        pdf: "assets/resume-data.pdf",
        downloadName: "Karim-Nasereddin-Resume-Data-Analytics.pdf",
      },
    ],
  },

  // ---------------------------------------------------------------------
  // HOME PAGE (index.html)
  // ---------------------------------------------------------------------
  home: {
    eyebrow: "Second-year BBA · Wilfrid Laurier University", // EDIT HERE
    // The tagline. Wrap ONE word in *stars* to give it the italic accent style.
    tagline: "Curious by nature. Driven by *challenges*. Always learning.", // EDIT HERE
    // One or two sentences under the tagline.
    introBody:
      "I'm a business student who likes to know how things work, from a " +
      "credit-risk model to a Roblox game people actually play.", // EDIT HERE

    headshot: "assets/photos/headshot.jpg", // EDIT HERE
    headshotAlt: "Karim Nasereddin smiling, wearing a grey cable-knit quarter-zip", // EDIT HERE

    // The row of quick highlights under the hero. Only real, checkable facts.
    highlights: [ // EDIT HERE
      { value: "1,700+", label: "first-year BBA students in the Cineplex case. My team reached the semi-finals." },
      { value: "6,000+", label: "visits across the two Roblox games I designed and launched." },
      { value: "Provincials", label: "reached with DECA while leading my high school chapter." },
    ],

    // Which projects appear on the home page (use each project's "id" below).
    featuredProjects: ["scrub-in", "cineplex-case", "german-credit-risk", "student-cost-calculator"], // EDIT HERE

    interestsHeading: "Beyond the *desk*",
    interestsBody: "Trails, lakes, campsites, and good company.", // EDIT HERE
  },

  // ---------------------------------------------------------------------
  // ABOUT PAGE (about.html)
  // The middle of the page is a set of tabs: each "sections" entry is a
  // tab, followed by two automatic tabs for "interests" and "values".
  // ---------------------------------------------------------------------
  about: {
    heading: "Hi, I'm *Karim*.",
    lede:
      "A Wilfrid Laurier BBA student intending to pursue a Finance concentration " +
      "and a Financial Mathematics & Analytics minor, with strong interests in private equity, " +
      "financial analysis and data analytics.", // EDIT HERE

    portrait: "assets/photos/portrait-trail.jpg", // EDIT HERE
    portraitAlt: "Karim smiling on a leaf-covered trail in the fall", // EDIT HERE

    // Keep each to 2–3 short sentences.
    sections: [ // EDIT HERE
      {
        tab: "Background",
        text:
          "Born in Dubai, raised in Canada. Having roots in more than one place " +
          "taught me to value different perspectives. Today I'm in my second " +
          "year of a BBA at Wilfrid Laurier University.",
      },
      {
        tab: "What interests me",
        text:
          "Business, data analytics, and working with computers and math. I'm " +
          "drawn to private equity and financial analysis, with a focus on capital " +
          "allocation and measurable performance outcomes: where the money goes, " +
          "and what it returns.",
      },
      {
        tab: "What drives me",
        text:
          "Curiosity, and a real desire to understand the world around me. I love " +
          "learning how things work, exploring new ideas, and finding creative " +
          "ways to bring my thoughts to life. I enjoy the process as much as the outcome.",
      },
    ],

    interestsTab: "What I'm into",
    // "group" decides which column it appears in.
    // "icon" options: briefcase, chart, database, cpu, sigma, compass,
    // mountain, tent, run, users, chat, book
    interests: [ // EDIT HERE
      { group: "Curious about", name: "Business & entrepreneurship", icon: "briefcase" },
      { group: "Curious about", name: "Finance & private equity", icon: "chart" },
      { group: "Curious about", name: "Data & analytics", icon: "database" },
      { group: "Curious about", name: "Computers, tech & AI", icon: "cpu" },
      { group: "Curious about", name: "Hard problems & maths", icon: "sigma" },
      { group: "Curious about", name: "How the world works", icon: "compass" },
      { group: "Love doing", name: "Mountaineering & hiking", icon: "mountain" },
      { group: "Love doing", name: "Camping & the outdoors", icon: "tent" },
      { group: "Love doing", name: "Fitness & sports", icon: "run" },
      { group: "Love doing", name: "Time with friends & family", icon: "users" },
      { group: "Love doing", name: "Meeting new people", icon: "chat" },
      { group: "Love doing", name: "Learning new things", icon: "book" },
    ],

    valuesTab: "What I value",
    values: [ // EDIT HERE
      { name: "Curiosity", text: "Asking why, then going to find out." },
      { name: "Growth", text: "Picking the challenge that stretches me." },
      { name: "Collaboration", text: "The best ideas rarely come from one person." },
      { name: "Optimism", text: "Expecting things can work, then helping them work." },
      { name: "Community", text: "Showing up for the people around me." },
    ],
  },

  // ---------------------------------------------------------------------
  // PHOTOS: adventures, hiking, camping (About + Home pages)
  // To add one: put the image in assets/photos/, then add a line below.
  // The first 4 also appear on the home page.
  // ---------------------------------------------------------------------
  photos: [ // EDIT HERE
    { src: "assets/photos/lookout-hike.jpg", caption: "Mid-hike lookout", alt: "Karim with a hiking backpack looking out over a bright blue lake through cedar trees" },
    { src: "assets/photos/cliff-lake.jpg", caption: "On the edge", alt: "Karim standing on a rocky cliff above clear turquoise water" },
    { src: "assets/photos/golden-forest.jpg", caption: "Golden hour in the woods", alt: "Sunlight through a forest of tall trees with golden autumn leaves" },
    { src: "assets/photos/night-stars.jpg", caption: "Stars from camp", alt: "Night sky full of stars framed by tree tops at a campsite" },
    { src: "assets/photos/field-clouds.jpg", caption: "Big skies", alt: "Karim standing in a wide field under dramatic grey clouds" },
    { src: "assets/photos/night-fox.jpg", caption: "A visitor at camp", alt: "A red fox sitting on the grass by a lake at night" },
    { src: "assets/photos/field-sunny.jpg", caption: "Fall afternoons", alt: "Karim smiling in a sunny green field under a clear blue sky" },
  ],

  // ---------------------------------------------------------------------
  // EXPERIENCE & EDUCATION PAGE (experience.html): three groups of roles.
  //
  // Each role shows its title, organization, dates and "highlights"
  // straight away. "details" and "skills" appear when a visitor clicks
  // "More details". "photo" shows beside the role (click to enlarge).
  //
  // "id" is used for links like experience.html#laurier-stadium
  // (lowercase, dashes, no spaces).
  // "icon" options: stadium, chefhat, coffee, trophy, presentation,
  // gamepad, cart, briefcase, users, chart
  // ---------------------------------------------------------------------
  // LEADERSHIP & COMPETITIONS
  // ---------------------------------------------------------------------
  leadership: [ // EDIT HERE
    {
      id: "cineplex-case",
      role: "Case Competition Team Lead · Semi-Finalist",
      type: "University case competition",
      icon: "trophy",
      organization: "Cineplex Live Case Competition",
      place: "Wilfrid Laurier University · Waterloo, ON",
      dates: "Oct 2025 – Dec 2025",
      highlights: [
        "Led my team to the semi-finals out of 1,700+ first-year BBA students.",
        "Pitched CineBOX: turning theatres into multi-experience venues where guests build their own night out.",
      ],
      details: [
        "Contributed the market analysis, financial projections and rollout plan.",
        "Aimed the idea at Cineplex's Gen Z and youth audience while getting more out of its existing theatre space.",
      ],
      skills: ["Strategy", "Market analysis", "Financial projections", "Team leadership"],
      photo: "assets/projects/cineplex-1.jpg",
      photoAlt: "Our recommendation slide: CineBOX, Build your Own eXperience, with four supporting points",
      photoCaption: "Our recommendation slide",
    },
    {
      id: "deca",
      role: "DECA Executive Leader · Semi-Finalist",
      type: "Student club · Competition",
      icon: "presentation",
      organization: "DECA, Garth Webb Secondary School",
      place: "Oakville, ON",
      dates: "Sept 2024 – Jun 2025",
      highlights: [
        "Helped lead my high school's DECA chapter and headed its Entrepreneurship cluster.",
        "Advanced to the 2024-25 Provincials, pitching GoodGather to the judges.",
      ],
      details: [
        "Mentored chapter members one-on-one to build their confidence for competitive events.",
        "Hosted training sessions on case analysis, public speaking and presenting.",
        "Coached Entrepreneurship students on their business plans and pitches.",
      ],
      skills: ["Mentoring", "Leadership", "Case analysis", "Public speaking"],
      photo: "assets/photos/deca-provincials.jpg",
      photoAlt: "Karim and his DECA teammates in suits and lanyards at a competition, one holding up a GoodGather start-up business plan",
      photoCaption: "With the team at a DECA competition", // EDIT HERE
    },
  ],

  // ---------------------------------------------------------------------
  // PART-TIME WORK
  // ---------------------------------------------------------------------
  experience: [ // EDIT HERE
    {
      id: "laurier-stadium",
      role: "Hawk Desk Attendant",
      type: "Part-time job",
      icon: "stadium",
      organization: "Laurier Athletics & Recreation",
      place: "University Stadium · Waterloo, ON",
      dates: "Sept 2026 – Present",
      highlights: [
        "Front desk at Laurier's University Stadium: access, bookings and questions.",
        "Part of the game-day crew for football: setup, tickets, concessions and parking.",
      ],
      details: [
        "Set up athletic spaces and hand out equipment for recreation and outside events.",
        "Open and close the facility, keeping it safe, clean and organized.",
      ],
      skills: ["Customer service", "Teamwork", "Event operations", "Responsibility"],
      photo: "assets/photos/stadium-crew.jpg",
      photoAlt: "The Laurier Athletics game-day crew in gold and purple jackets on the field at University Stadium",
      photoCaption: "Game-day crew at University Stadium",
    },
    {
      id: "longos",
      role: "Prepared Foods Team Member",
      type: "Part-time job",
      icon: "chefhat",
      organization: "Longo's (Longo Brothers Fruit Markets Inc.)",
      place: "Oakville, ON",
      dates: "May 2023 – Aug 2026",
      highlights: [
        "Three years in a busy prepared-foods kitchen.",
        "Kept orders moving at peak times like holidays and weekends without dropping quality.",
      ],
      details: [
        "Worked across the team to clear bottlenecks and cut wait times.",
        "Recognized by supervisors for reliability and staying calm under pressure.",
      ],
      skills: ["Customer service", "Teamwork", "Communication", "Reliability"],
      photo: "",
    },
    {
      id: "tim-hortons",
      role: "Team Member",
      type: "Part-time job",
      icon: "coffee",
      organization: "Tim Hortons",
      place: "",
      dates: "Aug 2022 – Apr 2023",
      highlights: [
        "My first job, serving customers in a busy quick-service restaurant.",
        "Ran operations and closing for a high-volume store on holidays without supervision.",
      ],
      details: [
        "Volunteered for the store's charity fundraising.",
      ],
      skills: ["Customer service", "Teamwork", "Working under pressure"],
      photo: "",
    },
  ],

  // ---------------------------------------------------------------------
  // VENTURES: things Karim started himself
  // ---------------------------------------------------------------------
  ventures: [ // EDIT HERE
    {
      id: "roblox-games",
      role: "Founder & Game Developer",
      type: "Own venture",
      icon: "gamepad",
      organization: "Independent Roblox game group",
      place: "Remote",
      dates: "Oct 2026 – Present",
      highlights: [
        "Built and published two Roblox games in Luau: Scrub In!, a surgery game, and Reel It!, a social fishing game.",
        "6,000+ total visits and a peak of 100 players online at once.",
      ],
      details: [
        "Handle every stage myself: concept, design, building, testing and launch.",
        "Designed original in-game assets (maps, 3D models, UI and icons) with Roblox Studio and Claude Design.",
      ],
      skills: ["Entrepreneurship", "Game design", "Product launch", "Project management"],
      photo: "assets/projects/scrub-in-cover.jpg",
      photoAlt: "Scrub In! promo art: first-person gloved hands holding a scalpel and tweezers over a patient",
      photoCaption: "Scrub In!, my first launched game",
    },
    {
      id: "summerglockzz",
      role: "Founder & Operator",
      type: "Own venture",
      icon: "cart",
      organization: "SummerGlockzz",
      place: "Online",
      dates: "Apr 2023 – Aug 2023",
      highlights: [
        "Ran a summer online store at 15, selling automatic water guns and water toys.",
        "Built and designed the Shopify store, and set up Google Analytics and Google Tag Manager to track traffic and customer behaviour.",
      ],
      details: [
        "Sourced products through Alibaba and AliExpress, then reworked the checkout to make buying safer and clearer for customers.",
        "Marketed on TikTok, Instagram and Facebook, following trends every day.",
        "Ran it end to end on my own: the store, sourcing, marketing and customer service.",
      ],
      skills: ["Entrepreneurship", "E-commerce", "Web analytics", "Social media marketing"],
      photo: "",
    },
  ],

  // ---------------------------------------------------------------------
  // PROJECTS (projects.html, project.html, home page)
  //
  // Each project gets its own detail page automatically at
  // project.html?id=THE-ID. To add a project, copy a block and give it a
  // new unique "id" (lowercase, dashes, no spaces).
  //
  // Cards show: picture, title, "subtitle" and the first 3 "tools".
  // The detail page follows this order:
  //   summary (what it is) → problem (why) → contribution (what I did)
  //   → tools & skills → highlights + learned (what came of it)
  //
  // "category" must be one of: "Data & Analytics", "Software",
  // "Business & Strategy", "Games"
  //
  // "images": the first is the cover; all of them show on the detail page.
  // With no images, a built-in illustration is used ("cover"):
  // "sigmoid", "text", "donut", "network", "frames", "pulse", "waves"
  // ---------------------------------------------------------------------
  projects: [ // EDIT HERE
    {
      id: "scrub-in",
      title: "Scrub In!",
      subtitle: "A hands-on surgery game, live on Roblox",
      category: "Games",
      role: "Founder & Game Developer",
      dates: "Oct 2026 – Present",
      summary:
        "A physics-based surgery game where players control two gloved hands to " +
        "operate on patients, from kitchen accidents to heart transplants.",
      problemLabel: "Why I built it",
      problem:
        "A lot of modern games, especially on Roblox, felt like they'd lost the " +
        "creativity and interactivity that made gaming fun. I wanted to make " +
        "something that brings people together, rewards teamwork, and introduces " +
        "real-world ideas: a game that feels handcrafted, not recycled.",
      contribution:
        "Making games has been an ambition of mine since I was a kid. I founded " +
        "my own Roblox group and built Scrub In! myself: the concept, controls " +
        "and mechanics, the patient cases, story, tutorial and launch.",
      highlights: [
        "Launched publicly in October 2026. Together with Reel It!, my games have passed 6,000 visits.",
        "Two-handed controls: cut along the incision, suction blood and remove shrapnel while the other hand holds back the bleeding.",
        "A run of patient cases, from an appendix to heart and kidney transplants, with a five-strike limit before you're fired.",
        "Story cutscenes, a tutorial for new players, and co-op on the way.",
      ],
      learned:
        "What it takes to go from an idea to a public launch, and how much a good tutorial matters once real players arrive.",
      tools: ["Roblox Studio", "Luau", "3D modelling"],
      skills: ["Game design", "Product launch", "Systems design", "Player onboarding", "Project management"],
      images: ["assets/projects/scrub-in-cover.jpg"],
      imageAlts: [
        "Scrub In! promo art: first-person gloved hands holding a scalpel and tweezers over a patient while a teammate surgeon gives a thumbs up",
      ],
      cover: "pulse",
      github: "",
      live: "https://www.roblox.com/games/75030876119027/Scrub-In",
      liveLabel: "Play on Roblox",
    },
    {
      id: "cineplex-case",
      title: "Cineplex Live Case",
      subtitle: "CineBOX: a semi-finalist strategy for Cineplex",
      category: "Business & Strategy",
      role: "Team Lead",
      dates: "Oct – Dec 2025",
      summary:
        "CineBOX (\"Build your Own eXperience\"): our plan to turn Cineplex " +
        "theatres into multi-experience venues. It reached the semi-finals out " +
        "of 1,700+ first-year BBA students.",
      problemLabel: "The challenge",
      problem:
        "Cineplex wanted to bring more people through its doors more often. Our " +
        "team had to find a realistic way to raise attendance and long-term " +
        "customer value.",
      contribution:
        "I led our team and contributed the market analysis, financial " +
        "projections and implementation planning behind our recommendation.",
      highlights: [
        "Reached the semi-finals out of 1,700+ first-year BBA students.",
        "Let guests build their own experience, with more entertainment on site.",
        "Repurposed existing theatre space into multi-experience venues to get more from Cineplex's real estate.",
        "Aimed at Cineplex's Gen Z and youth audience, backed by financial projections and a rollout and risk plan.",
      ],
      learned:
        "How to lead a team on a tight deadline, and how to back a creative idea with numbers a client can trust.",
      tools: ["Market research", "Financial modelling", "PowerPoint"],
      skills: ["Strategy", "Consulting", "Financial analysis", "Team leadership", "Presenting"],
      images: ["assets/projects/cineplex-1.jpg"],
      imageAlts: [
        "Recommendation overview slide: CineBOX, Build your Own eXperience, with points on Gen Z appeal, on-site entertainment, asset productivity and an exclusive social experience",
      ],
      cover: "frames",
      github: "",
      live: "",
    },
    {
      id: "german-credit-risk",
      title: "German Credit Risk Analysis",
      subtitle: "Predicting loan default with logistic regression",
      category: "Data & Analytics",
      role: "Course final project (DATA100)",
      dates: "Dec 2025",
      summary:
        "A statistical analysis of the German Credit dataset to find which " +
        "borrower traits predict default, using a model people can explain.",
      problem:
        "Lenders have to judge default risk from a mix of financial and personal " +
        "information. Which factors actually matter, and how well can a simple, " +
        "explainable model predict risk?",
      contribution:
        "I handled the full workflow: cleaning the data, engineering features, " +
        "building and evaluating the model, and writing up the findings with clear visuals.",
      highlights: [
        "Built a logistic regression model with 75–80% classification accuracy.",
        "Found the key drivers of risk: savings behaviour, loan duration and borrowing near 18K DM.",
        "Cleaned and encoded a multivariate dataset, with feature engineering.",
        "Turned the statistics into clear, decision-ready charts.",
      ],
      learned:
        "A model is only useful if you can explain it, so the write-up matters as much as the accuracy.",
      tools: ["R", "tidymodels", "ggplot2", "tidyverse", "dplyr", "tidyr", "rsample", "Quarto"],
      skills: ["Statistical modelling", "Data cleaning", "Feature engineering", "Data visualization", "Credit risk"],
      images: [],
      cover: "sigmoid",
      github: "https://github.com/karimnasereddin/DATA100-Final-Project---German-Dataset",
      live: "",
      extraLink: {
        label: "Read the report (PDF)",
        url: "https://github.com/karimnasereddin/DATA100-Final-Project---German-Dataset/blob/main/final_project.pdf",
      },
    },
    {
      id: "hospital-expense-model",
      title: "Hospital Expense Prediction Model",
      subtitle: "Forecasting costs for 1,300 hospitals with regression",
      category: "Data & Analytics",
      role: "Analysis lead · BU255 team project (3 people)",
      dates: "Fall 2026",
      summary:
        "A three-phase analytics project on a dataset of 1,300 hospitals: describing " +
        "the data, testing what drives cost, and building a regression model that " +
        "predicts each hospital's total annual expense for budgeting and benchmarking.",
      problemLabel: "The challenge",
      problem:
        "Our team acted as analysts advising senior management, who needed a reliable " +
        "way to estimate a hospital's total expense from data they already have, " +
        "instead of assuming every hospital costs the average.",
      contribution:
        "I led the analysis and the write-up, and built the final testing stage in " +
        "Excel: running our model on hospitals it had never seen, measuring its " +
        "errors and comparing it with a simple baseline.",
      highlights: [
        "Phase 1: described the data with summary statistics and charts (admissions per bed, cost per admission by ownership) and modelled large-hospital occupancy with a normal distribution.",
        "Phase 2: built confidence intervals and ran hypothesis tests. For-profit hospitals spend about $10,500 less per admission than nonprofits (t = −12.6, p < 0.001), and fewer than 20% of large hospitals run at 80%+ occupancy.",
        "Phase 3: split the hospitals 80/20 at random into training and test sets, then used a correlation matrix to pick predictors and avoid overlapping ones (beds and census move together, r = 0.97).",
        "Chose a model built on admissions, outpatient visits and ownership over a beds-based one: it explained 81% of the variation in expenses, versus 74%.",
        "On 260 hospitals the model had never seen, it cut average error by 65% compared with predicting the average for every hospital ($83M off vs $240M).",
        "Flagged its limit: about $36M off for hospitals under 200 beds but $178M for large ones, so management should pair it with hospital-specific budgets there.",
      ],
      learned:
        "How statistical analysis works in practice, from hypothesis tests to a regression model, and how to use Excel to organize and interpret a large dataset.",
      tools: ["Excel", "Regression analysis", "Hypothesis testing", "Correlation analysis", "Confidence intervals", "Normal distribution"],
      skills: ["Statistical analysis", "Regression modelling", "Model validation", "Data visualization", "Business communication", "Team leadership"],
      images: [],
      cover: "pulse",
      github: "",
      live: "",
    },
    {
      id: "student-cost-calculator",
      title: "Student Cost of Living Calculator",
      subtitle: "A budgeting app for Laurier students",
      category: "Software",
      role: "Personal project",
      dates: "Feb 2026",
      summary:
        "A Streamlit app that turns a student's yearly costs into totals, a " +
        "spending breakdown, and the work hours needed to cover it all.",
      problemLabel: "Why I built it",
      problem:
        "With OSAP changes and ongoing talk about tuition increases in Ontario, I " +
        "wanted a clear, measurable way to see what student life actually costs.",
      contribution:
        "I designed and built the app myself, as a way to get more comfortable " +
        "coding with real data that applies to me and other students.",
      highlights: [
        "Turns yearly costs into yearly, monthly and weekly totals.",
        "Works out the hours a week you'd need to work to break even, and warns you if you'll come up short.",
        "Shows where your money goes in a pie chart and flags your biggest cost.",
        "Runs simple what-ifs, plus a Budget Coach page with tips based on your results.",
      ],
      learned:
        "How to turn a real question into a working tool, and how to present numbers so they're easy to act on.",
      tools: ["Python", "Streamlit", "pandas", "matplotlib"],
      skills: ["App development", "Data analysis", "Personal finance", "Data visualization"],
      images: ["assets/projects/cost-calc-1.jpg", "assets/projects/cost-calc-2.jpg"],
      imageAlts: [
        "The calculator: yearly cost inputs on the left; yearly, monthly and weekly totals and the work hours needed to break even on the right",
        "The calculator's 'Where your money goes' pie chart: housing 45%, tuition 30%, food 14%, transport, entertainment and misc",
      ],
      cover: "donut",
      github: "https://github.com/karimnasereddin/student-cost-calculator",
      live: "https://laurier-student-cost-calculator-169119978.streamlit.app/",
      liveLabel: "Try the app",
    },
    {
      id: "reel-it",
      title: "Reel It!",
      subtitle: "A social fishing game on Roblox",
      category: "Games",
      role: "Founder & Game Developer",
      dates: "2026 – Present",
      summary:
        "A colourful, social fishing game where players claim a pond, catch and " +
        "collect fish, and upgrade everything from rods to decor.",
      problemLabel: "Why I'm building it",
      problem:
        "I wanted to learn what it actually takes to design and run a game, from " +
        "the core loop to the progression and economy that keep players coming back.",
      contribution:
        "My second game, which I lead end to end: game design, progression and " +
        "economy, visual direction and playtesting.",
      highlights: [
        "A full loop: cast, hook, reel, then sell your catch for coins and XP.",
        "60+ collectible fish from Common to Mythic, including rare mutations.",
        "Upgradeable rods, ponds and decor, with progress that saves between sessions.",
        "Live events like rainstorms that change what's biting.",
      ],
      learned: "", // EDIT HERE once it launches
      tools: ["Roblox Studio", "Luau", "3D modelling"],
      skills: ["Game design", "Product thinking", "Systems & economy design", "Project management", "QA testing"],
      images: ["assets/projects/reel-it-cover.jpg"],
      imageAlts: [
        "Reel It! promo art: a Roblox angler on a wooden dock reeling in a shimmering rainbow fish at sunset, with a cabin and waterfall behind",
      ],
      cover: "waves",
      github: "",
      live: "https://www.roblox.com/games/85683184931833/Reel-It",
      liveLabel: "Play on Roblox",
    },
    {
      id: "goodgather",
      title: "GoodGather",
      subtitle: "Doorstep food donation, as easy as garbage day",
      category: "Business & Strategy",
      role: "Founder",
      dates: "Feb 2025 – Present",
      summary:
        "A not-for-profit in development where households leave food on the " +
        "doorstep on a monthly Donation Day, and it's collected for local food " +
        "banks. I'm preparing a one-zone pilot in Burlington or Oakville for 2027.",
      problemLabel: "The problem",
      problem:
        "Over a million Ontarians turn to food banks, yet limited hours, awkward " +
        "locations and busy schedules stop many people from donating. The idea " +
        "started at a food bank in Burlington, where I saw this up close.",
      contribution:
        "I designed the concept, researched the rules it has to follow and " +
        "reshaped the model around them, and built a website to present it.",
      highlights: [
        "Modelled Donation Day on a routine every household already knows: garbage day.",
        "Residents leave a reusable bag of shelf-stable food on the porch, so donating takes no trip and no planning.",
        "Designed a rewards idea where grocery partners could fund coupons, giving them foot traffic and donors a reason to keep giving.",
        "Wrote a staged business plan: costing and funding across three scenarios, a market and competitor analysis and a 20-item risk review, backed by Statistics Canada and Food Banks Canada data.",
        "Researched Ontario and federal legal and food-safety rules, which led me to a not-for-profit structure and to drop food types the rules don't allow.",
        "Pitched it at the 2024-25 DECA Provincials.",
      ],
      learned:
        "Designing around habits people already have, and letting the legal and food-safety rules shape the model from the start instead of working around them.",
      tools: ["Business planning", "Market research", "Claude Code"],
      skills: ["Entrepreneurship", "Social impact", "Business modelling", "Systems thinking"],
      images: ["assets/projects/goodgather-1.jpg"],
      imageAlts: [
        "GoodGather website home page: 'Giving, made effortless.' over an aerial photo of a suburban neighbourhood",
      ],
      cover: "network",
      github: "",
      live: "projects/goodgather/index.html",
      liveLabel: "Explore the website",
      // Small note shown under the buttons. "" hides it. EDIT HERE once the new website is up.
      liveNote: "Heads-up: the GoodGather website is being updated as the plan changes, so some of it is out of date. A new version is coming shortly.",
    },
    {
      id: "kbot-nlp",
      title: "KBot.NLP",
      subtitle: "A text summarization tool",
      category: "Software",
      role: "Developer",
      dates: "Apr – Jul 2024",
      summary:
        "A natural-language-processing tool that pulls the key points out of " +
        "long text, with a simple desktop interface.",
      problem:
        "Long documents take time to read. I wanted to see whether an algorithm " +
        "could reliably pick out the sentences that matter most.",
      contribution:
        "I built the summarizer and its interface, then tuned how sentences are " +
        "scored and selected to make the summaries more relevant.",
      highlights: [
        "Extracts key points from unstructured text with the LexRank algorithm.",
        "Interactive Tkinter interface for running and reading the analysis.",
        "Researched NLP libraries and summarization methods to pick the right approach.",
      ],
      learned:
        "Building a clean interface is harder than it looks, and code that's easy to read is code that's easy to fix.",
      tools: ["Python", "NLTK", "spaCy", "Sumy", "Tkinter", "LexRank"],
      skills: ["Natural language processing", "Python programming", "Algorithm tuning", "UI design"],
      images: [],
      cover: "text",
      github: "", // EDIT HERE: add a GitHub link if the code goes on your own account
      live: "projects/kbot-nlp/index.html", // copy of the code hosted on this site
      liveLabel: "View the code",
    },
  ],

  // ---------------------------------------------------------------------
  // EDUCATION (experience.html, Education section)
  // ---------------------------------------------------------------------
  education: {
    school: "Wilfrid Laurier University",
    program: "Honours Bachelor of Business Administration (BBA)",
    place: "Waterloo, Ontario",
    dates: "Sept 2025 – Apr 2029 (expected)",
    status: "Currently in second year",
    // Intended direction, shown as a plan, not a completed qualification.
    intendedConcentration: "Finance", // EDIT HERE. "" hides it.
    intendedMinor: "Financial Mathematics & Analytics", // EDIT HERE. "" hides it.
    photo: "assets/photos/laurier-campus.jpg", // EDIT HERE
    photoAlt: "Aerial view of Wilfrid Laurier University's Waterloo campus in the fall, with the Golden Hawks field and the city skyline", // EDIT HERE
    focusAreas: [ // EDIT HERE
      "Finance", "Business strategy", "Economics", "Mathematics",
      "Statistics", "Financial analytics", "Data analysis",
    ],
    // The items below are hidden until filled in.
    gpa: "", // EDIT HERE (optional), e.g. "3.8 / 4.0"
    coursework: [], // EDIT HERE, e.g. ["BU111: Understanding the Business Environment", "EC120: Microeconomics"]
    awards: [ // EDIT HERE
      { name: "Valedictorian, Class of 2020", year: "2020" },
    ],

    // Earlier education.
    previous: [ // EDIT HERE
      { school: "Garth Webb Secondary School", program: "Ontario Secondary School Diploma", place: "Oakville, ON", dates: "2021 – 2025" },
    ],
  },

  // ---------------------------------------------------------------------
  // SKILLS (experience.html, Skills section)
  //
  // No percentages, on purpose. "usedIn" can list a project id: the skill
  // then links to that project. Other text in "usedIn" is ignored on the
  // page but is a handy note for you.
  // ---------------------------------------------------------------------
  skills: [ // EDIT HERE
    {
      category: "Technical",
      items: [
        { name: "Python", usedIn: ["student-cost-calculator", "kbot-nlp"] },
        { name: "R", usedIn: ["german-credit-risk"] },
        { name: "SQL", usedIn: ["Intro to SQL certificate (Laurier)"] },
        { name: "Excel", usedIn: ["hospital-expense-model"] },
        { name: "Luau (Roblox scripting)", usedIn: ["scrub-in", "reel-it"] },
        { name: "Statistical & regression modelling", usedIn: ["hospital-expense-model", "german-credit-risk"] },
        { name: "Natural language processing", usedIn: ["kbot-nlp"] },
        { name: "Game development (Roblox Studio)", usedIn: ["scrub-in", "reel-it"] },
        { name: "Git & GitHub", usedIn: [] },
        { name: "Building with AI (Claude Code, Claude Design, co-agents)", usedIn: ["goodgather"] },
        { name: "Web design", usedIn: ["SummerGlockzz", "goodgather"] },
      ],
    },
    {
      category: "Data & analysis",
      items: [
        { name: "Statistical analysis", usedIn: ["hospital-expense-model", "german-credit-risk"] },
        { name: "Data cleaning & feature engineering", usedIn: ["german-credit-risk"] },
        { name: "Data visualization", usedIn: ["student-cost-calculator"] },
        { name: "Financial projections & modelling", usedIn: ["cineplex-case"] },
        { name: "Hypothesis testing", usedIn: ["hospital-expense-model"] },
        { name: "Stock pitch analysis", usedIn: ["Laurier PRISM"] },
        { name: "Data querying & aggregation", usedIn: ["Intro to SQL certificate"] },
      ],
    },
    {
      category: "Business & people",
      items: [
        { name: "Business strategy", usedIn: ["cineplex-case"] },
        { name: "Market analysis", usedIn: ["cineplex-case"] },
        { name: "Entrepreneurship", usedIn: ["goodgather"] },
        { name: "Social media marketing", usedIn: ["SummerGlockzz"] },
        { name: "Presenting & pitching", usedIn: ["DECA Provincials", "cineplex-case"] },
        { name: "Leadership & mentoring", usedIn: ["DECA", "Cineplex case"] },
        { name: "Customer service", usedIn: ["Longo's", "Laurier Athletics"] },
        { name: "Teamwork & communication", usedIn: ["Longo's", "Laurier Athletics"] },
      ],
    },
  ],

  // Tools and libraries (shown as compact chips).
  tools: ["Excel", "Claude Code", "Claude Design", "Google Analytics", "Google Tag Manager", "Git", "VS Code", "RStudio", "Google Cloud Platform", "BigQuery", "Looker", "Streamlit", "Roblox Studio", "Wix", "Shopify", "pandas", "matplotlib", "NLTK", "spaCy", "tidyverse", "ggplot2", "tidymodels"], // EDIT HERE

  // Certifications. "image" = the certificate picture that pops up when clicked ("" = not clickable).
  certifications: [ // EDIT HERE
    { name: "Intermediate First Aid and CPR C/AED", issuer: "Canadian Red Cross", year: "Aug 2026 · valid to Aug 2029", icon: "heart", image: "assets/certs/first-aid-cpr.jpg" },
    { name: "Introduction to SQL", issuer: "Lazaridis School of Business & Economics", year: "Feb 2026", icon: "database", image: "assets/certs/intro-to-sql.jpg" },
    { name: "Introduction to Financial Modelling", issuer: "Lazaridis School of Business & Economics", year: "Jan 2026", icon: "chart", image: "assets/certs/intro-to-financial-modelling.jpg" },
  ],

  // ---------------------------------------------------------------------
  // CONTACT (contact.html)
  // ---------------------------------------------------------------------
  contact: {
    heading: "Have something *interesting* in mind?",
    body:
      "I'm always happy to meet new people, talk about opportunities, or swap " +
      "ideas about something you're building.",
    // The form. With formEndpoint "" it opens the visitor's email app with the
    // message filled in. To receive messages directly instead, create a free
    // form at formspree.io and paste its URL here (e.g. "https://formspree.io/f/abcd1234").
    formEndpoint: "", // EDIT HERE (optional)
    reasons: ["Internship or job opportunity", "Project or collaboration", "Networking", "Just saying hi"], // EDIT HERE
  },
};
