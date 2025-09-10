import petg from "../images/petg.jpg";
import pla from "../images/pla.jpg";

const Materials = () => {
  return (
    <div className="bg-3dback py-4 font-montserrat pb-10 pt-8">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-14 mt-2 ">
        Матеріали для FDM друку
      </h1>
      <div className="flex flex-col lg:flex-row justify-center gap-6 px-4">
        {/* PLA Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center w-full lg:w-1/3">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 border-b-2 py-1 px-2 border-gray-300 ">
            PLA
          </h2>
          <img
            src={pla}
            alt="PLA Material"
            className="w-[400px] mb-4 rounded-lg border-4 brightness-90"
          />
          <p className="text-gray-700 font-semibold">
            Матеріал призначений для 3D друку різних виробів із підвищеною
            деталізацією, макетів, прототипів, іграшок. Температура експлуатації
            -10°C до +60°C.
          </p>
        </div>

        {/* PETG Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center w-full lg:w-1/3">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 border-b-2 py-1 px-2 border-gray-300">
            PETG
          </h2>
          <img
            src={petg}
            alt="PETG Material"
            className="w-[400px] mb-4 rounded-lg border-4 brightness-90"
          />
          <p className="text-gray-700 font-semibold">
            Для друку 3D різних виробів, що експлуатуються при високих
            температурах та потребують гарної витривалості. Температура
            експлуатації -60°C до +220°C.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Materials;
