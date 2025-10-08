// Quiz questions for each category
const quizData = {
  Indian_History: [
    // Question 1
    {
      question: "1. Who was the founder of the Maurya Empire?",
      options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Harshavardhana"],
      correctAnswer: 2,
      explanation: "Chandragupta Maurya (322–298 BCE) established the Maurya Empire, creating a large centralized state in northern India with the support of his adviser Chanakya."
    },
    // Question 2
    {
      question: "2. Which king embraced Buddhism after the Kalinga War?",
      options: ["Bimbisara", "Ashoka", "Ajatashatru", "Chandragupta"],
      correctAnswer: 1,
      explanation: "Emperor Ashoka embraced Buddhism after the Kalinga War (261 BCE) and propagated its teachings through edicts and missionary activity."
    },
    // Question 3
    {
      question: "3. Who authored the Arthashastra?",
      options: ["Kalidasa", "Chanakya", "Patanjali", "Panini"],
      correctAnswer: 1,
      explanation: "The Arthashastra is attributed to Chanakya (Kautilya) and provides guidance on statecraft, economics, and military strategy."
    },
    // Question 4
    {
      question: "4. The capital of the Gupta Empire was:",
      options: ["Pataliputra", "Ujjain", "Kannauj", "Mathura"],
      correctAnswer: 0,
      explanation: "Pataliputra was a major political and cultural center during the Gupta period."
    },
    // Question 5
    {
      question: "5. Which ruler is often called the 'Napoleon of India'?",
      options: ["Samudragupta", "Harshavardhana", "Pulakeshin II", "Rajendra Chola"],
      correctAnswer: 0,
      explanation: "Samudragupta (4th century CE) is celebrated for extensive military campaigns; inscriptions praise his conquests, leading to the epithet."
    },
    // Question 6
    {
      question: "6. Who is considered the last powerful ruler of the Mughal Empire?",
      options: ["Akbar", "Aurangzeb", "Shah Jahan", "Bahadur Shah Zafar"],
      correctAnswer: 1,
      explanation: "Aurangzeb (1658–1707) greatly expanded the Mughal territories and was one of the last emperors to wield extensive centralized power."
    },
    // Question 7
    {
      question: "7. Which king built the Brihadeeswarar Temple?",
      options: ["Rajendra Chola", "Rajaraja Chola", "Kulottunga I", "Narasimhavarman"],
      correctAnswer: 1,
      explanation: "Rajaraja Chola I (reigned 985–1014 CE) commissioned the Brihadeeswarar Temple at Thanjavur, an architectural masterpiece of the Chola period."
    },
    // Question 8
    {
      question: "8. Who defeated Alexander's general Seleucus Nicator in India?",
      options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Samudragupta"],
      correctAnswer: 1,
      explanation: "Chandragupta Maurya made a treaty with Seleucus Nicator c. 305 BCE after conflicts, securing territory and founding Mauryan dominance."
    },
    // Question 9
    {
      question: "9. Who was the first ruler of the Slave (Mamluk) Dynasty in Delhi?",
      options: ["Qutb-ud-din Aibak", "Iltutmish", "Balban", "Razia Sultana"],
      correctAnswer: 0,
      explanation: "Qutb-ud-din Aibak (r. 1206–1210) established the Slave (Mamluk) Dynasty after the death of Muhammad of Ghor and became the first Sultan of Delhi."
    },
    // Question 10
    {
      question: "10. Which emperor's reign is associated with the classical 'Golden Age' of India under Gupta patronage?",
      options: ["Chandragupta II", "Harshavardhana", "Ashoka", "Sher Shah Suri"],
      correctAnswer: 0,
      explanation: "Chandragupta II (Vikramaditya) and his successors patronized arts, science, and literature, often called the Gupta 'Golden Age' (4th–6th centuries CE)."
    }
  ],
  EOI: [
    // Question 1
    {
      question: "1. What was the name of the first packet-switching network?",
      options: ["ENIAC", "ARPANET", "TCP/IP", "Mosaic"],
      correctAnswer: 1,
      explanation: "ARPANET (Advanced Research Projects Agency Network) was the first packet-switching network and a direct predecessor of the modern Internet."
    },
    // Question 2
    {
      question: "2. Who is known as the 'Father of the Internet'?",
      options: ["Tim Berners-Lee", "Steve Jobs", "Vint Cerf", "Bill Gates"],
      correctAnswer: 2,
      explanation: "Vint Cerf (with Bob Kahn) developed key protocols (TCP/IP) that formed the technical foundations of the Internet."
    },
    // Question 3
    {
      question: "3. In which year was the World Wide Web invented?",
      options: ["1985", "1989", "1993", "1995"],
      correctAnswer: 1,
      explanation: "Tim Berners-Lee proposed the World Wide Web in 1989 while working at CERN; the project evolved into the web we know today."
    },
    // Question 4
    {
      question: "4. What protocol forms the foundation of the Internet?",
      options: ["FTP", "SMTP", "TCP/IP", "HTTP"],
      correctAnswer: 2,
      explanation: "TCP/IP (Transmission Control Protocol / Internet Protocol) is the core suite of communication protocols used for the Internet."
    },
    // Question 5
    {
      question: "5. Who invented the World Wide Web?",
      options: ["Larry Page", "Tim Berners-Lee", "Marc Andreessen", "Elon Musk"],
      correctAnswer: 1,
      explanation: "Tim Berners-Lee invented the World Wide Web, creating the first web browser, server, and HTML."
    },
    // Question 6
    {
      question: "6. What was the first graphical web browser?",
      options: ["Netscape Navigator", "Internet Explorer", "Mosaic", "Firefox"],
      correctAnswer: 2,
      explanation: "Mosaic (early 1990s) was the first widely used graphical web browser and helped popularize the Web."
    },
    // Question 7
    {
      question: "7. What does URL stand for?",
      options: ["Universal Routing Link", "Uniform Resource Locator", "User Reference Line", "Unified Request Language"],
      correctAnswer: 1,
      explanation: "URL stands for Uniform Resource Locator — the address used to locate resources on the web."
    },
    // Question 8
    {
      question: "8. Which organization manages domain names and IP addresses globally?",
      options: ["W3C", "ICANN", "IEEE", "IETF"],
      correctAnswer: 1,
      explanation: "ICANN (Internet Corporation for Assigned Names and Numbers) coordinates the global DNS and IP address allocation."
    },
    // Question 9
    {
      question: "9. What does HTTP stand for?",
      options: ["HyperText Transfer Protocol", "High-Tech Transmission Protocol", "Host Transfer Type Protocol", "Hyperlink Text Tag Protocol"],
      correctAnswer: 0,
      explanation: "HTTP stands for HyperText Transfer Protocol, the foundation for data communication on the World Wide Web."
    },
    // Question 10
    {
      question: "10. What was the first email system called?",
      options: ["MailNet", "ARPA-Mail", "SNDMSG", "NetMail"],
      correctAnswer: 2,
      explanation: "SNDMSG was an early program used for sending messages on ARPANET, an ancestor of modern email systems."
    },
  ],
  Business: [
    // Question 1
    {
      question: "1. What does ROI stand for in finance?",
      options: ["Return on Investment", "Rate of Interest", "Revenue on Income", "Risk of Investment"],
      correctAnswer: 0,
      explanation: "ROI stands for Return on Investment, a measure of the profitability of an investment."
    },
    // Question 2
    {
      question: "2. Which financial statement shows a company’s assets and liabilities?",
      options: ["Income Statement", "Cash Flow Statement", "Balance Sheet", "Profit & Loss Statement"],
      correctAnswer: 2,
      explanation: "The Balance Sheet presents a company's assets, liabilities, and shareholders' equity at a specific point in time."
    },
    // Question 3
    {
      question: "3. Who is known as the 'Oracle of Omaha'?",
      options: ["Elon Musk", "Warren Buffett", "Jeff Bezos", "Bill Gates"],
      correctAnswer: 1,
      explanation: "Warren Buffett is widely known as the 'Oracle of Omaha' for his successful long-term investing record."
    },
    // Question 4
    {
      question: "4. What is the full form of IPO?",
      options: ["Initial Public Offering", "Internal Profit Order", "Investment Portfolio Option", "Indexed Price Output"],
      correctAnswer: 0,
      explanation: "IPO stands for Initial Public Offering, the first sale of a company's shares to the public."
    },
    // Question 5
    {
      question: "5. Which Indian company was the first to be listed on the NYSE?",
      options: ["Infosys", "TCS", "Wipro", "Reliance"],
      correctAnswer: 0,
      explanation: "Infosys was one of the first major Indian IT companies to list on U.S. exchanges, helping pave the way for others."
    },
    // Question 6
    {
      question: "6. What does GDP stand for?",
      options: ["Gross Domestic Product", "General Debt Position", "Government Development Plan", "Global Demand Projection"],
      correctAnswer: 0,
      explanation: "GDP stands for Gross Domestic Product, the total value of goods and services produced over a period."
    },
    // Question 7
    {
      question: "7. Which organization regulates the stock market in India?",
      options: ["RBI", "SEBI", "IRDAI", "NITI Aayog"],
      correctAnswer: 1,
      explanation: "SEBI (Securities and Exchange Board of India) is the primary regulator for securities markets in India."
    },
    // Question 8
    {
      question: "8. What is a unicorn in business terms?",
      options: ["A company with no debt", "A startup valued at over $1 billion", "A company with global presence", "A firm with 100% market share"],
      correctAnswer: 1,
      explanation: "A 'unicorn' is a privately held startup valued at over $1 billion."
    },
    // Question 9
    {
      question: "9. Which of the following is a short-term financial instrument?",
      options: ["Debenture", "Treasury Bill", "Equity Share", "Preference Share"],
      correctAnswer: 1,
      explanation: "Treasury Bills are short-term government securities with maturities typically less than one year."
    },
    // Question 10
    {
      question: "10. What does the term ‘bull market’ refer to?",
      options: ["Market with falling prices", "Market with rising prices", "Market with stable prices", "Market with no trading"],
      correctAnswer: 1,
      explanation: "A bull market describes a market condition where prices are generally rising or are expected to rise."
    }
  ]
};

// Runtime validator for quizData (vanilla JS)
// - Converts string correctAnswer to index if possible
// - Warns in console and shows a small in-page banner if any issues found
function validateQuizData() {
  let valid = true;
  Object.keys(quizData).forEach(category => {
    const list = quizData[category];
    if (!Array.isArray(list)) {
      console.warn(`Category ${category} is not an array`);
      valid = false;
      return;
    }
    list.forEach((q, qi) => {
      if (!q || !Array.isArray(q.options)) {
        console.warn(`Question ${qi + 1} in ${category} is missing options or malformed`, q);
        valid = false;
        return;
      }
      // If correctAnswer is a string, try to find its index in options
      if (typeof q.correctAnswer === 'string') {
        const idx = q.options.indexOf(q.correctAnswer);
        if (idx !== -1) {
          q.correctAnswer = idx;
        } else {
          console.warn(`Question ${qi + 1} in ${category}: correctAnswer string not found in options`, q.correctAnswer);
          valid = false;
        }
      }
      // Now ensure correctAnswer is a valid index
      if (typeof q.correctAnswer !== 'number' || q.correctAnswer < 0 || q.correctAnswer >= q.options.length) {
        console.warn(`Question ${qi + 1} in ${category} has invalid correctAnswer index`, q.correctAnswer, 'options length=', q.options.length);
        valid = false;
      }
    });
  });
  return valid;
}

// Current questions array (set when category is chosen)
// initialize to empty — will be set when a category button is clicked
let questions = [];

// Track current question index and score
let currentQuestion = 0;
let score = 0;

// DOM elements for quiz UI
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedback = document.getElementById("feedback");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const result = document.getElementById("result");
const categorySection = document.getElementById("category-section");
const questionSection = document.getElementById("question-section");
const quizButtons = document.getElementById("quiz-buttons");

// Load a question and its options into the UI
function loadQuestion(index) {
  const q = questions[index];
  questionText.textContent = q.question;
  optionsList.innerHTML = "";
  feedback.textContent = "";

  // Render options as radio buttons
  q.options.forEach((option, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <label>
        <input type="radio" name="option" value="${i}" />
        ${option}
      </label>
    `;
    optionsList.appendChild(li);
  });

  checkBtn.disabled = false;
  nextBtn.disabled = true;
  Array.from(document.getElementsByName("option")).forEach(input => input.disabled = false);
}

// Get the selected option index
function getSelectedOption() {
  const selected = document.querySelector('input[name="option"]:checked');
  return selected ? parseInt(selected.value) : null;
}


// Handle answer checking and feedback display
checkBtn.addEventListener("click", () => {
  const selected = getSelectedOption();
  if (selected === null) {
    feedback.textContent = "Please select an option before checking.";
    return;
  }
  checkBtn.disabled = true;
  Array.from(document.getElementsByName("option")).forEach(input => input.disabled = true);
  nextBtn.disabled = false;

  if (selected === questions[currentQuestion].correctAnswer) {
    score++;
    feedback.innerHTML = `✅ Correct!<br><span class='explanation'>${questions[currentQuestion].explanation}</span>`;
  } else {
    feedback.innerHTML = `❌ Incorrect.<br> Correct answer : ${questions[currentQuestion].options[questions[currentQuestion].correctAnswer]}.<br><span class='explanation'>${questions[currentQuestion].explanation}</span>`;
  }
});

// Handle moving to the next question
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion(currentQuestion);
  } else {
    nextBtn.disabled = true;
    checkBtn.disabled = true;
    submitBtn.style.display = "inline-block";
  }
});

// Handle quiz submission and show result
submitBtn.addEventListener("click", () => {
  result.textContent = `🎉 You scored ${score} out of ${questions.length} questions correctly.`;
  submitBtn.disabled = true;
});

// Initial setup: hide quiz, show category selection, and set up event listeners
window.onload = () => {
  // Hide quiz until category is chosen
  questionSection.style.display = "none";
  quizButtons.style.display = "none";
  submitBtn.style.display = "none";
  nextBtn.disabled = true;
  // Validate quiz data at runtime (vanilla JS) and show non-blocking warning
  const pageWarning = document.getElementById('page-warning');
  const valid = validateQuizData();
  if (!valid) {
    if (pageWarning) {
      pageWarning.style.display = 'block';
      pageWarning.textContent = 'Warning: Some quiz data has issues. Check the console for details.';
    }
  }
  // Add event listeners for category buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Set questions for selected category and reset quiz state
      const selectedCategory = btn.getAttribute('data-category');
      questions = quizData[selectedCategory];
      currentQuestion = 0;
      score = 0;
      result.textContent = "";
      submitBtn.disabled = false;
      submitBtn.style.display = "none";
      categorySection.style.display = "none";
      questionSection.style.display = "block";
      quizButtons.style.display = "flex";
      loadQuestion(currentQuestion);
    });
  });
};