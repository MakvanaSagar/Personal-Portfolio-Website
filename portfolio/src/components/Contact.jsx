import React, { useState } from 'react';
import { ArrowRight, CircleCheck } from 'lucide-react';

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("");
    setIsSubmitting(true);
    
    const formData = new FormData(event.target);

    // TODO: Paste your Web3Forms Access Key here!
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        setResult("success");
        event.target.reset();
      } else {
        setResult("error");
      }
    } catch (error) {
      setResult("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-subtitle">Connect with me</div>
        <h2 className="section-title">Get in touch</h2>
        
        <p className="contact-text">
          I'd love to hear from you! If you have any questions, comments, or feedback, please use the form below.
        </p>
        
        <div className="form-container" style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {result === "success" ? (
            <div className="success-animation" style={{
              textAlign: 'center',
              padding: '3rem',
              animation: 'fadeIn 0.5s ease'
            }}>
              <CircleCheck size={64} color="#10b981" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Message Sent!</h3>
              <p style={{ color: 'var(--text-light)' }}>Thank you for reaching out. I'll get back to you soon.</p>
              <button 
                onClick={() => setResult("")}
                className="btn-outline" 
                style={{ marginTop: '2rem', marginInline: 'auto' }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" name="name" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Enter your email" required />
                </div>
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Enter your message" required rows="5"></textarea>
              </div>
              <div className="form-submit">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary" 
                  style={{ 
                    border: 'none', 
                    cursor: isSubmitting ? 'not-allowed' : 'pointer', 
                    fontFamily: 'inherit',
                    opacity: isSubmitting ? 0.7 : 1
                  }}
                >
                  {isSubmitting ? "Sending..." : "Submit now"} <ArrowRight size={18} />
                </button>
              </div>
              {result === "error" && (
                <p style={{ color: '#ef4444', textAlign: 'center', marginTop: '1rem' }}>
                  Something went wrong. Please check your access key or try again.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </section>
  );
}
