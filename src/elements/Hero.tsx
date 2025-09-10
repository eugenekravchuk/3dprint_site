import hero from "../images/hero.jpg";

const Hero = () => {
  return (
    <div className="relative h-[609px] flex flex-col md:flex-row items-center justify-center text-white border-blue-700 border-b-[5px] border-t-[5px]">
      <div className="absolute inset-0 flex ">
        <img
          src={hero}
          alt=""
          className="w-full h-[600px] object-cover brightness-50"
        />
      </div>

      <div className="relative z-10 max-w-6xl text-center md:text-left px-6 md:px-12 py-12 md:py-40">
        <div className="max-w-xl m-auto">
          <h1 className="text-4xl md:text-6xl font-bold font-montserrat mb-10 text-center">
            Професійний 3D друк
          </h1>
        </div>
        <p className="text-lg md:text-2xl font-montserrat leading-relaxed text-center">
          Можливості 3D-друку з кожним роком набирають все більшого оберту.
          Технології 3D-принтера показали свої практичні переваги в різних
          сферах життя і навіть побували в Космосі. Станьте і Ви частиною
          майбутнього!
        </p>
      </div>
    </div>
  );
};

export default Hero;
