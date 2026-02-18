import { evaluate } from 'mathjs';

/**
 * Solves a mathematical problem or evaluates an expression.
 * Handles both direct math expressions and simple natural language queries.
 * @param {string} input
 * @returns {object} { expression, result, error }
 */
export const solveProblem = (input) => {
  if (!input || typeof input !== 'string') return { error: 'Invalid input' };

  let processedInput = input.trim().toLowerCase();

  // Basic natural language parsing
  // Area of circle: "area of circle with r=5"
  if (processedInput.includes('area of circle') && processedInput.includes('r=')) {
    const rMatch = processedInput.match(/r\s*=\s*(\d+(\.\d+)?)/);
    if (rMatch) {
      const r = rMatch[1];
      processedInput = `pi * (${r}^2)`;
    }
  }
  // Circumference: "circumference of circle with r=10"
  else if (processedInput.includes('circumference') && processedInput.includes('r=')) {
    const rMatch = processedInput.match(/r\s*=\s*(\d+(\.\d+)?)/);
    if (rMatch) {
      const r = rMatch[1];
      processedInput = `2 * pi * ${r}`;
    }
  }
  // Square root: "square root of 144"
  else if (processedInput.startsWith('square root of ')) {
    const num = processedInput.replace('square root of ', '');
    processedInput = `sqrt(${num})`;
  }

  try {
    const result = evaluate(processedInput);

    // Format result
    let formattedResult = result;
    if (typeof result === 'number') {
      formattedResult = Math.round(result * 1000000) / 1000000;
    }

    return {
      original: input,
      expression: processedInput,
      result: formattedResult.toString(),
    };
  } catch (error) {
    console.error('MathJS Error:', error);
    return { error: 'Could not solve. Please check your expression or formula.' };
  }
};
