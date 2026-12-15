export type ProjectCategory = "Final Year Projects" | "Mini Projects";

export type ProjectStatus =
  | "Concept / Idea"
  | "Demonstration"
  | "Working Prototype"
  | "In Development"
  | "Completed Project";

export type EngineeringDomain =
  | "IoT & Embedded Systems"
  | "Artificial Intelligence & Machine Learning"
  | "Biomedical Engineering"
  | "Software Development"
  | "Robotics & Automation"
  | "Electronics & Communication"
  | "Electrical & Electronics";

export type EngineeringDepartment =
  | "CSE / IT"
  | "ECE"
  | "EEE"
  | "Biomedical"
  | "Mechanical / Mechatronics"
  | "AI & Data Science";

export interface EngineeringProject {
  id: string;
  slug: string;
  title: string;
  shortExplanation: string;
  category: ProjectCategory;
  domain: EngineeringDomain;
  departments: EngineeringDepartment[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  technologies: string[];
  status: ProjectStatus;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  howItWorks: string[];
  hardwareRequirements: string[];
  softwareRequirements: string[];
  systemArchitecture: string;
  workingMethodology: string[];
  developmentStages: string[];
  learningOutcomes: string[];
  applications: string[];
  testingApproach: string;
  limitations: string;
  faqs: { question: string; answer: string }[];
}

export const engineeringDivisions = [
  {
    number: "01",
    id: "college-project-support",
    title: "Engineering College Project Support",
    shortDesc:
      "Structured academic project guidance, system architecture, and hands-on development support for Final Year Projects and Mini Projects.",
    whoItServes: "Undergraduate & postgraduate engineering students across CSE, IT, ECE, EEE, Biomedical, and Robotics.",
    outcomes: [
      "Clear understanding of hardware, firmware, and software architecture",
      "Hands-on implementation and live demonstration readiness",
      "Technical documentation and viva preparation support",
    ],
    href: "/engineering-project-center",
    ctaLabel: "Explore Project Support",
  },
  {
    number: "02",
    id: "workshops-training",
    title: "Workshops & Training",
    shortDesc:
      "Practical, hands-on technical workshops and department-specific training programs designed for engineering colleges and students.",
    whoItServes: "Engineering students, Faculty, HODs, and Academic Institutions.",
    outcomes: [
      "Practical exposure to IoT, Embedded Systems, AI/ML, and Modern Software",
      "Department-aligned curriculum and hands-on lab sessions",
      "Direct institutional collaboration and custom workshop formats",
    ],
    href: "/workshops-training",
    ctaLabel: "Explore Workshops",
  },
  {
    number: "03",
    id: "internship-programs",
    title: "Internship Programs",
    shortDesc:
      "Domain-based technical internships focused on practical engineering development, mentorship, and real-world project workflows.",
    whoItServes: "Engineering students seeking structured, mentorship-led technical experience.",
    outcomes: [
      "Practical experience with industry tools and version control",
      "Guided engineering problem-solving and code/hardware reviews",
      "Clear understanding of project lifecycle and documentation",
    ],
    href: "/internships",
    ctaLabel: "View Internships",
  },
  {
    number: "04",
    id: "research-development-center",
    title: "Research & Development Center",
    shortDesc:
      "Research and development, proof-of-concept builds, hardware-software integration, electronics prototyping, and product R&D.",
    whoItServes: "Independent researchers, innovators, startups, businesses, and academic R&D teams.",
    outcomes: [
      "Technical feasibility analysis and system architecture",
      "Working proof-of-concept and hardware/software prototypes",
      "Testing, validation, and comprehensive technical documentation",
    ],
    href: "/research-development-center",
    ctaLabel: "Explore R&D Center",
  },
];

export const engineeringDomains: {
  name: EngineeringDomain;
  slug: string;
  description: string;
}[] = [
  {
    name: "IoT & Embedded Systems",
    slug: "iot-embedded",
    description:
      "Microcontroller-based systems, sensor networks, ESP32/STM32 firmware, and cloud telemetry dashboards.",
  },
  {
    name: "Artificial Intelligence & Machine Learning",
    slug: "ai-ml",
    description:
      "Computer vision, predictive analytics, NLP workflows, and edge-AI inference applications.",
  },
  {
    name: "Biomedical Engineering",
    slug: "biomedical",
    description:
      "Academic biomedical signal monitoring, assistive prototypes, and non-clinical health telemetry concepts.",
  },
  {
    name: "Software Development",
    slug: "software-development",
    description:
      "Full-stack web applications, mobile apps, cloud-connected platforms, and automation tools.",
  },
  {
    name: "Robotics & Automation",
    slug: "robotics-automation",
    description:
      "Autonomous navigation concepts, actuator control, industrial automation, and sensor-guided robotics.",
  },
  {
    name: "Electronics & Communication",
    slug: "ece",
    description:
      "Wireless communication, RF/LoRa telemetry, signal processing, and embedded communication protocols.",
  },
  {
    name: "Electrical & Electronics",
    slug: "eee",
    description:
      "Smart energy monitoring, power management prototypes, solar/battery telemetry, and fault detection.",
  },
];

export const engineeringProjects: EngineeringProject[] = [
  {
    id: "smart-energy-iot-monitor",
    slug: "smart-energy-iot-monitoring-system",
    title: "Smart Energy & Power Quality IoT Monitoring System",
    shortExplanation:
      "Real-time single-phase energy consumption and power factor monitoring using ESP32 and a cloud web dashboard.",
    category: "Final Year Projects",
    domain: "IoT & Embedded Systems",
    departments: ["EEE", "ECE"],
    difficulty: "Intermediate",
    technologies: ["ESP32", "PZEM-004T", "MQTT", "Next.js", "TypeScript"],
    status: "Demonstration",
    overview:
      "This project demonstrates how microcontroller-based telemetry can measure voltage, current, active power, and energy consumption in real time and transmit readings to a web dashboard for threshold alerts.",
    problemStatement:
      "Conventional energy meters provide cumulative readings without real-time visibility into load spikes, power factor drops, or appliance-level anomalies.",
    proposedSolution:
      "An ESP32 microcontroller reads electrical parameters from a non-invasive current/voltage sensor module and publishes structured telemetry over Wi-Fi/MQTT to a web dashboard.",
    howItWorks: [
      "The PZEM-004T module samples AC voltage, current, frequency, and power factor.",
      "ESP32 communicates with the sensor over UART (Modbus RTU) at configurable intervals.",
      "Telemetry packets are published via MQTT/HTTPS to the backend API.",
      "The web dashboard visualizes live load trends and flags threshold breaches.",
    ],
    hardwareRequirements: [
      "ESP32 Development Board",
      "PZEM-004T AC Energy Meter Module with CT",
      "5V Regulated Power Supply",
      "OLED Display (0.96-inch I2C) for local readout",
    ],
    softwareRequirements: [
      "Arduino IDE / PlatformIO (C++)",
      "MQTT Broker or REST API",
      "Next.js & TypeScript Web Dashboard",
    ],
    systemArchitecture:
      "Sensor Layer (PZEM-004T) -> Edge Controller (ESP32 + Local OLED) -> Transport (Wi-Fi / MQTT) -> Cloud Dashboard & Alert Engine.",
    workingMethodology: [
      "Sensor calibration and safe AC isolation setup",
      "UART communication firmware on ESP32",
      "Cloud ingestion endpoint and time-series storage",
      "Responsive dashboard UI with threshold alerts",
    ],
    developmentStages: [
      "Requirement & safety review",
      "Breadboard & benchtop sensor testing",
      "Firmware & dashboard integration",
      "Validation & documentation",
    ],
    learningOutcomes: [
      "UART/Modbus communication with industrial sensors",
      "ESP32 Wi-Fi telemetry and JSON payload structuring",
      "Full-stack dashboard visualization",
    ],
    applications: [
      "Campus laboratory energy auditing",
      "Small commercial load monitoring",
      "Smart home energy awareness",
    ],
    testingApproach:
      "Benchtop testing with known resistive loads (e.g., incandescent/heater loads) comparing sensor readings against a calibrated clamp meter.",
    limitations:
      "Academic prototype intended for low-voltage/supervised lab environments; not certified for utility billing or high-voltage industrial switchgear.",
    faqs: [
      {
        question: "Is this safe for student lab demonstrations?",
        answer:
          "Yes, when assembled with proper enclosure insulation and supervised AC test rigs, or demonstrated using isolated low-voltage test loads.",
      },
      {
        question: "Can we extend this to three-phase monitoring?",
        answer:
          "Yes, by scaling the sensor channels and updating the firmware aggregation logic.",
      },
    ],
  },
  {
    id: "ai-defect-inspection",
    slug: "computer-vision-surface-defect-detection",
    title: "Computer Vision Surface Defect Detection System",
    shortExplanation:
      "Automated visual inspection pipeline using Python and deep learning to classify surface defects in manufacturing samples.",
    category: "Final Year Projects",
    domain: "Artificial Intelligence & Machine Learning",
    departments: ["CSE / IT", "AI & Data Science", "ECE"],
    difficulty: "Advanced",
    technologies: ["Python", "OpenCV", "PyTorch", "FastAPI", "React"],
    status: "Concept / Idea",
    overview:
      "An academic computer vision system that captures surface images, applies preprocessing, and runs a trained classification/detection model to flag defects such as scratches or cracks.",
    problemStatement:
      "Manual visual inspection in small-scale production is time-consuming and prone to human fatigue.",
    proposedSolution:
      "A camera-based inspection pipeline using OpenCV for lighting normalization and a lightweight CNN/YOLO model served via FastAPI.",
    howItWorks: [
      "Camera captures a controlled-lighting image of the sample.",
      "OpenCV normalizes contrast, crops the region of interest, and removes noise.",
      "The trained model outputs defect class and confidence score.",
      "Results and annotated bounding boxes are displayed in a web UI.",
    ],
    hardwareRequirements: [
      "USB HD Camera or Raspberry Pi Camera",
      "Controlled LED Ring Light",
      "Laptop / Workstation or Edge SBC",
    ],
    softwareRequirements: [
      "Python 3.11+",
      "OpenCV & PyTorch",
      "FastAPI Backend",
      "React / Next.js Inspection UI",
    ],
    systemArchitecture:
      "Image Capture -> OpenCV Preprocessing -> ML Inference (PyTorch) -> FastAPI -> Web Inspection Console.",
    workingMethodology: [
      "Dataset collection and labeling",
      "Model training and confusion-matrix evaluation",
      "API wrapping and latency profiling",
      "UI integration for live camera feed",
    ],
    developmentStages: [
      "Dataset preparation",
      "Model training & validation",
      "Backend API development",
      "Frontend & demonstration",
    ],
    learningOutcomes: [
      "Image preprocessing with OpenCV",
      "Model training, precision/recall evaluation",
      "Serving ML models via REST APIs",
    ],
    applications: [
      "PCB solder joint inspection concepts",
      "Textile or metal surface quality checks",
      "Academic computer vision demonstrations",
    ],
    testingApproach:
      "Evaluated using a held-out test split with precision, recall, and F1-score metrics.",
    limitations:
      "Performance depends heavily on consistent lighting and dataset representativeness; not a replacement for certified industrial vision systems.",
    faqs: [
      {
        question: "Do students need a GPU to run this?",
        answer:
          "Training can be done on cloud notebooks, while inference with lightweight models runs smoothly on standard laptops.",
      },
    ],
  },
  {
    id: "biomedical-vitals-prototype",
    slug: "non-clinical-vitals-telemetry-prototype",
    title: "Wearable Vitals Telemetry Academic Prototype",
    shortExplanation:
      "Academic biomedical prototype measuring heart rate and SpO2 trends with a mobile/web monitoring interface.",
    category: "Final Year Projects",
    domain: "Biomedical Engineering",
    departments: ["Biomedical", "ECE"],
    difficulty: "Intermediate",
    technologies: ["ESP32", "MAX30102", "BLE", "Next.js"],
    status: "Concept / Idea",
    overview:
      "An educational biomedical engineering prototype demonstrating optical pulse oximetry (PPG) signal acquisition, filtering, and wireless telemetry.",
    problemStatement:
      "Students studying biomedical instrumentation need hands-on experience with PPG signal noise, motion artifacts, and wireless data transmission.",
    proposedSolution:
      "An ESP32 paired with a MAX30102 optical sensor, implementing digital signal filtering and transmitting trend data to a web interface.",
    howItWorks: [
      "MAX30102 emits red and IR light and measures reflected PPG signals.",
      "ESP32 applies moving-average / bandpass filtering to reduce noise.",
      "Estimated BPM and SpO2 trends are sent over Wi-Fi/BLE.",
      "The web interface plots real-time waveform trends.",
    ],
    hardwareRequirements: [
      "ESP32 Microcontroller",
      "MAX30102 Pulse Oximeter Sensor",
      "LiPo Battery & Charging Module",
    ],
    softwareRequirements: [
      "Arduino / ESP-IDF Firmware",
      "Signal Processing Library",
      "Web Telemetry Dashboard",
    ],
    systemArchitecture:
      "Optical Sensor (MAX30102) -> Signal Filtering (ESP32) -> Wireless Transport -> Trend Visualization UI.",
    workingMethodology: [
      "I2C sensor interfacing",
      "PPG waveform filtering and peak detection",
      "Wireless packet transmission",
      "Dashboard plotting",
    ],
    developmentStages: [
      "Sensor interfacing",
      "Filter tuning",
      "Wireless integration",
      "Documentation",
    ],
    learningOutcomes: [
      "Biomedical PPG signal acquisition",
      "Digital filtering on microcontrollers",
      "Low-power wireless telemetry",
    ],
    applications: [
      "Biomedical instrumentation coursework",
      "Academic signal processing demonstrations",
    ],
    testingApproach:
      "Qualitative waveform stability checks and comparison against a standard consumer pulse oximeter in resting conditions.",
    limitations:
      "Strictly an academic student prototype—not clinically validated, calibrated, or certified as a medical device.",
    faqs: [
      {
        question: "Is this a certified medical device?",
        answer:
          "No. This is strictly an educational student prototype for learning biomedical signal acquisition and telemetry.",
      },
    ],
  },
  {
    id: "mini-smart-irrigation",
    slug: "automated-soil-moisture-irrigation-mini-project",
    title: "Automated Soil Moisture & Irrigation Controller",
    shortExplanation:
      "Compact microcontroller mini project that monitors soil moisture and automates water pump activation.",
    category: "Mini Projects",
    domain: "IoT & Embedded Systems",
    departments: ["ECE", "EEE", "CSE / IT"],
    difficulty: "Beginner",
    technologies: ["ESP8266 / ESP32", "Capacitive Soil Sensor", "Relay Module", "Blynk / Web UI"],
    status: "Demonstration",
    overview:
      "A beginner-friendly embedded systems mini project demonstrating analog sensor reading, hysteresis control, and relay actuation.",
    problemStatement:
      "Manual watering leads to over-irrigation or under-irrigation in small gardens and academic greenhouse setups.",
    proposedSolution:
      "A capacitive soil moisture sensor connected to an ESP8266/ESP32 that triggers a 5V water pump via a relay when moisture drops below a threshold.",
    howItWorks: [
      "Capacitive sensor outputs an analog voltage proportional to soil moisture.",
      "Microcontroller reads ADC values and maps them to percentage moisture.",
      "When moisture falls below the lower threshold, the relay activates the pump.",
      "Status is shown on a local LCD/OLED or simple web page.",
    ],
    hardwareRequirements: [
      "ESP8266 NodeMCU or ESP32",
      "Capacitive Soil Moisture Sensor",
      "5V Single-Channel Relay Module",
      "Mini 5V DC Submersible Pump",
    ],
    softwareRequirements: [
      "Arduino IDE (C++)",
      "Simple HTTP / WebSocket Status Page",
    ],
    systemArchitecture:
      "Soil Sensor -> ADC Input (ESP) -> Hysteresis Logic -> Relay -> Water Pump.",
    workingMethodology: [
      "Dry and wet ADC calibration",
      "Relay driver circuit wiring",
      "Hysteresis control implementation",
    ],
    developmentStages: [
      "Component testing",
      "Calibration",
      "Enclosure & demo",
    ],
    learningOutcomes: [
      "ADC calibration and sensor interfacing",
      "Relay isolation and DC load switching",
      "Basic embedded control loops",
    ],
    applications: [
      "Academic mini-project demonstrations",
      "Indoor plant automation",
    ],
    testingApproach:
      "Tested across dry, moist, and saturated soil samples to verify relay switching thresholds.",
    limitations:
      "Designed for small-scale demonstration pots; requires industrial solenoid valves and weatherproofing for field agriculture.",
    faqs: [
      {
        question: "Why use a capacitive sensor instead of a resistive one?",
        answer:
          "Capacitive sensors resist corrosion much better than exposed resistive probes.",
      },
    ],
  },
  {
    id: "mini-campus-portal",
    slug: "student-project-tracker-web-app",
    title: "Academic Project & Team Task Tracker Web App",
    shortExplanation:
      "Full-stack web application for student teams to manage milestones, documentation, and mentor reviews.",
    category: "Mini Projects",
    domain: "Software Development",
    departments: ["CSE / IT", "AI & Data Science"],
    difficulty: "Beginner",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    status: "Concept / Idea",
    overview:
      "A clean full-stack software mini project enabling student groups to track weekly deliverables, upload report drafts, and log mentor feedback.",
    problemStatement:
      "Student project teams often scatter tasks across chat apps, losing track of deadlines and review feedback.",
    proposedSolution:
      "A role-based web application with team boards, milestone checklists, and structured review notes.",
    howItWorks: [
      "Students create a project workspace and invite team members.",
      "Tasks are organized by development stage (Design, Build, Test, Report).",
      "Mentors can view progress and leave timestamped review comments.",
    ],
    hardwareRequirements: ["Standard development laptop"],
    softwareRequirements: [
      "Node.js & Next.js",
      "TypeScript & Tailwind CSS",
      "PostgreSQL or SQLite",
    ],
    systemArchitecture:
      "Next.js App Router UI -> API Route Handlers -> Relational Database.",
    workingMethodology: [
      "Database schema design",
      "REST/Server Action endpoints",
      "Responsive UI components",
    ],
    developmentStages: [
      "Schema & auth setup",
      "Task board UI",
      "Testing & deployment",
    ],
    learningOutcomes: [
      "Full-stack TypeScript development",
      "Relational data modeling",
      "Responsive UI design",
    ],
    applications: [
      "College mini-project submissions",
      "Small team workflow tracking",
    ],
    testingApproach:
      "Manual end-to-end testing of task creation, status updates, and role permissions.",
    limitations:
      "Academic scope; does not include enterprise SSO or large-scale file storage.",
    faqs: [
      {
        question: "Can this be built as a 2-person mini project?",
        answer:
          "Yes, one student can focus on the database and API routes while the other builds the frontend UI.",
      },
    ],
  },
  {
    id: "robotics-line-follower-pid",
    slug: "pid-controlled-autonomous-line-follower-robot",
    title: "PID-Controlled Autonomous Line Follower Robot",
    shortExplanation:
      "Closed-loop robotics mini project using an IR sensor array and PID control for smooth path tracking.",
    category: "Mini Projects",
    domain: "Robotics & Automation",
    departments: ["Mechanical / Mechatronics", "ECE", "EEE"],
    difficulty: "Intermediate",
    technologies: ["Arduino / STM32", "IR Sensor Array", "L298N / TB6612FNG", "PID Control"],
    status: "Demonstration",
    overview:
      "An autonomous mobile robot that uses a multi-channel IR reflectance array and a PID control loop to follow curved and intersecting paths smoothly.",
    problemStatement:
      "Simple bang-bang (on/off) line followers oscillate heavily and lose track on sharp turns.",
    proposedSolution:
      "Implementing a proportional-integral-derivative (PID) controller that computes weighted line position error and adjusts motor PWM speeds smoothly.",
    howItWorks: [
      "5-channel or 8-channel IR array reads surface reflectance.",
      "Firmware computes a weighted position error from the center.",
      "PID algorithm outputs differential PWM corrections to left and right motors.",
    ],
    hardwareRequirements: [
      "Arduino Nano / STM32",
      "5-Channel IR Reflectance Array",
      "TB6612FNG Motor Driver",
      "2x DC Geared Motors & Chassis",
    ],
    softwareRequirements: ["Arduino IDE (C++)", "Serial Plotter for PID tuning"],
    systemArchitecture:
      "IR Array -> Error Calculation -> PID Controller -> Motor Driver PWM -> Differential Drive.",
    workingMethodology: [
      "Sensor calibration on track surface",
      "Kp, Ki, Kd tuning",
      "Speed optimization",
    ],
    developmentStages: [
      "Chassis assembly",
      "Sensor & motor testing",
      "PID tuning",
    ],
    learningOutcomes: [
      "Closed-loop PID control theory in practice",
      "PWM motor speed control",
      "Embedded debugging",
    ],
    applications: [
      "Robotics competitions",
      "AGV (Automated Guided Vehicle) fundamentals",
    ],
    testingApproach:
      "Timed runs on tracks with 90-degree turns and S-curves to measure tracking stability.",
    limitations:
      "Sensitive to ambient IR light and floor contrast variations.",
    faqs: [
      {
        question: "Why TB6612FNG instead of L298N?",
        answer:
          "TB6612FNG has lower voltage drop and higher efficiency for compact battery-powered robots.",
      },
    ],
  },
];
