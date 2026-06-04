function About() {
  // your skills as an array
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Fetch API",
  ];

  return (
    // full screen, light pink background, centered
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* title */}
        <h1 className="text-4xl font-bold text-pink-600 text-center mb-8">
          About Me
        </h1>

        {/* bio card */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Hi, I'm Ruhama 👋
          </h2>
          <p className="text-gray-600 leading-relaxed">
            I'm a web developer from Addis Ababa, Ethiopia. I love building
            beautiful, responsive websites using React and Tailwind CSS. I'm
            passionate about clean code and great user experiences.
          </p>
        </div>

        {/* skills card */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">My Skills</h2>

          {/* loop through skills and show a badge for each */}
          <div className="flex flex-wrap gap-3">
            {skills.map(function (skill) {
              return (
                <span
                  key={skill}
                  className="bg-pink-100 text-pink-700 font-bold px-4 py-2 rounded-full"
                >
                  {skill}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
