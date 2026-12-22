import { ProfileData } from "../types/profile-data.types";

// Demo images (generated illustrations of fictional companies, projects and hobbies)
import codecraftLogo from "../assets/demo/companies/codecraft.webp";
import datasphereLogo from "../assets/demo/companies/datasphere.webp";
import techinnovateLogo from "../assets/demo/companies/techinnovate.webp";
import webpioneersLogo from "../assets/demo/companies/webpioneers.webp";
import chessImage from "../assets/demo/hobbies/chess.webp";
import cookingImage from "../assets/demo/hobbies/cooking.webp";
import hikingImage from "../assets/demo/hobbies/hiking.webp";
import japanImage from "../assets/demo/hobbies/japan.webp";
import norwayNorthernLightsImage from "../assets/demo/hobbies/norway-northern-lights.webp";
import photographyImage from "../assets/demo/hobbies/photography.webp";
import defaultPicture from "../assets/profiles/default.jpg";
import aiImageGeneratorImage from "../assets/demo/projects/ai-image-generator.webp";
import bookingSystemImage from "../assets/demo/projects/booking-system.webp";
import cryptoDashboardImage from "../assets/demo/projects/crypto-dashboard.webp";
import healthTrackerImage from "../assets/demo/projects/health-tracker.webp";
import smartHomeImage from "../assets/demo/projects/smart-home.webp";
import weatherAppImage from "../assets/demo/projects/weather-app.webp";

/**
 * Example profile data for demonstrating the CV structure
 * Replace with your own information
 */
export const profileData: ProfileData = {
  meta: {
    name: "Alex Morgan",
    defaultLang: "en",
    siteUrl: "https://alexmorgan.dev",
    profilePictures: [
      defaultPicture,
      // Add more profile pictures if needed
    ],
    pdfResume: {
      en: "./pdf/CV - Alex Morgan - EN.pdf",
      fr: "./pdf/CV - Alex Morgan - FR.pdf",
    },
    socials: [
      {
        type: "github",
        url: "https://github.com/alexmorgan-dev",
      },
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/alexmorgan-dev/",
      },
      {
        type: "twitter",
        url: "https://twitter.com/alexmorgan_dev",
      },
      {
        type: "website",
        url: "https://alexmorgan.dev",
      },
      {
        type: "email",
        url: "mailto:alex.morgan@example.com",
      },
    ],
    lookingForWork: true,
  },
  // Theme configuration for the demo version - uses a different color scheme
  theme: {
    // Primary brand color (this will generate a full palette)
    primaryColor: "#3f51b5", // A purple/indigo color for the demo
  },
  sections: [
    // About Section
    {
      sectionName: "about",
      data: {
        stackFocus: [
          { name: "React", icon: "react" },
          { name: "Node.js", icon: "nodedotjs" },
          { name: "Go", icon: "go" },
        ],
        location: "San Francisco, CA",
      },
    },

    // Skills Section
    {
      sectionName: "skills",
      data: {
        mainSkills: [
          {
            id: "leadership",
            icon: "IconBriefcase",
            badges: ["teamLeading", "technicalLeadership", "mentoring"],
          },
          {
            id: "projectManagement",
            icon: "IconTarget",
            badges: ["agile", "scrum", "kanban", "planning"],
          },
          {
            id: "analysis",
            icon: "IconBrain",
            badges: ["requirements", "technicalSpecs", "architecture"],
          },
          {
            id: "quality",
            icon: "IconClipboardCheck",
            badges: ["codeReviews", "cicd", "testing", "devOps"],
          },
          {
            id: "clientInteraction",
            icon: "IconUsers",
            badges: ["requirementsGathering", "presentations", "support"],
          },
          {
            id: "adaptability",
            icon: "IconRefresh",
            badges: ["newTechnologies", "selfLearning", "versatility"],
          },
        ],
        categories: [
          {
            id: "programmingLanguages",
            items: [
              { name: "TypeScript", icon: "typescript" },
              { name: "JavaScript", icon: "javascript" },
              { name: "Python", icon: "python" },
              { name: "Go", icon: "go" },
              { name: "C#", icon: "csharp" },
            ],
          },
          {
            id: "frontend",
            items: [
              { name: "React", icon: "react" },
              { name: "Next.js", icon: "nextdotjs" },
              { name: "Vue.js", icon: "vuedotjs" },
              { name: "Tailwind CSS", icon: "tailwindcss" },
              { name: "Redux", icon: "redux" },
            ],
          },
          {
            id: "backend",
            items: [
              { name: "Node.js", icon: "nodedotjs" },
              { name: "Express", icon: "express" },
              { name: "NestJS", icon: "nestjs" },
              { name: "FastAPI", icon: "fastapi" },
              { name: ".NET", icon: "dotnet" },
            ],
          },
          {
            id: "databases",
            items: [
              { name: "MongoDB", icon: "mongodb" },
              { name: "PostgreSQL", icon: "postgresql" },
              { name: "MySQL", icon: "mysql" },
              { name: "Redis", icon: "redis" },
              { name: "SQLite", icon: "sqlite" },
            ],
          },
          {
            id: "devops",
            items: [
              { name: "Docker", icon: "docker" },
              { name: "Kubernetes", icon: "kubernetes" },
              { name: "GitHub Actions", icon: "githubactions" },
              { name: "Jenkins", icon: "jenkins" },
              { name: "Terraform", icon: "terraform" },
            ],
          },
          {
            id: "cloudHomelab",
            items: [
              { name: "AWS", icon: "aws" },
              { name: "Azure", icon: "azure" },
              { name: "Google Cloud", icon: "googlecloud" },
              { name: "DigitalOcean", icon: "digitalocean" },
              { name: "Grafana", icon: "grafana" },
            ],
          },
        ],
        competencies: [
          { id: "systemArchitecture" },
          { id: "agileScrum" },
          { id: "apiIntegration" },
          { id: "uiuxImplementation" },
          { id: "cicdDevOps" },
        ],
      },
    },

    // Education Section
    {
      sectionName: "education",
      data: {
        history: [
          {
            year: "2016",
            icon: "IconSchool",
          },
          {
            year: "2014",
            icon: "IconSchool",
          },
          {
            year: "2010",
            icon: "IconSchool",
          },
          {
            year: "2006",
            icon: "IconSchool",
          },
        ],
        languages: [
          {
            id: "english",
            value: 100,
            level: "Native",
          },
          {
            id: "french",
            value: 90,
            level: "C1",
          },
          {
            id: "spanish",
            value: 65,
            level: "B1",
          },
          {
            id: "german",
            value: 40,
            level: "A2",
          },
        ],
      },
    },

    // Experiences Section
    {
      sectionName: "experiences",
      data: {
        experiences: [
          {
            id: "TechInnovate",
            startDate: new Date("2022-04-01"),
            companyName: "TechInnovate Solutions",
            companyLogo: techinnovateLogo,
            contexts: [1, 2, 3],
            technologies: [
              [{ name: "React", icon: "react" }, { name: "TypeScript", icon: "typescript" }, { name: "Next.js", icon: "nextdotjs" }, { name: "AWS", icon: "aws" }],
              [{ name: "Node.js", icon: "nodedotjs" }, { name: "Express", icon: "express" }, { name: "MongoDB", icon: "mongodb" }, { name: "Docker", icon: "docker" }],
              [{ name: "GitHub Actions", icon: "githubactions" }, { name: "Terraform", icon: "terraform" }, { name: "Jest", icon: "jest" }],
            ],
            isCurrent: true,
            workMode: "remote",
          },
          {
            id: "DataSphere",
            startDate: new Date("2019-08-15"),
            endDate: new Date("2022-03-25"),
            companyName: "DataSphere Analytics",
            companyLogo: datasphereLogo,
            workMode: "onsite",
            contexts: [1, 2],
            technologies: [
              [{ name: "Python", icon: "python" }, { name: "FastAPI", icon: "fastapi" }, { name: "PostgreSQL", icon: "postgresql" }, { name: "Docker", icon: "docker" }],
              [{ name: "Vue.js", icon: "vuedotjs" }, { name: "JavaScript", icon: "javascript" }, { name: "Azure", icon: "azure" }, { name: "Kubernetes", icon: "kubernetes" }],
            ],
          },
          {
            id: "CodeCraft",
            startDate: new Date("2017-02-01"),
            endDate: new Date("2019-08-01"),
            companyName: "CodeCraft Technologies",
            companyLogo: codecraftLogo,
            contexts: [1, 2],
            technologies: [
              [{ name: ".NET Core", icon: "dotnet" }, { name: "C#", icon: "csharp" }, { name: "SQL Server", icon: "mysql" }, { name: "Azure DevOps", icon: "azuredevops" }],
              [{ name: "Angular", icon: "angular" }, { name: "TypeScript", icon: "typescript" }, { name: "Bootstrap", icon: "bootstrap" }, { name: "SignalR", icon: "signalr" }],
            ],
          },
          {
            id: "WebPioneers",
            startDate: new Date("2015-05-15"),
            endDate: new Date("2017-01-15"),
            companyName: "Web Pioneers Inc.",
            companyLogo: webpioneersLogo,
            contexts: [1],
            technologies: [
              [{ name: "JavaScript", icon: "javascript" }, { name: "jQuery", icon: "jquery" }, { name: "PHP", icon: "php" }, { name: "MySQL", icon: "mysql" }, { name: "HTML/CSS", icon: "html5" }],
            ],
          },
        ],
      },
    },

    // Initiatives Section
    {
      sectionName: "initiatives",
      data: {
        items: [
          {
            id: "mcpServer",
            year: "2025",
            links: [
              { url: "https://github.com/your-username/your-mcp-server", labelKey: "github" },
              { url: "https://www.npmjs.com/package/your-mcp-server", labelKey: "npm" },
            ],
            technologies: [
              { name: "TypeScript", icon: "typescript" },
              { name: "MCP", icon: "mcp" },
            ],
          },
          {
            id: "reviewGuidelines",
            year: "2024",
          },
        ],
      },
    },

    // Projects Section
    {
      sectionName: "projects",
      data: {
        projects: [
          {
            id: "healthTracker",
            image: healthTrackerImage,
            featured: true,
            year: "2024",
            technologies: [
              { name: "React Native", icon: "react" },
              { name: "Express", icon: "express" },
              { name: "MongoDB", icon: "mongodb" },
            ],
            links: [
              { url: "https://health-tracker.alexmorgan.dev", labelKey: "tryIt" },
              { url: "https://github.com/alexmorgan-dev/health-tracker", labelKey: "sourceCodeHere" },
            ],
          },
          {
            id: "cryptoDashboard",
            image: cryptoDashboardImage,
            year: "2023",
            technologies: [
              { name: "React", icon: "react" },
              { name: "Node.js", icon: "nodedotjs" },
            ],
            link: "https://crypto-dashboard.alexmorgan.dev",
            linkTextKey: "tryIt",
          },
          {
            id: "smartHome",
            image: smartHomeImage,
            link: "https://github.com/alexmorgan-dev/smart-home-hub",
            linkTextKey: "sourceCodeHere",
            live: false,
          },
          {
            id: "aiImageGenerator",
            image: aiImageGeneratorImage,
            link: "https://ai-image-generator.alexmorgan.dev",
            linkTextKey: "tryIt",
          },
          {
            id: "weatherApp",
            image: weatherAppImage,
            link: "https://weather-app.alexmorgan.dev",
            linkTextKey: "tryIt",
          },
          {
            id: "bookingSystem",
            image: bookingSystemImage,
            link: "https://github.com/alexmorgan-dev/booking-system",
            linkTextKey: "sourceCodeHere",
            live: false,
          },
        ],
      },
    },

    // Hobbies Section
    {
      sectionName: "hobbies",
      data: {
        items: [
          {
            id: "japan",
            image: japanImage,
            icon: "travel_explore",
            colSpan: 1,
            rowSpan: 2,
          },
          {
            id: "hiking",
            image: hikingImage,
            icon: "hiking",
            colSpan: 2,
            rowSpan: 1,
          },
          {
            id: "cooking",
            image: cookingImage,
            icon: "restaurant",
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: "photography",
            image: photographyImage,
            icon: "photo_camera",
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: "gaming",
            image: chessImage,
            icon: "sports_esports",
            colSpan: 1,
            rowSpan: 1,
          },
          {
            id: "skiing",
            image: norwayNorthernLightsImage,
            icon: "downhill_skiing",
            colSpan: 2,
            rowSpan: 1,
          },
        ],
      },
    },
  ],
};

export default profileData;
