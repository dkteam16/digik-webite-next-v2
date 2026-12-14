import type { Metadata } from "next";
import AIhero from "@/app/ai-automations/hero-section";
import AIsection from "@/app/ai-automations/aiautomationsolutions";
import Normal from "@/app/ai-automations/normal-text";
import Automation from "@/app/ai-automations/automation";
import Allinonemarque from "@/app/industrial-website-desgin/allinonemarque"
import Image from "next/image";
import CommonCTA from "../common-components/last-industries";
import Modalbanner from "../common-components/modal-open-ban";

export const metadata: Metadata = {
  title: {
    absolute: " ",
  },
  description: "",
};

export default function AiAutomations() {
  return (
    <div className="ai-automations">
      <AIhero />
      <Allinonemarque />
      <AIsection />
      <Automation />
      <Normal />  
     <Modalbanner />
      <div className="b2b-branding-inere allindus-btn">
                   <Image
                       src="/google.png"
                       alt="logo"
                       width={0}
                       height={0}
                       sizes="100vw"
                       className="w-full h-auto iso"
                       priority
                     />
                          <CommonCTA
                      title="Let’s Automate Your Business"
                      description="Ready to reduce repetitive work and make your business operations more efficient?
Talk to our team about your automation requirements. We’ll help you identify the right opportunities and build a solution that works for your business."
                      buttonText="Have a project? Let’s talk."
                      buttonLink="/contact-us" 
                      buttonTextSecond=" "
                      buttonLinkSecond=" "
                      footerText=" "
                      />
               </div> 
    </div>   
  );
}