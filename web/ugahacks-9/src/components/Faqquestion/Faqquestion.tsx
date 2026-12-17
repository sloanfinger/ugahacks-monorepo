// Faqquestion.tsx
import React from "react";
import styles from "@/styles/Faqquestion.module.css";

interface FaqQuestionProps {
  faq: {
    question: string;
    answer: string;
    open: boolean;
  };
  index: number;
  toggleFAQ: (index: number) => void;
}

const FaqQuestion: React.FC<FaqQuestionProps> = ({ faq, index, toggleFAQ }) => {
  return (
    <div className={`faq ${faq.open ? "open" : ""}`}>
      <button type="button" className={styles.faq_question} aria-expanded={faq.open}
        aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`} onClick={() => toggleFAQ(index)}>
        <p>{faq.question}</p><span className={styles.dropdown} aria-hidden="true"><span className={faq.open ? styles.x1 : styles.dropdown1}></span><span className={faq.open ? styles.x2 : styles.dropdown2}></span></span>
      </button>
      <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} className={styles.faq_answer} hidden={!faq.open}><p>{faq.answer}</p></div>
    </div>
  );
};

export default FaqQuestion;
