import React from "react";
import Hero from "./Hero";
import Award from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";
import OpenAcc from "../OpenAccount";

function Home() {
  return (
    <>
      <Hero />
      <Award />
      <Stats />
      <Pricing />
      <Education />
      <OpenAcc />
    </>
  );
}

export default Home;
