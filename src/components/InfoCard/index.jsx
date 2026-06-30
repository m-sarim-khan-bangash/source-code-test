export default function InfoCard({ title, description }) {
  return (
    <div
      className="
    bg-[#02101c]
    p-6
    border-l-2
    border-[#A0762D]
"
    >
      <h3
        className="
        text-white
        uppercase
        text-[25px]
        max-w-60
        font-semibold
        leading-tight
        "
      >
        {title}
      </h3>

      <p
        className="
            mt-4
            text-gray-400
            text-[10px]
            leading-5
        "
      >
        {description}
      </p>
    </div>
  );
}
