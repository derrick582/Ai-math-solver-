import { expect, test } from 'vitest';
import { generateProblem } from './quizGenerator';

test('generates random problems', () => {
  const problem1 = generateProblem();
  const problem2 = generateProblem();

  expect(problem1.question).toBeDefined();
  expect(problem1.expectedExpression).toBeDefined();
  expect(problem1.formulaId).toBeDefined();

  // They should ideally be different, but could be same due to randomness.
  // Just checking structure for now.
});

test('generates valid formula IDs', () => {
  const validIds = ['circle-area', 'circle-circumference', 'percentage'];
  for (let i = 0; i < 10; i++) {
    const problem = generateProblem();
    expect(validIds).toContain(problem.formulaId);
  }
});
