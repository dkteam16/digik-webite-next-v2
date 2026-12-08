"use client";
import Image from "next/image";

const contactData = [
  {
    icon: "/conact1.png",
    title: "FREE WEBSITE AUDIT",
    description:
      "We'll review your existing website and tell you exactly what's costing you buyer enquiries – no obligation, no agency speak.",
  },
  {
    icon: "/conact2.png",
    title: "NEW PROJECT",
    description:
      "Website build, SEO strategy, positioning, or content – tell us what you need and we'll scope it properly.",
  },
  {
    icon: "/conact3.png",
    title: "TALK TO US",
    phone: "+91 98148-20845 ( CALL / WHATSAPP ) ",
    emailParts: ["info", "digitalkangaroos.com"] as const,
  },
];

export default function Local() {
  return (
    <div className="contact-left">
      <div className="contact-left-iner">
        {contactData.map((item, index) => (
          <div className="contact-item" key={index}>

            {/* Icon */}
            <div className="contact-icon">
              <Image
                src={item.icon}
                alt={item.title}
                width={60}
                height={60}
              />
            </div>

            {/* Content */}
            <div className="contact-content">
              <h3 className="text-[#333333]">
                {item.title}
              </h3>

              {item.description && (
                <p className="text-[#333333]">
                  {item.description}
                </p>
              )}

              {item.phone && (
                <div> 
                  <a 
                  className="contact-phone text-[#333333]"
                >
                  {item.phone} 
                </a> </div> 
              )}
             
              {item.emailParts && (
                <a
                  href="#email"
                  onClick={(e) => {
                    e.preventDefault();
                    const addr = item.emailParts.join(String.fromCharCode(64));
                    window.location.href = `mailto:${addr}`;
                  }}
                  className="contact-email text-[#333333]"
                >
                  {`${item.emailParts[0]}[at]${item.emailParts[1].replace(".", "[dot]")}`}
                </a>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>  
  );
}