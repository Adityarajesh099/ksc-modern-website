
import React from "react";
import "./ProjectFootprint.css";

const projects = [
  {
    id: 1,
    name: "Turaif",
    type: "Infrastructure Development",
    x: 36.7,
    y: 5,
    side: "right",
    mapsUrl:"https://maps.app.goo.gl/ScSJrHhR2nWjeAex6",
  },
  {
    id: 2,
    name: "Tabuk",
    type: "Civil Construction",
    x: 31.3,
    y: 16.8,
    side: "left",
    mapsUrl:"#",
  },
  {
    id: 3,
    name: "Tayma",
    type: "Civil Construction",
    x: 35.3,
    y: 20.8,
    side: "left",
    mapsUrl:"https://maps.app.goo.gl/7zDRxsty344mLjZv5",
  },
  {
    id: 4,
    name: "Hail",
    type: "Industrial Facilities",
    x: 42.3,
    y: 21.2,
    side: "right",
    mapsUrl:"https://maps.app.goo.gl/urstU2zz1UEEKMWE8",
  },
  {
    id: 5,
    name: "Henakiyah",
    type: "Infrastructure Works",
    x: 40.8,
    y: 34.5,
    side: "right",
    mapsUrl:"https://maps.app.goo.gl/XdmZevVUfViQhuR29",
  },
  {
    id: 6,
    name: "Madinah",
    type: "Commercial Buildings",
    x: 37.3,
    y: 41.5,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 7,
    name: "Jeddah",
    type: "Commercial Buildings",
    x: 35.3,
    y: 54.5,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 8,
    name: "Riyadh",
    type: "Government Projects",
    x: 56.5,
    y: 37.5,
    side: "right",
    mapsUrl:"https://maps.app.goo.gl/RT6z5w8Cchp2qpFd7",
  },
  {
    id: 9,
    name: "Dammam",
    type: "Industrial & Mechanical",
    x: 66.2,
    y: 24.5,
    side: "right",
    mapsUrl:"https://maps.app.goo.gl/4rEedVwzuECLLY8p6",
  },
  {
    id: 10,
    name: "Al Khobar",
    type: "Industrial & Mechanical",
    x: 66.2,
    y: 30.5,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 11,
    name: "Hofuf",
    type: "Infrastructure Works",
    x: 63.8,
    y: 35.5,
    side: "right",
    mapsUrl:"https://maps.app.goo.gl/n3eVNopmqkqTXqFZ8",
  },
  {
    id: 12,
    name: "Al Kharj",
    type: "Industrial Development",
    x: 59.5,
    y: 44.2,
    side: "left",
    mapsUrl:"https://maps.app.goo.gl/qDAeAgwZXEs1cRjXA",
  },
  {
    id: 13,
    name: "Sharourah",
    type: "Logistics Facilities",
    x:60.5,
    y: 79.5,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 14,
    name: "Najran",
    type: "Civil & Infrastructure",
    x: 51,
    y: 78.7,
    side: "left",
    mapsUrl:"#",
  },
  {
    id: 15,
    name: "Yanbu",
    type: "Civil & Infrastructure",
    x: 34,
    y: 45.7,
    side: "left",
    mapsUrl:"#",
  },
  {
    id: 16,
    name: "Taif",
    type: "Civil & Infrastructure",
    x: 43.9,
    y: 53.7,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 17,
    name: "Al Majma'ah",
    type: "Civil & Infrastructure",
    x: 49.9,
    y: 28.7,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 18,
    name: "Az Zulfi",
    type: "Civil & Infrastructure",
    x: 46.9,
    y: 25.7,
    side: "left",
    mapsUrl:"#",
  },
  {
    id: 19,
    name: "Al Uwayqilah",
    type: "Civil & Infrastructure",
    x: 46.9,
    y: 7.7,
    side: "right",
    mapsUrl:"#",
  },
  {
    id: 20,
    name: "Al-Shamli",
    type: "Civil & Infrastructure",
    x: 35.9,
    y: 29.7,
    side: "right",
    mapsUrl:"#",
  },
];

function ProjectPin({ project }) {
  const locationUrl =
    project.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      project.query
    )}`;

  return (
    <div
      className={`pf-project pf-project--${project.side}`}
      style={{
        left: `${project.x}%`,
        top: `${project.y}%`,
      }}
    >
      <a
        className="pf-pin"
        href={locationUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.name} on Google Maps`}
        title={`Explore ${project.name}`}
      >
        <span className="pf-pin-core" />
        <span className="pf-pin-ring pf-pin-ring--one" />
        <span className="pf-pin-ring pf-pin-ring--two" />
      </a>

      <a
        className="pf-place-name"
        href={locationUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {project.name}
      </a>
    </div>
  );
}

export default function ProjectFootprint() {
  return (
    <section className="project-footprint">
      <div className="pf-background" aria-hidden="true" />

      <div className="pf-content">
        <div className="pf-intro">
          

          <h2>
            Shaping
            <br />
            Landmarks
            <br />
            <span>Across the Kingdom.</span>
          </h2>

          <p className="pf-description">
            From iconic developments to critical infrastructure,
            our projects span across Saudi Arabia, contributing
            to a stronger, more connected future.
          </p>

          

          <a className="pf-explore" href="/projects">
            <span>Explore Our Projects</span>
            <span className="pf-explore-arrow">→</span>
          </a>
        </div>

        <div className="pf-map-layer" aria-label="Project locations across Saudi Arabia">
          {projects.map((project) => (
            <ProjectPin key={project.id} project={project} />
          ))}
        </div>

        

        
      </div>
    </section>
  );
}
