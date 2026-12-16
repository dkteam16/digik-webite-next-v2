"use client";

import Image from "next/image";
import Link from "next/link";

export default function ModalBanner() {
  return (
    <div className="modal-banner-resource">
    <section className="modal-banner-imfg">
      <div className="modal-banner-inner-sdf">
        <Image
          src="/greenearth.png"
          alt="logo"
          width={0}
          height={0}
          sizes="100vw"
          className=" modalbandewf"
          priority
        />
        <div className="modal-banner-inner-text">
          <p className="text-[#F4A31D]">
            FREE BUSINESS LEADER&apos;S GUIDE | 2027 EDITION
          </p>
          <h2>
            Is Your Business <span>Ready for What&apos;s Next?</span>
          </h2>
          <p>
            Technology is changing how businesses operate, compete and grow. But
            where should you invest, what should you automate, and which systems
            actually make a difference?
          </p>
          <p>
            Our 2027 Digital Transformation Playbook helps business leaders
            identify opportunities, understand technology choices and build a
            practical roadmap for the future.
          </p>
          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4  main-banneretntn">
            <div className="flex flex-wrap gap-4 pt-4 items-center buil-manubtn">
              <Link
                href="#"
                className="btn-group-link"
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new Event("open-modal"));
                }}
              >
                <div className="btn-main-container">
                  <div className="btn-inner-border">
                    <span className="btn-arrow-left font-bold">&gt;&gt;</span>
                    <span className="btn-text font-bold uppercase tracking-tight">
                      Get Your Free Copy
                    </span>
                    <span className="btn-arrow-right font-bold">&gt;&gt;</span>
                  </div>
                  <div className="btn-bg-fill"></div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section></div>
  );
}