import { supabase } from "./supabase";

export interface SyllabusModule {
  title: string;
  duration: string;
  topics: string[];
  project?: string;
}

export interface Course {
  id: string;
  title: string;
  category: string; // "AI & Data", "Design", "Development", "Business"
  level: string; // "Beginner", "Intermediate", "Advanced"
  instructor: string;
  image: string;
  duration: string;
  lessons: string;
  badgeIcon: string; // material symbols icon name
  description: string;
  type: "enroll" | "progress";
  progress?: number;
  rating?: string;
  students?: string;
  overviewText?: string;
  syllabusModules?: SyllabusModule[];
}

export const DEFAULT_COURSES: Course[] = [
  {
    id: "prompt-eng",
    title: "Prompt Engineering",
    category: "AI & Data",
    level: "Beginner",
    instructor: "Dr. Aris Thorne",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "verified",
    description: "Master the art of communicating with AI. Learn to craft perfect prompts for ChatGPT, Claude, and midjourney to achieve optimal responses.",
    type: "enroll",
    rating: "4.9 (1.8k+)",
    overviewText: "Master the art of communicating with AI. Learn to craft perfect prompts for ChatGPT, Claude, and midjourney to achieve optimal responses. This course is designed to take you from fundamentals to practical application, ensuring you build real-world skills used in top tech companies.",
    syllabusModules: [
      {
        title: "Module 1: Fundamentals of Prompting",
        duration: "Week 1",
        topics: [
          "Zero-Shot vs Few-Shot Learning",
          "Role Prompting & Context Setting",
          "Avoiding Hallucinations"
        ],
        project: "Create a Personalized AI Study Buddy"
      },
      {
        title: "Module 2: Advanced Strategies",
        duration: "Week 2",
        topics: [
          "Chain-of-Thought (CoT) Reasoning",
          "ReAct Framework",
          "Iterative Refinement Techniques"
        ]
      }
    ]
  },
  {
    id: "art-int",
    title: "Artificial Intelligence",
    category: "AI & Data",
    level: "Advanced",
    instructor: "Dr. Aris Thorne",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "local_fire_department",
    description: "Navigate the future with intelligent systems. Master advanced machine learning algorithms, deep learning, and neural network architectures that drive innovation.",
    type: "enroll",
    rating: "5.0 (2.4k+)",
    overviewText: "Navigate the future with intelligent systems. Master advanced machine learning algorithms, deep learning, and neural network architectures that drive innovation. This course bridges mathematical foundations with production-ready AI applications.",
    syllabusModules: [
      {
        title: "Module 1: Neural Networks & Deep Learning",
        duration: "Week 1",
        topics: [
          "Multi-Layer Perceptrons & Backpropagation",
          "Activation Functions & Optimization",
          "Convolutional Neural Networks (CNNs) for Computer Vision"
        ],
        project: "Train a Custom Image Classifier"
      },
      {
        title: "Module 2: Natural Language Processing",
        duration: "Week 2",
        topics: [
          "Recurrent Neural Networks (RNNs) & LSTMs",
          "Attention Mechanisms & Transformers",
          "Fine-Tuning Pre-trained LLMs"
        ]
      }
    ]
  },
  {
    id: "mach-learn",
    title: "Machine Learning",
    category: "AI & Data",
    level: "Intermediate",
    instructor: "Elena Rodriguez",
    image: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "trending_up",
    description: "Teach machines to learn from data. Build, evaluate, and deploy highly accurate predictive models for complex real-world classification and regression applications.",
    type: "enroll",
    rating: "4.8 (1.2k+)",
    overviewText: "Teach machines to learn from data. Build, evaluate, and deploy highly accurate predictive models for complex real-world classification and regression applications. Ideal for transitioning developers and analysts.",
    syllabusModules: [
      {
        title: "Module 1: Supervised Learning",
        duration: "Week 1",
        topics: [
          "Linear and Logistic Regression",
          "Decision Trees & Random Forests",
          "Model Evaluation Metrics (Precision, Recall, ROC)"
        ],
        project: "Predictive Housing Market Analyzer"
      },
      {
        title: "Module 2: Unsupervised Learning & Clustering",
        duration: "Week 2",
        topics: [
          "K-Means Clustering",
          "Principal Component Analysis (PCA)",
          "Anomaly Detection Systems"
        ]
      }
    ]
  },
  {
    id: "robotics",
    title: "Robotics",
    category: "Development",
    level: "Intermediate",
    instructor: "Mikhail Volkov",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "bolt",
    description: "Build the machines of tomorrow. Combine advanced electronics, embedded systems, microcontrollers, and modern C/C++ coding to create autonomous mobile robots.",
    type: "enroll",
    rating: "4.9 (950+)",
    overviewText: "Build the machines of tomorrow. Combine advanced electronics, embedded systems, microcontrollers, and modern C/C++ coding to create autonomous mobile robots capable of real-world environment navigation.",
    syllabusModules: [
      {
        title: "Module 1: Hardware Foundations",
        duration: "Week 1",
        topics: [
          "Microcontroller Architecture & GPIOs",
          "Sensor Integration (Ultrasonic, IR)",
          "Motor Drivers & Power Management"
        ],
        project: "Build a Self-Driving Line-Following Robot"
      },
      {
        title: "Module 2: Control Algorithms",
        duration: "Week 2",
        topics: [
          "PID Controller Tuning",
          "Obstacle Avoidance Algorithms",
          "Wireless Telemetry & Control"
        ]
      }
    ]
  },
  {
    id: "iot-systems",
    title: "IoT & Smart Systems",
    category: "Development",
    level: "Intermediate",
    instructor: "Sarah Jenkins",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "shield",
    description: "Connect the world through smart devices. Learn sensor integration, real-time wireless communication protocols, and cloud computing for next-generation smart home systems.",
    type: "enroll",
    rating: "4.7 (800+)",
    overviewText: "Connect the world through smart devices. Learn sensor integration, real-time wireless communication protocols, and cloud computing for next-generation smart home and industrial systems.",
    syllabusModules: [
      {
        title: "Module 1: Smart Home Nodes",
        duration: "Week 1",
        topics: [
          "ESP32 & Arduino Environment Setup",
          "Wi-Fi & Bluetooth LE Integration",
          "Sensor Data Streaming Protocols (MQTT)"
        ],
        project: "Deploy a Smart Temperature & Humidity Node"
      },
      {
        title: "Module 2: Cloud & Dashboard Integration",
        duration: "Week 2",
        topics: [
          "ThingSpeak / Adafruit IO Dashboard Setup",
          "Push Notifications & Webhooks",
          "Power Consumption Optimization"
        ]
      }
    ]
  },
  {
    id: "python-prog",
    title: "Python Programming",
    category: "Development",
    level: "Beginner",
    instructor: "Dr. Aris Thorne",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "new_releases",
    description: "Master the language of the future. Build a solid foundation in software development using Python, the most versatile language for AI, data analysis, web backend, and scripting.",
    type: "enroll",
    rating: "4.9 (3.2k+)",
    overviewText: "Master the language of the future. Build a solid foundation in software development using Python, the most versatile language for AI, data analysis, web backend, and scripting.",
    syllabusModules: [
      {
        title: "Module 1: Core Foundations",
        duration: "Week 1",
        topics: [
          "Variables, Data Types, and Operators",
          "Control Flow: Loops and Conditionals",
          "Functions and Scope"
        ],
        project: "Interactive Text-Based Adventure Game"
      },
      {
        title: "Module 2: Data Structures & File Handling",
        duration: "Week 2",
        topics: [
          "Lists, Dictionaries, and Sets",
          "Reading and Writing Files",
          "Error Handling & Debugging Techniques"
        ]
      }
    ]
  },
  {
    id: "c-prog",
    title: "C Programming",
    category: "Development",
    level: "Beginner",
    instructor: "Mikhail Volkov",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "terminal",
    description: "Build a strong structural foundation. Understand low-level computer architecture, memory allocation, pointers, and direct hardware interaction using C programming.",
    type: "enroll",
    rating: "4.6 (1.5k+)",
    overviewText: "Build a strong structural foundation. Understand low-level computer architecture, memory allocation, pointers, and direct hardware interaction using C programming.",
    syllabusModules: [
      {
        title: "Module 1: Pointers & Memory",
        duration: "Week 1",
        topics: [
          "C Syntax and Standard Library",
          "Understanding Memory Addresses",
          "Pointer Arithmetic & References"
        ],
        project: "Custom Dynamic Array Implementation"
      },
      {
        title: "Module 2: Dynamic Memory & Structures",
        duration: "Week 2",
        topics: [
          "malloc, calloc, and free functions",
          "Structures and Unions",
          "File I/O in C"
        ]
      }
    ]
  },
  {
    id: "cyber-security",
    title: "Cybersecurity",
    category: "Development",
    level: "Advanced",
    instructor: "James Sterling",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
    duration: "Custom Pace",
    lessons: "1:1 Live Session",
    badgeIcon: "admin_panel_settings",
    description: "Protect the digital world. Learn advanced ethical hacking techniques, packet analysis, network penetration, defensive hardening, and incident response operations.",
    type: "enroll",
    rating: "4.9 (2k+)",
    overviewText: "Protect the digital world. Learn advanced ethical hacking techniques, packet analysis, network penetration, defensive hardening, and incident response operations.",
    syllabusModules: [
      {
        title: "Module 1: Network Penetration Testing",
        duration: "Week 1",
        topics: [
          "Port Scanning and Nmap Diagnostics",
          "Analyzing Packets with Wireshark",
          "Exploiting Network Vulnerabilities"
        ],
        project: "Audit and Secure a Local Network Node"
      },
      {
        title: "Module 2: Defensive Security",
        duration: "Week 2",
        topics: [
          "Firewall Configuration & IDS rules",
          "Incident Response Strategies",
          "Cryptographic Protocols & Hash Verification"
        ]
      }
    ]
  }
];

const LOCAL_STORAGE_KEY = "vedaleo_courses_v2";

// Helper to get local storage safe data
function getLocalCourses(): Course[] {
  if (typeof window === "undefined") return DEFAULT_COURSES;
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_COURSES));
    return DEFAULT_COURSES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return DEFAULT_COURSES;
  }
}

// Helper to set local storage
function setLocalCourses(courses: Course[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(courses));
}

// 1. GET ALL COURSES
export async function getCourses(): Promise<Course[]> {
  try {
    // Attempt to query Supabase courses table
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) {
      // If error (e.g. table not found), fallback to localStorage
      return getLocalCourses();
    }

    return data as Course[];
  } catch (err) {
    // Graceful fallback to localStorage on any network/configuration error
    return getLocalCourses();
  }
}

// 2. ADD A COURSE
export async function addCourse(courseData: Omit<Course, "id">): Promise<Course> {
  const newId = "course-" + Math.random().toString(36).substring(2, 11);
  const newCourse: Course = {
    ...courseData,
    id: newId
  };

  try {
    // Try to insert in Supabase
    const { data, error } = await supabase
      .from("courses")
      .insert({
        id: newId,
        title: newCourse.title,
        category: newCourse.category,
        level: newCourse.level,
        instructor: newCourse.instructor,
        image: newCourse.image,
        duration: newCourse.duration,
        lessons: newCourse.lessons,
        badgeIcon: newCourse.badgeIcon,
        description: newCourse.description,
        type: newCourse.type,
        rating: newCourse.rating || "4.8 (10+)"
      })
      .select()
      .single();

    // If Supabase fails or doesn't have courses table, update localStorage as backup
    if (error || !data) {
      const local = getLocalCourses();
      local.unshift(newCourse);
      setLocalCourses(local);
      return newCourse;
    }

    // Also sync localStorage so they are identical in local testing
    const local = getLocalCourses();
    local.unshift(data as Course);
    setLocalCourses(local);
    return data as Course;
  } catch (err) {
    // Fallback save in localStorage
    const local = getLocalCourses();
    local.unshift(newCourse);
    setLocalCourses(local);
    return newCourse;
  }
}

// 3. DELETE A COURSE
export async function deleteCourse(id: string): Promise<boolean> {
  let deletedFromSupabase = false;

  try {
    // Try to delete from Supabase
    const { error } = await supabase
      .from("courses")
      .delete()
      .eq("id", id);

    if (!error) {
      deletedFromSupabase = true;
    }
  } catch (err) {
    // ignore, fall back to local
  }

  // Update localStorage either way
  const local = getLocalCourses();
  const filtered = local.filter((c) => c.id !== id);
  setLocalCourses(filtered);

  return true;
}

// 4. RESET TO DEFAULT COURSES
export function resetCoursesToDefault() {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_COURSES));
}
