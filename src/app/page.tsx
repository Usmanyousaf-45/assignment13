const Home = () => {
  return (
    <div className="flex flex-col items-center text-center mt-20 px-6">
      {/* Glassmorphism Card */}
      <div className="backdrop-blur-lg bg-white/30 rounded-3xl shadow-2xl p-10 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 drop-shadow-lg">
          Welcome to DreamSite
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-700">
          A new way of building{" "}
          <span className="font-semibold text-purple-700">modern</span>,{" "}
          <span className="font-semibold text-pink-600">colorful</span>, and{" "}
          <span className="font-semibold text-yellow-600">beautiful</span> websites.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="/about"
            className="px-6 py-3 rounded-full bg-purple-600 text-white shadow-lg hover:bg-purple-700 transition"
          >
            Learn More
          </a>
          <a
            href="/contact"
            className="px-6 py-3 rounded-full bg-yellow-500 text-white shadow-lg hover:bg-yellow-600 transition"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Decorative Image */}
      <div className="mt-12">
        <img
          src="https://images.unsplash.com/photo-1503264116251-35a269479413"
          alt="Dream Banner"
          className="rounded-3xl shadow-2xl max-w-3xl w-full"
        />
      </div>
    </div>
  );
};

export default Home;
