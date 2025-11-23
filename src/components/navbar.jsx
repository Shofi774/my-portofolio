import { useState, useEffect } from "react";
export default function Navbar() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="Navbar py-7 flex items-center justify-between">
      <div className="flex flex-wrap items-center gap-10 px-6 py-4">
        <h2 className="text-[22px] font-bold">PORTOFOLIO</h2>
      </div>
      <ul className="flex flex-wrap gap-6 text-[21px] font-medium">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About Me</a>
        </li>
        <li>
          <a href="#">Services</a>
        </li>
        <li>
          <a href="#">Projects</a>
        </li>
        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
      <button href="#" className="bg-[#FC6283FF] text-white px-4 py-2 rounded">
        Download CV
      </button>
    </div>
  );
}
