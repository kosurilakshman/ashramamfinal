import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import "../whyChooseFaq/whyChooseFaq.css";

const faqs = [
  {
    question: "What is the primary purpose of Sri Ramakrishna Shanthi ashramam?",
    answer: "Sri Ramakrishna Shanthi ashramam builds temples and gives free food and shelter to people in need. Your kind donations help us continue our good and spiritual work.",
  },
  {
    question: "How are donations used by the ashramam?",
    answer: "Funds are used for spiritual activities, annadanam, temple upkeep, and projects like the Sri Rama Krishna Pushkara Ghat.",
  },
  {
    question: "How can I contribute to the ashramam?",
    answer: "You can contribute to the ashramam by visiting our website's donations page, which includes bank account details and QR code scans for easy and secure donations.",
  },
  {
    question: "How can I stay updated on ashramam activities and how my donations are used?",
    answer: "You can stay updated on ashramam activities and how your donations are used by visiting our website. We share all event updates and donation usage details there.",
  },
];


export default function WhyChooseFaq() {
  const [openIndex, setOpenIndex] = useState(null);
  const location = useLocation();

  // Scroll to FAQ on initial load if URL contains #faqs
  useEffect(() => {
    if (location.hash === "#faqs") {
      setTimeout(() => {
        const el = document.getElementById("faqs");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100); // slight delay ensures DOM is rendered
    }
  }, [location]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="whychoose-faq-container" id="faqs">
      <div className="whychoosefaq_container">
        <h2>Frequently Asked Questions</h2>
        <h4 className="whychoosefaq">About the Trust & Donations</h4>
      </div>
      {faqs.map((faq, index) => (
        <div key={index} className={`whychoose-faq-box ${openIndex === index ? "open" : ""}`}>
          <button className="whychoose-faq-question" onClick={() => toggleFAQ(index)}>
            <span>{faq.question}</span>
            {openIndex === index ? <MdOutlineKeyboardArrowUp className="whychoose-faq-icon" /> : <IoIosArrowDown className="whychoose-faq-icon" />}
          </button>
          {openIndex === index && <div className="whychoose-faq-answer">{faq.answer}</div>}
        </div>
      ))}
    </div>
  );
}
