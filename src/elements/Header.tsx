import { useState } from "react";
import logo from "../images/logo.png";
import { Link } from "react-scroll";
import Popup from "./Popup";

const Header = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between p-4 relative">
      {/* Burger Menu */}
      <div
        className="lg:hidden absolute top-4 right-4 z-50 mt-4"
        onClick={toggleMenu}
      >
        {!isMenuOpen ? (
          <>
            <div className="w-8 h-0.5 bg-black mb-1"></div>
            <div className="w-8 h-0.5 bg-black mb-1"></div>
            <div className="w-8 h-0.5 bg-black"></div>
          </>
        ) : (
          <>
            <div className="w-8 h-0.5 bg-black rotate-45"></div>
            <div className="w-8 h-0.5 bg-black -rotate-45 mt-[-2px]"></div>
          </>
        )}
      </div>

      {/* Logo */}
      <div className="flex items-center justify-center w-full lg:w-auto mt-[50px] mb-[10px] lg:mt-0 lg:mb-0">
        <Link to="home" smooth={true} duration={500} className="cursor-pointer">
          <img
            src={logo}
            alt="Logo"
            className="w-[300px] lg:ml-4 object-contain"
          />
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex flex-col lg:flex-row items-center mt-4 lg:mt-0">
        <Link
          to="services"
          smooth={true}
          duration={500}
          className="inline-block bg-gray-400 text-white font-montserrat font-semibold lg:text-sm px-4 py-3 rounded-full shadow-lg hover:bg-gray-500 transition duration-300 ease-in-out ml-4 xl:ml-10 cursor-pointer mb-3 lg:mb-0"
        >
          Послуги
        </Link>

        <Link
          to="prices"
          smooth={true}
          duration={500}
          className="inline-block bg-gray-400 text-white font-montserrat font-semibold lg:text-sm  px-4 py-3 rounded-full shadow-lg hover:bg-gray-500 transition duration-300 ease-in-out ml-2 xl:ml-5 cursor-pointer mb-3 lg:mb-0"
        >
          Ціни
        </Link>

        <Link
          to="contacts"
          smooth={true}
          duration={500}
          className="inline-block bg-gray-400 text-white font-montserrat font-semibold lg:text-sm  px-4 py-3 rounded-full shadow-lg hover:bg-gray-500 transition duration-300 ease-in-out ml-2 xl:ml-5 cursor-pointer mb-3 lg:mb-0"
        >
          Контакти
        </Link>
      </div>

      {/* Phone Numbers and Order Button */}
      <div className="flex flex-col lg:flex-row items-center justify-between w-full lg:w-auto mt-4 lg:mt-0">
        <button
          onClick={togglePopup}
          className="inline-block bg-3dblue text-white font-montserrat font-semibold text-sm px-6 py-3 rounded-full shadow-lg hover:bg-blue-600 transition duration-300 ease-in-out h-min mb-4 ml-2 lg:mb-0 lg:mr-4 cursor-pointer"
        >
          Замовити консультацію або друк
        </button>

        {isPopupOpen && <Popup togglePopup={togglePopup} />}

        <div className="text-center lg:text-right w-full lg:w-auto">
          <p className="text-gray-700 font-semibold text-lg lg:text-xl">
            (050)-527-38-27
          </p>
          <p className="text-gray-700 font-semibold text-lg lg:text-xl">
            (096)-130-92-70
          </p>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden flex flex-col items-center mt-4 w-full">
          <Link
            to="services"
            smooth={true}
            duration={500}
            className="bg-gray-400 text-white font-montserrat font-semibold text-md py-3 w-full text-center shadow-lg hover:bg-gray-500 transition duration-300 ease-in-out mb-3"
          >
            Послуги
          </Link>

          <Link
            to="prices"
            smooth={true}
            duration={500}
            className="bg-gray-400 text-white font-montserrat font-semibold text-md py-3 w-full text-center shadow-lg hover:bg-gray-500 transition duration-300 ease-in-out mb-3"
          >
            Ціни
          </Link>

          <Link
            to="contacts"
            smooth={true}
            duration={500}
            className="bg-gray-400 text-white font-montserrat font-semibold text-md py-3 w-full text-center shadow-lg hover:bg-gray-500 transition duration-300 ease-in-out mb-3"
          >
            Контакти
          </Link>
        </div>
      )}
    </div>
  );
};

export default Header;
