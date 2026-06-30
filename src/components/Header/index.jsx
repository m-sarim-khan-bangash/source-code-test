import Button from "../Button";

export default function Header() {
  const navLinks = [
    { label: "Home", value: "#" },
    { label: "About", value: "#" },
    { label: "Services", value: "#" },
    { label: "Clients", value: "#" },
    { label: "Contact", value: "#" },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 pt-5">
      <div className="max-w-280 mx-auto px-5">
        <nav
          className="h-16 border border-[#FFF] flex items-center justify-between px-7"
          style={{ background: "#000e1c" }}
        >
          <img
            src="/images/logo.png"
            alt="logo"
            className="w-32.5 object-contain"
          />

          <div className="hidden md:flex gap-8 text-[14px] text-gray-300">
            {navLinks &&
              navLinks?.map((item, index) => (
                <a
                  key={index}
                  href={item.value}
                  className="hover:text-white transition"
                >
                  {item.label}
                </a>
              ))}
          </div>

          <Button
            label="CALL US NOW"
            customStyle={{
              background: "linear-gradient(90deg,#A0762D,#F5E506)",
            }}
          />
        </nav>
      </div>
    </header>
  );
}
