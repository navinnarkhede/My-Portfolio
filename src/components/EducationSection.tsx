import type { FC } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  grade: string;
  description: string;
  tags: string[];
}

interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  badge: string;
  description: string;
}

const educationData: EducationItem[] = [
  {
    id: 'edu-01',
    degree: 'PG-DAC (C-DAC)',
    institution: 'SM VITA, Mumbai',
    year: '2025',
    grade: 'Grade A • 70%',
    description:
      'Post Graduate Diploma in Advanced Computing (Grade A, Project Work A+): Core Java, data structures, DBMS and SQL, web technologies and Java enterprise application development.',
    tags: ['Core Java', 'Spring Boot', 'DBMS & SQL', 'Web Technologies'],
  },
  {
    id: 'edu-02',
    degree: 'Integrated MCA',
    institution: 'IMR Jalgaon (KBC North Maharashtra University)',
    year: '2024',
    grade: '86.97% • CGPA 9.74',
    description:
      '5-Year Integrated Master of Computer Applications covering core algorithms, object-oriented system modeling, software engineering, and database systems architecture.',
    tags: ['Algorithms', 'Data Structures', 'Software Engineering', 'Database Systems'],
  },
  {
    id: 'edu-03',
    degree: 'HSC (Science, PCMB)',
    institution: "DNCVP's Arts & Science College, Jalgaon",
    year: '2019',
    grade: 'Maharashtra State Board',
    description:
      'Higher Secondary Certificate in Science with Physics, Chemistry, Mathematics and Biology.',
    tags: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
  {
    id: 'edu-04',
    degree: 'SSC',
    institution: 'B.U.N. Raisoni School, Jalgaon',
    year: '2017',
    grade: 'Maharashtra State Board',
    description:
      'Schooling from Junior KG to Class 10.',
    tags: ['Schooling'],
  },
];

const achievementsData: AchievementItem[] = [
  {
    id: 'ach-01',
    title: 'Academic Excellence Award — First Rank',
    organization: 'IMR Jalgaon • Integrated MCA (5th year)',
    year: '2023–24',
    badge: '1ST RANK',
    description:
      'First Rank in academics for the year 2023–24 in the Integrated MCA programme at IMR Jalgaon, presented at Synergy 2025. Graduated with CGPA 9.74.',
  },
  {
    id: 'ach-02',
    title: '2nd Rank — Integrated MCA (3rd year)',
    organization: 'IMR Jalgaon • Synergy 2023',
    year: '2023',
    badge: '2ND RANK',
    description:
      'Secured 2nd Rank in third-year Integrated MCA academics, announced at Synergy 2023, the annual academic and technical fest of IMR Jalgaon.',
  },
  {
    id: 'ach-03',
    title: "Director's Appreciation Award",
    organization: 'IMR Jalgaon',
    year: '2023–24',
    badge: 'DIRECTOR AWARD',
    description:
      'Director’s Appreciation Award 2023–24 from IMR Jalgaon for academic performance and contribution during the Integrated MCA programme.',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const EducationSection: FC = () => {
  return (
    <section
      id="education"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black py-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/4 right-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / ACADEMIC HONORS &amp; CREDENTIALS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              ACADEMIC EXCELLENCE.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              VERIFIED MERIT.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Strong computer-science foundations, C-DAC advanced computing training, and academic honours from IMR Jalgaon.
          </p>
        </motion.div>

        {/* Dual Grid: Education (Left) + Honors (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* ================= LEFT COLUMN: FORMAL EDUCATION (6 Cols) ================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37]">
                // EDUCATION DEGREES
              </span>
              <div className="flex-1 h-[1px] bg-[#8C6D4F]/20" />
            </div>

            {educationData.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="relative p-7 sm:p-8 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 backdrop-blur-xl group hover:border-[#D4AF37]/80 hover:shadow-[0_12px_35px_rgba(212,175,55,0.12)] transition-all duration-300"
              >
                {/* Corner Pins */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors" />

                {/* Header Info */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest uppercase">
                    {item.year}
                  </span>
                  <span className="px-2.5 py-0.5 text-[9.5px] font-mono font-medium tracking-wider uppercase rounded-sm border border-[#D4AF37]/40 bg-[#1F1812] text-[#F3DBB3]">
                    {item.grade}
                  </span>
                </div>

                <h3
                  className="text-3xl sm:text-4xl text-white tracking-wide uppercase group-hover:text-[#F7E7C4] transition-colors mb-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {item.degree}
                </h3>

                <p
                  className="text-xs sm:text-[13px] font-medium text-[#C4B29E] tracking-wider uppercase mb-3"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.institution}
                </p>

                <p
                  className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-relaxed mb-5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#8C6D4F]/20">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[9.5px] font-mono tracking-wider uppercase bg-[#16120E] border border-[#8C6D4F]/30 text-[#D5CBC0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* ================= RIGHT COLUMN: ACHIEVEMENTS & AWARDS (6 Cols) ================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37]">
                // HONORS &amp; AWARDS
              </span>
              <div className="flex-1 h-[1px] bg-[#8C6D4F]/20" />
            </div>

            {achievementsData.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                className="relative p-7 sm:p-8 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 backdrop-blur-xl group hover:border-[#D4AF37]/80 hover:shadow-[0_12px_35px_rgba(212,175,55,0.12)] transition-all duration-300"
              >
                {/* Gold Highlight Line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono text-[#8C6D4F] tracking-widest uppercase group-hover:text-[#D4AF37] transition-colors">
                    {item.organization} • {item.year}
                  </span>
                  <span className="px-2.5 py-0.5 text-[9px] font-mono font-medium tracking-widest uppercase rounded-sm border border-[#8C6D4F]/50 bg-[#16120E] text-[#D4AF37] group-hover:border-[#D4AF37]">
                    {item.badge}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full border border-[#D4AF37]/40 bg-[#19140F] flex items-center justify-center text-[#F7E7C4] text-lg shadow-[0_0_15px_rgba(212,175,55,0.15)] group-hover:border-[#D4AF37] group-hover:scale-110 transition-all">
                    ✦
                  </div>
                  <div>
                    <h3
                      className="text-2xl sm:text-3xl text-white tracking-wide uppercase group-hover:text-[#F7E7C4] transition-colors leading-tight mb-2"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-relaxed group-hover:text-[#D5CBC0] transition-colors"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default EducationSection;
