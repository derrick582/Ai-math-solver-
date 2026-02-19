import { evaluate } from 'mathjs';
import { formulas } from '../data/formulas';

/**
 * Solves a mathematical problem or evaluates an expression.
 * Handles both direct math expressions and simple natural language queries.
 * @param {string} input
 * @returns {object} { expression, result, error, details: { explanation, steps } }
 */
export const solveProblem = (input) => {
  if (!input || typeof input !== 'string') return { error: 'Invalid input' };

  let processedInput = input.trim().toLowerCase();
  let formulaInfo = null;
  let dynamicSteps = [];

  // Basic natural language parsing
  // Area of circle: "area of circle with r=5"
  if (processedInput.includes('area of circle') && processedInput.includes('r=')) {
    const rMatch = processedInput.match(/r\s*=\s*(\d+(\.\d+)?)/);
    if (rMatch) {
      const r = rMatch[1];
      processedInput = `pi * (${r}^2)`;
      formulaInfo = formulas.find(f => f.id === 'circle-area');
      dynamicSteps = [
        `Identify the radius: r = ${r}`,
        `Apply the formula: Area = π * ${r}²`,
        `Calculate ${r}² = ${r*r}`,
        `Calculate π * ${r*r} ≈ ${(Math.PI * r * r).toFixed(6)}`
      ];
    }
  }
  // Circumference: "circumference of circle with r=10"
  else if (processedInput.includes('circumference') && processedInput.includes('r=')) {
    const rMatch = processedInput.match(/r\s*=\s*(\d+(\.\d+)?)/);
    if (rMatch) {
      const r = rMatch[1];
      processedInput = `2 * pi * ${r}`;
      formulaInfo = formulas.find(f => f.id === 'circle-circumference');
      dynamicSteps = [
        `Identify the radius: r = ${r}`,
        `Apply the formula: Circumference = 2 * π * ${r}`,
        `Calculate 2 * ${r} = ${2*r}`,
        `Calculate π * ${2*r} ≈ ${(Math.PI * 2 * r).toFixed(6)}`
      ];
    }
  }
  // Square root: "square root of 144"
  else if (processedInput.startsWith('square root of ')) {
    const numStr = processedInput.replace('square root of ', '');
    const num = parseFloat(numStr);
    processedInput = `sqrt(${numStr})`;
    dynamicSteps = [
      `Identify the number to find the square root of: ${numStr}`,
      `Find a number that, when multiplied by itself, equals ${numStr}`
    ];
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
      details: {
        explanation: formulaInfo?.explanation || 'Evaluation of mathematical expression.',
        steps: dynamicSteps.length > 0 ? dynamicSteps : formulaInfo?.steps || ['Analyze the expression.', 'Evaluate terms according to order of operations (PEMDAS).', 'Produce the final result.']
      }
    };
  } catch (error) {
    console.error('MathJS Error:', error);
    return { error: 'Could not solve. Please check your expression or formula.' };
  }
};
