import React from 'react';
import { AiFillGithub } from 'react-icons/ai';
import { FiArrowUpRight, FiFolder } from 'react-icons/fi';
import './css/Contact.css';
import Footer from './Footer';
import Navbar from './Navbar';
import { DarkModeProvider } from './DarkModeContext';

const GITHUB_URL = 'https://github.com/Maximctrl';

const githubProjects = [
  { name: 'NBA ML', url: 'https://github.com/WisAjayi/NBA-ML', host: 'github.com/WisAjayi/NBA-ML' },
];

const liveProjects = [
  { name: 'Daily Idiom', url: 'https://idiomaticexpressions.wisdomajayi.com/' },
  { name: 'How Many Times', url: 'https://life.wisdomajayi.com/' },
  { name: 'NBA ML', url: 'https://statsml.wisdomajayi.com/' },
  { name: 'Photography', url: 'https://photography.wisdomajayi.com/' },
].map((p) => ({ ...p, host: new URL(p.url).host }));

function ProjectList({ projects }) {
  return (
    <ul className="contact-projects">
      {projects.map((p) => (
        <li key={p.url}>
          <a className="contact-project" href={p.url} target="_blank" rel="noopener noreferrer">
            <span>
              <span className="contact-project-name">{p.name}</span>
              <span className="contact-project-host">{p.host}</span>
            </span>
            <FiArrowUpRight className="contact-project-arrow" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ContactContent() {
  return (
    <main className="contact-page">
      <header className="contact-header">
        <h1 className="contact-heading">Get in touch</h1>
        <p className="contact-subheading">
          Have a question, an idea, or a project in mind? Reach out, or have a look at what I've been building.
        </p>
      </header>

      <div className="contact-grid">
        <section className="contact-card">
          <div className="contact-icon"><AiFillGithub aria-hidden="true" /></div>
          <h2 className="contact-card-title">GitHub</h2>
          <p className="contact-card-text">Code, experiments and open-source work.</p>
          <p className="contact-handle">@Maximctrl</p>
          <div className="contact-actions">
            <a className="contact-btn contact-btn-primary" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              View profile
            </a>
          </div>
          <h3 className="contact-subtitle">Repositories</h3>
          <ProjectList projects={githubProjects} />
        </section>

        <section className="contact-card">
          <div className="contact-icon"><FiFolder aria-hidden="true" /></div>
          <h2 className="contact-card-title">Projects</h2>
          <p className="contact-card-text">Live sites and apps I've built.</p>
          <ProjectList projects={liveProjects} />
        </section>
      </div>
    </main>
  );
}

function Contact() {
  return (
    <DarkModeProvider>
      <div>
        <Navbar />
        <ContactContent />
        <Footer />
      </div>
    </DarkModeProvider>
  );
}

export default Contact;
