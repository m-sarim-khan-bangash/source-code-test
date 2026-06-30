import { FiShield } from "react-icons/fi";

export default function SecurityCard({ icon, number, title, description }) {
  const Icon = icon;

  return (
    <div
      className="
      group
      bg-[#02101c]
      border-b border-[#A0762D]
      p-5
      mr-0.75
      min-h-42.5
      transition
      duration-300
      hover:bg-[#071b2b]
      "
    >
      {/* Icon */}
      <div
        className="
        w-8 h-8
        border border-[#A0762D]
        flex items-center justify-center
        mb-4
        text-[#F5E506]
        "
      >
        {Icon ? <Icon size={17} /> : <FiShield />}
      </div>

      <span
        className="
        text-[8px]
        text-[#F5E506]
        "
      >
        {number}
      </span>

      <h3
        className="
        mt-3
        text-white
        text-[13px]
        font-semibold
        uppercase
        "
      >
        {title}
      </h3>

      <p
        className="
        mt-3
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
