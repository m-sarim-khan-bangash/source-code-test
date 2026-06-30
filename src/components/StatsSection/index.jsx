export default function StatsSection({ stats }) {
  return (
    <section
      className="
      w-full py-6
      bg-gradient-to-r from-[#A0762D] to-[#F5E506]
      "
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div
        className="
        max-w-7xl mx-auto px-5
        grid grid-cols-2 md:grid-cols-4
        gap-8
        "
      >
        {stats?.map((item, index) => (
          <div
            key={index}
            className="text-center"
            data-aos="zoom-in"
            data-aos-delay={index * 150}
          >
            <h2
              className="
              text-white
              text-[38px]
              md:text-[45px]
              font-extrabold
              leading-none
              "
            >
              {item?.number}
            </h2>

            <p
              className="
              mt-3
              text-white
              text-[12px]
              font-medium
              tracking-wide
              "
            >
              {item?.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
