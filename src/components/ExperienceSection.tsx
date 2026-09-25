import { useRef } from 'react';
import type { FC } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface RouteStop {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
  tech: string[];
}

const journey: RouteStop[] = [
  {
    id: '01',
    year: 'SEP 2025 - PRESENT',
    title: 'PRODUCT ENGINEER / ASSOCIATE CONSULTANT',
    organization: 'INTELLECT DESIGN ARENA LTD. • MUMBAI',
    description:
      'Engineering and maintaining microservices-based enterprise applications using Java, Spring Boot, REST APIs, and PostgreSQL for BFSI solutions.',
    highlights: [
      'Designed, developed, and enhanced 15+ RESTful APIs supporting regulatory reporting, transaction processing, and core banking functionalities.',
      'Optimized SQL queries across PostgreSQL, Oracle, and MySQL databases, markedly boosting query execution speeds.',
      'Investigated and resolved 20+ production issues related to APIs, database operations, and application stability, reducing resolution time by 30%.',
      'Collaborated in Agile development, sprint planning, code reviews, UAT support, and mission-critical production releases.',
    ],
    tech: ['Java 8+', 'Spring Boot', 'Microservices', 'REST APIs', 'PostgreSQL', 'Oracle', 'MySQL', 'Agile BFSI'],
  },
  {
    id: '02',
    year: 'JAN 2024 - JUL 2024',
    title: 'SOFTWARE DEVELOPMENT INTERN',
    organization: 'MASAHEB INFOTECH PVT. LTD. • PUNE',
    description:
      'Developed and maintained 3+ full-stack web applications using Java, Spring Boot, React.js, Angular, and REST APIs.',
    highlights: [
      'Designed and implemented secure RESTful APIs for user management, authentication, and business workflow automation.',
      'Integrated frontend applications with backend services, improving data flow and overall application performance.',
      'Designed relational database schemas and wrote optimized SQL queries for efficient data retrieval and storage.',
      'Collaborated with senior developers in Agile sprint cycles and contributed actively to code reviews and defect resolution.',
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'Angular', 'REST APIs', 'PostgreSQL', 'SQL Optimization'],
  },
];

export const ExperienceSection: FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 90%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-4 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#D4AF37]/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            04 / EXPERIENCE
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              ENTERPRISE CAREER &amp;
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              INDUSTRY IMPACT.
            </span>
          </h2>
        </motion.div>

        {/* Minimalist Route Map */}
        <div className="relative w-full">
          
          {/* Background Track */}
          <div className="absolute left-[19px] md:left-[170px] top-4 bottom-8 w-[1px] bg-[#8C6D4F]/20" />
          
          {/* Animated Gold Track */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] md:left-[170px] top-4 w-[2px] bg-gradient-to-b from-[#D4AF37] via-[#C99E5D] to-[#8C6D4F]/10 shadow-[0_0_10px_#D4AF37] origin-top"
          />

          <div className="space-y-16">
            {journey.map((stop, idx) => (
              <motion.div
                key={stop.id}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="relative flex flex-col md:flex-row items-start group"
              >
                {/* Desktop Year (Left side of track) */}
                <div className="hidden md:block w-[170px] shrink-0 pr-8 pt-0.5 text-right">
                  <span className="text-[10.5px] font-mono tracking-[0.2em] text-[#8C6D4F] group-hover:text-[#D4AF37] transition-colors">
                    {stop.year}
                  </span>
                </div>

                {/* Route Node */}
                <div className="absolute left-[19px] md:left-[170px] top-1.5 -translate-x-1/2 flex items-center justify-center">
                  <div className="absolute w-6 h-6 rounded-full border border-[#D4AF37]/0 group-hover:border-[#D4AF37]/40 group-hover:scale-150 transition-all duration-700 ease-out" />
                  <div className="w-3 h-3 rounded-full bg-[#120F0C] border border-[#8C6D4F] group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] group-hover:shadow-[0_0_12px_#D4AF37] transition-colors duration-300" />
                </div>

                {/* Content (Right side of track) */}
                <div className="ml-14 md:ml-12 pl-2 w-full">
                  {/* Mobile Year */}
                  <div className="md:hidden mb-1.5">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#D4AF37]">
                      {stop.year}
                    </span>
                  </div>

                  <h3
                    className="text-3xl sm:text-4xl tracking-wide text-white group-hover:text-[#F7E7C4] transition-colors mb-1 leading-none"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {stop.title}
                  </h3>
                  
                  <span 
                    className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#D4AF37] mb-3"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {stop.organization}
                  </span>
                  
                  <p 
                    className="text-xs sm:text-[13.5px] font-light text-[#D5CBC0] leading-[1.7] mb-4 group-hover:text-white transition-colors"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {stop.description}
                  </p>

                  {/* Bulleted Accomplishments */}
                  <ul className="space-y-2 mb-5">
                    {stop.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#A8988B] font-light leading-relaxed">
                        <span className="text-[#D4AF37] text-xs mt-0.5">▹</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {stop.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[9.5px] font-mono tracking-wider uppercase rounded-sm border border-[#8C6D4F]/30 bg-[#120F0C] text-[#C4B5A5] group-hover:border-[#D4AF37]/40 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;