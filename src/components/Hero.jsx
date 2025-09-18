import { useEffect, useState } from 'react'
import { useTypewriter } from '../hooks/useTypewriter'
import { useScrollReveal } from '../hooks/useScrollReveal'
import prasannaImage from '../assets/prasanna.jpg'
import './Hero.css'

export default function Hero() {
  const roles = ['Full Stack Developer', 'React Specialist', 'Node.js Developer', 'Cloud Architect', 'UI/UX Enthusiast']
  const currentRole = useTypewriter(roles, 100, 2000)
  const [heroRef, isVisible] = useScrollReveal(0.1)

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      <div className="container">
        <div className={`hero-content ${isVisible ? 'fade-in' : ''}`}>
          <div className="hero-text">
            <div className="hero-greeting">
              <span className="wave">👋</span> Hello, I'm
            </div>
            
            <h1 className="hero-name">
              <span className="name-highlight">Prasanna Sen Thakuri</span>
            </h1>

            <div className="hero-role">
              <span className="role-text">I'm a </span>
              <span className="typewriter-text">
                {currentRole}
                <span className="cursor">|</span>
              </span>
            </div>

            <p className="hero-description">
              Passionate full-stack developer with 2+ years of experience creating 
              innovative web solutions. I specialize in React, Node.js, and modern 
              cloud technologies, bringing ideas to life with clean, efficient code.
            </p>

            <div className="hero-actions">
              <button 
                className="btn hero-btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <i className="fas fa-code"></i>
                View My Work
              </button>
              <button 
                className="btn btn-secondary hero-btn-secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <i className="fas fa-envelope"></i>
                Get In Touch
              </button>
            </div>

            <div className="hero-social">
              <a href="https://github.com/Zen-Broz" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/prasanna-sen-thakuri/" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="mailto:etherjoon@gmail.com" className="social-link">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-avatar">
              <div className="avatar-ring"></div>
              <div className="avatar-container">
                <div className="avatar-image front">
                  <img src={prasannaImage} alt="Prasanna Sen Thakuri" />
                </div>
                <div className="avatar-image back">
                  <div className="legend-text">
                    <span>Good Guy!</span>
                    <span className="highlight">You're pointing at</span>
                    <span className="legend">LEGEND</span>
                  </div>
                </div>
              </div>
              <div className="floating-elements">
                <div className="floating-element element-1">
                  <i className="fab fa-react"></i>
                </div>
                <div className="floating-element element-2">
                  <i className="fab fa-node-js"></i>
                </div>
                <div className="floating-element element-3">
                  <i className="fab fa-js-square"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span className="scroll-text">Scroll to explore</span>
        </div>
      </div>
    </section>
  )
}