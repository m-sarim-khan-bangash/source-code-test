export default function HeroSection({ heroData }) {
  return (
    <section className="relative overflow-hidden bg-[#020b13]">
      <img
        src={heroData?.images?.bg}
        className="
        absolute inset-0 w-full h-full object-cover 
        opacity-60
        "
        data-aos="fade-in"
      />

      <img
        src={heroData?.images?.vector}
        className="
        absolute right-[15%] top-30 w-130
        "
        data-aos="zoom-in"
        data-aos-delay="300"
      />

      <div className="relative z-10 max-w-280 mx-auto px-5 pt-42.5">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div data-aos="fade-right" data-aos-duration="1000">
            <h1
              className="
              uppercase text-white font-extrabold 
              leading-[0.95] text-[70px]! md:text-[55px]
              "
              style={{
                fontFamily: "var(--font-mono)",
                letterSpacing:"4px"
              }}
            >
              {heroData?.title}
              <br />
              {heroData?.highlight?.split(" ")[0]}{" "}
              <span className="text-[#F5E506]">
                {heroData?.highlight?.split(" ").slice(1).join(" ")}
              </span>
            </h1>

            <p
              className="
              mt-6 max-w-107.5 text-gray-300 
              text-[13px] leading-5
              "
              data-aos="fade-up"
              data-aos-delay="300"
            >
              {heroData?.description}
            </p>

            <div
              className="flex gap-3 mt-8"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              {heroData?.buttons?.map((btn, index) => (
                <button
                  key={index}
                  className={`
                  px-7 py-3 text-[11px] font-bold
                  transition duration-300 hover:scale-105

                  ${
                    btn?.type === "primary"
                      ? "text-black bg-gradient-to-r from-[#A0762D] to-[#F5E506]"
                      : "border border-gray-400 text-white"
                  }
                  `}
                >
                  {btn?.label}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}

          <div
            className="relative flex justify-end"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <img
              src={heroData?.images?.hero}
              className="
              relative z-10
              w-107.5 md:w-130
              "
              data-aos="zoom-in"
              data-aos-delay="400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
