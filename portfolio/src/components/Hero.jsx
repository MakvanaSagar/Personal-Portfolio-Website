import React from 'react';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="profile-img-container">
        <img src="/assets/img1.png" alt="Sagar" />
      </div>
      <div className="greeting">Hi! I'm Sagar Makvana 👋</div>
      <h1>Python and ML developer<br />based in India.</h1>
      <p>I am a Final-year IT engineering student and a passionate Python developer focused on AI and Machine Learning. I enjoy building real-world solutions and creating intelligent systems that make an impact.</p>
      
      <div className="hero-buttons">
        <a href="#contact" className="btn-primary">contact me <ArrowRight size={18} /></a>
        <a href="https://github.com/MakvanaSagar/SAGAR-MAKVANA-RESUME/blob/main/SAGAR%20MAKVANA%20RESUME.pdf" target="_blank" className="btn-secondary">my resume <Download size={18} /></a>
      </div>
    </section>
  );
}
