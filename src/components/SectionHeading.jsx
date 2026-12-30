import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ tag, title, subtitle, center = true, badgeColor = 'emerald' }) => {
  const badgeClass =
    badgeColor === 'teal'
      ? 'badge-teal'
      : badgeColor === 'amber'
      ? 'badge-amber'
      : 'badge-emerald';

  return (
    <div className={`mb-12 ${center ? 'text-center flex flex-col items-center' : ''}`} style={{ textAlign: center ? 'center' : 'left' }}>
      {tag && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`section-tag ${badgeClass}`}
          style={{ display: 'inline-flex', alignSelf: center ? 'center' : 'flex-start' }}
        >
          <span className="w-2 h-2 rounded-full bg-current animate-pulse mr-1" />
          {tag}
        </motion.div>
      )}

      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="section-title text-slate-900"
        >
          {title}
        </motion.h2>
      )}

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="section-subtitle text-slate-600"
          style={{ margin: center ? '0 auto 2.5rem' : '0 0 2.5rem' }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeading;
