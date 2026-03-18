export const NOTES_DATA = [
  {
    topic: "Number & Algebra",
    color: "#4f46e5",
    bgColor: "#eef2ff",
    subtopics: [
      {
        title: "Integers and Order of Operations",
        keyPoints: [
          "Integers include all positive and negative whole numbers, and zero: ...  -3, -2, -1, 0, 1, 2, 3 ...",
          "Use a number line to compare and order integers. Numbers to the right are always greater.",
          "Adding a negative is the same as subtracting: 5 + (-3) = 5 - 3 = 2",
          "Subtracting a negative is the same as adding: 5 - (-3) = 5 + 3 = 8",
          "Multiplying/dividing two negatives gives a positive: (-4) x (-3) = 12",
          "Multiplying/dividing a positive and a negative gives a negative: 6 x (-2) = -12"
        ],
        formulas: [
          { label: "BODMAS / Order of Operations", value: "Brackets → Orders (powers/roots) → Division & Multiplication (left to right) → Addition & Subtraction (left to right)" }
        ],
        examples: [
          { question: "Calculate: 3 + 4 x 2", solution: "Multiplication first: 4 x 2 = 8, then 3 + 8 = 11" },
          { question: "Calculate: (6 + 2) x 3 - 4", solution: "Brackets first: 8 x 3 - 4 = 24 - 4 = 20" },
          { question: "Calculate: -5 + (-3) - (-2)", solution: "-5 + (-3) = -8, then -8 - (-2) = -8 + 2 = -6" }
        ]
      },
      {
        title: "Fractions",
        keyPoints: [
          "A fraction represents a part of a whole: numerator (top) / denominator (bottom)",
          "Equivalent fractions have the same value: 1/2 = 2/4 = 3/6",
          "To simplify a fraction, divide both parts by their highest common factor (HCF)",
          "To add/subtract fractions, you need a common denominator",
          "To multiply fractions, multiply numerators together and denominators together",
          "To divide fractions, flip the second fraction (reciprocal) and multiply",
          "A mixed number has a whole part and a fraction: 2 3/4. Convert to improper: (2 x 4 + 3)/4 = 11/4"
        ],
        formulas: [
          { label: "Adding fractions", value: "a/b + c/d = (ad + bc) / bd" },
          { label: "Multiplying fractions", value: "a/b x c/d = ac / bd" },
          { label: "Dividing fractions", value: "a/b ÷ c/d = a/b x d/c" }
        ],
        examples: [
          { question: "Calculate: 2/3 + 1/4", solution: "Common denominator is 12: 8/12 + 3/12 = 11/12" },
          { question: "Calculate: 3/5 x 2/7", solution: "3 x 2 = 6, 5 x 7 = 35, so 6/35" },
          { question: "Calculate: 4/9 ÷ 2/3", solution: "4/9 x 3/2 = 12/18 = 2/3" }
        ]
      },
      {
        title: "Decimals and Place Value",
        keyPoints: [
          "Place value: ones . tenths hundredths thousandths (e.g. 3.256)",
          "To compare decimals, compare digit by digit from left to right",
          "Adding/subtracting decimals: line up the decimal points",
          "Multiplying decimals: ignore decimal points, multiply, then count total decimal places",
          "Dividing by a decimal: multiply both numbers by 10/100 to make divisor a whole number",
          "Rounding: look at the digit after the rounding place — if 5 or more, round up"
        ],
        formulas: [
          { label: "Converting decimal to fraction", value: "0.75 = 75/100 = 3/4 (simplify by HCF)" },
          { label: "Converting fraction to decimal", value: "Divide numerator by denominator: 3/8 = 3 ÷ 8 = 0.375" }
        ],
        examples: [
          { question: "Round 3.467 to one decimal place", solution: "Look at hundredths digit (6). Since 6 ≥ 5, round up: 3.5" },
          { question: "Calculate: 2.4 x 0.3", solution: "24 x 3 = 72. Two decimal places total, so 0.72" },
          { question: "Order from smallest: 0.45, 0.405, 0.5", solution: "0.405, 0.45, 0.5" }
        ]
      },
      {
        title: "Percentages",
        keyPoints: [
          "Percent means 'per hundred': 45% = 45/100 = 0.45",
          "To convert fraction to percentage: multiply by 100. E.g. 3/4 x 100 = 75%",
          "To convert percentage to decimal: divide by 100. E.g. 35% = 0.35",
          "To find a percentage of a number: multiply the number by the percentage as a decimal",
          "Percentage increase/decrease: find the difference, divide by original, multiply by 100",
          "Common equivalents: 1/2 = 50%, 1/4 = 25%, 1/5 = 20%, 1/10 = 10%, 3/4 = 75%"
        ],
        formulas: [
          { label: "Percentage of a number", value: "Amount = Percentage/100 x Total" },
          { label: "Percentage change", value: "% change = (Difference / Original) x 100" }
        ],
        examples: [
          { question: "Find 30% of 250", solution: "0.30 x 250 = 75" },
          { question: "A shirt costs $80. It's 25% off. What's the sale price?", solution: "Discount = 0.25 x 80 = $20. Sale price = $80 - $20 = $60" },
          { question: "A score went from 40 to 50. What is the percentage increase?", solution: "Increase = 10. % increase = (10/40) x 100 = 25%" }
        ]
      },
      {
        title: "Ratios and Proportions",
        keyPoints: [
          "A ratio compares two or more quantities: 3:5 means 'for every 3 of one, there are 5 of the other'",
          "Simplify ratios by dividing all parts by their HCF: 12:8 = 3:2",
          "Equivalent ratios: multiply or divide all parts by the same number",
          "To share an amount in a ratio: find total parts, divide amount by total, multiply by each part",
          "A proportion is when two ratios are equal: a/b = c/d",
          "Unitary method: find the value of one unit first, then scale up"
        ],
        formulas: [
          { label: "Sharing in a ratio", value: "Share = (Part / Total parts) x Amount" },
          { label: "Cross multiplication", value: "If a/b = c/d, then a x d = b x c" }
        ],
        examples: [
          { question: "Share $120 in the ratio 3:5", solution: "Total parts = 8. One part = $120 ÷ 8 = $15. Shares: 3 x $15 = $45 and 5 x $15 = $75" },
          { question: "Simplify the ratio 24:36", solution: "HCF of 24 and 36 is 12. So 24:36 = 2:3" },
          { question: "If 4 books cost $30, how much do 7 books cost?", solution: "One book = $30 ÷ 4 = $7.50. Seven books = 7 x $7.50 = $52.50" }
        ]
      },
      {
        title: "Algebraic Expressions",
        keyPoints: [
          "A variable is a letter that represents an unknown number (e.g. x, y, n)",
          "A term is a number, variable, or product of both: 5x, -3y, 7",
          "Like terms have the same variables with the same powers: 3x and 5x are like terms",
          "Simplify by collecting like terms: 3x + 2y + 5x - y = 8x + y",
          "Expanding brackets: multiply each term inside by the term outside",
          "The coefficient is the number in front of a variable: in 7x, the coefficient is 7"
        ],
        formulas: [
          { label: "Expanding single bracket", value: "a(b + c) = ab + ac" },
          { label: "Substitution", value: "Replace the variable with a given value and calculate" }
        ],
        examples: [
          { question: "Simplify: 4a + 3b - 2a + 5b", solution: "Collect like terms: (4a - 2a) + (3b + 5b) = 2a + 8b" },
          { question: "Expand: 3(2x + 5)", solution: "3 x 2x + 3 x 5 = 6x + 15" },
          { question: "If x = 4, find the value of 3x + 7", solution: "3(4) + 7 = 12 + 7 = 19" }
        ]
      },
      {
        title: "Linear Equations",
        keyPoints: [
          "An equation has an equals sign (=) and states that two expressions have the same value",
          "Solving means finding the value of the unknown variable",
          "Whatever you do to one side, you must do to the other side (balance method)",
          "One-step equations: undo one operation (e.g. x + 5 = 12 → x = 7)",
          "Two-step equations: undo two operations, reverse BODMAS order",
          "Always check your answer by substituting it back into the original equation"
        ],
        formulas: [
          { label: "Inverse operations", value: "Addition ↔ Subtraction, Multiplication ↔ Division" }
        ],
        examples: [
          { question: "Solve: x + 8 = 15", solution: "Subtract 8 from both sides: x = 15 - 8 = 7" },
          { question: "Solve: 3x - 4 = 11", solution: "Add 4: 3x = 15. Divide by 3: x = 5. Check: 3(5) - 4 = 11 ✓" },
          { question: "Solve: x/2 + 3 = 10", solution: "Subtract 3: x/2 = 7. Multiply by 2: x = 14. Check: 14/2 + 3 = 10 ✓" }
        ]
      },
      {
        title: "Number Patterns and Sequences",
        keyPoints: [
          "A sequence is an ordered list of numbers following a rule",
          "An arithmetic sequence has a constant difference between consecutive terms",
          "The common difference (d) = second term - first term",
          "To find the next term: add the common difference to the last term",
          "A rule for the nth term lets you find any term without listing them all",
          "Look for patterns in adding, subtracting, multiplying, or dividing"
        ],
        formulas: [
          { label: "nth term of arithmetic sequence", value: "Tn = a + (n - 1) x d, where a = first term, d = common difference" }
        ],
        examples: [
          { question: "Find the next two terms: 3, 7, 11, 15, ...", solution: "Common difference = 4. Next terms: 19, 23" },
          { question: "Find the 10th term: 5, 8, 11, 14, ...", solution: "a = 5, d = 3. T10 = 5 + (10-1) x 3 = 5 + 27 = 32" },
          { question: "Write a rule for: 2, 5, 8, 11, ...", solution: "a = 2, d = 3. Tn = 2 + (n-1) x 3 = 3n - 1" }
        ]
      },
      {
        title: "Factors and Multiples (HCF, LCM)",
        keyPoints: [
          "Factors are numbers that divide evenly into another number. Factors of 12: 1, 2, 3, 4, 6, 12",
          "Multiples are the result of multiplying a number by integers. Multiples of 5: 5, 10, 15, 20, ...",
          "A prime number has exactly two factors: 1 and itself. E.g. 2, 3, 5, 7, 11, 13",
          "Prime factorisation: breaking a number into a product of primes using a factor tree",
          "HCF (Highest Common Factor): the largest factor shared by two or more numbers",
          "LCM (Lowest Common Multiple): the smallest multiple shared by two or more numbers"
        ],
        formulas: [
          { label: "Finding HCF", value: "List all factors of each number, find the largest common one. Or use prime factorisation — multiply common primes." },
          { label: "Finding LCM", value: "List multiples until you find a common one. Or use prime factorisation — multiply all primes at their highest power." }
        ],
        examples: [
          { question: "Find the HCF of 18 and 24", solution: "Factors of 18: 1,2,3,6,9,18. Factors of 24: 1,2,3,4,6,8,12,24. HCF = 6" },
          { question: "Find the LCM of 6 and 8", solution: "Multiples of 6: 6,12,18,24... Multiples of 8: 8,16,24... LCM = 24" },
          { question: "Write 60 as a product of prime factors", solution: "60 = 2 x 30 = 2 x 2 x 15 = 2 x 2 x 3 x 5 = 2² x 3 x 5" }
        ]
      },
      {
        title: "Indices and Powers",
        keyPoints: [
          "An index (power/exponent) tells you how many times to multiply the base by itself",
          "5³ = 5 x 5 x 5 = 125. The base is 5, the index is 3",
          "Any number to the power of 0 equals 1: 7⁰ = 1",
          "Any number to the power of 1 equals itself: 9¹ = 9",
          "Squaring a number: n² (e.g. 6² = 36). Cubing: n³ (e.g. 4³ = 64)",
          "Square root (√) is the inverse of squaring: √49 = 7 because 7² = 49"
        ],
        formulas: [
          { label: "Multiplying same base", value: "aᵐ x aⁿ = aᵐ⁺ⁿ" },
          { label: "Dividing same base", value: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ" },
          { label: "Power of a power", value: "(aᵐ)ⁿ = aᵐˣⁿ" }
        ],
        examples: [
          { question: "Calculate: 2⁴", solution: "2 x 2 x 2 x 2 = 16" },
          { question: "Simplify: 3² x 3⁵", solution: "3²⁺⁵ = 3⁷ = 2187" },
          { question: "Find √144", solution: "12, because 12 x 12 = 144" }
        ]
      }
    ]
  },
  {
    topic: "Measurement & Geometry",
    color: "#059669",
    bgColor: "#ecfdf5",
    subtopics: [
      {
        title: "Area of Rectangles, Triangles, Parallelograms",
        keyPoints: [
          "Area measures the amount of space inside a 2D shape, measured in square units (cm², m²)",
          "Rectangle area = length x width",
          "Triangle area = 1/2 x base x height (height must be perpendicular to the base)",
          "Parallelogram area = base x perpendicular height (not the slant side)",
          "For composite shapes: break into simpler shapes, find each area, then add or subtract",
          "Always check units match before calculating"
        ],
        formulas: [
          { label: "Rectangle", value: "A = l x w" },
          { label: "Triangle", value: "A = 1/2 x b x h" },
          { label: "Parallelogram", value: "A = b x h" }
        ],
        examples: [
          { question: "Find the area of a rectangle 8 cm by 5 cm", solution: "A = 8 x 5 = 40 cm²" },
          { question: "Find the area of a triangle with base 10 m and height 6 m", solution: "A = 1/2 x 10 x 6 = 30 m²" },
          { question: "A parallelogram has base 12 cm and height 7 cm. Find the area.", solution: "A = 12 x 7 = 84 cm²" }
        ]
      },
      {
        title: "Perimeter of Composite Shapes",
        keyPoints: [
          "Perimeter is the total distance around the outside of a shape",
          "For a rectangle: perimeter = 2(length + width)",
          "For composite shapes: add up all the outer sides — don't include internal edges",
          "You may need to work out missing side lengths before calculating perimeter",
          "Watch for shapes made by combining or cutting standard shapes",
          "Always label all sides before adding them up"
        ],
        formulas: [
          { label: "Rectangle perimeter", value: "P = 2(l + w)" },
          { label: "Square perimeter", value: "P = 4s" },
          { label: "Circle circumference", value: "C = 2πr or C = πd" }
        ],
        examples: [
          { question: "Find the perimeter of a rectangle 9 m by 4 m", solution: "P = 2(9 + 4) = 2 x 13 = 26 m" },
          { question: "An L-shaped garden has outer sides of 10m, 6m, 4m, 3m, 6m, 3m. Find the perimeter.", solution: "P = 10 + 6 + 4 + 3 + 6 + 3 = 32 m" }
        ]
      },
      {
        title: "Volume of Prisms",
        keyPoints: [
          "Volume measures the amount of 3D space inside an object, measured in cubic units (cm³, m³)",
          "A prism has the same cross-section (shape) all the way through",
          "Volume of a prism = area of cross-section x length (or height)",
          "For a rectangular prism (box): V = length x width x height",
          "For a triangular prism: V = (1/2 x base x height of triangle) x length of prism",
          "Capacity: 1 cm³ = 1 mL, so 1000 cm³ = 1 L"
        ],
        formulas: [
          { label: "Rectangular prism", value: "V = l x w x h" },
          { label: "Triangular prism", value: "V = (1/2 x b x h) x l" },
          { label: "Any prism", value: "V = Area of cross-section x length" }
        ],
        examples: [
          { question: "Find the volume of a box 5 cm x 3 cm x 4 cm", solution: "V = 5 x 3 x 4 = 60 cm³" },
          { question: "A triangular prism has a triangle base 6 cm, height 4 cm, and length 10 cm", solution: "V = (1/2 x 6 x 4) x 10 = 12 x 10 = 120 cm³" },
          { question: "A fish tank is 40 cm x 25 cm x 30 cm. How many litres does it hold?", solution: "V = 40 x 25 x 30 = 30,000 cm³ = 30 L" }
        ]
      },
      {
        title: "Angles",
        keyPoints: [
          "An angle measures the amount of turn between two lines meeting at a point (vertex)",
          "Acute angle: less than 90°. Right angle: exactly 90°. Obtuse: between 90° and 180°",
          "Straight angle: 180°. Reflex angle: between 180° and 360°. Full turn: 360°",
          "Complementary angles add to 90°",
          "Supplementary angles add to 180° (angles on a straight line)",
          "Vertically opposite angles are equal (formed when two lines cross)",
          "Angles at a point add to 360°",
          "Co-interior (same side) angles between parallel lines add to 180°",
          "Alternate angles between parallel lines are equal (Z-shape)",
          "Corresponding angles between parallel lines are equal (F-shape)"
        ],
        formulas: [
          { label: "Angles in a triangle", value: "Sum = 180°" },
          { label: "Angles in a quadrilateral", value: "Sum = 360°" },
          { label: "Angles on a straight line", value: "Sum = 180°" }
        ],
        examples: [
          { question: "Two angles are complementary. One is 35°. Find the other.", solution: "90° - 35° = 55°" },
          { question: "A triangle has angles 70° and 55°. Find the third angle.", solution: "180° - 70° - 55° = 55°" },
          { question: "Two lines cross. One angle is 130°. Find the vertically opposite angle.", solution: "Vertically opposite angles are equal, so 130°. Adjacent angle = 180° - 130° = 50°" }
        ]
      },
      {
        title: "Properties of 2D Shapes",
        keyPoints: [
          "Triangles: equilateral (all sides/angles equal, 60° each), isosceles (2 equal sides, 2 equal angles), scalene (all different)",
          "Right-angled triangle: one angle is exactly 90°",
          "Quadrilaterals: 4-sided shapes. Sum of interior angles = 360°",
          "Square: 4 equal sides, 4 right angles. Rectangle: opposite sides equal, 4 right angles",
          "Parallelogram: opposite sides equal and parallel. Rhombus: all sides equal, opposite angles equal",
          "Trapezium: exactly one pair of parallel sides",
          "Kite: two pairs of adjacent equal sides",
          "Regular polygon: all sides and angles are equal"
        ],
        formulas: [
          { label: "Sum of interior angles", value: "(n - 2) x 180°, where n = number of sides" },
          { label: "Each angle of regular polygon", value: "(n - 2) x 180° / n" }
        ],
        examples: [
          { question: "Name a shape with 4 equal sides and no right angles", solution: "Rhombus" },
          { question: "Find the sum of interior angles of a hexagon", solution: "(6 - 2) x 180° = 4 x 180° = 720°" },
          { question: "An isosceles triangle has a base angle of 70°. Find the top angle.", solution: "180° - 70° - 70° = 40°" }
        ]
      },
      {
        title: "3D Objects and Their Nets",
        keyPoints: [
          "A 3D object (solid) has faces (flat surfaces), edges (where faces meet), and vertices (corners)",
          "A net is a 2D shape that folds up to make a 3D object",
          "Common 3D shapes: cube (6 square faces), rectangular prism (6 rectangular faces), triangular prism, cylinder, cone, sphere",
          "Euler's formula: Faces + Vertices - Edges = 2 (for all polyhedra)",
          "A cube net has 6 connected squares — there are 11 possible arrangements",
          "A triangular prism net has 2 triangles and 3 rectangles"
        ],
        formulas: [
          { label: "Euler's formula", value: "F + V - E = 2" }
        ],
        examples: [
          { question: "A cube has how many faces, edges, and vertices?", solution: "6 faces, 12 edges, 8 vertices. Check: 6 + 8 - 12 = 2 ✓" },
          { question: "Describe the net of a triangular prism", solution: "2 identical triangles + 3 rectangles arranged so they fold into the prism shape" },
          { question: "A shape has 5 faces, 8 edges, and 5 vertices. What is it?", solution: "Square-based pyramid. Check: 5 + 5 - 8 = 2 ✓" }
        ]
      },
      {
        title: "Transformations",
        keyPoints: [
          "Translation (slide): every point moves the same distance in the same direction. Described as 'right 3, up 2'",
          "Reflection (flip): a mirror image across a line of reflection. Each point is the same distance from the mirror line",
          "Rotation (turn): the shape turns around a fixed point (centre of rotation) by a given angle and direction (clockwise or anticlockwise)",
          "After any of these transformations, the shape stays the same size and shape (congruent)",
          "Describe a reflection by stating the mirror line (e.g. x-axis, y-axis, x = 2)",
          "Describe a rotation by stating: centre, angle, and direction"
        ],
        formulas: [],
        examples: [
          { question: "A point (3, 2) is translated 4 right and 1 down. Where does it end up?", solution: "(3+4, 2-1) = (7, 1)" },
          { question: "A point (3, 5) is reflected in the x-axis. Where does it end up?", solution: "(3, -5) — the x-coordinate stays, y-coordinate changes sign" },
          { question: "Describe the transformation from A(1,2) to A'(-2,1)", solution: "Rotation 90° anticlockwise about the origin" }
        ]
      },
      {
        title: "Coordinate Geometry",
        keyPoints: [
          "The Cartesian plane has a horizontal x-axis and vertical y-axis, crossing at the origin (0,0)",
          "A point is written as (x, y) — go along x first, then up/down y",
          "Quadrant 1: (+,+), Quadrant 2: (-,+), Quadrant 3: (-,-), Quadrant 4: (+,-)",
          "Plot points by starting at the origin: move right/left for x, then up/down for y",
          "You can find the midpoint of two points by averaging their coordinates",
          "Horizontal lines have the form y = c, vertical lines have the form x = c"
        ],
        formulas: [
          { label: "Midpoint", value: "M = ((x₁+x₂)/2, (y₁+y₂)/2)" },
          { label: "Distance between two points", value: "d = √((x₂-x₁)² + (y₂-y₁)²)" }
        ],
        examples: [
          { question: "Plot the point (-3, 4)", solution: "From origin: move 3 left, then 4 up. This is in Quadrant 2." },
          { question: "Find the midpoint of (2, 6) and (8, 10)", solution: "M = ((2+8)/2, (6+10)/2) = (5, 8)" },
          { question: "Which quadrant is (-5, -2) in?", solution: "Quadrant 3 (both x and y are negative)" }
        ]
      }
    ]
  },
  {
    topic: "Statistics & Probability",
    color: "#d97706",
    bgColor: "#fffbeb",
    subtopics: [
      {
        title: "Mean, Median, Mode and Range",
        keyPoints: [
          "Mean (average): add all values and divide by the number of values",
          "Median: the middle value when data is arranged in order. If even number of values, average the two middle ones",
          "Mode: the most frequently occurring value. There can be no mode, one mode, or multiple modes",
          "Range: the difference between the highest and lowest values. Shows the spread of data",
          "The mean is affected by outliers (extreme values). The median is more resistant to outliers",
          "Choose the best measure: mean for evenly spread data, median when there are outliers, mode for categorical data"
        ],
        formulas: [
          { label: "Mean", value: "Mean = Sum of all values / Number of values" },
          { label: "Range", value: "Range = Highest value - Lowest value" }
        ],
        examples: [
          { question: "Find the mean of: 4, 7, 9, 12, 8", solution: "Sum = 40, Count = 5. Mean = 40/5 = 8" },
          { question: "Find the median of: 3, 7, 1, 9, 5", solution: "Order: 1, 3, 5, 7, 9. Middle value = 5" },
          { question: "Find the mode and range of: 2, 5, 5, 8, 3, 5, 9", solution: "Mode = 5 (appears 3 times). Range = 9 - 2 = 7" }
        ]
      },
      {
        title: "Interpreting Bar Charts and Line Graphs",
        keyPoints: [
          "Bar charts use bars to show the frequency or value of categories",
          "The height (or length) of each bar represents the value for that category",
          "Line graphs show data changing over time — plot points and connect with lines",
          "The x-axis usually shows time or categories, the y-axis shows values",
          "Always read the title, axis labels, and scale before interpreting",
          "Look for trends: increasing, decreasing, or staying constant",
          "Identify highest/lowest points, sudden changes, and overall patterns"
        ],
        formulas: [],
        examples: [
          { question: "A bar chart shows sales: Mon=5, Tue=8, Wed=3, Thu=10, Fri=7. Which day had the most?", solution: "Thursday with 10 sales" },
          { question: "A line graph shows temperature rising from 15°C to 25°C between 8am and 2pm. Describe the trend.", solution: "Temperature increased steadily by 10°C over 6 hours — an upward trend" },
          { question: "The bar chart scale goes 0, 5, 10, 15... A bar reaches halfway between 10 and 15. What's the value?", solution: "12.5 (or approximately 12-13)" }
        ]
      },
      {
        title: "Dot Plots and Stem-and-Leaf Plots",
        keyPoints: [
          "A dot plot places a dot above a number line for each data value — easy to see frequency and clusters",
          "A stem-and-leaf plot splits each number into a stem (tens) and leaf (ones)",
          "Stems go in a vertical column, leaves are listed in order next to their stem",
          "A stem-and-leaf plot keeps the original data values — you can read every number",
          "Always include a key: e.g. 3|5 means 35",
          "Ordered stem-and-leaf: leaves must be in ascending order",
          "You can find mean, median, mode and range directly from these plots"
        ],
        formulas: [],
        examples: [
          { question: "Data: 23, 25, 31, 31, 35, 42. Draw a stem-and-leaf plot.", solution: "Stem | Leaf\n  2  | 3 5\n  3  | 1 1 5\n  4  | 2\nKey: 2|3 = 23" },
          { question: "A dot plot has 3 dots above 5, 2 dots above 6, 4 dots above 7. What is the mode?", solution: "Mode = 7 (highest frequency with 4 dots)" },
          { question: "From the stem-and-leaf above, find the median", solution: "6 values: median = average of 3rd and 4th values = (31 + 31)/2 = 31" }
        ]
      },
      {
        title: "Probability of Simple Events",
        keyPoints: [
          "Probability measures how likely an event is to happen, from 0 (impossible) to 1 (certain)",
          "Probability = Number of favourable outcomes / Total number of possible outcomes",
          "Can be expressed as a fraction, decimal, or percentage",
          "Impossible = 0, Unlikely < 0.5, Even chance = 0.5, Likely > 0.5, Certain = 1",
          "Complementary events: P(not A) = 1 - P(A). E.g. P(not rolling a 6) = 1 - 1/6 = 5/6",
          "Each outcome of a fair die or coin is equally likely"
        ],
        formulas: [
          { label: "Probability", value: "P(event) = Favourable outcomes / Total outcomes" },
          { label: "Complement", value: "P(not A) = 1 - P(A)" }
        ],
        examples: [
          { question: "A bag has 3 red, 5 blue, 2 green marbles. P(blue)?", solution: "Total = 10. P(blue) = 5/10 = 1/2" },
          { question: "What is the probability of rolling an even number on a die?", solution: "Even numbers: 2, 4, 6. P(even) = 3/6 = 1/2" },
          { question: "P(rain) = 0.3. What is P(no rain)?", solution: "P(no rain) = 1 - 0.3 = 0.7" }
        ]
      },
      {
        title: "Probability Experiments and Sample Spaces",
        keyPoints: [
          "A sample space is the list of all possible outcomes of an experiment",
          "For a coin: sample space = {Heads, Tails}. For a die: {1, 2, 3, 4, 5, 6}",
          "Two-step experiments: use a table or tree diagram to list all outcomes",
          "For two coins: HH, HT, TH, TT — 4 outcomes",
          "Expected frequency = probability x number of trials",
          "Experimental probability is based on actual results (may differ from theoretical)",
          "The more trials you do, the closer experimental probability gets to theoretical"
        ],
        formulas: [
          { label: "Expected frequency", value: "Expected = P(event) x Number of trials" },
          { label: "Experimental probability", value: "P(event) = Times event occurred / Total trials" }
        ],
        examples: [
          { question: "List the sample space for flipping a coin and rolling a die", solution: "12 outcomes: H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6" },
          { question: "A die is rolled 60 times. How many times do you expect to get a 3?", solution: "P(3) = 1/6. Expected = 1/6 x 60 = 10 times" },
          { question: "In 50 spins, a spinner lands on red 18 times. What is the experimental P(red)?", solution: "P(red) = 18/50 = 0.36 or 36%" }
        ]
      },
      {
        title: "Interpreting Pie Charts and Tables",
        keyPoints: [
          "A pie chart shows data as sectors (slices) of a circle — the whole circle = 100% or 360°",
          "The size of each sector is proportional to the value it represents",
          "To find the angle for a sector: (value / total) x 360°",
          "To find the value from an angle: (angle / 360°) x total",
          "Two-way tables organise data into rows and columns to show relationships between two categories",
          "Read totals from the margins (bottom row / right column) of a two-way table",
          "Frequency tables group data and show how often each value or range occurs"
        ],
        formulas: [
          { label: "Sector angle", value: "Angle = (Value / Total) x 360°" },
          { label: "Value from angle", value: "Value = (Angle / 360°) x Total" }
        ],
        examples: [
          { question: "30 students: 12 like cricket. What angle on the pie chart?", solution: "(12/30) x 360° = 144°" },
          { question: "A sector is 90° of a pie chart showing 200 people. How many does it represent?", solution: "(90/360) x 200 = 50 people" },
          { question: "A two-way table shows: 15 boys play sport, 10 boys don't, 20 girls play, 5 girls don't. How many play sport?", solution: "15 + 20 = 35 students play sport" }
        ]
      },
      {
        title: "Comparing Data Sets",
        keyPoints: [
          "Compare data sets using measures of centre (mean, median) and spread (range)",
          "The data set with a higher mean/median generally has higher values overall",
          "The data set with a larger range has more spread or variation",
          "Back-to-back stem-and-leaf plots let you compare two data sets side by side",
          "Use dot plots or box plots to visually compare distributions",
          "When comparing, always mention both a measure of centre AND a measure of spread",
          "Consider the context: which measure is most appropriate for the data?"
        ],
        formulas: [],
        examples: [
          { question: "Class A: mean=72, range=30. Class B: mean=68, range=15. Compare.", solution: "Class A scored higher on average (72 vs 68) but had more variation (range 30 vs 15), meaning Class B was more consistent." },
          { question: "Team 1 scores: 3,4,5,5,6. Team 2 scores: 1,2,5,8,9. Compare using median and range.", solution: "Team 1: median=5, range=3. Team 2: median=5, range=8. Same median but Team 2 has much more variation." },
          { question: "Which measure would you use to compare shoe sizes sold in two stores?", solution: "Mode — to find the most commonly sold size in each store" }
        ]
      }
    ]
  }
];
