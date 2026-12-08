"use client";
import React, { useState } from 'react';
import Image from "next/image";

// ✅ Ab 'id' likhne ki zaroorat nahi — jitna chaho copy-paste karo,
// error kabhi nahi aayega kyunki key automatically index se banegi.
const missionVisionData = [ 
  {  
    subtitle: " ",
    title: "Technical Expertise",
    description: "Our experience in web development, software engineering, API integrations, and application development enables us to build automation solutions that work with your existing technology ecosystem."
  },
  {
    subtitle: " ",
    title: "Business-Focused Automation",
    description: "We don’t automate processes just for the sake of using AI. We first understand your business operations, identify inefficiencies, and recommend automation opportunities that deliver practical value."
  },
  {
    subtitle: " ",
    title: "Custom-Built Solutions",
    description: "Every business has different workflows and operational requirements. We develop tailored automation solutions rather than forcing your processes into generic, off-the-shelf tools."
  },
  {
    subtitle: " ",
    title: "Seamless System Integrations",
    description: "From CRM and ERP platforms to websites, e-commerce stores, databases, and third-party applications, we connect your existing systems to create more efficient workflows."
  }   ,
  {
    subtitle: " ",
    title: "Scalable & Flexible Architecture",
    description: "Our automation solutions are designed to evolve with your business. You can start with individual workflows and gradually expand automation across multiple departments and business functions."
  }   ,
  {
    subtitle: " ",
    title: "Human-in-the-Loop Control",
    description: "Not every business decision should be automated. We build workflows with approval mechanisms, escalation rules, and human oversight wherever accuracy, compliance, or business judgement is important."
  }     
];

export default function beleive() {
  // ✅ Ab activeCardId number-id ke bajaye index track karega
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(0);

  const toggleCard = (index: number) => {
    setActiveCardIndex(activeCardIndex === index ? null : index);
  };

  return (
    <section className="scopy-one-agency">
       <div className='mv-section-iner'> 
          <div className='mv-section-tops'>
                  <Image
                                        src="/iso.png"
                                        alt="logo"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        className="w-full h-auto iso"
                                        priority
                                      />
                <h2>Why Choose <span>Digital Kangaroos for AI Automation</span>?</h2>
                <p className='ssad'>At Digital Kangaroos, we design and implement AI-powered automation solutions tailored to your business requirements. Whether you want to automate a single process or connect multiple departments through intelligent workflows, our team can help you identify opportunities and build the right solution.</p>

          </div>

          <div className="mv-container">
            
            {missionVisionData.map((item, index) => {
              const isActive = activeCardIndex === index;

              return (
                <div 
                  key={index}
                  className={`mv-card ${isActive ? 'mv-card-active' : ''}`}
                  onClick={() => toggleCard(index)}
                >
                  <div className="mv-card-header">
                    <h3 className="mv-main-title">
                    {item.title}
                  </h3>
                    <span className="mv-plus-icon">{isActive ? '−' : '+'}</span>
                  </div>

                 

                  {/* 🔄 Accordion Drawer Box Logic */}
                  <div className="mv-card-drawer">
                    <div className="mv-drawer-inner">
                      <p className="mv-description-text">
                        {item.description}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}

          </div>
      </div>
    </section>
  );
}