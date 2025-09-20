const Contact = () => {
  return (
    <div className="flex flex-col items-center text-center mt-16 px-6">
      <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500">
        Get in Touch
      </h2>
      <p className="mt-6 text-lg text-gray-700 max-w-xl">
        We’d love to hear from you! Whether you have a question or just want to say hello 💌
      </p>

      {/* Contact Card */}
      <div className="mt-12 bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 max-w-md w-full">
        <h3 className="text-xl font-bold text-purple-700 mb-4">📧 Email</h3>
        <p className="text-gray-700">dreamsite@contact.com</p>

        <h3 className="text-xl font-bold text-pink-600 mt-6 mb-4">📞 Phone</h3>
        <p className="text-gray-700">+92 300 9876543</p>

        <h3 className="text-xl font-bold text-yellow-600 mt-6 mb-4">📍 Location</h3>
        <p className="text-gray-700">Karachi, Pakistan</p>
      </div>

      {/* Contact Button */}
      <a
        href="mailto:dreamsite@contact.com"
        className="mt-8 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full shadow-lg hover:opacity-90 transition"
      >
        Send Message
      </a>
    </div>
  );
};

export default Contact;
