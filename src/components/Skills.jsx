import { useScrollReveal } from '../hooks/useScrollReveal'
import './Skills.css'

export default function Skills() {
  const [skillsRef, isVisible] = useScrollReveal(0.1)

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 95, icon: 'fab fa-react' },
        { name: 'JavaScript', level: 92, icon: 'fab fa-js' },
        { name: 'TypeScript', level: 88, icon: 'fab fa-js' },
        { name: 'Next.js', level: 85, icon: 'fas fa-code' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 90, icon: 'fab fa-node-js' },
        { name: 'Express', level: 88, icon: 'fas fa-server' },
        { name: 'Python', level: 82, icon: 'fab fa-python' },
        { name: 'MongoDB', level: 85, icon: 'fas fa-database' }
      ]
    },
    {
      title: 'Tools & Cloud',
      skills: [
        { name: 'AWS', level: 80, icon: 'fab fa-aws' },
        { name: 'Docker', level: 75, icon: 'fab fa-docker' },
        { name: 'Git', level: 90, icon: 'fab fa-git-alt' },
        { name: 'Linux', level: 78, icon: 'fab fa-linux' }
      ]
    }
  ]

  return (
    <section id="skills" className="section skills-section" ref={skillsRef}>
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">
          Technologies and tools I use to bring ideas to life
        </p>

        <div className={`skills-content ${isVisible ? 'reveal active' : 'reveal'}`}>
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title} className="skill-category glass-card">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-header">
                      <div className="skill-info">
                        <i className={skill.icon}></i>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${(categoryIndex * 4 + skillIndex) * 100}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}