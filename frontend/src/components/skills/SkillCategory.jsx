import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiOpenjdk,
  SiC,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiDatabricks,
  SiOpenai,
  SiGithub,
  SiPostman,
  SiDocker,
  SiCodeforces
} from "react-icons/si";
import { FiCode } from "react-icons/fi";

const iconMap = {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiOpenjdk,
  SiC,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiDatabricks,
  SiOpenai,
  SiGithub,
  SiPostman,
  SiDocker,
  SiCodeforces,
  FiCode
};

export const SkillCategory = ({ categoryData, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard className="h-full flex flex-col justify-between" hoverEffect>
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-violet)] shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
            <h3 className="text-xl font-bold text-[var(--text-primary)]">
              {categoryData.category}
            </h3>
          </div>
          <p className="text-xs text-[var(--text-tertiary)] mb-6">
            {categoryData.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {(categoryData.skills || []).map((skill) => {
              const Icon = skill.icon ? iconMap[skill.icon] : FiCode;
              return (
                <div
                  key={skill.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5 border border-[var(--surface-border)] text-xs text-[var(--text-secondary)]"
                >
                  {Icon && <Icon className="text-[var(--accent-light)]" />}
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default SkillCategory;
