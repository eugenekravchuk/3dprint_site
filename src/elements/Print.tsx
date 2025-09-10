import { useState } from "react";
import print1 from "../images/print1.png";
import print2 from "../images/print2.png";
import print3 from "../images/print3.png";
import Popup from "./Popup";

const Print = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <div className="pb-10">
      {isPopupOpen && <Popup togglePopup={togglePopup} />}
      <div className="bg-3dblue py-12">
        <h1 className="text-center text-white text-4xl font-bold font-delagoth ">
          3D друк (FDM)
        </h1>
      </div>

      <div className="mx-4 xl:mx-40 mt-8 flex flex-col lg:flex-row bg-white p-6 md:p-10 items-center gap-8 rounded-xl shadow-2xl">
        {/* Image section */}
        <div className="flex flex-col gap-4 items-center w-full lg:w-[1300px] py-12 ">
          <img
            src={print1}
            alt="FDM Print Example 1"
            className="w-full md:w-[410px] lg:w-[410px] z-1"
          />
          <img
            src={print2}
            alt="FDM Print Example 2"
            className="w-full md:w-[410px] lg:w-[410px] z-2 mt-[-50px]"
          />
          <img
            src={print3}
            alt="FDM Print Example 3"
            className="w-full md:w-[410px] lg:w-[410px] z-3 mt-[-50px]"
          />
        </div>

        {/* Text content section */}
        <div className="rounded-lg font-montserrat text-[16px] md:text-[18px] border-gray-400 border-4 p-6 md:p-10">
          <h2 className="text-3dblue text-4xl md:text-5xl font-bold mb-6 md:mb-8">
            3D друк (FDM)
          </h2>
          <p className="mb-6">
            <span className="font-bold">3D друк FDM</span> – це технологія
            створення тривимірних об'єктів шляхом пошарового наплавлення
            матеріалу. Уяви собі, що ти будуєш піщаний замок, але замість піску
            використовуєш розплавлений пластик.
          </p>
          <h3 className="text-2xl font-extrabold text-gray-800 mb-4 underline">
            <span className="font-bold">Чому це круто?</span>
          </h3>
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>
              <span className="font-bold">Швидко і просто.</span> Виготовлення
              прототипів і невеликих партій виробів стало доступним і швидким.
            </li>
            <li>
              <span className="font-bold">Індивідуальність.</span> Можеш
              створити будь-яку форму, яка тобі заманеться.
            </li>
            <li>
              <span className="font-bold">Економія матеріалу.</span>{" "}
              Використовується тільки необхідна кількість пластику.
            </li>
            <li>
              <span className="font-bold">Широкі можливості.</span> Від іграшок
              до деталей для машин – все можна надрукувати.
            </li>
          </ul>
          <h3 className="text-2xl font-extrabold text-gray-800 mb-4 underline">
            <span className="font-bold">Застосування</span>
          </h3>
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>
              <span className="font-bold">Прототипування:</span> Швидке
              створення моделей для тестування.
            </li>
            <li>
              <span className="font-bold">Виробництво:</span> Серійне
              виробництво невеликих партій індивідуальних виробів.
            </li>
            <li>
              <span className="font-bold">Медицина:</span> Створення
              індивідуальних протезів і моделей органів.
            </li>
            <li>
              <span className="font-bold">Дизайн:</span> Створення декоративних
              об'єктів, елементів декору. Друк запчастин для побутової техніки,
              тощо.
            </li>
          </ul>
          <div className="text-start pt-8 md:pt-10" onClick={togglePopup}>
            <a
              href="#"
              className="bg-blue-600 text-white px-8 py-4 rounded font-semibold  hover:bg-blue-700 transition duration-200"
            >
              Замовити
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Print;
