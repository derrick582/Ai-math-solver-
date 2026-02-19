export const formulas = [
  {
    id: 'circle-area',
    name: 'Area of a Circle',
    formula: 'πr²',
    description: 'Calculates the area of a circle given its radius.',
    explanation: 'The area of a circle is the space contained within its circumference. It is calculated by squaring the radius and multiplying it by the mathematical constant π (pi).',
    example: 'area of circle with r=5',
    category: 'Geometry',
    steps: ['Square the radius (r²)', 'Multiply the result by π (approx. 3.14159)']
  },
  {
    id: 'circle-circumference',
    name: 'Circumference of a Circle',
    formula: '2πr',
    description: 'Calculates the distance around the edge of a circle.',
    explanation: 'The circumference is the perimeter of a circle. It is proportional to the radius and can be found by multiplying the diameter (2r) by π.',
    example: 'circumference of circle with r=10',
    category: 'Geometry',
    steps: ['Multiply the radius by 2 to get the diameter', 'Multiply the diameter by π']
  },
  {
    id: 'pythagorean',
    name: 'Pythagorean Theorem',
    formula: 'a² + b² = c²',
    description: 'Finds the length of the third side of a right-angled triangle.',
    explanation: 'In a right-angled triangle, the square of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the other two sides.',
    example: 'sqrt(3^2 + 4^2)',
    category: 'Geometry',
    steps: ['Square both shorter sides (a² and b²)', 'Add the squares together', 'Take the square root of the sum to find the hypotenuse (c)']
  },
  {
    id: 'quadratic',
    name: 'Quadratic Formula',
    formula: 'x = (-b ± √(b² - 4ac)) / 2a',
    description: 'Solves quadratic equations of the form ax² + bx + c = 0.',
    explanation: 'This formula provides the solutions (roots) of a quadratic equation. The term b² - 4ac is called the discriminant and determines the nature of the roots.',
    category: 'Algebra',
    steps: ['Identify constants a, b, and c', 'Calculate the discriminant (D = b² - 4ac)', 'If D ≥ 0, calculate x = (-b + √D) / 2a and x = (-b - √D) / 2a']
  },
  {
    id: 'percentage',
    name: 'Percentage',
    formula: '(part / total) * 100',
    description: 'Calculates the percentage of a part relative to a total.',
    explanation: 'A percentage is a number or ratio expressed as a fraction of 100. It is often used to compare parts to a whole.',
    example: '(20 / 80) * 100',
    category: 'General',
    steps: ['Divide the part by the total whole', 'Multiply the resulting decimal by 100 to get the percentage']
  },
  {
    id: 'sphere-volume',
    name: 'Volume of a Sphere',
    formula: '(4/3)πr³',
    description: 'Calculates the volume inside a sphere.',
    explanation: 'The volume of a sphere is the amount of three-dimensional space it occupies. It depends only on the radius of the sphere.',
    example: '(4/3) * pi * 3^3',
    category: 'Geometry',
    steps: ['Cube the radius (r³)', 'Multiply by π', 'Multiply the result by 4/3']
  }
];
