function Projects() {
  // array of objects — each object is one project
  const projects = [
    {
      id: 1,
      title: "Users Dashboard",
      description:
        "A responsive dashboard that fetches and displays real users from an API.",
      tech: ["React", "Tailwind", "Fetch API"],
      color: "bg-pink-100",
    },
    {
      id: 2,
      title: "Joke Generator",
      description:
        "A fun app that fetches random jokes from an API with a click of a button.",
      tech: ["HTML", "CSS", "JavaScript"],
      color: "bg-purple-100",
    },
    {
      id: 3,
      title: "Hobby Cards",
      description:
        "A React app that displays hobby cards built with components and props.",
      tech: ["React", "Props", "CSS"],
      color: "bg-blue-100",
    },
  ];

  return (
    // min-h-screen — full page height
    // bg-pink-50 — light pink background
    // p-8 — padding on all sides
    <div className="min-h-screen bg-pink-50 p-8">
      {/* title */}
      <h1 className="text-4xl font-bold text-pink-600 text-center mb-10">
        My Projects
      </h1>

      {/* grid — 1 column on mobile, 3 columns on large screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* loop through projects array and create a card for each */}
        {projects.map(function (project) {
          return (
            // key — required by React for lists
            // rounded-2xl — rounded corners
            // shadow-md — drop shadow
            // p-6 — padding inside card
            // hover:shadow-xl — bigger shadow on hover
            // transition — smooth animation
            <div
              key={project.id}
              className={`${project.color} rounded-2xl shadow-md p-6 hover:shadow-xl transition`}
            >
              {/* project title */}
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {project.title}
              </h2>

              {/* project description */}
              <p className="text-gray-600 mb-4">{project.description}</p>

              {/* tech tags — loop through tech array */}
              <div className="flex gap-2 flex-wrap">
                {project.tech.map(function (t) {
                  return (
                    <span
                      key={t}
                      className="bg-pink-600 text-white text-sm px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Projects;
