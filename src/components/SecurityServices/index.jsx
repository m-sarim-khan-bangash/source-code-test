import SecurityCard from "../SecurityCard";

export default function SecurityServices({ services }) {
  return (
    <section
      className="
      bg-[#020b13]
      py-20
      "
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div className="max-w-280 mx-auto px-5">
        <div
          className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-end
          gap-8
          mb-12
          "
          data-aos="fade-down"
        >
          <h2
            className="
            text-white
            uppercase
            font-bold
            text-[30px]
            leading-tight
            "
          >
            Comprehensive
            <br />
            Security Solutions
          </h2>

          <p
            className="
            text-gray-400
            text-[11px]
            max-w-90
            "
            data-aos="fade-left"
            data-aos-delay="200"
          >
            From static guarding to rapid response, every service is delivered
            by vetted, trained professionals with clear protocols.
          </p>
        </div>

        <div
          className="
          grid
          grid-cols-1
          md:grid-cols-3
          "
        >
          {services?.length > 0 ? (
            services?.map((item, index) => (
              <div key={index} data-aos="zoom-in" data-aos-delay={index * 150}>
                <SecurityCard {...item} />
              </div>
            ))
          ) : (
            <h1 className="text-white">No Services Found</h1>
          )}
        </div>
      </div>
    </section>
  );
}
