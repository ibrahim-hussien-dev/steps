import React, { useState } from "react";
function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  const messages = [
    "Learn React ⚛️",
    "Apply for jobs 💼",
    "Invest your new income 🤑",
    "Enjoy your life 😎",
    "Have fun! 🎉",
  ];
  function handlePrevious() {
    if (currentStep > 1) setCurrentStep((currentStep) => currentStep - 1);
  }
  function handleNext() {
    if (currentStep < messages.length)
      setCurrentStep((currentStep) => currentStep + 1);
  }
  function handleClose() {
    setIsOpen(!isOpen);
  }
  return (
    <>
      <button className={isOpen ? "close" : "open"} onClick={handleClose}>
        {isOpen?"\u00d7":"\u002b"}
      </button>
      {isOpen && (
        <div class="steps">
          <div class="numbers">
            {messages.map((message, index) => (
              <div
                class={`step-${index + 1} ${currentStep === index + 1 ? "active" : ""}`}
              >
                {index + 1}
              </div>
            ))}
          </div>

          <p class="message">{currentStep}: {messages[currentStep - 1]}</p>

          <div class="buttons">
            <button class="previous" onClick={handlePrevious}>
              Previous
            </button>
            <button class="next" onClick={handleNext}>
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
