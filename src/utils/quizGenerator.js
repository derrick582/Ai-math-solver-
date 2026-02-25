import { formulas } from '../data/formulas';

/**
 * Generates a random math problem based on inbuilt formulas.
 * @returns {object} { question, answer, formulaId }
 */
export const generateProblem = () => {
  // Select a formula that we can easily randomize
  const randomizableFormulas = ['circle-area', 'circle-circumference', 'percentage'];
  const formulaId = randomizableFormulas[Math.floor(Math.random() * randomizableFormulas.length)];
  const formula = formulas.find(f => f.id === formulaId);

  let question = '';
  let answer = '';
  let value = Math.floor(Math.random() * 20) + 1; // Random number 1-20

  switch (formulaId) {
    case 'circle-area':
      question = `What is the area of a circle with a radius of ${value}?`;
      answer = `area of circle with r=${value}`;
      break;
    case 'circle-circumference':
      question = `What is the circumference of a circle with a radius of ${value}?`;
      answer = `circumference of circle with r=${value}`;
      break;
    case 'percentage':
      const total = (Math.floor(Math.random() * 10) + 1) * 10; // 10, 20... 100
      const part = Math.floor(Math.random() * total);
      question = `What is ${part} as a percentage of ${total}?`;
      answer = `(${part} / ${total}) * 100`;
      break;
    default:
      question = "What is 2 + 2?";
      answer = "2 + 2";
  }

  return {
    question,
    expectedExpression: answer,
    formulaId
  };
};
