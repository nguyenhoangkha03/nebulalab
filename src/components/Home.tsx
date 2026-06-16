import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { SectionTitle, GlassCard, Button } from "./ui/UI";
import { SERVICES } from "../constants";
import { useLanguage } from "../contexts/LanguageContext";
import * as Icons from "lucide-react";
import SEO from "../components/SEO";

const Hero = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
            <SEO 
                title={t("home.hero.title2") + " - " + t("home.hero.title1")} 
                description={t("home.hero.description")} 
                keywords={t("seo.keywords")}
            />
            {/* Background gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nebula/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-cosmic/10 rounded-full blur-[100px] pointer-events-none" />
            
            {/* Futuristic Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none -z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#070a1e_80%)] pointer-events-none -z-10" />

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                        <span className="text-cosmic text-sm font-mono tracking-widest">
                            {t("home.hero.badge")}
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white leading-tight mb-6">
                        {t("home.hero.title1")} <br />
                        <span className="text-gradient animate-pulse-slow">
                            {t("home.hero.title2")}
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light">
                        {t("home.hero.description")}
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Button onClick={() => navigate("/contact")} icon>
                            {t("home.hero.cta1")}
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => navigate("/projects")}
                        >
                            {t("home.hero.cta2")}
                        </Button>
                    </div>
                </motion.div>
            </div>

            <div className="absolute bottom-10 inset-x-0 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
                <span className="text-xs uppercase tracking-widest">
                    {t("home.hero.scroll")}
                </span>
                <Icons.ChevronDown />
            </div>
        </section>
    );
};

// NEW: Achievements Section
const Achievements = () => {
    const { t } = useLanguage();

    const stats = [
        {
            value: "10+",
            labelKey: "home.achievements.projects",
            icon: Icons.Rocket,
        },
        {
            value: "10+",
            labelKey: "home.achievements.clients",
            icon: Icons.Users,
        },
        {
            value: "1+",
            labelKey: "home.achievements.experience",
            icon: Icons.Award,
        },
        { value: "6+", labelKey: "home.achievements.team", icon: Icons.Code },
    ];

    return (
        <section className="py-16 relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.labelKey}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-nebula/50 hover:shadow-lg hover:shadow-nebula/20 transition-all duration-300 group"
                        >
                            <stat.icon className="w-10 h-10 mx-auto mb-4 text-nebula group-hover:scale-110 transition-transform" />
                            <div className="font-display text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula to-cosmic mb-2">
                                {stat.value}
                            </div>
                            <div className="text-gray-400 text-sm uppercase tracking-wider">
                                {t(stat.labelKey as any)}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const About = () => {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-24 relative">
            <div className="container mx-auto px-6">
                <SectionTitle
                    title={t("home.about.title")}
                    subtitle={t("home.about.subtitle")}
                />

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: "Lightbulb",
                            titleKey: "home.about.innovation.title",
                            descKey: "home.about.innovation.desc",
                        },
                        {
                            icon: "Shield",
                            titleKey: "home.about.quality.title",
                            descKey: "home.about.quality.desc",
                        },
                        {
                            icon: "Layers",
                            titleKey: "home.about.multiplatform.title",
                            descKey: "home.about.multiplatform.desc",
                        },
                    ].map((item, idx) => {
                        const IconComponent =
                            (Icons as any)[item.icon] || Icons.HelpCircle;

                        return (
                            <GlassCard
                                key={idx}
                                hoverEffect
                                className="text-center py-10"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-nebula/20 to-cosmic/20 flex items-center justify-center mx-auto mb-6 text-nebula">
                                    <IconComponent size={32} />
                                </div>
                                <h3 className="text-2xl font-display font-bold mb-4">
                                    {t(item.titleKey as any)}
                                </h3>
                                <p className="text-gray-400">
                                    {t(item.descKey as any)}
                                </p>
                            </GlassCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

const Services = () => {
    const { t } = useLanguage();

    const serviceKeys = [
        {
            id: "1",
            titleKey: "service.webdev.title",
            descKey: "service.webdev.desc",
            iconName: "Globe",
        },
        {
            id: "2",
            titleKey: "service.mobile.title",
            descKey: "service.mobile.desc",
            iconName: "Smartphone",
        },
        {
            id: "3",
            titleKey: "service.desktop.title",
            descKey: "service.desktop.desc",
            iconName: "Monitor",
        },
        {
            id: "4",
            titleKey: "service.ai.title",
            descKey: "service.ai.desc",
            iconName: "Brain",
        },
        {
            id: "5",
            titleKey: "service.game.title",
            descKey: "service.game.desc",
            iconName: "Gamepad2",
        },
        {
            id: "6",
            titleKey: "service.uiux.title",
            descKey: "service.uiux.desc",
            iconName: "Palette",
        },
    ];

    return (
        <section className="py-24 bg-gradient-to-b from-transparent to-deepSpace/50">
            <div className="container mx-auto px-6">
                <SectionTitle
                    title={t("home.services.title")}
                    subtitle={t("home.services.subtitle")}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {serviceKeys.map((service, idx) => {
                        const IconComponent =
                            (Icons as any)[service.iconName] || Icons.Code;
                        const isLarge = idx === 0;

                        return (
                            <GlassCard
                                key={service.id}
                                className={`${isLarge ? "md:col-span-2 md:row-span-2" : ""} flex flex-col justify-between`}
                                hoverEffect
                            >
                                <div className="mb-6">
                                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-cosmic mb-4">
                                        <IconComponent size={24} />
                                    </div>
                                    <h3
                                        className={`font-display font-bold mb-3 ${isLarge ? "text-3xl" : "text-xl"}`}
                                    >
                                        {t(service.titleKey as any)}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {t(service.descKey as any)}
                                    </p>
                                </div>
                                <div className="flex justify-end">
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Icons.ArrowUpRight size={14} />
                                    </div>
                                </div>
                            </GlassCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

// NEW: Why Choose Us Section
const WhyChooseUs = () => {
    const { t } = useLanguage();

    const reasons = [
        {
            icon: "Layers",
            titleKey: "home.why.crossplatform.title",
            descKey: "home.why.crossplatform.desc",
        },
        {
            icon: "Zap",
            titleKey: "home.why.technology.title",
            descKey: "home.why.technology.desc",
        },
        {
            icon: "Heart",
            titleKey: "home.why.commitment.title",
            descKey: "home.why.commitment.desc",
        },
        {
            icon: "Target",
            titleKey: "home.why.delivery.title",
            descKey: "home.why.delivery.desc",
        },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-cosmic/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <SectionTitle
                    title={t("home.why.title")}
                    subtitle={t("home.why.subtitle")}
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reasons.map((reason, index) => {
                        const IconComponent =
                            (Icons as any)[reason.icon] || Icons.HelpCircle;

                        return (
                            <motion.div
                                key={reason.titleKey}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <GlassCard className="h-full p-8 hover:border-cosmic/50 transition-all duration-300">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-nebula/20 to-cosmic/20 flex items-center justify-center mb-6 text-nebula group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent size={32} />
                                    </div>
                                    <h3 className="text-xl font-display font-bold mb-3 text-white group-hover:text-cosmic transition-colors">
                                        {t(reason.titleKey as any)}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {t(reason.descKey as any)}
                                    </p>
                                </GlassCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

const TechStack = () => {
    const { t } = useLanguage();

    // Import icons from react-icons
    const techIcons = {
        // Web
        React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        "Next.js":
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        TypeScript:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        "Vue.js":
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
        "Node.js":
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        Laravel:
            "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",

        // Mobile
        Flutter:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
        "React Native":
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        Swift: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
        Kotlin: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",

        // Desktop
        Electron:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg",
        "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",

        // AI
        Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        TensorFlow:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
        PyTorch:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",

        // Game
        Unity: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
        Unreal: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unrealengine/unrealengine-original.svg",
        Godot: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg",

        // Others
        Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        PostgreSQL:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        MongoDB:
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    };

    const technologies = Object.keys(techIcons);

    return (
        <section className="py-32 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            <div className="container mx-auto px-6 text-center relative z-10">
                <SectionTitle
                    title={t("home.tech.title")}
                    subtitle={t("home.tech.subtitle")}
                />

                <div className="relative w-full max-w-5xl mx-auto h-[500px] flex items-center justify-center">
                    {/* Core */}
                    <div className="w-24 h-24 bg-gradient-to-r from-nebula to-cosmic rounded-full blur-md absolute animate-pulse-slow"></div>
                    <div className="w-20 h-20 bg-gradient-to-br from-[#0f172a] to-deepSpace border border-white/20 rounded-full absolute z-10 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                        <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cosmic to-nebula text-sm uppercase tracking-wider">
                            {t("home.tech.core")}
                        </span>
                    </div>

                    {/* Orbit Rings */}
                    <div className="absolute w-[350px] h-[350px] border border-white/5 rounded-full animate-spin-slow"></div>
                    <div className="absolute w-[600px] h-[600px] border border-white/5 rounded-full animate-spin-reverse-slow"></div>

                    {/* Orbiting Tech Items with real icons */}
                    {technologies.map((tech, i) => {
                        const angle = (i / technologies.length) * 2 * Math.PI;
                        const radius = i % 2 === 0 ? 175 : 300;
                        const x = Math.cos(angle) * radius;
                        const y = Math.sin(angle) * radius;

                        return (
                            <motion.div
                                key={tech}
                                className="absolute bg-deepSpace/90 backdrop-blur-sm border border-white/20 px-3 py-2 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transition-shadow duration-300 group"
                                style={{ x, y }}
                                animate={{
                                    x: [
                                        Math.cos(angle) * radius,
                                        Math.cos(angle + Math.PI) * radius,
                                        Math.cos(angle + 2 * Math.PI) * radius,
                                    ],
                                    y: [
                                        Math.sin(angle) * radius,
                                        Math.sin(angle + Math.PI) * radius,
                                        Math.sin(angle + 2 * Math.PI) * radius,
                                    ],
                                }}
                                transition={{
                                    duration: i % 2 === 0 ? 25 : 30,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            >
                                <div className="flex items-center gap-2">
                                    <img
                                        src={
                                            techIcons[
                                                tech as keyof typeof techIcons
                                            ]
                                        }
                                        alt={`${tech} logo`}
                                        className="w-5 h-5 object-contain group-hover:scale-110 transition-transform"
                                        loading="lazy"
                                        width="20"
                                        height="20"
                                    />
                                    <span className="text-xs font-mono font-bold text-cosmic whitespace-nowrap">
                                        {tech}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Tech Categories */}
                <div className="mt-16 flex flex-wrap justify-center gap-4">
                    {["Web", "Mobile", "Desktop", "AI", "Game"].map(
                        (category) => (
                            <div
                                key={category}
                                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400"
                            >
                                {category}
                            </div>
                        ),
                    )}
                </div>
            </div>
        </section>
    );
};

const CTA = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <section className="py-24">
            <div className="container mx-auto px-6">
                <GlassCard className="text-center py-20 bg-gradient-to-r from-nebula/10 to-cosmic/10 border-nebula/30 relative overflow-hidden">
                    {/* Animated background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-nebula/5 via-cosmic/5 to-nebula/5 animate-pulse-slow"></div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                            {t("home.cta.title")}
                        </h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
                            {t("home.cta.description")}
                        </p>
                        <Button onClick={() => navigate("/contact")} icon>
                            {t("home.cta.button")}
                        </Button>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
};

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <Achievements />
            <About />
            <Services />
            <WhyChooseUs />
            <TechStack />
            <CTA />
        </>
    );
};

export default Home;
