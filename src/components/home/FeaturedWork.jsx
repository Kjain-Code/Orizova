import React from "react";
import { m } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import projects from "../../data/work/projects";
import { SquiggleUnderline } from "../common/Doodles";
import "../sections/Projects.css";
import { tone, toneStyle } from "../../utils/tone";

const featured = projects.slice(0, 3);

const FeaturedWork = () => {
  return (
    <section className="projects-section">
      <div className="container">
        <m.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">Our Work</span>
          <h2 className="section-title">
            Websites <span>We Have Built<SquiggleUnderline className="title-squiggle" /></span>
          </h2>
          <p className="section-subtitle">
            Real projects we designed and built — open the live sites, or read <Link to="/services/website-development">how each website was made</Link>.
          </p>
        </m.div>

        <div className="projects-grid mt-50">
          {featured.map((project, i) => (
            <m.div
              key={project.id}
              className={`project-card ${tone(project.color)}`}
              style={toneStyle(project.color)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              {project.image ? (
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={`${project.title} – ${project.category.toLowerCase()} project by Orizova Digital`}
                    className="project-image"
                    width="800"
                    height="338"
                    loading="lazy"
                    decoding="async"
                  />
                  <span
                    className="project-category project-category-badge project-tone-text"
                  >
                    {project.category}
                  </span>
                </div>
              ) : (
                <div className="project-top project-tone-bg">
                  <span className="project-emoji">{project.emoji}</span>
                  <span className="project-category project-tone-text">
                    {project.category}
                  </span>
                </div>
              )}
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div
                  className="project-result project-tone-border"
                >
                  ✅ {project.result}
                </div>
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-btn">
                    {project.linkLabel || "Visit Website"} <FiExternalLink />
                  </a>
                ) : (
                  <Link to={`/portfolio/${project.slug}`} className="project-btn">
                    View Project <FiExternalLink />
                  </Link>
                )}
              </div>
            </m.div>
          ))}
        </div>

        <m.div
          className="projects-cta text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Link to="/portfolio" className="btn-primary">
            View Full Portfolio <FiArrowRight />
          </Link>
        </m.div>
      </div>
    </section>
  );
};

export default FeaturedWork;
