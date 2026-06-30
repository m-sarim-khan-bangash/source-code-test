import InfoCard from "../InfoCard";
import StatCard from "../StatCard";
import FeatureCard from "../FeatureCard";

export default function SecurityBuildSection({ stats, features }) {
  return (
    <section
      className="bg-[#020b13] py-20"
      data-aos="fade-up"
      data-aos-duration="900"
    >
      <div
        className="
        max-w-280
        mx-auto
        px-5
        grid
        md:grid-cols-2
        gap-12
        items-start
        "
      >
        <div data-aos="fade-right" data-aos-duration="1000">
          <InfoCard
            title="OUR COMMAND CENTER NEVER SLEEPS"
            description="
            Every shift, every site, every officer is monitored in real-time
            from our central operations hub. Incidents are documented,
            escalated, and resolved.
            "
          />

          <div className="grid grid-cols-2">
            {stats &&
              stats?.map((item, index) => (
                <div
                  key={index}
                  data-aos="zoom-in"
                  data-aos-delay={index * 150}
                >
                  <StatCard {...item} />
                </div>
              ))}
          </div>
        </div>

        <div data-aos="fade-left" data-aos-duration="1000">
          <h2
            className="
            text-white
            uppercase
            font-bold
            text-[30px]
            leading-tight
            "
          >
            Security You Can
            <br />
            Build A Business On
          </h2>

          <p
            className="
            text-gray-400
            text-[10px]
            mt-4
            mb-8
            "
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Every officer is background-checked, trained to SIA standards, and
            operates under strict SOPs.
          </p>

          <div className="space-y-6">
            {features && features?.map((item, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 150}>
                <FeatureCard {...item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
