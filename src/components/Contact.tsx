import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle, GlassCard, Button } from "./ui/UI";
import {
    Mail,
    Phone,
    Send,
    CheckCircle,
    ChevronDown,
    ChevronUp,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import SEO from './SEO';

const FAQItem: React.FC<{ questionKey: string; answerKey: string }> = ({
    questionKey,
    answerKey,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useLanguage();

    return (
        <div className="border-b border-white/10 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-4 flex justify-between items-center text-left hover:text-nebula transition-colors"
            >
                <span className="font-medium text-lg">
                    {t(questionKey as any)}
                </span>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-4 text-gray-400 leading-relaxed">
                            {t(answerKey as any)}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function Contact() {
    const [formState, setFormState] = useState<
        "idle" | "submitting" | "success"
    >("idle");
    const { t } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("submitting");
        // Simulate network request
        setTimeout(() => {
            setFormState("success");
        }, 2000);
    };

    return (
        <div className="pt-10">
            <SEO 
                title={t('nav.contact')} 
                description={t('contact.description')} 
                keywords={t('seo.keywords')}
            />
            <div className="container mx-auto px-6 mb-20">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Info Side */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className="mb-10">
                                <span className="text-cosmic font-mono text-sm tracking-widest uppercase mb-2 block">
                                    {t("contact.badge")}
                                </span>
                                <h1 className="text-5xl font-display font-bold mb-6">
                                    {t("contact.title")}{" "}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-nebula to-cosmic">
                                        {t("contact.titleHighlight")}
                                    </span>
                                </h1>
                                <p className="text-xl text-gray-400">
                                    {t("contact.description")}
                                </p>
                            </div>

                            <div className="space-y-6 mb-12">
                                <GlassCard
                                    className="flex items-center gap-4 p-4"
                                    hoverEffect
                                >
                                    <div className="w-12 h-12 bg-nebula/20 rounded-full flex items-center justify-center text-nebula">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">
                                            {t("contact.email")}
                                        </p>
                                        <p className="text-lg font-bold">
                                            nebutak.dev@gmail.com
                                        </p>
                                    </div>
                                </GlassCard>
                                <GlassCard
                                    className="flex items-center gap-4 p-4"
                                    hoverEffect
                                >
                                    <div className="w-12 h-12 bg-cosmic/20 rounded-full flex items-center justify-center text-cosmic">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400">
                                            {t("contact.call")}
                                        </p>
                                        <p className="text-lg font-bold">
                                            +84365907475
                                        </p>
                                    </div>
                                </GlassCard>
                            </div>

                            <div className="mb-10">
                                <h3 className="font-bold text-2xl mb-6">
                                    {t("contact.faq.title")}
                                </h3>
                                <div className="space-y-2">
                                    <FAQItem
                                        questionKey="contact.faq.q1"
                                        answerKey="contact.faq.a1"
                                    />
                                    <FAQItem
                                        questionKey="contact.faq.q2"
                                        answerKey="contact.faq.a2"
                                    />
                                    <FAQItem
                                        questionKey="contact.faq.q3"
                                        answerKey="contact.faq.a3"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <GlassCard className="p-8 md:p-10 border-t-4 border-t-nebula">
                            {formState === "success" ? (
                                <div className="text-center py-20">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center text-green-400 mx-auto mb-6"
                                    >
                                        <CheckCircle size={48} />
                                    </motion.div>
                                    <h3 className="text-3xl font-display font-bold mb-4">
                                        {t("contact.form.success.title")}
                                    </h3>
                                    <p className="text-gray-400">
                                        {t("contact.form.success.description")}
                                    </p>
                                    <Button
                                        className="mt-8"
                                        onClick={() => setFormState("idle")}
                                        variant="outline"
                                    >
                                        {t("contact.form.success.sendAnother")}
                                    </Button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-mono font-bold text-cosmic/70 block uppercase tracking-wider">
                                                // {t("contact.form.firstName")}
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full bg-deepSpace/80 border border-white/10 rounded-lg p-3 text-white focus:border-cosmic focus:outline-none focus:ring-1 focus:ring-cosmic transition-all duration-300 placeholder:text-gray-600"
                                                placeholder="John"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-mono font-bold text-cosmic/70 block uppercase tracking-wider">
                                                // {t("contact.form.lastName")}
                                            </label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full bg-deepSpace/80 border border-white/10 rounded-lg p-3 text-white focus:border-cosmic focus:outline-none focus:ring-1 focus:ring-cosmic transition-all duration-300 placeholder:text-gray-600"
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-mono font-bold text-cosmic/70 block uppercase tracking-wider">
                                            // {t("contact.form.email")}
                                        </label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full bg-deepSpace/80 border border-white/10 rounded-lg p-3 text-white focus:border-cosmic focus:outline-none focus:ring-1 focus:ring-cosmic transition-all duration-300 placeholder:text-gray-600"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-mono font-bold text-cosmic/70 block uppercase tracking-wider">
                                            // {t("contact.form.projectType")}
                                        </label>
                                        <select className="w-full bg-deepSpace/80 border border-white/10 rounded-lg p-3 text-white focus:border-cosmic focus:outline-none focus:ring-1 focus:ring-cosmic transition-all duration-300 cursor-pointer pr-10" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 12 12%27%3E%3Cpath fill=%27%2306b6d4%27 d=%27M6 9L1 4h10z%27/%3E%3C/svg%3E')", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center'}}>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.web",
                                                )}
                                            </option>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.mobile",
                                                )}
                                            </option>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.uiux",
                                                )}
                                            </option>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.consulting",
                                                )}
                                            </option>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.desktop",
                                                )}
                                            </option>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.ai",
                                                )}
                                            </option>
                                            <option>
                                                {t(
                                                    "contact.form.projectType.game",
                                                )}
                                            </option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-mono font-bold text-cosmic/70 block uppercase tracking-wider">
                                            // {t("contact.form.message")}
                                        </label>
                                        <textarea
                                            required
                                            rows={5}
                                            className="w-full bg-deepSpace/80 border border-white/10 rounded-lg p-3 text-white focus:border-cosmic focus:outline-none focus:ring-1 focus:ring-cosmic transition-all duration-300 placeholder:text-gray-600"
                                            placeholder={t(
                                                "contact.form.messagePlaceholder",
                                            )}
                                        ></textarea>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full justify-center"
                                        disabled={formState === "submitting"}
                                    >
                                        {formState === "submitting" ? (
                                            <span className="flex items-center gap-2">
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>{" "}
                                                {t("contact.form.sending")}
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                {t("contact.form.send")}{" "}
                                                <Send size={16} />
                                            </span>
                                        )}
                                    </Button>
                                </form>
                            )}
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
