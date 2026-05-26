export default function SehrawatAgricultureTutors() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-yellow-50 text-gray-800 font-sans">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-green-700 text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-lg">
            Sehrawat Agriculture Tutors
          </h1>

          <p className="mt-6 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Learn Modern Farming, Smart Agriculture Tips, Organic Methods, Crop Care & More.
          </p>

          <div className="mt-8">
            <button className="bg-yellow-400 hover:bg-yellow-300 text-green-900 font-bold px-8 py-4 rounded-2xl shadow-2xl text-lg transition-all duration-300 hover:scale-105">
              Start Learning Farming
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop"
            alt="Farmer"
            className="rounded-3xl shadow-2xl"
          />
        </div>

        <div>
          <h2 className="text-4xl font-bold text-green-800 mb-6">
            About Our Mission
          </h2>

          <p className="text-lg leading-8 text-gray-700">
            Sehrawat Agriculture Tutors helps Indian farmers learn modern farming methods,
            increase crop production, save water, improve soil quality, and earn more profit.
            Here you will get easy farming guides, seasonal crop tips, and smart agriculture knowledge.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl shadow-lg text-center">
              <h3 className="text-3xl font-bold text-green-700">100+</h3>
              <p>Farming Tips</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-lg text-center">
              <h3 className="text-3xl font-bold text-green-700">24/7</h3>
              <p>Learning Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-green-50 py-20 px-6">

        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-green-800 mb-14">
            What Farmers Will Learn
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl mb-4">🌾</div>

              <h3 className="text-2xl font-bold text-green-700 mb-3">
                Crop Management
              </h3>

              <p className="text-gray-600 leading-7">
                Learn how to grow healthy crops using modern farming techniques.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl mb-4">🚜</div>

              <h3 className="text-2xl font-bold text-green-700 mb-3">
                Modern Equipment
              </h3>

              <p className="text-gray-600 leading-7">
                Understand tractors, irrigation systems, and advanced farming tools.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl hover:scale-105 transition-all duration-300">
              <div className="text-5xl mb-4">🌱</div>

              <h3 className="text-2xl font-bold text-green-700 mb-3">
                Organic Farming
              </h3>

              <p className="text-gray-600 leading-7">
                Discover natural ways to improve soil and crop quality.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-5xl font-bold text-center text-green-800 mb-14">
          Daily Farming Tips
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl shadow-xl p-8 border-l-8 border-green-600">
            <h3 className="text-2xl font-bold text-green-700 mb-4">
              💧 Save Water
            </h3>

            <p className="text-gray-700 leading-7">
              Use drip irrigation systems to reduce water waste and improve crop growth.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border-l-8 border-yellow-500">
            <h3 className="text-2xl font-bold text-green-700 mb-4">
              🌿 Soil Health
            </h3>

            <p className="text-gray-700 leading-7">
              Test your soil regularly and use organic fertilizers for better productivity.
            </p>
          </div>

        </div>
      </section>

      {/* Owner Section */}
      <section className="bg-green-800 text-white py-20 px-6 text-center">

        <h2 className="text-5xl font-bold mb-6">
          Website Owner
        </h2>

        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-10 shadow-2xl">

          <div className="text-7xl mb-4">👨‍🌾</div>

          <h3 className="text-4xl font-extrabold text-yellow-300">
            Paras Sehrawat
          </h3>

          <p className="mt-4 text-lg leading-8 text-gray-100">
            Dedicated to helping Indian farmers learn smarter and modern agriculture methods.
          </p>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-8">

        <h3 className="text-2xl font-bold text-green-400">
          Sehrawat Agriculture Tutors
        </h3>

        <p className="mt-3 text-gray-300">
          Helping Indian Farmers Grow Better 🌾
        </p>

        <p className="mt-2 text-sm text-gray-500">
          © 2026 Paras Sehrawat. All Rights Reserved.
        </p>

      </footer>
    </div>
  );
}