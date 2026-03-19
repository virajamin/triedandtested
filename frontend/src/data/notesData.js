/*
 * Year 7 Maths Revision Notes
 * Structured according to ATAR Notes Year 7 Maths Complete Course Notes (2025-2027)
 * Australian National Curriculum aligned
 */

export const NOTES_DATA = [
  {
    topic: "Number",
    color: "#4f46e5",
    bgColor: "#eef2ff",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "1.1 Operations with Integers",
        keyPoints: [
          "Integers include all positive and negative whole numbers, and zero: ... -3, -2, -1, 0, 1, 2, 3 ...",
          "Addition: combine values. 7 + 5 = 12. Adding a positive makes a number larger.",
          "Subtraction: find the difference. 15 - 8 = 7. Subtracting makes a number smaller.",
          "Multiplication: repeated addition. 6 x 4 = 24. Use times tables to speed up.",
          "Division: sharing equally or grouping. 36 ÷ 9 = 4. Check by multiplying back.",
          "BODMAS/Order of operations: Brackets → Orders (powers/roots) → Division & Multiplication (left to right) → Addition & Subtraction (left to right)",
          "Always work left to right for operations of equal priority (e.g. 12 ÷ 3 x 2 = 4 x 2 = 8)"
        ],
        formulas: [
          { label: "BODMAS", value: "Brackets → Orders → Division/Multiplication → Addition/Subtraction" },
          { label: "Commutative law", value: "a + b = b + a and a x b = b x a (order doesn't matter for + and x)" },
          { label: "Associative law", value: "(a + b) + c = a + (b + c) — grouping doesn't matter for + and x" }
        ],
        examples: [
          { question: "Calculate: 3 + 4 x 2", solution: "Multiplication first: 4 x 2 = 8, then 3 + 8 = 11" },
          { question: "Calculate: (6 + 2) x 3 - 4", solution: "Brackets first: 8 x 3 - 4 = 24 - 4 = 20" },
          { question: "Calculate: 24 ÷ (8 - 2) + 5", solution: "Brackets: 8-2=6. Then 24÷6=4. Then 4+5=9" }
        ]
      },
      {
        title: "1.2 Negative Numbers",
        keyPoints: [
          "Negative numbers are less than zero and are written with a minus sign: -1, -2, -3...",
          "On a number line, negatives are to the left of zero. The further left, the smaller the value.",
          "Comparative notation: -5 < -2 (negative 5 is less than negative 2)",
          "Adding a negative is the same as subtracting: 5 + (-3) = 5 - 3 = 2",
          "Subtracting a negative is the same as adding: 5 - (-3) = 5 + 3 = 8",
          "Multiplying/dividing two negatives gives a positive: (-4) x (-3) = 12",
          "Multiplying/dividing a positive by a negative gives a negative: 6 x (-2) = -12",
          "Real-world uses: temperature below zero, debt, below sea level"
        ],
        formulas: [
          { label: "Sign rules for multiplication/division", value: "positive x positive = positive, negative x negative = positive, positive x negative = negative" },
          { label: "Adding negatives", value: "a + (-b) = a - b" },
          { label: "Subtracting negatives", value: "a - (-b) = a + b" }
        ],
        examples: [
          { question: "Calculate: -5 + (-3) - (-2)", solution: "-5 + (-3) = -8, then -8 - (-2) = -8 + 2 = -6" },
          { question: "The temperature was -4°C and rose by 11°C", solution: "-4 + 11 = 7°C" },
          { question: "(-3) x (-5)", solution: "Two negatives multiply to give positive: 15" }
        ]
      },
      {
        title: "1.3 Exponents and Powers of 10",
        keyPoints: [
          "An exponent (index/power) tells you how many times to multiply the base by itself",
          "5³ = 5 x 5 x 5 = 125. The base is 5, the exponent is 3.",
          "Any number to the power of 0 equals 1: 7⁰ = 1",
          "Any number to the power of 1 equals itself: 9¹ = 9",
          "Powers of 10: 10¹ = 10, 10² = 100, 10³ = 1000, 10⁴ = 10,000",
          "Powers of 10 are useful for place value and scientific notation",
          "When multiplying same base: add the powers. aᵐ x aⁿ = aᵐ⁺ⁿ",
          "When dividing same base: subtract the powers. aᵐ ÷ aⁿ = aᵐ⁻ⁿ"
        ],
        formulas: [
          { label: "Multiplying same base", value: "aᵐ x aⁿ = aᵐ⁺ⁿ" },
          { label: "Dividing same base", value: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ" },
          { label: "Power of a power", value: "(aᵐ)ⁿ = aᵐˣⁿ" }
        ],
        examples: [
          { question: "Calculate: 2⁴", solution: "2 x 2 x 2 x 2 = 16" },
          { question: "Simplify: 3² x 3⁵", solution: "3²⁺⁵ = 3⁷ = 2187" },
          { question: "Express 10,000 as a power of 10", solution: "10,000 = 10⁴" }
        ]
      },
      {
        title: "1.4 Square Numbers and Square Roots",
        keyPoints: [
          "A square number is the result of multiplying a whole number by itself: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100...",
          "n² means n x n. For example: 6² = 6 x 6 = 36",
          "Square numbers can be visualised as perfect squares of dots arranged in rows and columns",
          "The square root (√) is the inverse of squaring: √49 = 7 because 7² = 49",
          "The symbol √ is called the radical sign",
          "Perfect squares have whole number square roots. Non-perfect squares have irrational roots.",
          "Know your square numbers up to 12²: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144"
        ],
        formulas: [
          { label: "Squaring", value: "n² = n x n" },
          { label: "Square root", value: "√(n²) = n, because n x n = n²" }
        ],
        examples: [
          { question: "Find √144", solution: "12, because 12 x 12 = 144" },
          { question: "Is 50 a perfect square?", solution: "No. 7² = 49 and 8² = 64. 50 is between them, so √50 is not a whole number." },
          { question: "Calculate: √(144) + 2³", solution: "√144 = 12 and 2³ = 8. So 12 + 8 = 20" }
        ]
      },
      {
        title: "1.5 HCF and LCM",
        keyPoints: [
          "Factors are numbers that divide evenly into another number. Factors of 12: 1, 2, 3, 4, 6, 12",
          "Multiples are the result of multiplying a number by integers. Multiples of 5: 5, 10, 15, 20...",
          "HCF (Highest Common Factor): the largest factor shared by two or more numbers",
          "To find HCF: list all factors of each number, then find the largest one in common",
          "LCM (Lowest Common Multiple): the smallest multiple shared by two or more numbers",
          "To find LCM: list multiples of each number until you find the first one in common",
          "You can also use prime factorisation to find HCF (common primes, lowest power) and LCM (all primes, highest power)"
        ],
        formulas: [
          { label: "HCF by prime factorisation", value: "Multiply the common primes at their lowest power" },
          { label: "LCM by prime factorisation", value: "Multiply all primes at their highest power" },
          { label: "Useful property", value: "HCF(a,b) x LCM(a,b) = a x b" }
        ],
        examples: [
          { question: "Find the HCF of 18 and 24", solution: "Factors of 18: 1,2,3,6,9,18. Factors of 24: 1,2,3,4,6,8,12,24. HCF = 6" },
          { question: "Find the LCM of 6 and 8", solution: "Multiples of 6: 6,12,18,24... Multiples of 8: 8,16,24... LCM = 24" },
          { question: "Two buses leave together. Bus A returns every 12 min, Bus B every 18 min. When are they both back?", solution: "LCM of 12 and 18: 12=2²x3, 18=2x3². LCM = 2²x3² = 36 minutes" }
        ]
      },
      {
        title: "1.6 Prime Numbers and Prime Factorisation",
        keyPoints: [
          "A prime number has exactly two factors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23...",
          "2 is the only even prime number. All other even numbers are divisible by 2.",
          "1 is NOT a prime number (it only has one factor)",
          "A composite number has more than two factors. Examples: 4, 6, 8, 9, 10...",
          "Prime factorisation: writing a number as a product of its prime factors",
          "Use a factor tree to break down a number into primes step by step",
          "Every composite number has a unique prime factorisation (Fundamental Theorem of Arithmetic)",
          "Write the answer using index notation: 60 = 2² x 3 x 5"
        ],
        formulas: [
          { label: "Divisibility test for 2", value: "Last digit is even (0,2,4,6,8)" },
          { label: "Divisibility test for 3", value: "Sum of digits is divisible by 3" },
          { label: "Divisibility test for 5", value: "Last digit is 0 or 5" }
        ],
        examples: [
          { question: "Write 60 as a product of prime factors", solution: "60 = 2 x 30 = 2 x 2 x 15 = 2 x 2 x 3 x 5 = 2² x 3 x 5" },
          { question: "Is 37 prime?", solution: "Check divisibility by primes up to √37 ≈ 6: not divisible by 2, 3, or 5. Yes, 37 is prime." },
          { question: "Write 84 as a product of prime factors", solution: "84 = 2 x 42 = 2 x 2 x 21 = 2 x 2 x 3 x 7 = 2² x 3 x 7" }
        ]
      }
    ]
  },
  {
    topic: "Rational Numbers",
    color: "#7c3aed",
    bgColor: "#f5f3ff",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "2.1 Fractions",
        keyPoints: [
          "A fraction represents part of a whole: numerator (top) / denominator (bottom)",
          "Simplifying: divide both parts by their HCF. 12/18 = 2/3 (÷6)",
          "Equivalent fractions have the same value: 1/2 = 2/4 = 3/6 = 4/8",
          "Improper fractions have numerator ≥ denominator: 7/4. Mixed numbers: 1 3/4",
          "To convert mixed to improper: (whole x denominator + numerator)/denominator",
          "To order fractions: convert to same denominator, then compare numerators",
          "Adding/subtracting: need common denominator. a/b + c/d = (ad + bc)/bd",
          "Multiplying: multiply tops and bottoms. a/b x c/d = ac/bd. Simplify if possible.",
          "Dividing: multiply by the reciprocal. a/b ÷ c/d = a/b x d/c",
          "Reciprocal: flip the fraction. Reciprocal of 3/4 is 4/3",
          "Cross-simplifying before multiplying makes calculation easier"
        ],
        formulas: [
          { label: "Adding fractions", value: "a/b + c/d = (ad + bc) / bd" },
          { label: "Multiplying fractions", value: "a/b x c/d = ac / bd" },
          { label: "Dividing fractions", value: "a/b ÷ c/d = a/b x d/c" },
          { label: "Mixed to improper", value: "a b/c = (ac + b) / c" }
        ],
        examples: [
          { question: "Calculate: 2/3 + 1/4", solution: "Common denominator 12: 8/12 + 3/12 = 11/12" },
          { question: "Calculate: 3/5 x 2/7", solution: "3x2 = 6, 5x7 = 35. Answer: 6/35" },
          { question: "Calculate: 2 1/3 - 1 3/4", solution: "7/3 - 7/4 = 28/12 - 21/12 = 7/12" }
        ]
      },
      {
        title: "2.2 Decimals",
        keyPoints: [
          "Place value: ones . tenths hundredths thousandths (e.g. 3.256)",
          "Adding/subtracting: line up decimal points vertically, then calculate",
          "Multiplying decimals: ignore decimal points, multiply whole numbers, count total decimal places",
          "Dividing decimals: multiply both numbers by 10/100/1000 to make divisor a whole number",
          "Multiplying by 10: move decimal point one place right. By 100: two places right",
          "Dividing by 10: move decimal point one place left. By 100: two places left",
          "Rounding: look at the digit after the rounding place — 5 or more rounds up, less than 5 rounds down",
          "Terminating decimals end: 0.75. Recurring decimals repeat: 0.333..."
        ],
        formulas: [
          { label: "Multiplying by powers of 10", value: "Move decimal right: 3.45 x 100 = 345" },
          { label: "Dividing by powers of 10", value: "Move decimal left: 345 ÷ 100 = 3.45" }
        ],
        examples: [
          { question: "Calculate: 2.4 x 0.3", solution: "24 x 3 = 72. Two decimal places total → 0.72" },
          { question: "Round 3.467 to one decimal place", solution: "Look at hundredths (6). Since 6 ≥ 5, round up: 3.5" },
          { question: "Calculate: 4.08 x 100", solution: "Move decimal 2 places right: 408" }
        ]
      },
      {
        title: "2.3 Percentages",
        keyPoints: [
          "Percent means 'per hundred': 45% = 45/100 = 0.45",
          "To find a percentage of a number: multiply by percentage as a decimal",
          "Percentage increase: new amount = original x (1 + increase/100)",
          "Percentage decrease: new amount = original x (1 - decrease/100)",
          "Percentage change = (difference / original) x 100%",
          "Common equivalents: 1/2 = 50%, 1/4 = 25%, 1/5 = 20%, 1/10 = 10%, 3/4 = 75%, 1/3 ≈ 33.3%"
        ],
        formulas: [
          { label: "Percentage of a number", value: "Amount = (Percentage / 100) x Total" },
          { label: "Percentage change", value: "% change = (Difference / Original) x 100" }
        ],
        examples: [
          { question: "Find 30% of 250", solution: "0.30 x 250 = 75" },
          { question: "A shirt costs $80, 25% off. Sale price?", solution: "Discount = 0.25 x 80 = $20. Sale = $80 - $20 = $60" },
          { question: "Score went from 40 to 50. % increase?", solution: "Increase = 10. (10/40) x 100 = 25%" }
        ]
      },
      {
        title: "2.4 Converting Between Fractions, Decimals, and Percentages",
        keyPoints: [
          "Fraction → Decimal: divide numerator by denominator. 3/8 = 3 ÷ 8 = 0.375",
          "Decimal → Fraction: write as fraction over power of 10, then simplify. 0.75 = 75/100 = 3/4",
          "Decimal → Percentage: multiply by 100. 0.35 = 35%",
          "Percentage → Decimal: divide by 100. 72% = 0.72",
          "Fraction → Percentage: divide then multiply by 100. 3/5 = 0.6 = 60%",
          "Percentage → Fraction: write over 100, then simplify. 40% = 40/100 = 2/5",
          "Learn the common conversions by heart for speed in exams"
        ],
        formulas: [
          { label: "Fraction to decimal", value: "Divide: a/b = a ÷ b" },
          { label: "Decimal to percentage", value: "Multiply by 100: 0.45 → 45%" },
          { label: "Percentage to fraction", value: "Divide by 100: 60% = 60/100 = 3/5" }
        ],
        examples: [
          { question: "Convert 5/8 to a decimal and percentage", solution: "5 ÷ 8 = 0.625. Percentage: 0.625 x 100 = 62.5%" },
          { question: "Convert 0.375 to a fraction", solution: "375/1000. Simplify (÷125): 3/8" },
          { question: "Convert 12.5% to a fraction", solution: "12.5/100 = 125/1000 = 1/8" }
        ]
      },
      {
        title: "2.5 Ratios",
        keyPoints: [
          "A ratio compares two or more quantities of the same kind: 3:5",
          "Simplify ratios by dividing all parts by their HCF: 12:8 = 3:2",
          "Equivalent ratios: multiply or divide all parts by the same number",
          "To share an amount in a ratio: find total parts, divide amount by total, multiply by each part",
          "Unitary method: find the value of one unit first, then scale",
          "Ratios must be in the same units before simplifying (e.g. convert m and cm to same unit)"
        ],
        formulas: [
          { label: "Sharing in a ratio", value: "Share = (Part / Total parts) x Amount" },
          { label: "Simplifying", value: "Divide all parts by their HCF" }
        ],
        examples: [
          { question: "Share $120 in the ratio 3:5", solution: "Total = 8 parts. One part = $15. Shares: $45 and $75" },
          { question: "Simplify 24:36", solution: "HCF = 12. So 24:36 = 2:3" },
          { question: "4 books cost $30. How much for 7?", solution: "One book = $7.50. Seven = $52.50" }
        ]
      }
    ]
  },
  {
    topic: "Algebra",
    color: "#059669",
    bgColor: "#ecfdf5",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "3.1 Introduction to Algebra",
        keyPoints: [
          "A pronumeral (variable) is a letter that represents an unknown number: x, y, n, a",
          "A term is a number, variable, or product of both: 5x, -3y, 7, ab",
          "A coefficient is the number in front of a variable: in 7x, coefficient is 7",
          "A constant is a term with no variable: in 3x + 5, the constant is 5",
          "An expression is a collection of terms: 3x + 2y - 7",
          "Like terms have the same variables raised to the same powers: 3x and 5x, 2ab and -ab",
          "Unlike terms have different variables or different powers: 3x and 3x², 4a and 4b",
          "Translating words to algebra: 'three more than x' = x + 3, 'twice n' = 2n, 'half of y' = y/2"
        ],
        formulas: [],
        examples: [
          { question: "Identify the coefficient, variable, and constant in 4x + 9", solution: "Coefficient: 4, Variable: x, Constant: 9" },
          { question: "Write algebraically: 'five less than triple a number n'", solution: "3n - 5" },
          { question: "Which are like terms: 3a, 5b, -2a, 7ab?", solution: "3a and -2a are like terms (both have just 'a')" }
        ]
      },
      {
        title: "3.2 Algebraic Operations",
        keyPoints: [
          "Simplify by collecting like terms: 3x + 5x - 2x = 6x",
          "Adding/subtracting: only combine like terms. 4a + 3b - a + 2b = 3a + 5b",
          "Multiplying terms: multiply coefficients, combine variables. 3a x 4b = 12ab",
          "Dividing terms: divide coefficients, cancel common variables. 12xy ÷ 4x = 3y",
          "Expanding (Distributive Law): a(b + c) = ab + ac. Multiply each term inside the bracket.",
          "Factorisation is the reverse of expanding: find the common factor and put it outside",
          "6x + 9 = 3(2x + 3) because 3 is the HCF of 6 and 9"
        ],
        formulas: [
          { label: "Distributive law", value: "a(b + c) = ab + ac" },
          { label: "Collecting like terms", value: "3x + 5x = 8x, 4a - a = 3a" },
          { label: "Factorisation", value: "ab + ac = a(b + c)" }
        ],
        examples: [
          { question: "Simplify: 4a + 3b - 2a + 5b", solution: "(4a - 2a) + (3b + 5b) = 2a + 8b" },
          { question: "Expand: 3(2x + 5)", solution: "3 x 2x + 3 x 5 = 6x + 15" },
          { question: "Factorise: 10x - 15", solution: "HCF is 5. So 5(2x - 3)" }
        ]
      },
      {
        title: "3.3 Solving Equations",
        keyPoints: [
          "An equation has an equals sign: 2x + 3 = 11",
          "Solving means finding the value of the unknown that makes the equation true",
          "Balance method: whatever you do to one side, you must do to the other",
          "One-step equations: undo one operation. x + 5 = 12 → x = 7",
          "Two/multi-step equations: undo operations in reverse BODMAS order",
          "Substitution: replace a variable with a number to evaluate. If x = 4, then 3x + 7 = 19",
          "Always check your answer by substituting back into the original equation"
        ],
        formulas: [
          { label: "Inverse operations", value: "Addition ↔ Subtraction, Multiplication ↔ Division" }
        ],
        examples: [
          { question: "Solve: 2x + 5 = 17", solution: "Subtract 5: 2x = 12. Divide by 2: x = 6. Check: 2(6)+5 = 17 ✓" },
          { question: "Solve: 3(x + 2) = 21", solution: "Divide by 3: x + 2 = 7. Subtract 2: x = 5" },
          { question: "If a = 3 and b = -2, find 2a² - 3b", solution: "2(9) - 3(-2) = 18 + 6 = 24" }
        ]
      },
      {
        title: "3.4 The Cartesian Plane",
        keyPoints: [
          "The Cartesian plane has a horizontal x-axis and vertical y-axis, crossing at the origin (0,0)",
          "A point is written as (x, y) — go along x first, then up/down y",
          "Quadrant 1: (+,+), Quadrant 2: (-,+), Quadrant 3: (-,-), Quadrant 4: (+,-)",
          "A linear relationship forms a straight line when plotted: y = 2x + 1",
          "To plot a linear relationship: make a table of values, plot points, join with a straight line",
          "The gradient (slope) describes how steep the line is",
          "The y-intercept is where the line crosses the y-axis"
        ],
        formulas: [
          { label: "Midpoint", value: "M = ((x₁+x₂)/2, (y₁+y₂)/2)" },
          { label: "Linear rule", value: "y = mx + c, where m = gradient, c = y-intercept" }
        ],
        examples: [
          { question: "Plot the point (-3, 4)", solution: "From origin: move 3 left, then 4 up. This is in Quadrant 2." },
          { question: "Find the midpoint of (2, 6) and (8, 10)", solution: "M = ((2+8)/2, (6+10)/2) = (5, 8)" },
          { question: "Complete the table for y = 2x + 1 when x = 0, 1, 2, 3", solution: "y = 1, 3, 5, 7. Plot these points and join." }
        ]
      },
      {
        title: "3.5 Number Patterns and Sequences",
        keyPoints: [
          "A sequence is an ordered list of numbers following a rule",
          "An arithmetic sequence has a constant difference between consecutive terms",
          "Common difference (d) = second term - first term",
          "The nth term rule lets you find any term: Tₙ = a + (n-1) x d",
          "To find the rule: identify the common difference and use the formula",
          "Tables of values help you see patterns and form algebraic rules"
        ],
        formulas: [
          { label: "nth term of arithmetic sequence", value: "Tₙ = a + (n - 1) x d, where a = first term, d = common difference" }
        ],
        examples: [
          { question: "Find the next two terms: 5, 11, 17, 23, ...", solution: "d = 6. Next: 29, 35" },
          { question: "Find the 10th term: 5, 8, 11, 14, ...", solution: "a=5, d=3. T₁₀ = 5 + 9x3 = 32" },
          { question: "Find the 20th term: 7, 10, 13, 16, ...", solution: "a=7, d=3. T₂₀ = 7 + 19x3 = 64" }
        ]
      }
    ]
  },
  {
    topic: "Measurement",
    color: "#d97706",
    bgColor: "#fffbeb",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "4.1 Units of Length, Area, and Volume",
        keyPoints: [
          "Length units: mm, cm, m, km. Convert: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm",
          "Area units: mm², cm², m², km², hectares. 1 m² = 10,000 cm²",
          "Volume units: mm³, cm³, m³. 1 m³ = 1,000,000 cm³",
          "Capacity: 1 cm³ = 1 mL, 1000 mL = 1 L, 1 m³ = 1000 L = 1 kL",
          "To convert area: square the conversion factor. 1 m = 100 cm, so 1 m² = 10,000 cm²",
          "To convert volume: cube the conversion factor. 1 m = 100 cm, so 1 m³ = 1,000,000 cm³"
        ],
        formulas: [
          { label: "Length conversions", value: "x1000: km→m, x100: m→cm, x10: cm→mm" },
          { label: "Capacity", value: "1 cm³ = 1 mL, 1000 cm³ = 1 L, 1 m³ = 1 kL" }
        ],
        examples: [
          { question: "Convert 3.5 m² to cm²", solution: "3.5 x 10,000 = 35,000 cm²" },
          { question: "A tank is 60,000 cm³. How many litres?", solution: "60,000 ÷ 1000 = 60 L" },
          { question: "Convert 2.5 km to mm", solution: "2.5 x 1000 x 100 x 10 = 2,500,000 mm" }
        ]
      },
      {
        title: "4.2 Perimeter",
        keyPoints: [
          "Perimeter is the total distance around the outside of a shape",
          "Rectangle: P = 2(l + w). Square: P = 4s",
          "For composite shapes: add all outer sides, don't include internal edges",
          "You may need to work out missing side lengths first",
          "Perimeter is measured in units of length (cm, m, km)"
        ],
        formulas: [
          { label: "Rectangle perimeter", value: "P = 2(l + w)" },
          { label: "Square perimeter", value: "P = 4s" }
        ],
        examples: [
          { question: "Rectangle 9 m by 4 m", solution: "P = 2(9+4) = 26 m" },
          { question: "An equilateral triangle with side 9 cm", solution: "P = 3 x 9 = 27 cm" },
          { question: "Square with perimeter 36 cm. Side length?", solution: "s = 36 ÷ 4 = 9 cm" }
        ]
      },
      {
        title: "4.3 Area of Basic Shapes",
        keyPoints: [
          "Area measures the space inside a 2D shape, in square units (cm², m²)",
          "Rectangle: A = length x width",
          "Triangle: A = 1/2 x base x height (height must be perpendicular to base)",
          "Parallelogram: A = base x perpendicular height",
          "For composite shapes: break into rectangles and triangles, then add or subtract"
        ],
        formulas: [
          { label: "Rectangle", value: "A = l x w" },
          { label: "Triangle", value: "A = 1/2 x b x h" },
          { label: "Parallelogram", value: "A = b x h" }
        ],
        examples: [
          { question: "Rectangle 12m x 8m", solution: "A = 96 m²" },
          { question: "Triangle: base 14cm, height 6cm", solution: "A = 1/2 x 14 x 6 = 42 cm²" },
          { question: "Composite: rectangle 8x5cm with triangle on top (base 8, height 3)", solution: "40 + 12 = 52 cm²" }
        ]
      },
      {
        title: "4.4 Volume of Prisms",
        keyPoints: [
          "Volume measures 3D space, in cubic units (cm³, m³)",
          "A prism has the same cross-section all the way through",
          "Volume = area of cross-section x length",
          "Rectangular prism: V = l x w x h",
          "Triangular prism: V = (1/2 x b x h) x length"
        ],
        formulas: [
          { label: "Rectangular prism", value: "V = l x w x h" },
          { label: "Triangular prism", value: "V = (1/2 x b x h) x l" },
          { label: "Any prism", value: "V = Area of cross-section x length" }
        ],
        examples: [
          { question: "Box: 5cm x 4cm x 3cm", solution: "V = 60 cm³" },
          { question: "Fish tank 50x30x40 cm. Litres?", solution: "V = 60,000 cm³ = 60 L" },
          { question: "Triangular prism: base 6, height 4, length 10", solution: "V = 12 x 10 = 120 cm³" }
        ]
      },
      {
        title: "4.5 Circles",
        keyPoints: [
          "Parts: centre, radius (centre to edge), diameter (across through centre), circumference (perimeter)",
          "Diameter = 2 x radius. Radius = diameter ÷ 2",
          "Pi (π) ≈ 3.14159... It's the ratio of circumference to diameter",
          "Circumference = π x d = 2πr",
          "Area = πr²",
          "A semicircle is half a circle. Its perimeter includes the curved part plus the diameter"
        ],
        formulas: [
          { label: "Circumference", value: "C = πd = 2πr" },
          { label: "Area", value: "A = πr²" },
          { label: "Semicircle perimeter", value: "P = πr + 2r = r(π + 2)" }
        ],
        examples: [
          { question: "Circle with radius 7 cm. Find circumference.", solution: "C = 2 x π x 7 = 44 cm (using π ≈ 22/7)" },
          { question: "Circle with radius 5 cm. Find area.", solution: "A = π x 5² = 25π ≈ 78.5 cm²" },
          { question: "Semicircle with diameter 14 cm. Find perimeter.", solution: "Curved part = πd/2 = 22 cm. Total = 22 + 14 = 36 cm" }
        ]
      },
      {
        title: "4.6 Angles",
        keyPoints: [
          "Acute: < 90°. Right: = 90°. Obtuse: 90°-180°. Straight: 180°. Reflex: 180°-360°",
          "Complementary angles add to 90°",
          "Supplementary angles add to 180° (on a straight line)",
          "Vertically opposite angles are equal",
          "Angles at a point add to 360°",
          "Parallel lines with a transversal create: corresponding angles (F, equal), alternate angles (Z, equal), co-interior angles (C, add to 180°)",
          "Angles in a triangle sum to 180°. In a quadrilateral: 360°",
          "Interior angles of an n-sided polygon: (n - 2) x 180°",
          "Exterior angles of any polygon always sum to 360°"
        ],
        formulas: [
          { label: "Triangle angles", value: "Sum = 180°" },
          { label: "Quadrilateral angles", value: "Sum = 360°" },
          { label: "Polygon interior angles", value: "(n - 2) x 180°" }
        ],
        examples: [
          { question: "Two angles are supplementary. One is 115°.", solution: "180° - 115° = 65°" },
          { question: "Triangle angles: 70° and 55°. Third?", solution: "180° - 70° - 55° = 55°" },
          { question: "Interior angles of a pentagon", solution: "(5-2) x 180° = 540°" }
        ]
      }
    ]
  },
  {
    topic: "Space (Geometry)",
    color: "#0891b2",
    bgColor: "#ecfeff",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "5.1 Classifying 2D Shapes",
        keyPoints: [
          "Triangles by sides: equilateral (3 equal), isosceles (2 equal), scalene (all different)",
          "Triangles by angles: acute (all < 90°), right (one = 90°), obtuse (one > 90°)",
          "Polygons: 3=triangle, 4=quadrilateral, 5=pentagon, 6=hexagon, 7=heptagon, 8=octagon",
          "Regular polygon: all sides AND all angles are equal",
          "Quadrilaterals: square (4 equal sides, 4 right angles), rectangle (opposite sides equal, 4 right angles), parallelogram (opposite sides parallel and equal), rhombus (4 equal sides), trapezium (one pair of parallel sides), kite (2 pairs of adjacent equal sides)"
        ],
        formulas: [
          { label: "Each angle of regular polygon", value: "(n - 2) x 180° / n" }
        ],
        examples: [
          { question: "Name a shape with 4 equal sides and no right angles", solution: "Rhombus" },
          { question: "An isosceles triangle has base angle 70°. Top angle?", solution: "180° - 70° - 70° = 40°" },
          { question: "Each interior angle of a regular hexagon", solution: "(6-2) x 180° / 6 = 720° / 6 = 120°" }
        ]
      },
      {
        title: "5.2 Representing 3D Objects",
        keyPoints: [
          "3D objects have faces (flat), edges (where faces meet), vertices (corners)",
          "Euler's formula: Faces + Vertices - Edges = 2",
          "Common 3D shapes: cube, rectangular prism, triangular prism, cylinder, cone, sphere, pyramid",
          "A net is a 2D shape that folds into a 3D object",
          "Isometric drawing shows 3D on a dot grid using 30° angles",
          "Different representations: photo (realistic), diagram (simplified), isometric (3D on 2D), net (unfolded)",
          "Cube: 6 faces, 12 edges, 8 vertices. Triangular prism: 5 faces, 9 edges, 6 vertices"
        ],
        formulas: [
          { label: "Euler's formula", value: "F + V - E = 2" }
        ],
        examples: [
          { question: "Cube: faces, edges, vertices?", solution: "6 faces, 12 edges, 8 vertices. Check: 6+8-12=2 ✓" },
          { question: "Net of a triangular prism", solution: "2 triangles + 3 rectangles" },
          { question: "Shape: 5 faces, 8 edges, 5 vertices", solution: "Square-based pyramid. 5+5-8=2 ✓" }
        ]
      },
      {
        title: "5.3 Transformations",
        keyPoints: [
          "Translation (slide): every point moves same distance in same direction. Described as (right/left, up/down)",
          "Rotation (turn): shape turns around a centre point by a given angle and direction",
          "Reflection (flip): mirror image across a line of reflection",
          "All three transformations keep the shape congruent (same size and shape)",
          "Describe a translation: 'right 3, up 2' or as a vector",
          "Describe a rotation: centre, angle, direction (clockwise/anticlockwise)",
          "Describe a reflection: state the mirror line (x-axis, y-axis, x = 2, etc.)",
          "90° clockwise rotation about origin: (x, y) → (y, -x)",
          "Reflection in x-axis: (x, y) → (x, -y). In y-axis: (x, y) → (-x, y)"
        ],
        formulas: [
          { label: "Translation", value: "(x, y) → (x + a, y + b)" },
          { label: "Reflection in x-axis", value: "(x, y) → (x, -y)" },
          { label: "Reflection in y-axis", value: "(x, y) → (-x, y)" },
          { label: "90° clockwise rotation", value: "(x, y) → (y, -x)" }
        ],
        examples: [
          { question: "(3, 2) translated 4 right and 1 down", solution: "(3+4, 2-1) = (7, 1)" },
          { question: "(3, 5) reflected in x-axis", solution: "(3, -5)" },
          { question: "(4, -1) reflected in y-axis", solution: "(-4, -1)" }
        ]
      }
    ]
  },
  {
    topic: "Statistics",
    color: "#dc2626",
    bgColor: "#fef2f2",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "6.1 Types of Data and Collection",
        keyPoints: [
          "Categorical data: categories/labels. E.g. favourite colour, transport type. Can be nominal (no order) or ordinal (has order)",
          "Numerical data: numbers. Can be discrete (counted, whole numbers: number of pets) or continuous (measured: height, weight)",
          "Primary data: collected yourself through surveys, experiments, observation",
          "Secondary data: collected by someone else (internet, books, databases)",
          "Good survey questions are clear, unbiased, and have appropriate response options",
          "Census: surveys everyone. Sample: surveys a subset of the population",
          "A good sample is random and representative of the whole population"
        ],
        formulas: [],
        examples: [
          { question: "Is 'shoe size' discrete or continuous?", solution: "Discrete — shoe sizes are specific values (6, 6.5, 7), not any value in a range" },
          { question: "Is 'favourite sport' categorical or numerical?", solution: "Categorical — it's a label/category, not a number" },
          { question: "Why is 'Don't you love pizza?' a bad survey question?", solution: "It's a leading/biased question. Better: 'How much do you enjoy pizza? (1-5)'" }
        ]
      },
      {
        title: "6.2 Measures of Central Tendency",
        keyPoints: [
          "Mean (average): sum of all values ÷ number of values",
          "Median: middle value when ordered. For even count: average the two middle values",
          "Mode: most frequent value. Can have 0, 1, or multiple modes",
          "Range: highest - lowest. Shows the spread of data",
          "Mean is affected by outliers. Median is more resistant.",
          "Use mode for categorical data (most popular choice)",
          "Use median when there are extreme values/outliers",
          "Use mean when data is evenly spread with no outliers"
        ],
        formulas: [
          { label: "Mean", value: "Mean = Sum of values / Number of values" },
          { label: "Range", value: "Range = Maximum - Minimum" }
        ],
        examples: [
          { question: "Mean of 12, 15, 18, 11, 14", solution: "Sum = 70. Mean = 70 ÷ 5 = 14" },
          { question: "Median of 3, 7, 1, 9, 5", solution: "Order: 1,3,5,7,9. Median = 5" },
          { question: "Mode of 2, 5, 5, 8, 3, 5, 9", solution: "Mode = 5 (appears 3 times)" }
        ]
      },
      {
        title: "6.3 Types of Graphs",
        keyPoints: [
          "Stem-and-leaf plot: splits numbers into stem (tens) and leaf (ones). Key: 3|5 = 35. Leaves must be ordered.",
          "Dot plots: dots above a number line showing frequency. Good for small data sets.",
          "Column/bar graphs: bars showing frequency of categories. Can be vertical or horizontal.",
          "Line graphs: points connected by lines showing change over time (time on x-axis)",
          "Always include a title, labelled axes, consistent scale, and a key (if needed)",
          "Choose the right graph: line for trends over time, bar for categories, stem-and-leaf for seeing all data values"
        ],
        formulas: [],
        examples: [
          { question: "Data: 23,25,31,31,35,42. Stem-and-leaf plot:", solution: "2|3 5\n3|1 1 5\n4|2\nKey: 2|3 = 23" },
          { question: "Dot plot has 3 dots above 5, 2 above 6, 4 above 7. Mode?", solution: "Mode = 7 (highest frequency, 4 dots)" },
          { question: "Which graph for temperature change over a week?", solution: "Line graph — shows change over time" }
        ]
      },
      {
        title: "6.4 Analysing Data Displays",
        keyPoints: [
          "Skew: data bunched to one side. Positively skewed (tail to right), negatively skewed (tail to left), symmetric (balanced)",
          "Outliers: extreme values far from the rest of the data. They can distort the mean.",
          "When data is skewed or has outliers, median is a better measure than mean",
          "When data is symmetric with no outliers, mean is appropriate",
          "Always describe data using both a measure of centre (mean/median) AND a measure of spread (range)",
          "Compare data sets: 'Group A scored higher on average (mean 72 vs 68) but was less consistent (range 30 vs 15)'"
        ],
        formulas: [],
        examples: [
          { question: "Data: 2,3,3,4,4,5,5,5,20. Is there an outlier?", solution: "Yes, 20 is an outlier — it's far from the cluster. Use median (4) not mean (5.67)." },
          { question: "Class A: mean=72, range=30. Class B: mean=68, range=15. Compare.", solution: "A scored higher on average but B was more consistent (smaller range)." },
          { question: "A set of test scores is bunched near 90 with a tail towards 50. What skew?", solution: "Negatively skewed — tail extends to the left (lower values)" }
        ]
      },
      {
        title: "6.5 Conducting Statistical Investigations",
        keyPoints: [
          "Step 1: Pose a question — make it specific and measurable",
          "Step 2: Plan data collection — decide on census or sample, primary or secondary",
          "Step 3: Collect the data — use surveys, observations, experiments",
          "Step 4: Organise and display — create appropriate tables and graphs",
          "Step 5: Analyse — calculate mean, median, mode, range. Look for patterns.",
          "Step 6: Interpret and conclude — answer the original question with evidence",
          "Report findings clearly, referencing your data and graphs"
        ],
        formulas: [],
        examples: [
          { question: "Investigate: 'Do Year 7 students get enough sleep?'", solution: "Survey students on hours of sleep. Display with dot plot. Calculate mean hours. Compare to recommended 9-11 hours. Conclude with evidence." },
          { question: "What makes a good statistical question?", solution: "It should be specific, measurable, and require data collection. E.g. 'What is the most common way Year 7 students get to school?'" }
        ]
      }
    ]
  },
  {
    topic: "Probability",
    color: "#be185d",
    bgColor: "#fdf2f8",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "7.1 The Language of Probability",
        keyPoints: [
          "Probability measures how likely an event is to occur",
          "Scale: 0 (impossible) to 1 (certain). 0.5 = even chance",
          "Words to describe likelihood: impossible, unlikely, even chance, likely, certain",
          "An experiment is a repeatable process with uncertain outcomes (rolling a die)",
          "An outcome is a single result (rolling a 4)",
          "An event is a set of outcomes (rolling an even number = {2, 4, 6})",
          "A trial is one performance of the experiment"
        ],
        formulas: [],
        examples: [
          { question: "Describe the probability of rolling a 7 on a standard die", solution: "Impossible (probability = 0)" },
          { question: "Describe the probability of getting heads on a fair coin", solution: "Even chance (probability = 0.5 or 1/2)" },
          { question: "Place on 0-1 scale: 'It will rain tomorrow in the desert'", solution: "Close to 0 — unlikely but not impossible" }
        ]
      },
      {
        title: "7.2 Sample Space and Simple Events",
        keyPoints: [
          "The sample space is the set of ALL possible outcomes",
          "Coin: {H, T}. Die: {1, 2, 3, 4, 5, 6}. Two coins: {HH, HT, TH, TT}",
          "For two-step experiments: use a table or tree diagram to list all outcomes",
          "Certain events: probability = 1. Impossible events: probability = 0",
          "P(event) = Number of favourable outcomes / Total number of outcomes",
          "P(not A) = 1 - P(A). This is the complement.",
          "All probabilities in a sample space sum to 1"
        ],
        formulas: [
          { label: "Probability", value: "P(event) = Favourable outcomes / Total outcomes" },
          { label: "Complement", value: "P(not A) = 1 - P(A)" },
          { label: "Two-step experiments", value: "Total outcomes = outcomes₁ x outcomes₂" }
        ],
        examples: [
          { question: "P(blue) if bag has 4 red, 3 blue, 5 green?", solution: "Total = 12. P(blue) = 3/12 = 1/4" },
          { question: "P(even number on a die)?", solution: "Even: 2,4,6. P = 3/6 = 1/2" },
          { question: "P(NOT red) if P(red) = 3/8?", solution: "P(not red) = 1 - 3/8 = 5/8" }
        ]
      },
      {
        title: "7.3 Theoretical and Experimental Probability",
        keyPoints: [
          "Theoretical probability: calculated mathematically from equally likely outcomes",
          "Experimental probability: based on actual results from trials",
          "Experimental P(event) = Times event occurred / Total number of trials",
          "Expected frequency = P(event) x number of trials",
          "The more trials you do, the closer experimental probability gets to theoretical (Law of Large Numbers)",
          "Real-world probability: when outcomes aren't equally likely, we use experimental data or historical frequency",
          "Weather forecasts, medical statistics, and sports statistics use experimental probability"
        ],
        formulas: [
          { label: "Experimental probability", value: "P(event) = Frequency of event / Total trials" },
          { label: "Expected frequency", value: "Expected = P(event) x Number of trials" }
        ],
        examples: [
          { question: "Die rolled 60 times. Expected number of 3s?", solution: "P(3) = 1/6. Expected = 1/6 x 60 = 10 times" },
          { question: "50 spins: red 18 times. Experimental P(red)?", solution: "P(red) = 18/50 = 0.36 = 36%" },
          { question: "Coin flipped 100 times: 53 heads. Is it fair?", solution: "P(heads) = 53/100 = 53%. Close to 50%, so likely fair. More trials would give a better answer." }
        ]
      }
    ]
  },
  {
    topic: "Exam & Study Tips",
    color: "#475569",
    bgColor: "#f8fafc",
    source: "ATAR Notes aligned",
    subtopics: [
      {
        title: "NAPLAN Exam Strategies",
        keyPoints: [
          "Read each question carefully — underline key words and numbers",
          "Show all working out, even for multiple choice (helps you check your answer)",
          "Use estimation to check if your answer is reasonable before selecting",
          "For 'which is closest' questions: round numbers first, then calculate",
          "Manage your time: don't spend too long on one question. Skip and come back.",
          "Eliminate obviously wrong answers first to improve your chances",
          "For word problems: identify what is being asked, what information is given, what operation to use",
          "Double-check units: are they asking for cm or m? mL or L?",
          "Use diagrams to help visualise geometry and measurement problems",
          "Practise with past NAPLAN papers under timed conditions"
        ],
        formulas: [],
        examples: [
          { question: "Exam tip: How to tackle a word problem", solution: "1. Read it twice. 2. Underline numbers and key words. 3. Decide the operation. 4. Set up the calculation. 5. Solve. 6. Check — does the answer make sense?" },
          { question: "Exam tip: Estimation check", solution: "If you calculate 47 x 23 = 1081, estimate: 50 x 20 = 1000. Your answer (1081) is close, so it's likely correct." }
        ]
      },
      {
        title: "Effective Study Habits",
        keyPoints: [
          "Space your study: review regularly (not just before exams). Spaced repetition beats cramming.",
          "Active recall: test yourself rather than just re-reading notes",
          "Practice problems: maths improves through doing, not just reading",
          "Use worked examples: study the solution method, then try similar problems yourself",
          "Make summary sheets: condense each topic to one page of key formulas and methods",
          "Teach someone else: explaining a concept is the best way to understand it",
          "Identify weak areas: spend more time on topics you find difficult",
          "Use past NAPLAN papers for realistic practice",
          "Get enough sleep (9-11 hours recommended for ages 12-13) — your brain consolidates learning during sleep",
          "Take breaks: study in 25-30 minute blocks with 5 minute breaks (Pomodoro technique)"
        ],
        formulas: [],
        examples: [
          { question: "How to make a summary sheet", solution: "For each topic, write: 1. Key formulas 2. Method steps for common question types 3. One worked example 4. Common mistakes to avoid" },
          { question: "How to use this app effectively", solution: "1. Review notes for a topic first. 2. Do a practice exam on Medium (past papers). 3. Check which subtopics you got wrong. 4. Re-read those notes. 5. Do a Hard practice to challenge yourself." }
        ]
      }
    ]
  }
];
