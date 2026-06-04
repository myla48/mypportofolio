import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-pink-600 mb-4">
          Hi, I'm Ruhama 👋
        </h1>
        <p className="text-2xl text-gray-600 mb-8">
          Web Developer from Addis Ababa 🇪🇹
        </p>
        <p className="text-gray-500 max-w-md mx-auto mb-10">
          I build beautiful, responsive websites using React and Tailwind CSS.
        </p>
        <Link
          to="/projects"
          className="bg-pink-600 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition"
        >
          View My Work
        </Link>
      </div>
    </div>
  );
}

export default Home;
