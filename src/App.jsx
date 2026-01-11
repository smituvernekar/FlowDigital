import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Hero2 from "./Components/Hero2";
import Hero3 from "./Components/Hero3";
import Hero4 from "./Components/Hero4";
import Curr from "./Components/Curr";
import Reviews from "./Components/Reviews";
import Form from "./Components/Form";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Sections */}
      <Hero />
      <Hero2 />
      <Hero3 />
      <Hero4 />

      {/* Business Sections */}
      
      <Curr/>
     
      <Reviews />

      {/* Contact */}
      <Form />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
