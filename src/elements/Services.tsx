import bambu from "../images/bambu.webp";
import { Link } from "react-scroll";

const Services = () => {
  return (
    <div className="py-8 px-6 md:px-12 flex items-center justify-center font-montserrat">
      <div className="max-w-7xl w-full">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12 mt-5">
          Наші послуги
        </h1>

        <div className="flex flex-col md:flex-row rounded-lg shadow-2xl overflow-hidden bg-white mb-10">
          {/* Image Section */}
          <div className="w-full lg:w-1/2">
            <img
              src={bambu}
              alt="Service Image"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text Section */}
          <div className="w-full lg:w-1/2 p-8 md:p-16">
            <div className="text-left font-montserrat text-[18px] sm:text-[20px] md:text-[22px]">
              <p className="text-2xl font-semibold mb-6 text-gray-800">
                Ми виготовляємо:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-3 mb-6">
                <li>Кріплення дронів, кріплення для антени для дронів</li>
                <li>
                  Деталі для машин, а саме корпуси, кріплення, ковпаки, тощо.
                </li>
                <li>Декоративні деталі, елементи декору.</li>
                <li>Прототипи деталей</li>
                <li>Серійне виробництво деталей (Оптова ціна від 0.5 кг)</li>
                <li>Запчастини для побутової техніки</li>
                <li>Багато іншого</li>
              </ul>
              <p className="text-xl font-montserrat text-gray-700 mb-6 text-[18px] sm:text-[20px] md:text-[22px]">
                <span className="text-2xl font-semibold mb-6 text-gray-800">
                  Ціна:
                </span>{" "}
                від 3-х грн/грам
              </p>
            </div>

            {/* Button */}
            <Link to="print" smooth={true} duration={500} className="">
              <a
                href=""
                className="inline-block bg-3dblue text-white font-montserrat font-semibold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-blue-600 transition duration-300 ease-in-out"
              >
                Докладніше
              </a>
            </Link>
            <div className=""></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
