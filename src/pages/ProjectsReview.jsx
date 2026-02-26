// src/pages/ProjectsReview.jsx
import React from "react";

const projects = [
  
  {
    name: "My Personal-biography ",
    description: "My personal bio without css",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/my-bio/index.html",
    githubLink: "https://github.com/mchphiri2007/me-bio-no-css",
  },
  {
    name: "Mentor's Biography",
    description: "A project of my mentor demonstrating best practices",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/mentor-bio/index.html",
    githubLink: "https://github.com/mchphiri2007/my-mentor-bio",
  },
  
  {
    name: "Personal Bio with css",
    description: "My responsive bio",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/responsive-bio/index.html",
    githubLink: "https://github.com/mchphiri2007/responsive-personal-bio",
  },
  {
    name: "Box in the middle",
    description: "Centred box in the middle",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/centredbox/index.html",
    githubLink: "https://github.com/mchphiri2007/box-in-middle",
  },
  {
    name: "Two mixins",
    description: "Two mixins in one project",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/mixins/index.html",
    githubLink: "https://github.com/mchphiri2007/two-mixins",
  },
  {
    name: "Bootstrap and SASS",
    description: "Using Bootstrap and SASS in a project",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/boostrap&sass/index.html",
    githubLink: "https://github.com/mchphiri2007/boostrap-and-SASS",
  },
  {
    name: "Responsive-bio",
    description: "Using Bootstrap and SASS in a project",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/responsive-bio/index.html",
    githubLink: "https://github.com/mchphiri2007/responsive-personal-bio",
  },
  {
    name: "Age Checker",
    description: "A simple age checker application",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/age/index.html",
    githubLink: "https://github.com/mchphiri2007/age-checker",
  },
  {
    name: "Tip Calculator",
    description: "A simple tip calculator application",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/tip-calculator/index.html",
    githubLink: "https://github.com/mchphiri2007/tip-calculator",
  },
  {
    name: "Ludo Game JS",
    description: "A simple ludo game application with vanilla JavaScript",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/ludu-game-js/index.html",
    githubLink: "https://github.com/mchphiri2007/ludo-game",
  },
  {
    name: "Loop Structure",
    description: "A simple loop structure application",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/arrays/index.html",
    githubLink: "https://github.com/mchphiri2007/loop-structure",
  },
  {
    name: "My Web React App",
    description: "A simple web app built with React",
    liveLink: "https://my-small-web-react-app.netlify.app",
    githubLink: "https://github.com/mchphiri2007/my-web-react-app",
  },
  {
    name: "Ludo Game React",
    description: "A simple ludo game application built with React",
    liveLink: "https://react-ludo-game.netlify.app",
    githubLink: "https://github.com/mchphiri2007/ludu-game-react",
  },
  
  {
    name: "Pushed Project Proof",
    description: "My pushed project proof built with React and Vite",
    liveLink: "https://michaelphiri.sigmasystems.co.zw/projects/pushed-project-GITHub",
    githubLink: "hhttps://github.com/mchphiri2007/pushed-project-proof",
  },
  {
    name: "MarkdownBlog",
    description: "My markdown project built with React and Vite",
    liveLink: "https://mardown-blog.netlify.app",
    githubLink: "https://github.com/mchphiri2007/markdown",
  },
  {
    name: "GitHub User API Search",
    description: "My GitHub user API search project built with React and Vite",
    liveLink: "https://user-git-api-finder.netlify.app",
    githubLink: "https://github.com/mchphiri2007/github-user-API-search",
  },
   {
    name: "E-commerce Product Page",
    description: "My E-commerce product page project built with React and Vite",
    liveLink: "https://my-commerce-products.netlify.app",
    githubLink: "https://github.com/mchphiri2007/e-commerce",
  },
   {
    name: "User API Pull",
    description: "My GitHub user API pull project built with React and Vite",
    liveLink: "https://user-git-api-finder.netlify.app",
    githubLink: "https://github.com/mchphiri2007/github-user-API-search",
  },
  
];


const ProjectsReview = () => {
  return (
    <div className="project-container">
      {projects.map((project, index) => (
        <div className="project-card" key={index}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="icons">
            <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
              <button className="live-view-btn">Live View</button>
            </a>
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
              <button className="github-btn">GitHub</button>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectsReview;