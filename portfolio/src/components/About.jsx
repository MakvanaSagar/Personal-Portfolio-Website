import React from 'react';
import { Cpu, GraduationCap, Briefcase, Code2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about">
      <div className="section-subtitle">Introduction</div>
      <h2 className="section-title">About me</h2>
      
      <div className="about-content">
        <div className="about-image">
          <img src="/assets/img3.png" alt="About Sagar" />
        </div>
        
        <div className="about-details">
          <p className="about-text">
            I am a Final-year IT engineering student and a passionate Python developer with a strong interest in Artificial Intelligence and Machine Learning. I enjoy building real-world solutions and continuously improving my skills through hands-on projects. I have worked with tools like Flask, NLP, Scikit-Learn, TensorFlow, OpenCV, Pandas, NumPy, Matplotlib and I am currently expanding my knowledge in machine learning. My goal is to become an AI engineer and create intelligent systems that solve meaningful problems and make an impact.
          </p>
          
          <div className="about-cards">
            <div className="about-card">
              <Cpu className="about-card-icon" size={24} />
              <h4>Languages</h4>
              <p>Python, ML, Flask, NLP<br/>Scikit-Learn, TensorFlow<br/>OpenCV, Pandas, NumPy etc...</p>
            </div>
            <div className="about-card">
              <GraduationCap className="about-card-icon" size={24} />
              <h4>Education</h4>
              <p>IT Engineering<br/>(Final Year)</p>
            </div>
            <div className="about-card">
              <Briefcase className="about-card-icon" size={24} />
              <h4>Projects</h4>
              <p>Built more than 5 projects</p>
            </div>
          </div>
          
          <div className="tools">
            <h4>Tools I use</h4>
            <div className="tool-icons">
              <div className="tool-icon" title="VS Code" style={{borderColor: '#007ACC'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#007ACC" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-3.04-2.31c-.201-.153-.467-.19-.7-.098L.631 7.9c-.376.151-.631.512-.631.917v6.365c0 .405.255.766.631.917l2.673 1.171c.233.092.499.055.7-.098l3.04-2.31 9.46 8.63c.423.385 1.056.49 1.587.261l4.941-2.127A1.512 1.512 0 0 0 24 20.322V3.662a1.512 1.512 0 0 0-.85-1.075zM18 16.969l-5.155-3.625 2.99-2.481L18 13.344v3.625zm0-11.282v3.523l-2.165 1.494-2.99-2.481L18 5.687z"/>
                </svg>
              </div>
              <div className="tool-icon" title="Firebase" style={{borderColor: '#FFA611'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFA611" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.89 15.672L6.255.45c.045-.297.433-.362.569-.098l2.97 5.75L3.89 15.672zm.082.015L11.83 23.47c.338.328.874.328 1.213 0L21.033 15.7 12.436 7.1l-8.463 8.587zm16.59-3.951L17.844 7.1l-2.617-2.603a.351.351 0 0 0-.585.127l-2.206 4.47 8.127 8.019c.14-.144.15-.371.04-.523z"/>
                </svg>
              </div>
              <div className="tool-icon" title="MongoDB" style={{borderColor: '#41D1A2'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#41D1A2" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.193 9.573c-.563-3.161-2.42-5.463-2.909-6.046a.222.222 0 0 0-.374.072c-.22.56-.37 1.246-.43 1.936H13.435c-.004-.847.164-1.688.503-2.47a.2.2 0 0 0-.332-.21c-3.13 2.656-3.834 6.643-3.834 9.176 0 4.195 2.226 7.42 2.226 7.42s.06 1.442-.647 2.274a.17.17 0 0 0 .13.284c.097 0 .19-.047.243-.127 1.306-1.574 1.154-3.415 1.154-3.415.111.05.222.094.333.137v2.308c0 .245.39.317.502.1l1.109-2.146c1.782-.958 3.564-3.52 3.564-6.6l-.193-.943zM13.682 6.54h-.002c.046-.226.1-.453.16-.684.053.447.085.9.098 1.353-.083-.223-.171-.446-.256-.669zm0 8.09c-.068-.135-.128-.27-.184-.407.037.166.082.33.13.493.018-.029.036-.057.054-.086z"/>
                </svg>
              </div>
              <div className="tool-icon" title="Figma" style={{borderColor: '#F24E1E'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#F24E1E" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 24c3.314 0 6-2.686 6-6V6c0-3.314-2.686-6-6-6S6 2.686 6 6v12c0 3.314 2.686 6 6 6zM9 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm0 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm0 6a3 3 0 1 1 3 3 3 3 0 0 1-3-3z"/>
                </svg>
              </div>
              <div className="tool-icon" title="Git" style={{borderColor: '#F1502F'}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#F1502F" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.187 0L8.708 2.624l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.903l2.647 2.647c.645-.219 1.388-.077 1.903.438.746.747.746 1.958 0 2.704-.747.747-1.958.747-2.704 0-.515-.515-.658-1.258-.438-1.903l-2.56-2.56v4.699c.214.063.416.166.59.31.747.747.746 1.958 0 2.704-.747.747-1.958.747-2.704 0-.515-.515-.658-1.258-.438-1.903l-2.56-2.56v4.699z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
