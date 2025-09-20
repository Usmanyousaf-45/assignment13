const About = () => {
  return (
    <div className="flex flex-col items-center text-center mt-16 px-6">
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600">
        About Us
      </h2>
      <p className="mt-6 text-lg text-gray-700 max-w-2xl">
        DreamSite is all about creating websites that are fast, beautiful, and unforgettable.  
        We combine creativity with modern technology to deliver unique digital experiences 🌟
      </p>

      {/* Gradient Info Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        <div className="bg-gradient-to-br from-pink-400 to-purple-500 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
          <h3 className="text-xl font-bold">⚡ Fast</h3>
          <p className="mt-2">Lightning speed powered by Next.js 15.</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-400 to-pink-500 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
          <h3 className="text-xl font-bold">🎨 Creative</h3>
          <p className="mt-2">Vibrant and unique design with Tailwind CSS.</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
          <h3 className="text-xl font-bold">💡 Innovative</h3>
          <p className="mt-2">Always exploring new ways to impress users.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
