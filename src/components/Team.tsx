import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle, GlassCard } from './ui/UI';
import { TEAM_MEMBERS } from '../constants';
import { Github, Linkedin, Facebook } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';

const TeamCard: React.FC<{ member: typeof TEAM_MEMBERS[0]; index: number }> = ({ member, index }) => {
  const { t } = useLanguage();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <GlassCard className="h-full group hover:border-cosmic/50 transition-colors duration-500">
        <div className="relative mb-6 mx-auto w-32 h-32 group-hover:scale-105 transition-transform duration-500">
          {/* Hexagon background glow */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-cosmic to-nebula blur opacity-40 group-hover:opacity-80 transition-opacity duration-500"
            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
          />
          {/* Hexagon border outer */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-cosmic/30 to-nebula/30 p-[2px]"
            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
          >
            {/* Hexagon inner container */}
            <div 
              className="w-full h-full bg-deepSpace overflow-hidden"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
            >
              <img 
                src={member.avatarUrl} 
                alt={t(member.name as any)}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <h3 className="text-xl font-display font-bold mb-1 group-hover:text-cosmic transition-colors">{t(member.name as any)}</h3>
          <p className="text-nebula font-medium text-sm mb-4 uppercase tracking-wider">{t(member.role as any)}</p>
          <p className="text-gray-400 text-sm mb-6">{t(member.bio as any)}</p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {member.skills.map(skill => (
              <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-cosmic/40 text-gray-300 transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cosmic shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                {t(skill as any)}
              </span>
            ))}
          </div>

          <div className="flex justify-center gap-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <a href={member.socials.github} className="text-gray-400 hover:text-white"><Github size={18} /></a>
            <a href={member.socials.linkedin} className="text-gray-400 hover:text-white"><Linkedin size={18} /></a>
            <a href={member.socials.facebook} className="text-gray-400 hover:text-white"><Facebook size={18} /></a>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

const TeamStats = () => {
    const { t, language } = useLanguage();
    
    const data = [
        { name: language === 'vi' ? 'Dự án' : 'Projects', value: 50 },
        { name: language === 'vi' ? 'Khách hàng' : 'Clients', value: 120 },
        { name: language === 'vi' ? 'Giải thưởng' : 'Awards', value: 15 },
        { name: language === 'vi' ? 'Thành viên' : 'Members', value: 25 },
    ];

    return (
        <section className="py-20">
             <div className="container mx-auto px-6">
                <GlassCard className="p-10">
                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <div>
                             <h3 className="text-3xl font-display font-bold mb-6">
                               {language === 'vi' ? 'Sức mạnh tập thể của chúng tôi' : 'Our Collective Power'}
                             </h3>
                             <p className="text-gray-400 mb-8">
                                 {language === 'vi' 
                                   ? 'Chúng tôi phân tích các chỉ số hiệu suất với sự nghiêm ngặt tương tự như cách chúng tôi áp dụng cho mã nguồn. Mỗi commit, mỗi pixel, mỗi lần triển khai đều được đo lường để tạo ra tác động tối đa.'
                                   : 'We analyze our performance metrics with the same rigor we apply to our code. Every commit, every pixel, every deployment is measured for maximum impact.'
                                 }
                             </p>
                             <div className="grid grid-cols-2 gap-6">
                                 {data.map((stat) => (
                                     <div key={stat.name}>
                                         <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula to-cosmic">
                                             {stat.value}+
                                         </div>
                                         <div className="text-sm text-gray-400 uppercase tracking-widest">{stat.name}</div>
                                     </div>
                                 ))}
                             </div>
                        </div>
                        <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip 
                                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                                        contentStyle={{ backgroundColor: '#0a0e27', borderColor: '#1a1f4f', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="value" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </GlassCard>
             </div>
        </section>
    )
}

import SEO from './SEO';

const Team: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="pt-10">
      <SEO 
        title={t('nav.team')} 
        description={t('team.hero.description')} 
        keywords={t('seo.keywords')}
      />
      <div className="container mx-auto px-6 mb-20">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cosmic uppercase tracking-widest text-sm font-bold mb-2 block"
          >
            {t('team.hero.subtitle')}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white relative inline-block"
          >
            {t('team.hero.title')}
          </motion.h1>
        </div>
        <p className="text-center text-gray-400 text-lg max-w-3xl mx-auto mb-12">
          {t('team.hero.description')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamCard key={member.id} member={member} index={idx} />
          ))}
        </div>
      </div>
      <TeamStats />
    </div>
  );
};

export default Team;
