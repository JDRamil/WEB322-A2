/********************************************************************************
*  WEB322 – Assignment 02
* 
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
* 
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
* 
* Name: Julian David Ramirez Ramirez   Student ID: 179745237   Date: 2026-03-08
*  Name: Muthasim Rafiqul Islam   Student ID: 151493202  Date: 2026-03-08
* Published URL: ___________________________________________________________
*
********************************************************************************/

const express = require("express");
const path = require("path");
const projects = require("./data/projects.json");

const app = express();
const PORT = 3000;

/* set EJS as the view engine */
app.set("view engine", "ejs");

/* serve static files */
app.use(express.static("public"));

/* HOME PAGE */
app.get("/", (req, res) => {
  res.render("home");
});

/* ABOUT PAGE */
app.get("/about", (req, res) => {
  res.render("about");
});

/* PROJECTS PAGE */
app.get("/solutions/projects", (req, res) => {

  let filteredProjects = projects;

  if (req.query.sector) {
    filteredProjects = projects.filter(
      project => project.sector === req.query.sector
    );
  }

  res.render("projects", { projects: filteredProjects });

});

/* SINGLE PROJECT PAGE */
app.get("/solutions/projects/:id", (req, res) => {

  const projectId = parseInt(req.params.id);

  const project = projects.find(
    p => p.id === projectId
  );

  if (!project) {
    return res.status(404).render("404");
  }

  res.render("project", { project });

});

/* 404 PAGE */
app.use((req, res) => {
  res.status(404).render("404");
});

/* start server */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});