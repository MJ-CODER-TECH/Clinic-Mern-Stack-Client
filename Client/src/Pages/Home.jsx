import React from "react";
import Navbar from "../components/Navbar";
import LandingPage from "./LandingPage";
import LandingPage2 from "./LandingPage2";
import LandingPage3 from "./LandingPage3";
import LandingPage4 from "./LandingPage4";
import LandingPage5 from "./LandingPage5";
import LandingPage6 from "./LandingPage6";
import LandingPage7 from "./LandingPage7";
import LandingPage8 from "./LandingPage8";

const Home = () => {
  return (
    <div className="w-full  ">
      {/* Hero Section */}
      <section className="relative h-screen">
        <LandingPage />
        <LandingPage2/>
        <LandingPage3/>
        <LandingPage4/>
        <LandingPage5/>
        <LandingPage6/>
        <LandingPage7/>
        <LandingPage8/>

      </section>
    </div>
  );
};

export default Home;
