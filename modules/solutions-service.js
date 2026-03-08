const projects = [
  {
    id: 1,
    title: "Solar Energy Expansion",
    sector: "Energy",
    summary_short: "Solar solutions for cities"
  },
  {
    id: 2,
    title: "Electric Transport",
    sector: "Transportation",
    summary_short: "EV infrastructure development"
  }
];

function initialize() {
  return Promise.resolve();
}

function getAllProjects() {
  return Promise.resolve(projects);
}

function getProjectById(id) {
  const project = projects.find(p => p.id == id);

  if (project) {
    return Promise.resolve(project);
  } else {
    return Promise.reject("Project not found");
  }
}

function getProjectsBySector(sector) {
  const result = projects.filter(p => p.sector == sector);

  return Promise.resolve(result);
}

module.exports = {
  initialize,
  getAllProjects,
  getProjectById,
  getProjectsBySector
};