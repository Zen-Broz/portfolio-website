import { useScrollReveal } from '../hooks/useScrollReveal'
import './About.css'

export default function About() {
  const [aboutRef, isVisible] = useScrollReveal(0.1)

  const achievements = [
    'Developed responsive e-commerce platforms with modern web technologies',
    'Successfully optimized web applications for better performance and user experience',
    'Collaborated with cross-functional teams to deliver high-quality projects',
    'Built and deployed multiple full-stack applications using MERN stack'
  ]

  const stats = [
    { value: '2+', label: 'Years Experience' },
    { value: '5+', label: 'Projects Completed' },
    { value: '25+', label: 'Happy Clients' },
    { value: '10+', label: 'Technologies Used' }
  ]

  return (
    <section id="about" className="section about-section" ref={aboutRef}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Full-stack developer from Nepal, passionate about creating exceptional digital experiences
        </p>

        <div className={`about-content ${isVisible ? 'reveal active' : 'reveal'}`}>
          <div className="about-text glass-card">
            <h3 className="about-heading">My Journey</h3>
            <p className="about-description">
              I'm a passionate full-stack developer with over 2 years of experience in building 
              scalable web applications. My expertise spans across modern JavaScript frameworks, 
              backend technologies, and cloud platforms. I believe in writing clean, maintainable 
              code and creating user experiences that make a difference.
            </p>
            
            <p className="about-description">
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or sharing my knowledge through technical writing and mentoring.
            </p>

            <div className="achievements">
              <h4 className="achievements-title">Key Achievements</h4>
              <ul className="achievements-list">
                {achievements.map((achievement, index) => (
                  <li key={index} className="achievement-item">
                    <i className="fas fa-check-circle"></i>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card glass-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}