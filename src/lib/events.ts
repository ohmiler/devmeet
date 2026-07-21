import { Event, EventCategory } from "@/types/event";

export const CATEGORIES: EventCategory[] = [
  "Frontend",
  "Backend",
  "AI & ML",
  "Cloud & DevOps",
  "Cybersecurity",
  "Mobile Dev",
  "Data & Analytics",
  "UI/UX Design",
];

export const MOCK_EVENTS: Event[] = [
  {
    id: "react-summit-2026",
    title: "React & Next.js Modern Architecture Summit 2026",
    shortDescription: "เจาะลึกเทคนิคการพัฒนา Web Application ด้วย Next.js 16, React 19 และ Server Components",
    description:
      "งานประชุมสัมมนาเชิงลึกสำหรับนักพัฒนาซอฟต์แวร์สาย Frontend ที่ต้องการก้าวสู่การเป็น Senior Architecture เรียนรู้ทริคการปรับแต่ง performance, การจัดการ State ระดับ Enterprise, การทำ Server Actions และการต่อยอดร่วมกับ Edge Infrastructure เพื่อการทำงานที่รวดเร็วและปลอดภัย",
    category: "Frontend",
    date: "15 สิงหาคม 2026",
    time: "09:00 - 17:00 น.",
    location: "อาคาร True Digital Park (BTS ปุณณวิถี), กรุงเทพมหานคร",
    isOnline: false,
    price: "ฟรีไม่มีค่าใช้จ่าย",
    availableSeats: 45,
    totalSeats: 200,
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop",
    featured: true,
    tags: ["React 19", "Next.js", "TypeScript", "Performance"],
    speakers: [
      {
        name: "สมชาย วงศ์สว่าง",
        role: "Principal Frontend Architect",
        company: "TechNova Thailand",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
      },
      {
        name: "วิภาดา บุญมี",
        role: "Lead Web Developer",
        company: "NextGen Digital",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "09:00 - 10:00",
        title: "Keynote: อนาคตของ Web Development ในยุค React 19 & Next.js 16",
        description: "อัปเดตฟีเจอร์ใหม่และภาพรวมของวงการ Web Framework",
        speaker: "สมชาย วงศ์สว่าง",
      },
      {
        time: "10:15 - 12:00",
        title: "Deep Dive into Async Server Components & Server Actions",
        description: "เวิร์คช็อปเขียนโค้ดและเปรียบเทียบการสื่อสารกับ Backend API",
        speaker: "วิภาดา บุญมี",
      },
      {
        time: "13:00 - 15:00",
        title: "Optimizing Web Vitals & Hydration Strategies",
        description: "เทคนิคแก้ปัญหา Bundle Size ใหญ่และเพิ่มความเร็ว LCP/FID",
        speaker: "สมชาย วงศ์สว่าง",
      },
      {
        time: "15:15 - 17:00",
        title: "Panel Discussion & Networking Session",
        description: "พูดคุยแลกเปลี่ยนประสบการณ์กับเหล่านักพัฒนาและถามตอบฟรี",
      },
    ],
  },
  {
    id: "ai-agent-workshop",
    title: "Building Autonomous AI Agents Workshop",
    shortDescription: "ลงมือสร้างระบบ AI Agent ทำงานอัตโนมัติด้วย Python, LangChain และ Model Context Protocol",
    description:
      "เวิร์คช็อปภาคปฏิบัติแบบจัดเต็ม 1 วันที่จะพาคุณเขียนระบบ AI Agent ที่สามารถเรียกใช้ Tools, ประมวลผลข้อมูล และแก้ปัญหาซับซ้อนได้อย่างอัตโนมัติ เหมาะสำหรับนักพัฒนาซอฟต์แวร์ที่ต้องการนำ LLM มาใช้งานจริงในระดับองค์กร",
    category: "AI & ML",
    date: "22 สิงหาคม 2026",
    time: "09:30 - 16:30 น.",
    location: "ออนไลน์ผ่าน Zoom Meeting (Live Interactive)",
    isOnline: true,
    price: "1,200 บาท",
    availableSeats: 18,
    totalSeats: 50,
    imageUrl:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop",
    featured: true,
    tags: ["AI Agents", "Python", "LangChain", "LLM"],
    speakers: [
      {
        name: "ดร. กิตติศักดิ์ พรหมดี",
        role: "Head of AI Research",
        company: "DeepMind Global Labs",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "09:30 - 11:00",
        title: "Introduction to Agentic AI Architecture",
        description: "ทำความเข้าใจโครงสร้าง Tool Calling, Memory และ Planning Mechanism",
        speaker: "ดร. กิตติศักดิ์ พรหมดี",
      },
      {
        time: "11:15 - 12:30",
        title: "Hands-on: Building Your First ReAct Agent",
        description: "สร้าง Agent ดึงข้อมูลจาก API และวิเคราะห์ผลลัพธ์",
        speaker: "ดร. กิตติศักดิ์ พรหมดี",
      },
      {
        time: "13:30 - 16:30",
        title: "Multi-Agent System & Production Deployment",
        description: "การให้ Agent หลายตัวทำงานร่วมกันและทดสอบระบบบน Cloud",
        speaker: "ดร. กิตติศักดิ์ พรหมดี",
      },
    ],
  },
  {
    id: "cloud-native-devops",
    title: "Kubernetes & Cloud Native DevOps Masterclass",
    shortDescription: "ปูพื้นฐานและต่อยอดการจัดการ Container Infrastructure ระดับ Enterprise ด้วย K8s & GitOps",
    description:
      "เจาะลึกการวางโครงสร้าง Cloud Native Infrastructure ด้วย Kubernetes, ArgoCD, Helm และ Prometheus เรียนรู้วิธีจัดการ Microservices ขนาดใหญ่ การตั้งค่า High Availability และการรับมือกับ Traffic มหาศาลได้อย่างราบรื่น",
    category: "Cloud & DevOps",
    date: "29 สิงหาคม 2026",
    time: "10:00 - 16:00 น.",
    location: "KX Knowledge Exchange Building (BTS วงเวียนใหญ่)",
    isOnline: false,
    price: "ฟรีไม่มีค่าใช้จ่าย",
    availableSeats: 12,
    totalSeats: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=1200&auto=format&fit=crop",
    featured: true,
    tags: ["Kubernetes", "DevOps", "Docker", "GitOps"],
    speakers: [
      {
        name: "ธนกร สุขเจริญ",
        role: "Lead DevOps Specialist",
        company: "CloudScale Co., Ltd.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "10:00 - 12:00",
        title: "Kubernetes Production Best Practices & Pitfalls",
        description: "แนวทางตั้งค่า Cluster ให้ปลอดภัยและประหยัดค่าใช้จ่าย",
        speaker: "ธนกร สุขเจริญ",
      },
      {
        time: "13:00 - 16:00",
        title: "GitOps Workflow with ArgoCD & Terraform",
        description: "สาธิตการปรับปรุงระบบแบบไร้ Downtime ด้วย GitOps",
        speaker: "ธนกร สุขเจริญ",
      },
    ],
  },
  {
    id: "go-microservices",
    title: "Go Microservices & High-Performance APIs",
    shortDescription: "ออกแบบและเขียน RESTful API และ gRPC ด้วยภาษา Go เพื่อรองรับการทำงานความเร็วสูง",
    description:
      "ทำไมบริษัทเทคโนโลยีชั้นนำจึงเลือกใช้ Go ในการสร้างระบบ Backend? มาร่วมเจาะลึกเทคนิค Concurrency, Goroutines, Channels, การจัดการข้อผิดพลาดอย่างมีประสิทธิภาพ และการเชื่อมต่อกับ PostgreSQL และ Redis",
    category: "Backend",
    date: "05 กันยายน 2026",
    time: "09:00 - 16:00 น.",
    location: "ออนไลน์ผ่าน Microsoft Teams",
    isOnline: true,
    price: "850 บาท",
    availableSeats: 30,
    totalSeats: 80,
    imageUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    tags: ["Golang", "gRPC", "Microservices", "Backend"],
    speakers: [
      {
        name: "ภานุเดช ใจดี",
        role: "Senior Backend Developer",
        company: "FinTech Thailand",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "09:00 - 12:00",
        title: "Building Clean Architecture in Go",
        description: "จัดโครงสร้างโปรเจกต์ Go แบบพิสูจน์แล้วว่าบำรุงรักษาง่าย",
        speaker: "ภานุเดช ใจดี",
      },
      {
        time: "13:00 - 16:00",
        title: "High-Performance Data Streaming with gRPC",
        description: "เปรียบเทียบประสิทธิภาพ REST vs gRPC และฝึกปฏิบัติเขียนโปรแกรม",
        speaker: "ภานุเดช ใจดี",
      },
    ],
  },
  {
    id: "cybersecurity-defense",
    title: "Web Security & Zero-Trust Defense Forum 2026",
    shortDescription: "อัปเดตช่องโหว่ด้านความปลอดภัย OWASP Top 10 และแนวคิด Zero-Trust สำหรับนักพัฒนา",
    description:
      "ความปลอดภัยในซอฟต์แวร์เป็นเรื่องสำคัญที่ไม่ควรมองข้าม เรียนรู้วิธีป้องกันภัยคุกคาม Cyber Threats การทำ Pentest เบื้องต้น การปกป้องข้อมูลสำคัญของผู้ใช้ และการประยุกต์ใช้แนวคิด Zero-Trust ในแอปพลิเคชัน",
    category: "Cybersecurity",
    date: "12 กันยายน 2026",
    time: "13:00 - 17:00 น.",
    location: "โรงแรมเซ็นทารา แกรนด์ แอท เซ็นทรัลพลาซา ลาดพร้าว",
    isOnline: false,
    price: "ฟรีไม่มีค่าใช้จ่าย",
    availableSeats: 60,
    totalSeats: 150,
    imageUrl:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    tags: ["Cybersecurity", "Zero-Trust", "OWASP", "DevSecOps"],
    speakers: [
      {
        name: "ดร. ณัฐพล อินทร์แก้ว",
        role: "Chief Information Security Officer",
        company: "SecureTech Corp",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "13:00 - 14:30",
        title: "OWASP Top 10 Vulnerabilities & Case Studies 2026",
        description: "เจาะลึกกรณีศึกษาการโจมตีจริงและแนวทางแก้ไขในโค้ด",
        speaker: "ดร. ณัฐพล อินทร์แก้ว",
      },
      {
        time: "14:45 - 17:00",
        title: "Zero-Trust Architecture for Modern Web Apps",
        description: "การยืนยันตัวตนและการจัดการสิทธิ์การเข้าถึงทรัพยากร",
        speaker: "ดร. ณัฐพล อินทร์แก้ว",
      },
    ],
  },
  {
    id: "flutter-mobile-expo",
    title: "Flutter & Cross-Platform Mobile Expo 2026",
    shortDescription: "สร้างแอปพลิเคชัน iOS และ Android จาก Codebase เดียวด้วย Flutter 3.x & Dart",
    description:
      "งานรวมตัวนักพัฒนาสาย Mobile ที่ยิ่งใหญ่ที่สุด เรียนรู้ทริค State Management ด้วย Bloc และ Riverpod การเชื่อมต่อกับ Native APIs และการพัฒนา UI ที่ลื่นไหล responsive ในทุกหน้าจอ",
    category: "Mobile Dev",
    date: "19 กันยายน 2026",
    time: "09:30 - 16:30 น.",
    location: "อาคารสามย่านมิตรทาวน์ฮอลล์, กรุงเทพฯ",
    isOnline: false,
    price: "ฟรีไม่มีค่าใช้จ่าย",
    availableSeats: 85,
    totalSeats: 250,
    imageUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    tags: ["Flutter", "Dart", "iOS", "Android", "Mobile"],
    speakers: [
      {
        name: "กานต์ธิดา รัตนกุล",
        role: "GDE Flutter Developer",
        company: "MobileStudio BKK",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "09:30 - 12:00",
        title: "What's New in Flutter & Performance Tips",
        description: "อัปเดตฟีเจอร์ใหม่ การจัด rendering และลดพฤติกรรมกระตุก",
        speaker: "กานต์ธิดา รัตนกุล",
      },
      {
        time: "13:00 - 16:30",
        title: "Building Production-Ready Mobile Apps",
        description: "สาธิตการเชื่อมต่อ Firebase, In-App Purchase และ Push Notification",
        speaker: "กานต์ธิดา รัตนกุล",
      },
    ],
  },
  {
    id: "data-engineering-bootcamp",
    title: "Modern Data Engineering & Lakehouse Summit",
    shortDescription: "ออกแบบ Data Pipeline ด้วย Apache Spark, dbt, DuckDB และ Snowflake",
    description:
      "เรียนรู้เทคนิคการทำ Big Data Architecture ในยุคใหม่ ปรับปรุงขั้นตอนการสกัด ดัดแปลง และโหลดข้อมูล (ETL) ให้มีความเที่ยงตรง รวดเร็ว และประหยัดค่าใช้จ่าย เหมาะสำหรับ Data Engineer และ Software Engineer",
    category: "Data & Analytics",
    date: "26 กันยายน 2026",
    time: "10:00 - 16:30 น.",
    location: "ออนไลน์ผ่าน Zoom",
    isOnline: true,
    price: "1,500 บาท",
    availableSeats: 22,
    totalSeats: 60,
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    tags: ["Data Engineering", "PySpark", "Snowflake", "dbt"],
    speakers: [
      {
        name: "ชยพล ตั้งประเสริฐ",
        role: "Lead Data Engineer",
        company: "DataVantage Analytics",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "10:00 - 12:00",
        title: "Building Scalable Data Pipelines with dbt & Spark",
        description: "โครงสร้าง Pipeline ที่ยืดหยุ่นและการทดสอบความถูกต้องของข้อมูล",
        speaker: "ชยพล ตั้งประเสริฐ",
      },
      {
        time: "13:00 - 16:30",
        title: "Lakehouse Architecture & Real-Time Analytics",
        description: "การเชื่อมโยงระบบบันทึกข้อมูลกับคลังข้อมูลเพื่อการวิเคราะห์แบบเรียลไทม์",
        speaker: "ชยพล ตั้งประเสริฐ",
      },
    ],
  },
  {
    id: "ui-ux-design-systems",
    title: "Scalable Design Systems for Developers & Designers",
    shortDescription: "สร้างระบบ Design System ร่วมกันอย่างราบรื่นด้วย Figma, Tailwind CSS และ Storybook",
    description:
      "ลดความขัดแย้งระหว่างนักพัฒนากับดีไซเนอร์ มาร่วมสร้าง Design Tokens, Component Libraries และแนวทางการสร้าง Reusable UI Components ที่ทำให้งานพัฒนาเร็วขึ้นกว่า 2 เท่า",
    category: "UI/UX Design",
    date: "03 ตุลาคม 2026",
    time: "13:00 - 17:00 น.",
    location: "SCB Academy, ธนาคารไทยพาณิชย์ สำนักงานใหญ่",
    isOnline: false,
    price: "ฟรีไม่มีค่าใช้จ่าย",
    availableSeats: 40,
    totalSeats: 100,
    imageUrl:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=1200&auto=format&fit=crop",
    tags: ["Design System", "Figma", "Tailwind CSS", "Storybook"],
    speakers: [
      {
        name: "พิมพ์มาดา รัตนมณี",
        role: "Head of Product Design",
        company: "CreativeCode Studio",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "13:00 - 15:00",
        title: "Design Tokens & Design-to-Code Pipeline",
        description: "การแปลงจากโทนสีและ Typography บน Figma สู่ CSS Variables",
        speaker: "พิมพ์มาดา รัตนมณี",
      },
      {
        time: "15:15 - 17:00",
        title: "Building Accessible UI Component Library",
        description: "หลักการ ARIA Guidelines และการทดสอบ Accessibility สไตล์มืออาชีพ",
        speaker: "พิมพ์มาดา รัตนมณี",
      },
    ],
  },
  {
    id: "ai-llm-fine-tuning",
    title: "Practical LLM Fine-Tuning & RAG Workshop",
    shortDescription: "การปรับแต่งโมเดลภาษาและการทำ Retrieval-Augmented Generation สำหรับข้อมูลองค์กร",
    description:
      "นำข้อมูลภายในบริษัทมาเชื่อมต่อกับ Large Language Models อย่างปลอดภัย ป้องกันปัญหา Hallucination ด้วยเทคนิค RAG (Retrieval-Augmented Generation) และการสร้าง Vector Database ด้วย Qdrant และ Pinecone",
    category: "AI & ML",
    date: "10 ตุลาคม 2026",
    time: "09:00 - 16:00 น.",
    location: "ออนไลน์ผ่าน Zoom Meeting",
    isOnline: true,
    price: "1,900 บาท",
    availableSeats: 15,
    totalSeats: 40,
    imageUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    tags: ["RAG", "LLM", "Vector DB", "Python"],
    speakers: [
      {
        name: "ธีรเดช สุวรรณโชติ",
        role: "Senior AI Engineer",
        company: "Nexus AI Solutions",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=300&auto=format&fit=crop",
      },
    ],
    agenda: [
      {
        time: "09:00 - 12:00",
        title: "RAG Architecture Deep Dive & Chunking Strategies",
        description: "การตัดแบ่งข้อความ เทคนิค Embedding และการค้นหาเชิงความหมาย",
        speaker: "ธีรเดช สุวรรณโชติ",
      },
      {
        time: "13:00 - 16:00",
        title: "Fine-Tuning Open Source LLMs with LoRA / QLoRA",
        description: "ฝึกปรับแต่งโมเดลขนาดเล็กด้วยทรัพยากรประหยัดและวัดผลลัพธ์",
        speaker: "ธีรเดช สุวรรณโชติ",
      },
    ],
  },
];

export function getEventById(id: string): Event | undefined {
  return MOCK_EVENTS.find((event) => event.id === id);
}

export function getFeaturedEvents(): Event[] {
  return MOCK_EVENTS.filter((event) => event.featured);
}

export function searchEvents(query: string, category?: string): Event[] {
  return MOCK_EVENTS.filter((event) => {
    const matchesSearch =
      query.trim() === "" ||
      event.title.toLowerCase().includes(query.toLowerCase()) ||
      event.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
      event.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory =
      !category || category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });
}
