import type { CaseStudy } from "@/types/caseStudy";

export const caseStudies: Record<string, CaseStudy> = {
  "clarify-risksense": {
    slug: "clarify-risksense",
    projectName: "Clarify",
    role: "UI/UX Designer · Front-End Developer",
    platform: "Web · Figma · Front-End",
    projectType: "Risk-Analysis Admin Platform",
    year: "2025–2026",
    duration: "4 months",
    context: "Boom Technologies internship",
    team: "5 interns · 1 QA & Mentor",
    audience: "Risk-analysis users and administrators",
    stack: "ReactJS · FastAPI · Python · OpenAI · PostgreSQL",
    repoNote: "Private company repository",
    heroImage: "/projects/Clarify/DashboardV2.png",
    heroImageType: "web",
    tags: ["Figma", "UI/UX", "Admin Platform"],

    impact:
      "Built during my internship at Boom Technologies. Our mentor and QA tester kept the finished project.",

    contributions: [
      "Admin Interface Design",
      "Feature Design",
      "Design Refinement",
      "Front-End Development",
    ],

    challenge: {
      heading: "Making long, complex information easier to take in.",
      description: [
        "Clarify is a risk-analysis platform with three tools: one checks content for bias and credibility, one summarizes it, and one scores business risk.",
      ],
    },

    story: [
      {
        label: "The hard part",
        text: "Five of us brainstormed how people should receive a simplified version of something long and complex.",
      },
      {
        label: "What we tried first",
        text: "Our first idea took after ChatGPT, but we were worried it would look too much like it.",
      },
      {
        label: "Where it went",
        text: "A colleague designed another version where people drag and drop their files. It worked better, so we went with it.",
      },
      {
        label: "What I'd change now",
        text: "I'd redesign and finish the screens I didn't get to, and update the content.",
      },
    ],

    strategy: {
      technicalConsiderations: [
        "I handled the admin UI/UX design and contributed to the front-end, working with three backend developers and another front-end developer.",
        "The product used ReactJS, FastAPI, Python, OpenAI, and PostgreSQL across the analysis workflow.",
        "Our mentor and QA tester reviewed the work as it progressed.",
      ],
    },

    features: [
      {
        number: "01",
        title: "Analysis Dashboard",
        image: "/projects/Clarify/DashboardV2.png",
        imageType: "web",
        description:
          "The main workspace for getting around the platform's risk analysis.",
        userValue:
          "Gives users one clear place to start before they get into analysis information and workflows.",
        implementation:
          "This is the second iteration of the dashboard, which I designed and refined.",
      },
      {
        number: "02",
        title: "Analyzer Preview",
        image: "/projects/Clarify/AnalyzerPreviewModal.png",
        imageType: "web",
        description:
          "A preview for checking analyzer details in context.",
        userValue:
          "Users can inspect the details without leaving what they're working on.",
        implementation:
          "It opens as a modal, so the extra detail sits on top of the current view instead of replacing it.",
      },
      {
        number: "03",
        title: "RiskSense Results",
        image: "/projects/Clarify/RiskSense_ResultPage.png",
        imageType: "web",
        description:
          "A dedicated page for the outcome of a risk analysis.",
        userValue:
          "Keeps final results apart from setup and navigation, so reviewing them is easier to focus on.",
        implementation:
          "Designed as its own view within the admin workflow.",
      },
      {
        number: "04",
        title: "Landing Experience",
        image: "/projects/Clarify/NewLandingPage.png",
        imageType: "web",
        description:
          "A redesigned entry point for the platform.",
        userValue:
          "Gives users a clearer introduction before they reach the main admin workflow.",
        implementation:
          "A new direction for the landing page, developed alongside the wider interface refinements.",
      },
    ],

    results: {
      outcomes: [
        "Handled both UI/UX and front-end work during my Boom Technologies internship.",
        "Designed multiple stages of the risk-analysis experience.",
        "Refined the interface through collaboration and review.",
        "Our mentor and QA tester kept the finished project.",
      ],
      takeaways: [
        "When a product holds a lot of information, organizing it around the workflow makes it much easier to follow.",
        "Building the interface I designed made me much more aware of real development constraints.",
        "Analysis-heavy screens need several rounds of iteration and review before they read clearly.",
      ],
    },
  },

  sakay: {
    slug: "sakay",
    projectName: "Sakay",
    role: "Lead UI/UX Designer · Front-End Developer",
    platform: "Web & Mobile · Figma · Front-End",
    projectType: "Transport Management System",
    year: "2025–2026",
    duration: "1–2 months",
    context: "Fourth-year capstone project",
    team: "5-member team",
    audience: "Students traveling Dagupan–Lingayen",
    stack: "Dart · BLoC · Python",
    heroImage: "/projects/Sakay/Mobile/CurrentLocation.png",
    heroImageType: "mobile",
    tags: ["Figma", "UI/UX", "Front-End"],

    impact:
      "Designed the web and mobile experiences and built the mobile front-end. The project received Best System Development, and my UI/UX work was recognized as Most Outstanding UI/UX Designer.",

    contributions: [
      "Web & Mobile UI/UX",
      "Admin System Design",
      "User Mobile Experience",
      "Mobile Front-End Development",
    ],

    challenge: {
      heading: "Working out what Sakay should do for each user.",
      description: [
        "Sakay pairs a mobile app for users with a web admin platform for managing transport operations.",
      ],
    },

    story: [
      {
        label: "The hard part",
        text: "The hardest decision wasn't how a screen should look. It was what the program could offer the people using it.",
      },
      {
        label: "What I tried first",
        text: "I started with features that already exist elsewhere, such as a location preview for each type of user.",
      },
      {
        label: "Where it went",
        text: "I improved that for each side, then researched and designed more features that would help them. The screens include a distance reminder for commuters and seat status for drivers.",
      },
      {
        label: "What came up in review",
        text: "Someone asked for an admin side with analytics, reviews and an SOS feature. I had trouble keeping it compact and consistent on mobile and desktop, so I asked AI for layout ideas, showed the ones that fit to the team, and we worked it out together.",
      },
      {
        label: "What I'd change now",
        text: "I'd redesign and finish the screens I didn't get to, and bring the rest up to date.",
      },
    ],

    strategy: {
      technicalConsiderations: [
        "I designed the whole mobile interface in Figma, then built it on the front-end.",
        "I was late to the web side because mobile had my focus. I designed some of its screens when I had time, and a teammate used them as a reference to build the web app. I checked it, it was good, and we went with it.",
        "We demoed it as a live prototype, with location tracking working during the presentation tests.",
        "Other team members owned the backend.",
      ],
    },

    features: [
      {
        number: "01",
        title: "Current Location",
        image: "/projects/Sakay/Mobile/CurrentLocation.png",
        imageType: "mobile",
        description:
          "A mobile view built around the user's current location.",
        userValue:
          "Users can always see where they are while they use the app.",
        implementation:
          "Part of the mobile app, designed to keep the task in focus.",
      },
      {
        number: "02",
        title: "Active Ride",
        image: "/projects/Sakay/Mobile/OnRide.png",
        imageType: "mobile",
        description:
          "A dedicated screen for the ride in progress.",
        userValue:
          "Keeps trip details apart from the rest of the app.",
        implementation:
          "Designed as its own ride state within the transport flow.",
      },
      {
        number: "03",
        title: "Vehicle Management",
        image: "/projects/Sakay/Mobile/DriverManageVehicle.png",
        imageType: "mobile",
        description:
          "A mobile screen where drivers manage their vehicles.",
        userValue:
          "Gives drivers one place for their vehicle information.",
        implementation:
          "Designed around what drivers need to do while they're working.",
      },
      {
        number: "04",
        title: "Administration & Reports",
        image: "/projects/Sakay/Web/Reports.png",
        imageType: "web",
        description:
          "The web screens admins use to run operations and check reports.",
        userValue:
          "Gives admins a more structured space for reviewing and managing transport operations.",
        implementation:
          "Part of the web admin experience, with side panels for supporting details.",
      },
    ],

    results: {
      outcomes: [
        "Designed both web and mobile experiences.",
        "Built the mobile front-end.",
        "Delivered interfaces for users, drivers, and administrators.",
        "The project received the Best System Development award.",
        "My UI/UX work was recognized as Most Outstanding UI/UX Designer.",
      ],
      takeaways: [
        "When a product spans web and mobile, each side should fit its own context instead of copying the other.",
        "User roles make a good starting point for information architecture.",
        "Designing and building the same mobile screens kept them consistent from concept to final interface.",
      ],
    },
  },

  herbaplant: {
    slug: "herbaplant",
    projectName: "HerbaPlant",
    role: "UI/UX Designer · Front-End Developer",
    platform: "Mobile · UI/UX · Front-End",
    projectType: "Herbal Plant Identification Application",
    year: "2025–2026",
    duration: "Several days",
    context: "Capstone project · UI/UX support",
    team: "5-member team · external design support",
    audience: "General users",
    stack: "Dart",
    heroImage: "/projects/HerbaPlant/Authentication.png",
    heroImageType: "mobile",
    tags: ["Mobile", "UI/UX", "Front-End"],

    impact:
      "Redesigned a capstone team's mobile app, then built the new interface into its front-end. The team used it in the final app.",

    contributions: [
      "UI/UX Redesign",
      "Wireframes & Layout Specs",
      "Front-End Development",
    ],

    challenge: {
      heading: "Giving a working app a cleaner design.",
      description: [
        "HerbaPlant is a mobile app for identifying herbal plants and showing useful information about them.",
      ],
    },

    story: [
      {
        label: "Why I joined",
        text: "HerbaPlant was another team's capstone. They were already handling the documentation, backend and front-end, so I offered to take on the UI/UX.",
      },
      {
        label: "What I kept",
        text: "I used their old design as a reference and kept every feature working the way they intended.",
      },
      {
        label: "What I changed",
        text: "Almost every screen got a new look, from logging in and scanning to the plant pages and the chatbot.",
      },
      {
        label: "Where it ended up",
        text: "The team used the redesign, and I built it into the front-end myself.",
      },
    ],

    strategy: {
      technicalConsiderations: [
        "The team was on a tight deadline, so I focused on static wireframes and layout specs instead of a long interactive prototyping cycle.",
        "I built the updated interface in Dart, inside the team's existing project.",
        "The team owned the backend and documentation.",
      ],
    },

    features: [
      {
        number: "01",
        title: "Plant Scanning",
        image: "/projects/HerbaPlant/Scan.png",
        imageType: "mobile",
        description:
          "The main screen for starting a plant scan.",
        userValue:
          "Takes users straight to what the app is for.",
        implementation:
          "I redesigned this screen and built it into the front-end.",
      },
      {
        number: "02",
        title: "Plant Information",
        image: "/projects/HerbaPlant/PlantInfo.png",
        imageType: "mobile",
        description:
          "A dedicated view for details about an identified plant.",
        userValue:
          "Turns identification into useful, readable plant information.",
        implementation:
          "Designed as its own screen that follows a scan.",
      },
      {
        number: "03",
        title: "Chatbot",
        image: "/projects/HerbaPlant/Chatbot.png",
        imageType: "mobile",
        description:
          "A chatbot built into the HerbaPlant app.",
        userValue:
          "Gives users another way to get information from the app.",
        implementation:
          "I redesigned and refined the chatbot's interface.",
      },
      {
        number: "04",
        title: "Prompt History",
        image: "/projects/HerbaPlant/PromptHistory.png",
        imageType: "mobile",
        description:
          "A list of the user's earlier chatbot prompts.",
        userValue:
          "Lets users go back to earlier conversations.",
        implementation:
          "Designed as a supporting view for the chatbot.",
      },
    ],

    results: {
      outcomes: [
        "Redesigned the team's existing mobile interface.",
        "Built the new interface into the front-end.",
        "Kept the app's features working as the team intended.",
        "The team used the redesign in the final app.",
      ],
      takeaways: [
        "Before changing a design, it's worth working out what already works.",
        "Consistency matters even more when one mobile app mixes scanning, reading, and chatting.",
      ],
    },
  },

  use: {
    slug: "use",
    projectName: "USE",
    role: "Front-End Developer",
    platform: "Mobile · Front-End",
    projectType: "Student Mobile Application",
    year: "2024–2025",
    duration: "1–2 months",
    context: "Third-year academic project",
    team: "4-member team",
    audience: "University of Pangasinan students",
    stack: "Dart · Swift · Laravel · MySQL · Heroku",
    heroImage: "/projects/USE/Home.png",
    heroImageType: "mobile",
    tags: ["Mobile", "Front-End", "Team Project"],

    impact:
      "Contributed to the app's front-end and helped coordinate it, so the team's core student screens stayed consistent.",

    contributions: [
      "Front-End Development",
      "Implementation Support",
      "Development Coordination",
      "Team Collaboration",
    ],

    challenge: {
      heading: "Bringing everyday student essentials into one app.",
      description: [
        "UPang Student Essentials puts school information and everyday student features in one app.",
      ],
    },

    story: [
      {
        label: "The hard part",
        text: "Several of us built screens, so the front-end needed coordinating to keep everything feeling like one app.",
      },
      {
        label: "What I did",
        text: "I worked on the mobile front-end, supported the UI/UX decisions and helped coordinate the work between us.",
      },
      {
        label: "Where it went",
        text: "Each main task got its own place. Students choose a department from Home, and Profile and Announcements each have their own screen.",
      },
      {
        label: "What I'd change now",
        text: "I'd redesign and finish the screens I didn't get to, and bring the rest up to date.",
      },
    ],

    strategy: {
      technicalConsiderations: [
        "I contributed to the mobile front-end within the four-member team.",
        "The project used Dart, Swift, Laravel, MySQL, and Heroku for the app and its deployment.",
        "With several people working on the mobile app, front-end coordination mattered.",
      ],
    },

    features: [
      {
        number: "01",
        title: "Welcome Experience",
        image: "/projects/USE/Welcome.png",
        imageType: "mobile",
        description:
          "The first screen students see in UPang Student Essentials.",
        userValue:
          "Gives students a clear starting point before the main app.",
        implementation:
          "Built as part of the team's coordinated front-end work.",
      },
      {
        number: "02",
        title: "Student Home",
        image: "/projects/USE/Home.png",
        imageType: "mobile",
        description:
          "The main screen, where students choose their department.",
        userValue:
          "Puts everyday student tasks in one place.",
        implementation:
          "One of the app's core front-end views.",
      },
      {
        number: "03",
        title: "Student Profile",
        image: "/projects/USE/Profile1.png",
        imageType: "mobile",
        description:
          "A profile with the student's requests and their history.",
        userValue:
          "Students can see what is requested, pending, reserved or ready to claim.",
        implementation:
          "Built as part of the coordinated mobile front-end.",
      },
      {
        number: "04",
        title: "Announcements",
        image: "/projects/USE/Announcement.png",
        imageType: "mobile",
        description:
          "A dedicated place for school announcements.",
        userValue:
          "Makes important school news easier to find in the app.",
        implementation:
          "Built as its own screen within the app.",
      },
    ],

    results: {
      outcomes: [
        "Contributed directly to the front-end.",
        "Helped implement and organize the mobile app.",
        "Helped coordinate development work within the team.",
        "Built core student-facing screens.",
      ],
      takeaways: [
        "Front-end consistency matters most when several people build the screens.",
        "Coordinating the team's work was part of keeping the interface coherent.",
        "Giving each core destination its own screen keeps an information-heavy app simple.",
      ],
    },
  },
};

export const caseStudyOrder = [
  "sakay",
  "clarify-risksense",
  "herbaplant",
  "use",
];