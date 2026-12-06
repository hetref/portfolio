"use client";

import {
  Header,
  ScrollIndicatior,
  WorkExperience,
  MyProjects,
  ContactMe,
  IKnow,
  Footer,
} from "@/components/index.js";
import "@/assets/scss/common.scss";
import LenisScroll from "@/lib/LenisScroll.js";
import { ScrollBasedText } from "@/components/private/ScrollBasedText";
import MaskedAbout from "@/components/MaskedAbout";
import NavigationBar from "@/components/Navbar";
import ScrollComputerStage from "@/components/ScrollComputerStage";

export default function Home() {
  return (
    <>
      <NavigationBar />
      <LenisScroll />
      <ScrollIndicatior />
      <ScrollComputerStage />
      <div className="overflow-x-hidden">
        <Header />
        <MaskedAbout />
        <div className="relative z-30">
          <IKnow />
          <ScrollBasedText />
          <WorkExperience />
          <MyProjects />
          <ContactMe />
          <Footer />
        </div>
      </div>
    </>
  );
}
