import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, Zap, Users, Lightbulb, Heart, Shield, Handshake } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from './SEO';

const About: React.FC = () => {
  const { t } = useLanguage();
  
  const stats = [
    { labelKey: 'about.stats.projects', value: '150+', icon: Rocket },
    { labelKey: 'about.stats.clients', value: '80+', icon: Users },
    { labelKey: 'about.stats.experience', value: '8+', icon: Target },
    { labelKey: 'about.stats.team', value: '25+', icon: Zap },
  ];

  const values = [
    {
      titleKey: 'about.values.innovation.title',
      descKey: 'about.values.innovation.desc',
      icon: Lightbulb,
    },
    {
      titleKey: 'about.values.userCentric.title',
      descKey: 'about.values.userCentric.desc',
      icon: Heart,
    },
    {
      titleKey: 'about.values.quality.title',
      descKey: 'about.values.quality.desc',
      icon: Shield,
    },
    {
      titleKey: 'about.values.collaboration.title',
      descKey: 'about.values.collaboration.desc',
      icon: Handshake,
    },
  ];

  return (
    <div className="relative">
      <SEO 
        title={t('nav.about')} 
        description={t('about.hero.description') + " " + t('about.hero.highlight')} 
        keywords={t('seo.keywords')}
      />
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-nebula/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-cosmic/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-nebula via-cosmic to-nebula bg-clip-text text-transparent">
              {t('about.hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              {t('about.hero.description')}{' '}
              <span className="text-cosmic font-semibold">{t('about.hero.highlight')}</span>.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.labelKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-nebula/50 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-nebula" />
                <div className="font-display text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{t(stat.labelKey as any)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
                {t('about.mission.title')}
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {t('about.mission.p1')}
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                {t('about.mission.p2')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-nebula/20 to-cosmic/20 backdrop-blur-sm border border-white/10 p-8 flex items-center justify-center">
                <div className="text-center">
                  <Rocket className="w-32 h-32 mx-auto text-nebula mb-6 animate-pulse" />
                  <p className="text-2xl font-display font-bold text-white">
                    {t('about.mission.tagline')}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-white">
              {t('about.values.title')}
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              {t('about.values.subtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              
              return (
                <motion.div
                  key={value.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cosmic/50 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-nebula/20 to-cosmic/20 flex items-center justify-center mb-6 text-nebula group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-3">
                    {t(value.titleKey as any)}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {t(value.descKey as any)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-r from-nebula/20 to-cosmic/20 backdrop-blur-sm border border-white/10 p-12 md:p-16 text-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-nebula/10 to-transparent pointer-events-none" />
            
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-white">
                {t('about.cta.title')}
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                {t('about.cta.description')}
              </p>
              <a
                href="/contact"
                className="inline-block px-8 py-4 rounded-full bg-nebula hover:bg-nebula-dark text-white font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-nebula/50"
              >
                {t('about.cta.button')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
