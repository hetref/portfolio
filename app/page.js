"use client";

import dynamic from "next/dynamic";
import Header from "@/components/Header";
import ScrollIndicatior from "@/components/ScrollIndicatior";
import IKnow from "@/components/IKnow";
import "@/assets/scss/common.scss";
import LenisScroll from "@/lib/LenisScroll.js";
import { ScrollBasedText } from "@/components/private/ScrollBasedText";
import MaskedAbout from "@/components/MaskedAbout";
import NavigationBar from "@/components/Navbar";

const WorkExperience = dynamic(() => import("@/components/WorkExperience"), {
  ssr: true,
});
const MyProjects = dynamic(() => import("@/components/MyProjects"), {
  ssr: true,
});
const ContactMe = dynamic(() => import("@/components/ContactMe"), {
  ssr: true,
});
const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: true,
});

export default function Home() {
  return (
    <>
      <NavigationBar />
      <LenisScroll />
      <ScrollIndicatior />
      <div className="overflow-x-hidden">
        <Header />
        <MaskedAbout />
        <IKnow />
        <ScrollBasedText />
        <WorkExperience />
        <MyProjects />
        <ContactMe />
        <Footer />
      </div>
    </>
  );
}
