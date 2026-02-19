import { expect, test } from 'vitest';
import { solveProblem } from './mathSolver';

test('solves basic math expressions', () => {
  expect(solveProblem('2 + 2').result).toBe('4');
  expect(solveProblem('sqrt(16) * 3').result).toBe('12');
  expect(solveProblem('10 / 2').result).toBe('5');
});

test('handles natural language queries', () => {
  // Area of circle
  const areaResult = solveProblem('area of circle with r=5');
  expect(parseFloat(areaResult.result)).toBeCloseTo(78.539816, 5);

  // Circumference
  const circResult = solveProblem('circumference of circle with r=10');
  expect(parseFloat(circResult.result)).toBeCloseTo(62.831853, 5);

  // Square root
  const sqrtResult = solveProblem('square root of 144');
  expect(sqrtResult.result).toBe('12');
});

test('returns educational details', () => {
  const result = solveProblem('area of circle with r=5');
  expect(result.details).toBeDefined();
  expect(result.details.explanation).toContain('area of a circle');
  expect(result.details.steps.length).toBeGreaterThan(0);
});

test('handles invalid expressions', () => {
  const result = solveProblem('not a math expression');
  expect(result.error).toBeDefined();
});

test('handles empty input', () => {
  expect(solveProblem('').error).toBe('Invalid input');
});
