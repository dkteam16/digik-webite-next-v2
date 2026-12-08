import Image from "next/image";
  

const solutions = [
  {
    image: "/workflow.png",
    title: "AI Workflow Automation",
    desc: "Automate repetitive business processes and eliminate time-consuming manual tasks. We build intelligent workflows that connect your applications, trigger actions automatically, and move information between systems without unnecessary human intervention",
    points: [
      "Automated data entry and processing",
      "Multi-step business workflow automation",
      "Document and information processing",
      "Automated task assignment and notifications",
      "Cross-platform workflow integrations",
    ],
  },
  {
    image: "/chatbot.png",
    title: "AI Chatbots & Virtual Assistants",
    desc: "Improve customer engagement and provide instant assistance with intelligent AI-powered chatbots and virtual assistants. We develop conversational solutions that understand user queries, retrieve relevant information, and help customers or employees complete tasks.",
    points: [
      "Website AI chatbots",
      "WhatsApp automation and AI assistants",
      "Customer support automation",
      "AI-powered knowledge base assistants",
      "Lead qualification and enquiry handling",
    ],
  },
  {
    image: "/lead.png",
    title: "AI-Powered Lead Management & Sales Automation",
    desc: "Automate repetitive business processes and eliminate time-consuming manual tasks. We build intelligent workflows that connect your applications, trigger actions automatically, and move information between systems without unnecessary human intervention",
    points: [
      "Automated data entry and processing",
      "Multi-step business workflow automation",
      "Document and information processing",
      "Automated task assignment and notifications",
      "Cross-platform workflow integrations",
    ],
  },
  {
    image: "/crm.png",
    title: "CRM & ERP Automation",
    desc: "Connect your business systems and reduce the operational gaps between departments. We integrate AI-powered automation with CRM and ERP platforms to streamline data management, reporting, customer interactions, and internal processes.",
    points: [
      "CRM and ERP integrations",
      "Automated customer and order updates",
      "Invoice and document processing",
      "Inventory and order management workflows",
      "Automated reporting and business notifications",
    ],
  },
  {
    image: "/support.png",
    title: "AI-Powered Customer Support Automation",
    desc: "Deliver faster, more consistent customer support with AI-driven systems that handle routine enquiries, retrieve information, and assist customers throughout their journey.",
    points: [
      "Automated query resolution",
      "Ticket categorisation and routing",
      "AI-assisted support responses",
      "Customer interaction summaries",
      "Escalation of complex queries to human teams",
    ],
  },
  {
    image: "/ecommerce.png",
    title: "E-Commerce & Business Process Automation",
    desc: "Simplify e-commerce operations and business workflows with intelligent automation that connects your online store, back-office systems, and customer communication channels.",
    points: [
      "Order processing and status notifications",
      "Automated product and catalogue management",
      "Abandoned cart and customer follow-up workflows",
      "Customer segmentation and personalised communication",
      "Inventory synchronisation and reporting",
      "Shopify, WooCommerce, and third-party application integrations",
    ],
  },
  {
    image: "/agents.png",
    title: "Custom AI Agents & Intelligent Assistants",
    desc: "Go beyond traditional automation with AI agents designed to perform specific business tasks using your data, systems, and defined business rules. We develop custom AI assistants that can retrieve information, interpret requests, execute approved actions, and coordinate multi-step workflows.",
    points: [
      "Custom AI agents for business operations",
      "Internal knowledge and document assistants",
      "AI-powered research and data retrieval",
      "Multi-step task execution",
      "Integration with business applications and APIs",
    ],
  },
];

export default function AiAutomationsSolutions() {
  return (
    <section className="solutions">
      <div className="solutions__inner">
        <h2 className="solutions__title">
          Our Comprehensive AI Automation Solutions
        </h2>

        <p className="solutions__intro">
          At Digital Kangaroos, we design and implement AI-powered automation
          solutions tailored to your business requirements. Whether you want to
          automate a single process or connect multiple departments through
          intelligent workflows, our team can help you identify opportunities
          and build the right solution.
        </p>

        <hr className="solutions__divider" />

        <div className="solutions__grid">
          {solutions.map(({ image, title, desc, points }) => (
            <article className="solutions__card" key={title}>
              <span className="solutions__icon">
                <Image src={image} alt={title} width={58} height={58} />
              </span>
              <h3 className="solutions__card-title">{title}</h3>
              <p className="solutions__card-desc">{desc}</p>
              <ul className="solutions__list">
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}