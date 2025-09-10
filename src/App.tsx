import Header from "./elements/Header";
import Hero from "./elements/Hero";
import Services from "./elements/Services";
import Print from "./elements/Print";
import Materials from "./elements/Materials";
import Prices from "./elements/Prices";
import Footer from "./elements/Footer";

function App() {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-[url('./images/grid.jpg')] bg-repeat bg-[length:150px_150px] opacity-30 z-[-1]"></div>
      <div id="home"></div>
      <Header />
      <Hero />
      <div id="services"></div>
      <Services />
      <div id="print"></div>
      <Print />
      <div className="relative z-10  h-[4px] bg-gray-400 m-auto" />
      <Materials />
      <div
        id="prices"
        className="relative z-10  h-[4px] bg-gray-400  m-auto mb-5"
      />
      <Prices />
      <div id="contacts"></div>
      <Footer />
    </div>
  );
}

export default App;
