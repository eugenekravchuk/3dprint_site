const Prices = () => {
  return (
    <div className="py-8 pb-20">
      <h1 className="text-center text-4xl font-bold mb-12 text-gray-800 ">
        Ціни на 3D друк
      </h1>
      <div className="overflow-x-auto px-4">
        <table className="w-full max-w-4xl mx-auto bg-white border border-gray-300 text-center text-gray-700 shadow-lg rounded-lg">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="border border-gray-300 px-6 py-4 text-xl font-medium">
                Висота шару/Матеріал
              </th>
              <th className="border border-gray-300 px-6 py-4 text-xl font-medium">
                Пластик PLA
              </th>
              <th className="border border-gray-300 px-6 py-4 text-xl font-medium">
                Пластик PETG
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-gray-100">
              <td className="border border-gray-300 px-6 py-4 text-lg font-semibold">
                Висока якість 100 мікрон
              </td>
              <td className="border border-gray-300 px-6 py-4 text-lg">
                4.0 грн/грам
              </td>
              <td className="border border-gray-300 px-6 py-4 text-lg">
                4.0 грн/грам
              </td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="border border-gray-300 px-6 py-4 text-lg font-semibold">
                Оптимальна якість 200 мікрон
              </td>
              <td className="border border-gray-300 px-6 py-4 text-lg">
                3.5 грн/грам
              </td>
              <td className="border border-gray-300 px-6 py-4 text-lg">
                3.5 грн/грам
              </td>
            </tr>
            <tr className="hover:bg-gray-100">
              <td className="border border-gray-300 px-6 py-4 text-lg font-semibold">
                Стандартна якість 300 мікрон
              </td>
              <td className="border border-gray-300 px-6 py-4 text-lg">
                3.0 грн/грам
              </td>
              <td className="border border-gray-300 px-6 py-4 text-lg">
                3.0 грн/грам
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Prices;
