import Allinone from "@/app/industrial-website-desgin/allinone"
import Allinonemarque from "@/app/industrial-website-desgin/allinonemarque"
import IndustWorldClass from "@/app/industrial-website-desgin/industworldclass"
import CopyOneAgency from "@/app/industrial-website-desgin/copy-one-agency"
import FiveStage from "@/app/industrial-website-desgin/five-stage"
import SectorDesign from "@/app/industrial-website-desgin/sector-design"
import Modalbanner from "../common-components/modal-open-ban"; 


import CommonCTA from "../common-components/last-second"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industrial Website Design Company in India",
  description:
    "Get a professional industrial website designed to showcase machinery, capabilities, certifications and products. Our B2B websites help manufacturers build buyer trust and capture RFQs.",
};

export default function Industrial() {
  return (
    <div className="indsutrial-website-design">
        <Allinone />
        <Allinonemarque />
        <IndustWorldClass />   
        <CopyOneAgency />
        <FiveStage />
        <SectorDesign /> 
        <Modalbanner />
         <CommonCTA
      title="Ready for a Website That Actually Generates RFQs?"
      description="Get a free audit of your current website. We'll show you exactly what's failing and what a proper industrial website would look like for your business."
      buttonText="Request Free Website Audit"
      buttonLink="/contact-us"
      footerText="Free · 48-Hour Delivery · No Obligation"
    />
    </div>
  );
}
