import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import ServiceCard from "./components/ServiceCard";

function App() {
  return (
    <div>
      {/* Hero Section */}
      <div className="flex justify-between px-20 py-20 gap-14">
        {/* Section Text */}
        <div>
          <p className="text-[18px] font-semibold">Hi i am</p>
          <p className="text-[23px] font-semibold text-pink-800">
            Shofiyah Putri Ramadhani
          </p>
          <div className="flex flex-col gap-3">
            <p className="text-[80px] leading-20 font-bold">WEB</p>
            <p className="text-[80px] leading-20 font-bold pl-20">DEVELOPER</p>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Obcaecati sunt ea consectetur facere praesentium assumenda ullam
              fuga exercitationem itaque harum provident aliquid dolorem, ab
              ipsa at ducimus! Aliquid, minima quas.
            </p>
            <a
              href="https://wa.me/6283133322040?!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit h-fit text-[21px] text-base font-normal px-4 py-2 bg-[#FC6283FF] inline-block rounded-lg"
            >
              {" "}
              Hire Me
            </a>
          </div>
        </div>
        {/* Section Image */}
        <div className="w-[1000px]">
          <img
            src="/assets/hero-img.png"
            alt="Hero Image"
            className="w-[400px]"
          />
          <div className="flex justify-center gap-2 py-4">
            <FontAwesomeIcon icon={faFacebook} className="text-2xl" />
            <a
              href="https://www.instagram.com/fiya_xy23?igsh=ZnllejBjbzBmcDZt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
            </a>
            <FontAwesomeIcon icon={faTwitter} className="text-2xl" />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div>
        <div className="flex justify-between items-center  px-10 py-4">
          <img
            src="/assets/profil-img.png"
            alt="Hero Image"
            className="w-[400px] h-[389px]"
          />
          <div className="flex flex-col  px-20 py-20 gap-4">
            <p className="text-[65px] leading-20 font-semibold">About Me</p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Accusantium amet fugit nulla. Quae voluptatem soluta at hic
              pariatur, nam impedit ducimus tempore sapiente ipsam repellat
              ullam, in, numquam cumque fuga.
            </p>
            <div>
              <div className="flex flex-col gap-2">
                <p>UX</p>
                <div className="bg-[#EDECEC] h-3 w-full rounded-md">
                  <div className="bg-[#FC6283FF] h-3 w-[50%] rounded-md relative">
                    <div className="border-2 border-[#FC6283FF] absolute bg-white w-8 h-8 right-0 -bottom-2.5 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p>Web Developer</p>
                <div className="bg-[#EDECEC] h-3 w-full rounded-md">
                  <div className="bg-[#FC6283FF] h-3 w-[80%] rounded-md relative">
                    <div className="border-2 border-[#FC6283FF] absolute bg-white w-8 h-8 right-0 -bottom-2.5 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p>Mobile Developer</p>
                <div className="bg-[#EDECEC] h-3 w-full rounded-md">
                  <div className="bg-[#FC6283FF] h-3 w-[30%] rounded-md relative">
                    <div className="border-2 border-[#FC6283FF] absolute bg-white w-8 h-8 right-0 -bottom-2.5 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* services section */}
      <div className="flex items-center flex-col px-20 py-20 ">
        <p className="text-[65px] leading-30 font-semibold">Services</p>
        <p className="text-center mt-3 text-[14px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, nihil
          nemo autem corrupti id unde dolorem odio debitis earum, culpa
          provident, libero assumenda. Adipisci laboriosam atque sit modi maxime
          pariatur! Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Quidem, quos beatae voluptates magnam atque neque itaque debitis, eius
          quis voluptatibus voluptatum cum praesentium repudiandae! Ipsam harum
          impedit labore? Temporibus, incidunt.
        </p>
      </div>
      <div className="flex gap-[30px] px-30">
        <div className="p-6 rounded-lg w-[330px] h-[346px] bg-[#F8F8F8]">
          {/* Icon */}
          <img
            src="/assets/ux-img.png"
            alt="UX Icon"
            className="w-[70px] h-[70px] top-296px left-18px border-0.5px rounded-3xl"
          />

          {/* Title */}
          <p className="text-xl font-semibold mb-2">UX</p>

          {/* Description */}
          <p className="text-[14px] leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis quis
            nisi distinctio dolorum iure voluptates excepturi deleniti iste
            cumque, repellat a accusamus officia culpa unde quia temporibus?
            Accusamus, possimus facere!
          </p>
        </div>
        <div className="p-6 rounded-lg w-[330px] h-[346px] bg-[#F8F8F8]">
          {/* Icon */}
          <img
            src="/assets/webdeveloper-img.png"
            alt="Web Developer Icon"
            className="w-[70px] h-[70px] top-296px left-18px border-0.5px rounded-3xl"
          />

          {/* Title */}
          <p className="text-xl font-semibold mb-2">Web Developer</p>

          {/* Description */}
          <p className="text-[14px] leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis quis
            nisi distinctio dolorum iure voluptates excepturi deleniti iste
            cumque, repellat a accusamus officia culpa unde quia temporibus?
            Accusamus, possimus facere!
          </p>
        </div>
        <ServiceCard
          title="Mobile Developer"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis quis
            nisi distinctio dolorum iure voluptates excepturi deleniti iste
            cumque, repellat a accusamus officia culpa unde quia temporibus?
            Accusamus, possimus facere!"
          image="/assets/mobiledeveloper-img.png"
        />
      </div>
      {/* My Project Section */}
      <div className="flex items-center flex-col px-20 py-20">
        <p className="text-[65px] leading-20 font-semibold">My Project</p>
        <p className="text-center mt-3 text-[14px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque
          sit sapiente enim porro harum ad accusamus! Officiis quisquam a,
          expedita, ipsum dolorum rem tempora sunt maiores, optio aliquid alias
          iure?
        </p>
      </div>
      <div className="flex gap-10 px-20 py-2">
        {/* CARD 1 */}
        <div className="w-[330px]">
          <div className="rounded-lg overflow-hidden bg-[#FFF5EE] p-3">
            <img
              src="/assets/proyek/proyek3.webp"
              alt="Project 1"
              className="rounded-lg"
            />
          </div>
          <p className="text-pink-800 mt-3 text-sm font-medium">Web Design</p>
          <p className="text-[18px] font-semibold mt-1">
            AirCalling Landing Page Design
          </p>
        </div>

        {/* CARD 2 */}
        <div className="w-[330px]">
          <div className="rounded-lg overflow-hidden bg-[#FFF5EE] p-3">
            <img
              src="/assets/proyek/proyek2.webp"
              alt="Project 2"
              className="rounded-lg"
            />
          </div>
          <p className="text-pink-800 mt-3 text-sm font-medium">Web Design</p>
          <p className="text-[18px] font-semibold mt-1">
            Business Landing Page Design
          </p>
        </div>

        {/* CARD 3 */}
        <div className="w-[330px]">
          <div className="rounded-lg overflow-hidden bg-[#FFF5EE] p-3">
            <img
              src="/assets/proyek/proyek1.webp"
              alt="Project 3"
              className="rounded-lg"
            />
          </div>
          <p className="text-pink-800 mt-3 text-sm font-medium">Web Design</p>
          <p className="text-[18px] font-semibold mt-1">Ecom Web Page Design</p>
        </div>
      </div>
      {/* lets disign together Section */}
      <div className="flex items-center flex-col px-20 py-20">
        <p className="text-[50px] leading-20 font-semibold">
          lets Disign Together
        </p>
        <p className="text-center mt-3 text-[14px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque
          sit sapiente enim porro harum ad accusamus! Officiis quisquam a,
          expedita, ipsum dolorum rem tempora sunt maiores, optio aliquid alias
          iure?
        </p>
      </div>
      <div className="w-full flex justify-center gap-3 px-20 py-5">
        {/* Input Email */}
        <input
          type="email"
          placeholder="Enter Your Email"
          className="w-[400px] h-[55px] px-4 border border-gray-300 rounded-xl focus:outline-none focus:border-pink-800"
        />

        {/* Button */}
        <button className="bg-[#FC6283FF] text-white h-[55px] px-8 rounded-xl font-semibold hover:bg-[#FC6283FF] transition">
          Contact Me
        </button>
      </div>
      <div className="px-4">
        <footer className="text-center bg-gray-200 w-auto left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <p className="text-3xl font-bold px-0 py-20">Portofolio</p>
          {/* Menu Navigation */}
          <ul className="text-center flex justify-center gap-8 text-[15px] text-gray-700 font-medium">
            <li className="cursor-pointer hover:text-black">Home</li>
            <li className="cursor-pointer hover:text-black">About Me</li>
            <li className="cursor-pointer hover:text-black">Services</li>
            <li className="cursor-pointer hover:text-black">Projects</li>
            <li className="cursor-pointer hover:text-black">Contact</li>
          </ul>

          {/* Social Icons */}
          <div className="flex justify-center gap-2 py-4">
            <FontAwesomeIcon icon={faFacebook} className="text-2xl" />
            <a
              href="https://www.instagram.com/fiya_xy23?igsh=ZnllejBjbzBmcDZt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
            </a>
            <FontAwesomeIcon icon={faTwitter} className="text-2xl" />
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
