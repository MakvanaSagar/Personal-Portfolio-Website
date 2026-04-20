import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function Work() {
  const projects = [
    {
      img: "/assets/coach_ai.png",
      title: "COACH AI",
      cat: "Intelligent Automation System",
      link: "https://github.com/MakvanaSagar/coach-ai"
    },
    {
      img: "/assets/fras.png",
      title: "FRAS V2.0",
      cat: "AI Face Recognition System",
      link: "https://github.com/MakvanaSagar/FRAS-V2.0"
    },
    {
      img: "/assets/resumetiq.png",
      title: "RESUMETIQ",
      cat: "AI Resume Strength Scorer",
      link: "https://github.com/MakvanaSagar/SupervisedLearning_Project_6_-RESUMETIQ-/tree/main/SupervisedLearning_Project_6/RESUMETIQ"
    },
    {
      img: "/assets/celebeve.png",
      title: "CelebEye",
      cat: "Guess the Celebrity AI",
      link: "https://github.com/MakvanaSagar/Celebrity_Eyes_Quiz_Flask_Project/tree/main/Celebrity_Eyes_Quiz_Flask_Project"
    }
  ];

  return (
    <section id="work">
      <div className="section-subtitle">My portfolio</div>
      <h2 className="section-title">My latest work</h2>
      <p style={{textAlign: "center", color: "var(--text-light)", maxWidth: "700px", margin: "0 auto 3rem"}}>
        Explore a collection of my latest projects showcasing my expertise in Python development, Machine Learning, and AI-driven solutions.
      </p>
      
      <div className="work-grid">
        {projects.map((project, idx) => (
          <a href={project.link} className="work-card" key={idx} target="_blank" rel="noopener noreferrer">
            <img src={project.img} alt={project.title} />
            <div className="work-info">
              <div>
                <h4>{project.title}</h4>
                <p>{project.cat}</p>
              </div>
              <div className="work-link">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </a>
        ))}
      </div>
      
      <div className="center-btn">
        <a href="https://github.com/MakvanaSagar" target="_blank" rel="noopener noreferrer" className="btn-outline">Show more <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}
