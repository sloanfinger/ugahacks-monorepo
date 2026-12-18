import React, { useState } from 'react';


interface Question {
  question: string;
  answer: string;
  coc?: boolean;
}

interface FAQProps {
  questions: Question[];
}

const FAQ: React.FC<FAQProps> = ({ questions = [] }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <div className="faq-container">
      {questions.length > 0 ? (
        questions.map((question, index) => (
          <div key={index} className="faq-item">
            <button
              type="button"
              aria-expanded={activeIndex === index}
              aria-controls={`faq-answer-${index}`}
              className={`faq-question ${activeIndex === index ? 'active' : ''}`}
              onClick={() => toggleQuestion(index)}
            >
              <span className="question-text">{question.question}</span>
              <img src="/Vector.png" className="vector" alt="" />
            </button>
            <div id={`faq-answer-${index}`} className="faq-answer" hidden={activeIndex !== index}>
                <img src="/papercutout.png" alt="" className="cutout-image sm:translate-y-10 md:translate-y-5" />
                {question.coc && (
                  <a href="https://hackp.ac/coc" className="text-pink-300 mt-2 ml-4 inline items-center animate-bounce" target="_blank" rel="noopener noreferrer">
                    <img alt="MLH Hacks Trust Badge Banner Logo" src="/2025Badges/mlh-trust-badge-2025-white.png" className="mr-2" width={75} height={75} />Code of Conduct
                  </a>
                )}
                <p>{question.answer}</p>

            </div>
          </div>
        ))
      ) : (
        <p>No questions available</p>
      )}
    </div>
  );
};
export default FAQ;
