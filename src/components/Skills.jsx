import {
  SiJavascript,
  SiPython,
  SiMysql,
  SiReact,
  SiRedux,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiNetlify,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiGithubcopilot,
} from "react-icons/si";
import { TbBrandVscode, TbSparkles } from "react-icons/tb";
import { FaAws, FaRobot } from "react-icons/fa6";
import { skillGroups } from "../data/portfolioData";

// Only the icons actually used above are imported, so the bundler can
// tree-shake the rest of the icon packs out of the production build.
const iconPacks = {
  SiJavascript,
  SiPython,
  SiMysql,
  SiReact,
  SiRedux,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiNetlify,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiGithubcopilot,
  TbBrandVscode,
  TbSparkles,
  FaAws,
  FaRobot,
};

function SkillIcon({ name }) {
  const IconComponent = iconPacks[name];
  if (!IconComponent) return null;
  return <IconComponent className="skill-item-icon" />;
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-eyebrow">Technical Skills</span>
        <h2 className="section-heading">Tools I work with</h2>
        <p className="section-sub">
          A practical toolkit for shipping full-stack applications, from interface to database.
        </p>

        <div className="row g-4">
          {skillGroups.map((group) => (
            <div className="col-md-6 col-lg-4" key={group.title}>
              <div className="skill-card">
                <p className="skill-card-title">{group.title}</p>
                {group.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <SkillIcon name={skill.icon} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
