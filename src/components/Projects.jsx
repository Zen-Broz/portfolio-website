import { useScrollReveal } from '../hooks/useScrollReveal'
import portfolioImage from '../assets/Portfolio.webp'
import roomRentalsImage from '../assets/room-rentals.webp'
import taskManagementImage from '../assets/task-management.webp'
import './Projects.css'

export default function Projects() {
  const [projectsRef, isVisible] = useScrollReveal(0.1)

  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'Modern and responsive portfolio website showcasing my projects and skills with smooth animations and interactive elements. Features a clean design and seamless user experience.',
      image: portfolioImage,
      technologies: ['React', 'CSS3', 'Framer Motion', 'Vite'],
      githubUrl: '#',
      liveUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Room Rentals',
      description: 'A comprehensive room rental platform with search functionality, booking system, and user reviews. Features interactive maps and real-time availability.',
      image: roomRentalsImage,
      technologies: ['React', 'Node.js', 'MongoDB', 'Google Maps API', 'JWT'],
      githubUrl: '#',
      liveUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Task Management System',
      description: 'Efficient task management application with features like task creation, assignment, progress tracking, and team collaboration tools.',
      image: taskManagementImage,
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Material-UI'],
      githubUrl: '#',
      liveUrl: '#',
      featured: true
    }
  ]

  return (
    <section id="projects" className="section projects-section" ref={projectsRef}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A showcase of my recent work and technical experiments
        </p>

        <div className={`projects-grid ${isVisible ? 'reveal active' : 'reveal'}`}>
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`project-card glass-card ${project.featured ? 'featured' : ''}`}
            >
              {project.featured && <div className="featured-badge">Featured</div>}
              
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-actions">
                    <a href={project.githubUrl} className="project-link" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-github"></i>
                    </a>
                    <a href={project.liveUrl} className="project-link" target="_blank" rel="noopener noreferrer">
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}