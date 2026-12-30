import { useState } from 'react';
import './App.css';

function App() {
  const [status, setStatus] = useState('');
const [sending, setSending] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();

  const form = e.currentTarget;

  const formData = {
    name: form.elements.namedItem('name').value,
    email: form.elements.namedItem('email').value,
    message: form.elements.namedItem('message').value
  };

  setSending(true);
  setStatus('Sending message...');

  try {
    const response = await fetch(
`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/contact`,      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }
    );

    const data = await response.json();

    if (response.ok && data.success) {
      setStatus('Message sent successfully!');
      form.reset();
    } else {
      setStatus(data.message || 'Unable to send message.');
    }
  } catch (error) {
    setStatus('Unable to connect to server.');
  } finally {
    setSending(false);
  }
};
  return (
    
    <div className="portfolio">

      <nav className="navbar">
        <h2>Shrawani.</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">

       <img
  src="/profile.png"
  alt="Shrawani Fatak"
  className="profile-photo"
/>

        <p>Hello, I'm</p>
        <h1>Shrawani Fatak</h1>
        <h2>MCA Student | Aspiring Full Stack Developer</h2>

        <p>
          Passionate about technology, problem-solving
          and building modern web applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View My Projects
          </a>

          <a
            href="https://www.linkedin.com/in/shrawani-fatak-a2553b2b0"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            LinkedIn
          </a>
          <a
  href="/resume.pdf"
  download="Shrawani_Fatak_Resume.pdf"
  className="btn"
>
  Download Resume
</a>
        </div>

      </section>

      <section id="about">
        <h2>About Me</h2>

        <p>
          I am Shrawani Premchand Fatak, currently pursuing
          a Master of Computer Applications at Dnyansagar
          Institute of Management & Research, Pune.
          I am passionate about web development and
          programming. I enjoy learning new technologies
          and improving my technical skills through
          practical projects.
        </p>

        <p>
          My goal is to become a skilled Full Stack Web
          Developer and contribute to innovative
          software solutions.
        </p>
      </section>

      <section id="education">
        <h2>My Education</h2>

        <div className="education-container">

          <div className="education-card">
            <h3>Master of Computer Applications</h3>
            <p>Dnyansagar Institute of Management & Research, Pune</p>
            <span>Currently Pursuing</span>
          </div>

          <div className="education-card">
            <h3>BBA (Computer Applications)</h3>
            <p>Savitribai Phule Pune University</p>
            <span>2025 | 70.39%</span>
          </div>

          <div className="education-card">
            <h3>Higher Secondary Certificate</h3>
            <p>Maharashtra State Board</p>
            <span>2022 | 67.17%</span>
          </div>

          <div className="education-card">
            <h3>Secondary School Certificate</h3>
            <p>Maharashtra State Board</p>
            <span>2020 | 72.20%</span>
          </div>

        </div>
      </section>

      <section id="skills">
        <h2>Technical Skills</h2>

        <div className="skills-container">
          <span>Java</span>
          <span>Python</span>
          <span>JavaScript</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>Responsive Web Design</span>
          <span>MySQL</span>
          <span>Oracle</span>
          <span>React.js (Learning)</span>
          <span>Git & GitHub (Learning)</span>
        </div>
      </section>

      <section id="projects">
        <h2>My Projects</h2>

        <div className="project-card">
          <h3>Responsive Portfolio Website</h3>
          <p>
            A personal portfolio website developed using
            React, Vite and CSS with responsive design.
          </p>
          <p>A responsive full stack personal portfolio developed using React, Vite, CSS, Node.js, Express.js and MongoDB, featuring a functional contact form and database integration.</p>
        </div>
      </section>

      <section id="leadership">
        <h2>Leadership & Volunteering</h2>

        <div className="education-card">
          <h3>National Service Scheme (NSS)</h3>
          <p>
            Participated in volunteering and community
            activities, developing teamwork,
            communication and leadership skills.
          </p>
        </div>
      </section>

      <section id="soft-skills">
        <h2>Soft Skills</h2>

        <div className="skills-container">
          <span>Communication</span>
          <span>Problem Solving</span>
          <span>Teamwork</span>
          <span>Leadership</span>
          <span>Adaptability</span>
          <span>Time Management</span>
          <span>Active Listening</span>
        </div>
      </section>

      <section id="languages">
        <h2>Languages</h2>

        <div className="skills-container">
          <span>English</span>
          <span>Hindi</span>
          <span>Marathi</span>
        </div>
      </section>

      <section id="contact">
  <h2>Contact Me</h2>

  <form onSubmit={handleSubmit}>
    <input
      type="text"
      name="name"
      placeholder="Your Name"
      autoComplete="name"
      aria-label="Your Name"
      required
    />

    <input

      type="email"
      name="email"
      placeholder="Your Email"
      autoComplete="email"
      aria-label="Your Email"
      required
    />

    <textarea
      name="message"
      placeholder="Your Message"
      aria-label="Your Message"
      required
    />

    <button type="submit" disabled={sending}>
      {sending ? 'Sending...' : 'Send Message'}
    </button>

    <p role="status">{status}</p>
  </form>
</section>
      <footer>
        <p>
          © 2026 Shrawani Premchand Fatak.
          All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;