import { FiCheck } from "react-icons/fi";

export default function FeatureCard({ title, description }) {
  return (
    <div
      className="flex gap-4"
    >
      <div className="min-w-4 h-4 border border-[#F5E506] text-[#F5E506] flex items-center justify-center">
        <FiCheck size={10} />
      </div>

      <div>
        <h4
          className="text-white uppercase text-[11px] font-semibold"
        >
          {title}
        </h4>

        <p
          className="text-gray-400 text-[9px] leading-4 mt-2"
        >
          {description}
        </p>
      </div>
    </div>
  );
}
