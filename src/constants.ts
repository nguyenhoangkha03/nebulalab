import { Project, TeamMember, Service, NavItem } from "./types";

export const NAV_ITEMS: NavItem[] = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Team", path: "/team" },
    { label: "Projects", path: "/projects" },
    { label: "Contact", path: "/contact" },
];

export const SERVICES: Service[] = [
    {
        id: "1",
        title: "Web Development",
        description:
            "Modern, responsive, high-performance web applications, and cutting-edge technologies.",
        iconName: "Globe",
    },
    {
        id: "2",
        title: "Mobile Apps",
        description:
            "Smooth cross-platform mobile applications for iOS and Android with React Native and Flutter.",
        iconName: "Smartphone",
    },
    {
        id: "3",
        title: "Desktop Apps",
        description:
            "Powerful cross-platform desktop applications with Electron, Tauri, and native technologies.",
        iconName: "Monitor",
    },
    {
        id: "4",
        title: "Artificial Intelligence",
        description:
            "AI/ML integration, natural language processing, computer vision, and intelligent solutions.",
        iconName: "Brain",
    },
    {
        id: "5",
        title: "Game Development",
        description:
            "Creative and engaging 2D/3D games with Unity, Unreal Engine, and web-based game engines.",
        iconName: "Gamepad2",
    },
    {
        id: "6",
        title: "UI/UX Design",
        description:
            "Beautiful interfaces, optimal user experience, and creative interaction design.",
        iconName: "Palette",
    },
];

export const TEAM_MEMBERS: TeamMember[] = [
    {
        id: "1",
        name: "team.member.1.name",
        role: "team.member.1.role",
        avatarUrl: "/images/team/nguyenhoangkha.jpg",
        bio: "team.member.1.bio",
        skills: ["team.member.1.skill1", "team.member.1.skill2", "team.member.1.skill3"],
        socials: { facebook: "https://www.facebook.com/NguyenHoangKha1910", linkedin: "https://www.linkedin.com/in/kha-nguyen-86622b329/", github: "https://github.com/nguyenhoangkha03" },
    },
    {
        id: "2",
        name: "team.member.2.name",
        role: "team.member.2.role",
        avatarUrl: "/images/team/lyhailinh.jpg",
        bio: "team.member.2.bio",
        skills: ["team.member.2.skill1", "team.member.2.skill2", "team.member.2.skill3", "team.member.2.skill4", "team.member.2.skill5", "team.member.2.skill6", "team.member.2.skill7", "team.member.2.skill8", "team.member.2.skill9", "team.member.2.skill10"],
        socials: { facebook: "#", linkedin: "#", github: "#" },
    },
    {
        id: "3",
        name: "team.member.3.name",
        role: "team.member.3.role",
        avatarUrl: "/images/team/hovantoi.jpg",
        bio: "team.member.3.bio",
        skills: ["team.member.3.skill1", "team.member.3.skill2", "team.member.3.skill3", "team.member.3.skill4", "team.member.3.skill5", "team.member.3.skill6", "team.member.3.skill7", "team.member.3.skill8", "team.member.3.skill9", "team.member.3.skill10"],
        socials: { facebook: "#", linkedin: "#", github: "#" },
    },
    {
        id: "4",
        name: "team.member.4.name",
        role: "team.member.4.role",
        avatarUrl: "/images/team/leminhkhang.jpg",
        bio: "team.member.4.bio",
        skills: ["team.member.4.skill1", "team.member.4.skill2", "team.member.4.skill3", "team.member.4.skill4", "team.member.4.skill5", "team.member.4.skill6", "team.member.4.skill7", "team.member.4.skill8", "team.member.4.skill9", "team.member.4.skill10"],
        socials: { facebook: "https://www.facebook.com/le.minh.khang.71333/", linkedin: "https://www.linkedin.com/in/le-minh-khang-a898b4353/", github: "https://github.com/LeeMinhKangg" },
    },
    {
        id: "5",
        name: "team.member.5.name",
        role: "team.member.5.role",
        avatarUrl: "/images/team/letrungthanhnhan.jpg",
        bio: "team.member.5.bio",
        skills: ["team.member.5.skill1", "team.member.5.skill2", "team.member.5.skill3", "team.member.5.skill4", "team.member.5.skill5", "team.member.5.skill6", "team.member.5.skill7", "team.member.5.skill8", "team.member.5.skill9", "team.member.5.skill10"],
        socials: { facebook: "#", linkedin: "#", github: "#" },
    },
    {
        id: "6",
        name: "team.member.6.name",
        role: "team.member.6.role",
        avatarUrl: "/images/team/lyvanquy.jpg",
        bio: "team.member.6.bio",
        skills: ["team.member.6.skill1", "team.member.6.skill2", "team.member.6.skill3", "team.member.6.skill4", "team.member.6.skill5", "team.member.6.skill6", "team.member.6.skill7", "team.member.6.skill8", "team.member.6.skill9", "team.member.6.skill10"],
        socials: { facebook: "#", linkedin: "#", github: "#" },
    },
];

export const PROJECTS: Project[] = [
    {
        id: "1",
        title: "Starlight Finance",
        description:
            "A decentralized finance dashboard with real-time visualization.",
        category: "Web",
        imageUrl: "https://picsum.photos/800/600?random=10",
        techStack: ["React", "D3.js", "Ethereum"],
        features: ["Real-time Charting", "Wallet Connection", "Dark Mode"],
        challenge: "Handling high-frequency data updates without lag.",
    },
    {
        id: "2",
        title: "Orbit Commerce",
        description: "Next-gen e-commerce platform with 3D product previews.",
        category: "Full-Stack",
        imageUrl: "https://picsum.photos/800/600?random=11",
        techStack: ["Next.js", "Three.js", "Stripe"],
        features: ["3D Viewer", "Instant Checkout", "AI Recommendations"],
        challenge: "Optimizing 3D assets for mobile devices.",
    },
    {
        id: "3",
        title: "Nebula Chat",
        description: "Encrypted communication tool for remote teams.",
        category: "Mobile",
        imageUrl: "https://picsum.photos/800/600?random=12",
        techStack: ["React Native", "Firebase", "E2E Encryption"],
        features: ["Voice Messages", "File Sharing", "Self-destructing texts"],
        challenge: "Ensuring zero-knowledge encryption architecture.",
    },
    {
        id: "4",
        title: "Cosmos CRM",
        description:
            "Customer relationship management for interstellar corporations.",
        category: "UI/UX",
        imageUrl: "https://picsum.photos/800/600?random=13",
        techStack: ["Figma", "Protopie"],
        features: ["Design System", "User Research", "Interactive Prototypes"],
        challenge: "Simplifying complex workflows into intuitive UI.",
    },
    {
        id: "5",
        title: "Gravity API",
        description: "High-performance physics engine API for web games.",
        category: "Backend",
        imageUrl: "https://picsum.photos/800/600?random=14",
        techStack: ["Rust", "WebAssembly", "Node.js"],
        features: ["Low Latency", "Physics Simulation", "Scalable"],
        challenge: "Compiling Rust to WASM for edge deployment.",
    },
];
