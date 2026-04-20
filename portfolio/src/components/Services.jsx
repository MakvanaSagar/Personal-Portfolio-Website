import React from 'react';
import { AppWindow, CodeXml, BrainCircuit, BotMessageSquare, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <CodeXml size={22} />,
      title: "Python Development",
      desc: "Custom software, automation scripts, and high-performance backend systems."
    },
    {
      icon: <BrainCircuit size={22} />,
      title: "Machine Learning",
      desc: "Predictive analytics, data modeling, and intelligent insights."
    },
    {
      icon: <BotMessageSquare size={22} />,
      title: "AI Solutions",
      desc: "NLP systems, smart chatbots, and process automation tools."
    },
    {
      icon: <AppWindow size={22} />,
      title: "Web Development",
      desc: "Modern, secure web applications using Django and Flask frameworks."
    }
  ];

  return (
    <section id="services">
      <div className="section-subtitle">What I offer</div>
      <h2 className="section-title">My Services</h2>
      <p style={{textAlign: "center", color: "var(--text-light)", maxWidth: "600px", margin: "0 auto 3rem"}}>
        I am a Python developer passionate about building intelligent systems using AI and Machine Learning.
      </p>
      
      <div className="services-grid">
        {services.map((service, idx) => (
          <div className="service-card" key={idx}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <a href="#" className="read-more">Read more <ArrowRight size={14} /></a>
          </div>
        ))}
      </div>
    </section>
  );
}
