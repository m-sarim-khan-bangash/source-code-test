export default function StatCard({ number, label }) {
  return (
    <div
      className="
bg-[#02101c]
border
border-[#091d2b]
py-5
text-center
"
    >
      <h2
        className="
text-[#F5E506]
text-[20px]
font-bold
"
      >
        {number}
      </h2>

      <p
        className="
text-gray-400
text-[9px]
mt-2
uppercase
"
      >
        {label}
      </p>
    </div>
  );
}
