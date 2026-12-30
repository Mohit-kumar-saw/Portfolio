import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";
import {
  AiFillInstagram,
  AiFillGithub,
  AiFillLinkedin,
  AiFillHtml5,
} from "react-icons/ai";
import { DiNodejs } from "react-icons/di";
import { FiMail } from "react-icons/fi";
import { FaReact } from "react-icons/fa";
import { BiLogoCss3, BiLogoJavascript } from "react-icons/bi";
import { SiTailwindcss, SiMongodb } from "react-icons/si";
import { services, partners, reviews } from "./data/editorial";
import { data as projects } from "./data/project";
import "./editorial.css";
import { SiSocketdotio } from "react-icons/si";
import { SiRedux } from "react-icons/si";

import profile_pic from "./image/profile_pic.jpg";

const App = () => {
  const cardRef = useRef(null);
  // const card2Ref = useRef(null);
  const cardRef2 = useRef(null);
  // const card2Ref2 = useRef(null);
  const navRef = useRef(null);
  const helloRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline();

    tl.fromTo(
      cardRef.current,
      { x: -300, opacity: 0 },
      {
        x: 0,
        duration: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: cardRef.current,
          scrub: true,
          start: "top bottom",
          end: "top center",
        },
      }
    );
    // tl.fromTo(
    //   card2Ref.current,
    //   { x: -200, opacity: 0 },
    //   {
    //     x: 150,
    //     duration: 1.5,
    //     opacity: 1,
    //     scrollTrigger: {
    //       trigger: card2Ref.current,
    //       scrub: true,
    //       start: "top 90%",
    //       end: "bottom 40%",
    //     },
    //   }
    // );
    tl.fromTo(
      cardRef2.current,
      { x: 300, opacity: 0 },
      {
        x: 0,
        duration: 1,
        opacity: 1,
        scrollTrigger: {
          trigger: cardRef2.current,
          scrub: true,
          start: "top bottom",
          end: "top center",
        },
      }
    );
    // tl.fromTo(
    //   card2Ref2.current,
    //   { x: 200, opacity: 0 },
    //   {
    //     x: -140,
    //     duration: 1,
    //     opacity: 1,
    //     scrollTrigger: {
    //       trigger: card2Ref2.current,
    //       scrub: true,
    //       start: "top 90%",
    //       end: "bottom 60%",
    //     },
    //   }
    // );

    if (helloRef.current) {
      tl.fromTo(
        helloRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power2.out" }
      );
    }
  }, []);

  useEffect(() => {
    var btn = document.getElementById("btn");
    if (!btn) return;

    btn.addEventListener(
      "click",
      (e) => {
        e.preventDefault();

        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var subject = document.getElementById("subject").value;
        var msg = document.getElementById("msg").value;

        var body =
          "Name: " +
          name +
          "<br/> Email: " +
          email +
          "<br/> Subject: " +
          subject +
          "<br/> Message: " +
          msg;

        Email.send({
          Host: "smtp.elasticemail.com",
          Username: "mohitsaw19@gmail.com",
          Password: "0620C1D6F9691933BFDB1A34424AA042EA92",
          To: "mohitsaw19@gmail.com",
          From: "mohitsaw19@gmail.com",
          Subject: subject,
          Body: body,
        }).then(
          alert("Email Sent..."),
          (document.getElementById("name").value = ""),
          (document.getElementById("email").value = ""),
          (document.getElementById("subject").value = ""),
          (document.getElementById("msg").value = "")
        );
      },
      []
    );
  }, []);

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    const headerOffset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  };

  return (
    <>
      <div className="site">
        <header className="editorial-header">
          <nav ref={navRef} className="editorial-nav" aria-label="Main">
            <a
              className="editorial-logo"
              href="#heroSec"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("heroSec");
              }}
            >
              Mohit.K
            </a>
            <ul className="editorial-links">
              <li>
                <a
                  href="#heroSec"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("heroSec");
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#servicesSec"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("servicesSec");
                  }}
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#projectsSec"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("projectsSec");
                  }}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#aboutSec"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("aboutSec");
                  }}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#experienceSec"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("experienceSec");
                  }}
                >
                  Experience
                </a>
              </li>
            </ul>
            <button
              type="button"
              className="editorial-contact"
              onClick={() => handleNavClick("contactSec")}
            >
              Contact <span aria-hidden="true">↗</span>
            </button>
          </nav>
        </header>

        <section id="heroSec" className="editorial-hero">
          <div className="hero-intro-grid">
            <div className="hero-intro-copy">
              <div className="hero-title-block">
                <p className="hero-eyebrow">Full stack · Mobile · Cloud</p>
                <h1 className="editorial-name">
                  Mohit <span className="hero-name-muted">Kumar</span>
                </h1>
                <p className="hero-role">Software Engineer &amp; Full Stack Developer</p>
              </div>

              <ul className="hero-facts">
                <li>
                  <span>Based in</span>
                  <strong>Ranchi, India</strong>
                </li>
                <li>
                  <span>Building</span>
                  <strong>Web &amp; mobile apps</strong>
                </li>
                <li>
                  <span>Status</span>
                  <strong className="hero-status">Open to opportunities</strong>
                </li>
              </ul>

              <blockquote ref={helloRef} className="editorial-mission">
                MERN and mobile developer who crafts sharp interfaces, reliable
                APIs, and production-ready products for teams worldwide.
              </blockquote>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="hero-cta hero-cta--primary"
                  onClick={() => handleNavClick("contactSec")}
                >
                  Get in touch
                </button>
                <a
                  className="hero-cta hero-cta--ghost"
                  href="https://github.com/Mohit-kumar-saw"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  className="hero-cta hero-cta--ghost"
                  href="https://www.linkedin.com/in/mohit-kumar-83048422a/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <figure className="editorial-hero-image">
              <img src={profile_pic} alt="Mohit Kumar" />
            </figure>
          </div>
        </section>

        <section id="servicesSec" className="editorial-section">
          <ul className="service-list">
            {services.map((service) => (
              <li key={service.id} className="service-row">
                <span className="service-index">[{service.id}]</span>
                <div className="service-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <aside className="service-aside">
                  <ul className="service-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <span className="service-watermark" aria-hidden="true">
                    {service.id}
                  </span>
                </aside>
              </li>
            ))}
          </ul>
        </section>

        <section id="partnersSec" className="editorial-section">
          <div className="partners-block">
            <div className="editorial-section-head">
              <h2>20+ technologies &amp; tools</h2>
              <p>
                Stacks and platforms I use day to day — from React and React Native
                to payment gateways, OpenAPI, and cloud services.
              </p>
            </div>
            <div className="partners-grid">
              {partners.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="reviewsSec" className="editorial-section">
          <div className="editorial-section-head">
            <h2>Client feedback</h2>
            <p>What collaborators say about working together on web and mobile products.</p>
          </div>
          <div className="reviews-track">
            {reviews.map((review) => (
              <article key={review.name + review.role} className="review-card">
                <q>{review.quote}</q>
                <footer className="review-author">
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section id="projectsSec" className="editorial-section editorial-projects">
          <div className="editorial-section-head">
            <h2>Selected work</h2>
            <p>Client websites and products built for real businesses.</p>
          </div>
          <div className="project-showcase">
            {projects.map((project) => (
              <article key={project.id} className="project-feature">
                <div className="project-feature-media">
                  <img src={project.image} alt={project.name} />
                </div>
                <div className="project-feature-body">
                  <p className="project-feature-tag">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-feature-desc">{project.description}</p>
                  <div className="project-feature-actions">
                    {project.link ? (
                      <a
                        className="project-feature-cta"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit website <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                    {project.storeLinks?.map((store) => (
                      <a
                        key={store.url}
                        className="project-feature-cta project-feature-cta--secondary"
                        href={store.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {store.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                    {project.playStoreLink ? (
                      <a
                        className="project-feature-cta project-feature-cta--secondary"
                        href={project.playStoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Google Play <span aria-hidden="true">↗</span>
                      </a>
                    ) : null}
                    {!project.link &&
                    !project.playStoreLink &&
                    !project.storeLinks?.length ? (
                      <span className="project-feature-note">Client project · 2026</span>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="container site-legacy">
        <section id="aboutSec" className="section">
          <h1>About</h1>
          <p>
            As an artist-turned-MERN stack web developer, I bring a unique
            perspective to the table. With my understanding of aesthetics and
            user interfaces, combined with my backend knowledge, I can create
            visually appealing and highly functional web applications that truly
            resonate with users.
          </p>
        </section>

        <section id="experienceSec" className="experience-section">
          <div className="experience-header">
            <h2>Experience</h2>
            <div className="header-line"></div>
        </div>

          <div className="experience-timeline">
            <div className="timeline-item" ref={cardRef}>
              <div className="timeline-dot"></div>
              <div className="timeline-date">1 February 2026 - Present</div>
              <div className="timeline-content">
                <h3>Full Stack Developer</h3>
                <h4>TripleDots</h4>
                <p className="location">Ranchi, India</p>

                <ul className="achievements">
                  <li>
                    <span className="bullet">•</span>
                    Building production-ready Android and iOS applications alongside
                    modern web products using current stack best practices
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Shipping end-to-end features across mobile and web — from API
                    design and cloud deployment to polished client experiences
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Leveraging AWS for scalable hosting, services, and reliable
                    production infrastructure
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Collaborating on product delivery with a focus on performance,
                    maintainability, and release-ready quality
                  </li>
                </ul>

                <div className="tech-stack">
                  <div className="tech-item">
                    <img
                      src="https://cdn.worldvectorlogo.com/logos/react-native-1.svg"
                      alt="React Native"
                    />
                    <span>React Native</span>
                  </div>
                  <div className="tech-item">
                    <FaReact />
                    <span>React</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" alt="Node.js" />
                    <span>Node.js</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/aws-2.svg" alt="AWS" />
                    <span>AWS</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="timeline-item" ref={cardRef2}>
              <div className="timeline-dot"></div>
              <div className="timeline-date">September 2024 - 11 November 2025</div>
              <div className="timeline-content">
                <h3>Full Stack Developer</h3>
                <h4>InkHub</h4>
                <p className="location">Ranchi, India</p>
                
                <ul className="achievements">
                  <li>
                    <span className="bullet">•</span>
                    Developed a highly efficient admin dashboard to streamline business operations and enhance productivity
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Integrated Shopify API to manage e-commerce operations directly within the dashboard
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Improved operational efficiency by 60%
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Reduced time spent on manual tasks by automating core processes
                  </li>
                </ul>

                <div className="tech-stack">
                  <div className="tech-item">
                    <FaReact />
                    <span>React</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" alt="Node.js" />
                    <span>Node.js</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" alt="MongoDB" />
                    <span>MongoDB</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/aws-2.svg" alt="AWS" />
                    <span>AWS</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">March 2024 - May 2024</div>
              <div className="timeline-content">
                <h3>Full Stack Developer Intern</h3>
                <h4>SEO Horizon</h4>
                <p className="location">Ranchi, India</p>
                
                <ul className="achievements">
                  <li>
                    <span className="bullet">•</span>
                    Working on full-stack development using the MERN stack
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Creating a Chrome extension to enhance the user experience and functionality
                  </li>
                  <li>
                    <span className="bullet">•</span>
                    Participating in code reviews and contributing to team discussions and decision-making processes
                  </li>
                </ul>

                <div className="tech-stack">
                  <div className="tech-item">
                    <FaReact />
                    <span>React</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" alt="Node.js" />
                    <span>Node.js</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" alt="MongoDB" />
                    <span>MongoDB</span>
                  </div>
                  <div className="tech-item">
                    <img src="https://cdn.worldvectorlogo.com/logos/chrome-5.svg" alt="Chrome Extension" />
                    <span>Chrome Ext</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skillsSec" className="skills-section">
          <div className="skills-header">
            <h2>SKILLS</h2>
          </div>
          <div className="skills-container">
            <div className="skill-category-wrapper">
              <div className="category-title">Programming Languages</div>
              <div className="skills-grid">
                <div className="skill-item">
                  <i className="java">
                    <img src="https://cdn.worldvectorlogo.com/logos/java-4.svg" alt="Java" />
                  </i>
                  <span>Java</span>
                </div>
                <div className="skill-item">
                  <i className="cpp">
                    <img src="https://cdn.worldvectorlogo.com/logos/c.svg" alt="C++" />
                  </i>
                  <span>C++</span>
                </div>
                <div className="skill-item">
                  <i className="c">
                    <img src="https://cdn.worldvectorlogo.com/logos/c-1.svg" alt="C" />
                  </i>
                  <span>C</span>
                </div>
                <div className="skill-item">
                  <i className="python">
                    <img src="https://cdn.worldvectorlogo.com/logos/python-5.svg" alt="Python" />
                  </i>
                  <span>Python</span>
                </div>
                <div className="skill-item">
                  <i className="typescript">
                    <img src="https://cdn.worldvectorlogo.com/logos/typescript.svg" alt="TypeScript" />
                  </i>
                  <span>TypeScript</span>
                </div>
              </div>
            </div>

            <div className="skill-category-wrapper">
              <div className="category-title">Front-end</div>
              <div className="skills-grid">
                <div className="skill-item">
                <i className="js">
                  <BiLogoJavascript />
                </i>
                  <span>JavaScript</span>
                </div>
                <div className="skill-item">
                <i className="react">
                  <FaReact />
                </i>
                  <span>React</span>
                </div>
                <div className="skill-item">
                  <i className="reactnative">
                    <img
                      src="https://cdn.worldvectorlogo.com/logos/react-native-1.svg"
                      alt="React Native"
                    />
                  </i>
                  <span>React Native</span>
                </div>
                <div className="skill-item">
                  <i className="nextjs">
                    <img src="https://cdn.worldvectorlogo.com/logos/next-js.svg" alt="Next.js" />
                  </i>
                  <span>Next.js</span>
              </div>
                <div className="skill-item">
                  <i className="redux">
                    <img src="https://cdn.worldvectorlogo.com/logos/redux.svg" alt="Redux" />
                  </i>
                  <span>Redux</span>
            </div>
                <div className="skill-item">
                <i className="html">
                  <AiFillHtml5 />
                </i>
                  <span>HTML5</span>
                </div>
                <div className="skill-item">
                <i className="css">
                  <BiLogoCss3 />
                </i>
                  <span>CSS3</span>
                </div>
                <div className="skill-item">
                  <i className="tailwind">
                    <img src="https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg" alt="Tailwind CSS" />
                  </i>
                  <span>Tailwind</span>
                </div>
              </div>
            </div>

            <div className="skill-category-wrapper">
              <div className="category-title">Back-end</div>
              <div className="skills-grid">
                <div className="skill-item">
                  <i className="node">
                    <img src="https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" alt="Node.js" />
                  </i>
                  <span>Node.js</span>
                </div>
                <div className="skill-item">
                <i className="mongodb">
                    <img src="https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" alt="MongoDB" />
                  </i>
                  <span>MongoDB</span>
                </div>
                <div className="skill-item">
                  <i className="mysql">
                    <img src="https://www.svgrepo.com/download/303251/mysql-logo.svg" alt="MySQL" />
                  </i>
                  <span>MySQL</span>
                </div>
                <div className="skill-item">
                  <i className="prisma">
                    <img src="https://cdn.worldvectorlogo.com/logos/prisma-2.svg" alt="Prisma" />
                  </i>
                  <span>Prisma</span>
                </div>
                <div className="skill-item">
                  <i className="redis">
                    <img src="https://cdn.worldvectorlogo.com/logos/redis.svg" alt="Redis" />
                  </i>
                  <span>Redis</span>
                </div>
                <div className="skill-item">
                  <i className="rest">
                    <img src="https://cdn.worldvectorlogo.com/logos/rest-63.svg" alt="REST API" />
                  </i>
                  <span>REST API</span>
                </div>
                <div className="skill-item">
                  <i className="openapi">
                    <img
                      src="https://cdn.worldvectorlogo.com/logos/openapi-1.svg"
                      alt="OpenAPI"
                    />
                  </i>
                  <span>OpenAPI</span>
                </div>
                <div className="skill-item">
                  <i className="payment">
                    <img
                      src="https://cdn.worldvectorlogo.com/logos/stripe-4.svg"
                      alt="Payment Gateway"
                    />
                  </i>
                  <span>Payment Gateway</span>
                </div>
                <div className="skill-item">
                  <i className="aws">
                    <img src="https://cdn.worldvectorlogo.com/logos/aws-2.svg" alt="AWS" />
                  </i>
                  <span>AWS</span>
                </div>
              </div>
            </div>

            <div className="skill-category-wrapper">
              <div className="category-title">Development Tools</div>
              <div className="skills-grid">
                <div className="skill-item">
                  <i className="git">
                    <img src="https://cdn.worldvectorlogo.com/logos/git-icon.svg" alt="Git" />
                  </i>
                  <span>Git</span>
                </div>
                <div className="skill-item">
                  <i className="github">
                    <AiFillGithub />
                  </i>
                  <span>GitHub</span>
          </div>
                <div className="skill-item">
                  <i className="docker">
                    <img src="https://cdn.worldvectorlogo.com/logos/docker.svg" alt="Docker" />
                  </i>
                  <span>Docker</span>
                </div>
                <div className="skill-item">
                  <i className="linux">
                    <img src="https://cdn.worldvectorlogo.com/logos/linux-tux.svg" alt="Linux" />
                  </i>
                  <span>Linux</span>
                </div>
                <div className="skill-item">
                  <i className="figma">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" alt="Figma" />
                  </i>
                  <span>Figma</span>
                </div>
              </div>
            </div>

            <div className="skill-category-wrapper">
              <div className="category-title">Platforms</div>
              <div className="skills-grid">
                <div className="skill-item">
                  <i className="vscode">
                    <img src="https://cdn.worldvectorlogo.com/logos/visual-studio-code-1.svg" alt="VS Code" />
                  </i>
                  <span>VS Code</span>
                </div>
                <div className="skill-item">
                  <i className="intellij">
                    <img src="https://cdn.worldvectorlogo.com/logos/intellij-idea-1.svg" alt="IntelliJ IDEA" />
                  </i>
                  <span>IntelliJ IDEA</span>
                </div>
                <div className="skill-item">
                  <i className="cursor">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm3 3l6 3-6 3V9z" fill="currentColor"/>
                    </svg>
                  </i>
                  <span>Cursor</span>
                </div>
                <div className="skill-item">
                  <i className="windsurf">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path d="M21 3v18H3V3h18m0-2H3C1.9 1 1 1.9 1 3v18c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2z"/>
                      <path d="M16.7 15.3l-3-3c-.2-.2-.5-.3-.7-.3s-.5.1-.7.3l-3 3c-.2.2-.3.4-.3.7s.1.5.3.7c.2.2.4.3.7.3s.5-.1.7-.3L13 14l2.3 2.3c.2.2.4.3.7.3s.5-.1.7-.3c.4-.4.4-1 0-1.4z" fill="#00FFD1"/>
                    </svg>
                  </i>
                  <span>Windsurf</span>
                </div>
                
              </div>
            </div>
          </div>
        </section>

        <section id="contactSec" className="map">
          <div className="map-top">
            <h1>Get in touch</h1>
          </div>
          <div className="map-bottom">
            <div className="map-left">
              <iframe
                className="map-embed"
                title="Office location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.8459883963124!2d85.79996237475642!3d22.547441333893097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1e27c9bffbed5f%3A0xb127c8921e6b014c!2sGandhi%20Tola!5e0!3m2!1sen!2sin!4v1699763536699!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="map-right">
              <form method="POST">
                <input type="text" placeholder="Enter your name " id="name" />
                <input type="text" placeholder="Enter your email" id="email" />
                <input type="text" placeholder="Subject" id="subject" />
                <textarea
                  id="msg"
                  cols="30"
                  rows="10"
                  placeholder="Write your message"
                ></textarea>
                <input id="btn" type="submit" value="Submit" />
              </form>
            </div>
          </div>
        </section>
      </div>
      <div className="footer">
        <div className="mid-footer">
          <div className="mid-left">
            <p>
              Unleash your artistic prowess to fashion exquisite products
              that radiate beauty.
            </p>
            <button className="btn">
              <p>
                <FiMail />
              </p>
              <a onClick={() => handleNavClick('contactSec')}>Hire me</a>
            </button>
          </div>
          <div className="mid-right">
            <p>
              Passionate Artist, MERN stack developer and UI/UX designer
              creating captivating web experiences. Blending aesthetics and
              functionality to deliver beautiful and user-friendly applications.
            </p>

            <div className="social">
              <p>Follow me:</p>
              <i>
                <a href="https://www.instagram.com/montykumar5597/">
                  {" "}
                  <AiFillInstagram />
                </a>
              </i>
              <i>
                <a href="https://github.com/Mohit-kumar-saw">
                  {" "}
                  <AiFillGithub />
                </a>
              </i>
              <i>
                <a href="https://www.linkedin.com/in/mohit-kumar-83048422a/">
                  <AiFillLinkedin />
                </a>
              </i>
            </div>
          </div>
        </div>

        <div className="foot-nav">
          <div className="list flex-center">
            <ul className="flex-center">
              <li>
                <a onClick={() => handleNavClick('aboutSec')}>
                  About <span className="line line1"></span>
                  <span className="line line2"></span>
                </a>
              </li>
              <li>
                <a onClick={() => handleNavClick('experienceSec')}>
                  Experience<span className="line line1"></span>
                  <span className="line line2"></span>
                </a>
              </li>
              <li>
                <a onClick={() => handleNavClick('skillsSec')}>
                  Skills<span className="line line1"></span>
                  <span className="line line2"></span>
                </a>
              </li>
              <li>
                <a onClick={() => handleNavClick('projectsSec')}>
                  Projects<span className="line line1"></span>
                  <span className="line line2"></span>
                </a>
              </li>
              <li>
                <a onClick={() => handleNavClick('contactSec')}>
                  Contact<span className="line line1"></span>
                  <span className="line line2"></span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-foot">
          <p>Copyright 2023 developed by mohit kumar- All right reserved.</p>
        </div>
      </div>
    </>
  );
};

export default App;
