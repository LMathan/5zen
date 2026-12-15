export interface Service {
  id: string;
  number: string;
  title: string;
  slug: string;
  iconName: string;
  shortDescription: string;
  fullDescription: string;
  capabilities: string[];
  useCases: string[];
  visualTag: string;
  image?: string;
}

export const servicesData: Service[] = [
  {
    id: "software-development",
    number: "01",
    title: "Software Development",
    slug: "software-development",
    iconName: "Code2",
    shortDescription:
      "Custom software, web applications, mobile apps, and scalable SaaS platforms engineered for real-world business operations.",
    fullDescription:
      "We design and build custom software systems, modern websites, responsive web applications, mobile applications, and cloud-based SaaS platforms. Every solution is architected for reliability, maintainability, and measurable business efficiency.",
    image: "/service/Web Development Glassmorphism Hero Card.webp",
    capabilities: [
      "Custom Software Development",
      "Web Application Development",
      "Website Development",
      "Mobile Application Development",
      "SaaS Product Development",
      "Business Software and Digital Platforms",
    ],
    useCases: [
      "Enterprise and operational web portals",
      "Cross-platform iOS and Android business apps",
      "Multi-tenant SaaS products with subscription billing",
      "Internal workflow, CRM, and inventory platforms",
    ],
    visualTag: "Software Development",
  },
  {
    id: "ai-machine-learning",
    number: "02",
    title: "Artificial Intelligence & Machine Learning",
    slug: "ai-machine-learning",
    iconName: "Bot",
    shortDescription:
      "Practical AI applications, machine learning solutions, computer vision, and intelligent workflow automation.",
    fullDescription:
      "We integrate practical AI and machine learning capabilities into business applications—automating repetitive document and data workflows, deploying computer vision systems, and building custom AI integrations that improve operational speed and accuracy.",
    image: "/service/AI & Automation Workflow Hero.webp",
    capabilities: [
      "AI Application Development",
      "Machine Learning Solutions",
      "AI-powered Business Applications",
      "Intelligent Workflow Automation",
      "Computer Vision Solutions",
      "AI Integration and Custom AI Systems",
    ],
    useCases: [
      "Automated document parsing and classification",
      "AI-assisted customer support and knowledge search",
      "Visual inspection and computer vision pipelines",
      "Custom LLM and ML model API integrations",
    ],
    visualTag: "AI & Machine Learning",
  },
  {
    id: "digital-marketing-branding",
    number: "03",
    title: "Digital Marketing & Branding",
    slug: "digital-marketing-branding",
    iconName: "Megaphone",
    shortDescription:
      "Search engine optimization, social media marketing, digital brand strategy, and measurable online growth.",
    fullDescription:
      "We help businesses strengthen their digital presence through technical and on-page SEO, structured content strategy, social media marketing, and cohesive brand positioning designed to attract qualified organic and campaign traffic.",
    image: "/service/SaaS Development Dashboard Showcase.webp",
    capabilities: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Digital Brand Strategy",
      "Online Marketing Campaigns",
      "Website Visibility and Growth",
      "Content and Digital Presence Strategy",
    ],
    useCases: [
      "Technical SEO audits and search visibility growth",
      "B2B and B2C social media brand campaigns",
      "Product launch and lead-generation funnels",
      "Consistent digital brand identity and messaging",
    ],
    visualTag: "Digital Marketing & Branding",
  },
  {
    id: "embedded-iot-solutions",
    number: "04",
    title: "Embedded Systems & IoT Solutions",
    slug: "embedded-iot-solutions",
    iconName: "Cpu",
    shortDescription:
      "Embedded firmware, connected IoT product development, sensor integration, and industrial smart monitoring.",
    fullDescription:
      "We engineer end-to-end embedded systems and IoT solutions—bridging microcontrollers, sensors, and custom firmware with cloud dashboards and mobile interfaces for connected products and industrial monitoring.",
    image: "/service/Custom Software Tech Showcase.webp",
    capabilities: [
      "Embedded Firmware Development",
      "IoT Product Development",
      "Hardware-Software Integration",
      "Sensor and Controller Integration",
      "Connected Device Development",
      "Industrial and Smart Monitoring Solutions",
    ],
    useCases: [
      "Real-time environmental and equipment telemetry",
      "ESP32, STM32, and ARM-based connected devices",
      "Hardware-to-cloud MQTT/HTTP data pipelines",
      "Smart automation and monitoring dashboards",
    ],
    visualTag: "Embedded & IoT",
  },
  {
    id: "cloud-it-infrastructure",
    number: "05",
    title: "Cloud Computing & IT Infrastructure",
    slug: "cloud-it-infrastructure",
    iconName: "Cloud",
    shortDescription:
      "Cloud architecture, application deployment, DevOps, CI/CD pipelines, and infrastructure optimization.",
    fullDescription:
      "We design, deploy, and manage resilient cloud infrastructure for modern applications—implementing automated CI/CD pipelines, secure hosting environments, and performance-tuned cloud architectures that scale reliably.",
    image: "/service/Mobile App Development Showcase.webp",
    capabilities: [
      "Cloud Application Deployment",
      "Cloud Architecture",
      "Cloud Infrastructure Management",
      "Application Hosting and Deployment",
      "DevOps and CI/CD",
      "Infrastructure Optimization",
    ],
    useCases: [
      "Zero-downtime application deployment pipelines",
      "Scalable cloud hosting for web and SaaS apps",
      "Database backup, security, and cost optimization",
      "Containerized microservices and API infrastructure",
    ],
    visualTag: "Cloud & Infrastructure",
  },
];
