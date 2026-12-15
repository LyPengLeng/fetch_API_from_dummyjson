
function Hero() {
  return (
    <div className="min-h-screen bg-[#FBF9F6] px-6 md:px-16 py-12">

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#9B8065] font-semibold mb-5">
            THE EVERYDAY EDIT · CURATED GOODS
          </p>

          <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#252722] leading-tight">
            Good things.
          </h1>

          <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#82917D] mt-5 leading-tight">
            Better finds.
          </h2>

          <p className="text-gray-500 text-sm md:text-base mt-6">
            Discover useful things, considered details, and little
            upgrades for everyday living.
          </p>

          <a
            href="#collection"
            className="inline-flex items-center gap-3 mt-6 text-sm font-semibold text-[#252722] hover:text-[#82917D] transition"
          >
            Explore the collection
            <span className="text-xl">↘</span>
          </a>
        </div>

        {/* Right Image */}
        <div className="w-full">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
            alt="Minimal home decor"
            className="w-full h-300px md:h-300px object-cover rounded-2xl"
          />
        </div>

      </section>

    </div>
  );
}

export default Hero;
