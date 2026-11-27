window.LESSONS = window.LESSONS || {};
window.LESSONS.math = [
  {
    day: 1,
    topic: "Quadratic Equations by Factorisation",
    intro: "A ball is thrown in the air. When does it hit the ground? Questions like this are solved with quadratic equations.",
    teach: [
      "A <b>quadratic equation</b> has the form <b>ax² + bx + c = 0</b>, where a ≠ 0.",
      "Factorise: find two numbers that multiply to give <b>ac</b> and add to give <b>b</b>.",
      "If (x − p)(x − q) = 0, then x = p or x = q (zero-product rule).",
      "Always check your roots by substituting them back."
    ],
    detail: `<h4 class="ui">Method when a = 1</h4><p>1) Set the equation equal to zero. 2) Find two numbers that multiply to c and add to b. 3) Write (x + m)(x + n) = 0. 4) Set each bracket to 0 and solve.</p><h4 class="ui">Method when a ≠ 1</h4><p>Multiply a × c, find two numbers multiplying to ac and adding to b, split the middle term, and factorise in pairs. Watch out for common mistakes like dividing by x and losing the root x = 0.</p>`,
    ex: [
      ["Solve x² + 5x + 6 = 0", "Numbers: 2 and 3. (x + 2)(x + 3) = 0 -> <b>x = −2 or −3</b>."],
      ["Solve x² − 9 = 0", "Difference of two squares: (x − 3)(x + 3) = 0 -> <b>x = 3 or −3</b>."],
      ["Solve 2x² + 7x + 3 = 0", "ac = 6 (6 and 1). (2x + 1)(x + 3) = 0 -> <b>x = −½ or −3</b>."]
    ],
    activities: [
      { prompt: "Puzzle: Two numbers have product 12 and sum 7. Type the larger number:", answer: "4", hint: "Try factor pairs of 12: (1,12), (2,6), (3,4)." },
      { prompt: "Solve x² − 5x + 6 = 0. Type the smaller root:", answer: "2", hint: "Factorise as (x − 2)(x − 3) = 0." }
    ],
    q: [
      ["easy", "Solve x² − 4x = 0. One root is:", ["x = 0", "x = 2", "x = −4"], 0, "x(x − 4) = 0 gives x = 0 or x = 4."],
      ["easy", "Factorise x² + 7x + 10.", ["(x+2)(x+5)", "(x+1)(x+10)", "(x−2)(x−5)"], 0, "2 × 5 = 10 and 2 + 5 = 7."],
      ["medium", "Solve x² − 2x − 15 = 0.", ["x = 5 or −3", "x = −5 or 3", "x = 15 or −1"], 0, "(x − 5)(x + 3) = 0."],
      ["medium", "If x² = 49, then x equals:", ["7 only", "±7", "−7 only"], 1, "Both 7 and −7 square to 49."],
      ["hard", "The roots are 2 and −5. The equation is:", ["x² + 3x − 10 = 0", "x² − 3x − 10 = 0", "x² + 3x + 10 = 0"], 0, "(x − 2)(x + 5) = x² + 3x − 10."]
    ]
  },
  {
    day: 2,
    topic: "Number Bases and Conversions",
    intro: "Computers count in base 2 (binary), while we count in base 10. WASSCE loves testing conversions and arithmetic in different bases.",
    teach: [
      "A number in base <b>b</b> only uses digits from <b>0 to b − 1</b>.",
      "To convert <b>any base to base 10</b>: expand using powers of the base.",
      "To convert <b>base 10 to base b</b>: divide repeatedly by b and read remainders from bottom to top.",
      "In base 2: 1 + 1 = 10₂."
    ],
    detail: `<h4 class="ui">Base b to Base 10</h4><p>Example: 1011₂ = (1 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰) = 8 + 0 + 2 + 1 = 11₁₀.</p><h4 class="ui">Base 10 to Base b</h4><p>Convert 25₁₀ to base 2: 25÷2 = 12 r 1; 12÷2 = 6 r 0; 6÷2 = 3 r 0; 3÷2 = 1 r 1; 1÷2 = 0 r 1. Reading upwards: <b>11001₂</b>.</p>`,
    ex: [
      ["Convert 1101₂ to base 10.", "8 + 4 + 0 + 1 = <b>13</b>."],
      ["Convert 19₁₀ to base 2.", "16 + 2 + 1 = <b>10011₂</b>."],
      ["Evaluate 23₅ + 14₅.", "3 + 4 = 7 = 12₅ (write 2, carry 1); 2 + 1 + 1 = 4 -> <b>42₅</b>."]
    ],
    activities: [
      { prompt: "Convert 1010₂ to base 10:", answer: "10", hint: "1×8 + 0×4 + 1×2 + 0×1." },
      { prompt: "Convert 15₁₀ to base 2:", answer: "1111", hint: "8 + 4 + 2 + 1 = 15." }
    ],
    q: [
      ["easy", "Convert 111₂ to base 10:", ["5", "7", "8"], 1, "4 + 2 + 1 = 7."],
      ["easy", "Which digit CANNOT appear in base 5?", ["4", "0", "5"], 2, "Base 5 uses digits 0, 1, 2, 3, 4 only."],
      ["medium", "Convert 21₁₀ to base 2:", ["10101₂", "11001₂", "10011₂"], 0, "16 + 4 + 1 = 21."],
      ["medium", "Calculate 101₂ + 11₂:", ["1000₂", "110₂", "1010₂"], 0, "5 + 3 = 8 = 1000₂."],
      ["hard", "If 23ₓ = 17₁₀, find x:", ["6", "7", "8"], 1, "2x + 3 = 17 -> 2x = 14 -> x = 7."]
    ]
  },
  {
    day: 3,
    topic: "Indices (Laws of Exponents)",
    intro: "Writing 10 × 10 × 10 × 10 × 10 as 10⁵ saves space and unlocks fast algebraic simplification.",
    teach: [
      "<b>Multiplication law:</b> aᵐ × aⁿ = aᵐ⁺ⁿ.",
      "<b>Division law:</b> aᵐ ÷ aⁿ = aᵐ⁻ⁿ.",
      "<b>Power law:</b> (aᵐ)ⁿ = aᵐⁿ; <b>Zero power:</b> a⁰ = 1 (a ≠ 0).",
      "<b>Negative &amp; Fractional:</b> a⁻ⁿ = 1/aⁿ; a^(1/n) = ⁿ√a."
    ],
    detail: `<h4 class="ui">Solving Indicial Equations</h4><p>To solve equations like 2ˣ = 32, rewrite both sides with the same base: 2ˣ = 2⁵, so x = 5. For fractional powers like 8^(2/3), take the cube root first (³√8 = 2), then square (2² = 4).</p>`,
    ex: [
      ["Simplify 2³ × 2⁴", "2^(3+4) = <b>2⁷ = 128</b>."],
      ["Evaluate 27^(2/3)", "(³√27)² = 3² = <b>9</b>."],
      ["Solve 3ˣ = 81", "3ˣ = 3⁴ -> <b>x = 4</b>."]
    ],
    activities: [
      { prompt: "Evaluate 16^(1/2):", answer: "4", hint: "Power 1/2 means square root." },
      { prompt: "Solve 5ˣ = 125. What is x?", answer: "3", hint: "5 × 5 × 5 = 125." }
    ],
    q: [
      ["easy", "Simplify x⁵ × x²:", ["x¹⁰", "x⁷", "x³"], 1, "Add the powers: 5 + 2 = 7."],
      ["easy", "What is 9⁰?", ["0", "1", "9"], 1, "Any non-zero number to the power 0 is 1."],
      ["medium", "Evaluate 2⁻³:", ["−6", "1/8", "−8"], 1, "2⁻³ = 1 / 2³ = 1/8."],
      ["medium", "Evaluate 32^(2/5):", ["4", "8", "16"], 0, "(⁵√32)² = 2² = 4."],
      ["hard", "Solve 4^(x−1) = 64:", ["3", "4", "2"], 1, "4^(x−1) = 4³ -> x − 1 = 3 -> x = 4."]
    ]
  },
  {
    day: 4,
    topic: "Logarithms",
    intro: "Logarithms are the reverse of indices—they turn huge multiplications into simple additions.",
    teach: [
      "If <b>bˣ = y</b>, then <b>log_b(y) = x</b>.",
      "<b>Product rule:</b> log(AB) = log A + log B.",
      "<b>Quotient rule:</b> log(A/B) = log A − log B.",
      "<b>Power rule:</b> log(Aⁿ) = n log A; and log_b(b) = 1, log_b(1) = 0."
    ],
    detail: `<h4 class="ui">Logarithm Rules in Action</h4><p>Always check that the bases match before combining logs. Example: log₁₀ 20 + log₁₀ 5 = log₁₀(20 × 5) = log₁₀ 100 = 2 (since 10² = 100).</p>`,
    ex: [
      ["Evaluate log₂ 8", "2³ = 8 -> <b>3</b>."],
      ["Simplify log 6 + log 5 − log 3", "log((6 × 5)/3) = <b>log 10 = 1</b> (base 10)."],
      ["Solve log₃ x = 4", "x = 3⁴ = <b>81</b>."]
    ],
    activities: [
      { prompt: "Evaluate log₁₀ 1000:", answer: "3", hint: "10 to what power equals 1000?" },
      { prompt: "If log₂ x = 5, find x:", answer: "32", hint: "x = 2⁵." }
    ],
    q: [
      ["easy", "Evaluate log₁₀ 100:", ["10", "2", "1"], 1, "10² = 100."],
      ["easy", "What is log₅ 1?", ["1", "0", "5"], 1, "Log of 1 in any valid base is 0."],
      ["medium", "Simplify log 4 + log 25 (base 10):", ["2", "29", "100"], 0, "log(4×25) = log 100 = 2."],
      ["medium", "If log_x 49 = 2, find x:", ["7", "24.5", "98"], 0, "x² = 49 -> x = 7 (base > 0)."],
      ["hard", "Given log₁₀ 2 = 0.3010, find log₁₀ 8:", ["0.9030", "1.2040", "0.6020"], 0, "log 8 = log(2³) = 3 × 0.3010 = 0.9030."]
    ]
  },
  {
    day: 5,
    topic: "Sets and Venn Diagrams",
    intro: "In a class of 40 students, 25 like Maths and 20 like English. How many like both? Venn diagrams solve this in seconds.",
    teach: [
      "<b>Union (A ∪ B):</b> elements in A, or B, or both.",
      "<b>Intersection (A ∩ B):</b> elements in both A and B.",
      "<b>Complement (A'):</b> elements in the universal set U that are NOT in A.",
      "<b>Two-set formula:</b> n(A ∪ B) = n(A) + n(B) − n(A ∩ B)."
    ],
    detail: `<h4 class="ui">Drawing a 2-Set Venn Diagram</h4><p>Always fill the <b>intersection (middle)</b> first! Let x = n(A ∩ B). Then 'A only' = n(A) − x, and 'B only' = n(B) − x. Sum all regions inside the box to equal n(U).</p>`,
    ex: [
      ["A = {1,2,3,4}, B = {3,4,5}. Find A ∩ B.", "<b>{3, 4}</b>."],
      ["n(A)=25, n(B)=20, n(A∪B)=38. Find n(A∩B).", "25 + 20 − 38 = <b>7</b>."],
      ["Number of subsets of a set with 3 elements:", "2³ = <b>8</b>."]
    ],
    activities: [
      { prompt: "If n(A) = 12, n(B) = 15 and n(A ∩ B) = 4, find n(A ∪ B):", answer: "23", hint: "12 + 15 − 4." },
      { prompt: "How many subsets does a set with 4 elements have?", answer: "16", hint: "Use 2ⁿ where n = 4." }
    ],
    q: [
      ["easy", "If P = {a, b, c} and Q = {b, c, d}, then P ∩ Q is:", ["{a, b, c, d}", "{b, c}", "{a, d}"], 1, "Common elements are b and c."],
      ["easy", "A set with no elements is called:", ["universal set", "empty (null) set", "subset"], 1, "Denoted ∅ or {}."],
      ["medium", "In a class of 30, 18 play football, 15 play tennis, all play at least one. How many play both?", ["3", "5", "7"], 0, "18 + 15 − 30 = 3."],
      ["medium", "If n(U) = 20 and n(A) = 13, find n(A'):", ["7", "13", "33"], 0, "20 − 13 = 7."],
      ["hard", "How many proper subsets does {1, 2, 3} have?", ["8", "7", "6"], 1, "2³ − 1 = 7 (exclude the set itself)."]
    ]
  },
  {
    day: 6,
    topic: "Surds (Radicals)",
    intro: "Leave your answer in surd form! √2 cannot be written as an exact fraction, so we simplify and rationalise surds instead.",
    teach: [
      "A <b>surd</b> is an irrational root like √2, √3, √5.",
      "Simplify by pulling out the largest perfect square: √72 = √(36 × 2) = 6√2.",
      "Only <b>like surds</b> can be added or subtracted (3√2 + 5√2 = 8√2).",
      "<b>Rationalise</b> denominators by multiplying top and bottom by the surd or its conjugate."
    ],
    detail: `<h4 class="ui">Conjugate Surds</h4><p>The conjugate of <b>a + √b</b> is <b>a − √b</b>. Multiplying them removes the square root because (a + √b)(a − √b) = a² − b.</p>`,
    ex: [
      ["Simplify √50", "√(25 × 2) = <b>5√2</b>."],
      ["Simplify √12 + √27", "2√3 + 3√3 = <b>5√3</b>."],
      ["Rationalise 6 / √3", "(6√3) / 3 = <b>2√3</b>."]
    ],
    activities: [
      { prompt: "Simplify √18 into the form a√2. What is a?", answer: "3", hint: "18 = 9 × 2." },
      { prompt: "Simplify 4√5 + 3√5 − 2√5 into k√5. What is k?", answer: "5", hint: "4 + 3 − 2." }
    ],
    q: [
      ["easy", "Simplify √45:", ["3√5", "5√3", "9√5"], 0, "√(9×5) = 3√5."],
      ["easy", "√3 × √3 equals:", ["9", "3", "√6"], 1, "√a × √a = a."],
      ["medium", "Simplify √8 + √32:", ["6√2", "4√2", "√40"], 0, "2√2 + 4√2 = 6√2."],
      ["medium", "Rationalise 10 / √5:", ["2√5", "5√2", "2"], 0, "10√5 / 5 = 2√5."],
      ["hard", "Expand (2 + √3)(2 − √3):", ["1", "7", "4 − √3"], 0, "2² − (√3)² = 4 − 3 = 1."]
    ]
  },
  {
    day: 7,
    topic: "Linear Equations & Word Problems",
    intro: "Translating English sentences into algebra is one of the highest-yield skills in WASSCE Mathematics.",
    teach: [
      "Collect like terms on one side and constants on the other.",
      "For equations with fractions, multiply every term by the <b>LCM</b> of the denominators.",
      "In word problems, define a variable (e.g., <i>let x be Ama's age</i>) and build the equation step by step."
    ],
    detail: `<h4 class="ui">Clearing Fractions</h4><p>To solve x/3 + x/2 = 5, multiply all terms by LCM(3, 2) = 6: 2x + 3x = 30 -> 5x = 30 -> x = 6.</p>`,
    ex: [
      ["Solve 3(x − 2) = 15", "3x − 6 = 15 -> 3x = 21 -> <b>x = 7</b>."],
      ["Sum of three consecutive integers is 36. Find the smallest.", "x + (x+1) + (x+2) = 36 -> 3x = 33 -> <b>11</b>."],
      ["Solve (x+1)/2 = 4", "x + 1 = 8 -> <b>x = 7</b>."]
    ],
    activities: [
      { prompt: "Solve 4x − 7 = 17. What is x?", answer: "6", hint: "Add 7 to 17, then divide by 4." },
      { prompt: "A number doubled and increased by 5 gives 19. Find the number:", answer: "7", hint: "2x + 5 = 19." }
    ],
    q: [
      ["easy", "Solve 2x + 9 = 21:", ["5", "6", "7"], 1, "2x = 12 -> x = 6."],
      ["easy", "If 5x = 3x + 10, x is:", ["2", "5", "10"], 1, "2x = 10 -> x = 5."],
      ["medium", "Solve x/2 + x/3 = 10:", ["12", "6", "15"], 0, "Multiply by 6: 3x + 2x = 60 -> 5x = 60 -> x = 12."],
      ["medium", "Three consecutive even numbers sum to 30. The largest is:", ["10", "12", "14"], 1, "8 + 10 + 12 = 30."],
      ["hard", "Kofi is twice as old as Ama. In 5 years, their ages will sum to 40. Ama's age now is:", ["10", "12", "15"], 0, "(2x+5) + (x+5) = 40 -> 3x = 30 -> x = 10."]
    ]
  },
  {
    day: 8,
    topic: "Simultaneous Linear Equations",
    intro: "When two unknowns depend on each other (like the cost of 2 pens and 3 books), we solve two equations together.",
    teach: [
      "<b>Elimination method:</b> make the coefficients of one variable equal, then add or subtract the equations.",
      "<b>Substitution method:</b> make one variable the subject in one equation and substitute into the other.",
      "Graphically, the solution is the <b>point of intersection</b> of the two lines."
    ],
    detail: `<h4 class="ui">Same Signs Subtract, Opposite Signs Add</h4><p>If both equations have +2y, <b>subtract</b> to eliminate y. If one has +2y and the other −2y, <b>add</b> them together.</p>`,
    ex: [
      ["x + y = 10 and x − y = 4", "Add: 2x = 14 -> x = 7, then y = <b>3</b>."],
      ["2x + y = 7 and x + y = 4", "Subtract: x = 3, then y = <b>1</b>."],
      ["y = 2x and x + y = 9", "Substitute y: x + 2x = 9 -> x = <b>3, y = 6</b>."]
    ],
    activities: [
      { prompt: "If x + y = 12 and x − y = 2, find x:", answer: "7", hint: "Add the two equations: 2x = 14." },
      { prompt: "If 2x + y = 11 and x = 4, find y:", answer: "3", hint: "Substitute x = 4 into 2x + y = 11." }
    ],
    q: [
      ["easy", "If x + y = 8 and x − y = 2, find x:", ["3", "5", "6"], 1, "2x = 10 -> x = 5."],
      ["easy", "If y = 3x and x + y = 12, find x:", ["3", "4", "9"], 0, "4x = 12 -> x = 3."],
      ["medium", "Solve 3x + 2y = 12 and x + 2y = 8. Find x:", ["2", "4", "3"], 0, "Subtract: 2x = 4 -> x = 2."],
      ["medium", "2 pens and 1 book cost $5; 1 pen and 1 book cost $3. Cost of 1 pen:", ["$1", "$2", "$3"], 1, "Subtract: 1 pen = $2."],
      ["hard", "Solve 2x + 3y = 13 and 3x − y = 3. Find y:", ["2", "3", "1"], 1, "y = 3x−3 -> 2x + 3(3x−3) = 13 -> 11x = 22 -> x = 2, y = 3."]
    ]
  },
  {
    day: 9,
    topic: "Linear Inequalities",
    intro: "Unlike equations, inequalities give a whole range of answers—and have one famous trap when multiplying by a negative!",
    teach: [
      "Solve inequalities like equations, <b>except</b> when you multiply or divide by a <b>negative number</b>: <b>reverse the inequality sign</b>.",
      "On a number line: <b>open circle</b> for < or >; <b>shaded (closed) circle</b> for ≤ or ≥.",
      "Integer solutions list the whole numbers inside the range."
    ],
    detail: `<h4 class="ui">The Negative Sign Rule</h4><p>Example: −2x > 6. Divide by −2 and flip > to <: <b>x < −3</b>. Check: if x = −4, −2(−4) = 8 > 6 (true!).</p>`,
    ex: [
      ["Solve 3x − 1 ≤ 8", "3x ≤ 9 -> <b>x ≤ 3</b>."],
      ["Solve −4x ≥ 12", "Flip sign -> <b>x ≤ −3</b>."],
      ["Integer values of x for −1 < x ≤ 2:", "<b>0, 1, 2</b>."]
    ],
    activities: [
      { prompt: "Solve −3x < 12. Type the number k in x > k:", answer: "-4", hint: "Divide 12 by −3 and flip the sign." },
      { prompt: "What is the greatest integer satisfying x < 5?", answer: "4", hint: "Strict inequality < 5 does not include 5." }
    ],
    q: [
      ["easy", "Solve 2x + 3 < 11:", ["x < 4", "x > 4", "x < 7"], 0, "2x < 8 -> x < 4."],
      ["easy", "Which symbol uses a closed (shaded) circle on a number line?", ["<", ">", "≤"], 2, "≤ and ≥ include the endpoint."],
      ["medium", "Solve −x > 5:", ["x > −5", "x < −5", "x > 5"], 1, "Multiplying by −1 reverses the sign."],
      ["medium", "Smallest integer satisfying 2x > 7:", ["3", "4", "5"], 1, "x > 3.5 -> smallest integer is 4."],
      ["hard", "Solve 3 − 2x ≥ 9:", ["x ≤ −3", "x ≥ −3", "x ≤ 3"], 0, "−2x ≥ 6 -> x ≤ −3."]
    ]
  },
  {
    day: 10,
    topic: "Change of Subject & Variation",
    intro: "Rearranging formulas like A = πr² or v = u + at is essential in both Mathematics and Physics.",
    teach: [
      "To make a letter the <b>subject</b>, isolate it on one side using inverse operations.",
      "<b>Direct variation:</b> y ∝ x means y = kx.",
      "<b>Inverse variation:</b> y ∝ 1/x means y = k/x.",
      "<b>Joint variation:</b> combines two or more variables (e.g., y = kxz)."
    ],
    detail: `<h4 class="ui">Steps for Variation Problems</h4><p>1) Write the proportionality as an equation with constant <b>k</b>. 2) Substitute the given values to find <b>k</b>. 3) Write the law connecting the variables. 4) Use it to find the unknown.</p>`,
    ex: [
      ["Make r the subject of A = πr²", "r² = A/π -> <b>r = √(A/π)</b>."],
      ["y varies directly as x; y=12 when x=3. Find y when x=5.", "k = 12/3 = 4 -> y = 4(5) = <b>20</b>."],
      ["y varies inversely as x; y=6 when x=2. Find k.", "k = xy = 6 × 2 = <b>12</b>."]
    ],
    activities: [
      { prompt: "If y varies directly as x and y = 18 when x = 6, find the constant k:", answer: "3", hint: "k = y / x." },
      { prompt: "If y varies inversely as x and y = 4 when x = 5, find y when x = 2:", answer: "10", hint: "k = 4 × 5 = 20, then y = 20 / 2." }
    ],
    q: [
      ["easy", "Make x the subject of y = x + 5:", ["x = y + 5", "x = y − 5", "x = 5 − y"], 1, "Subtract 5 from both sides."],
      ["easy", "If y = 3x, y varies ___ as x.", ["inversely", "directly", "jointly"], 1, "y = kx is direct variation."],
      ["medium", "Make t the subject of v = u + at:", ["t = (v−u)/a", "t = (v+u)/a", "t = v − u − a"], 0, "Subtract u, then divide by a."],
      ["medium", "y ∝ 1/x. When x = 3, y = 8. Find y when x = 6:", ["4", "16", "24"], 0, "k = 24; y = 24/6 = 4."],
      ["hard", "y ∝ x². When x = 2, y = 12. Find y when x = 3:", ["18", "27", "36"], 1, "12 = k(2²) -> k = 3; y = 3(3²) = 27."]
    ]
  },
  {
    day: 11,
    topic: "Percentages, Profit, Loss & Simple Interest",
    intro: "From market discounts to bank loans, percentage calculations are everyday maths and guaranteed WASSCE questions.",
    teach: [
      "<b>% Profit</b> = (Profit ÷ Cost Price) × 100%.",
      "<b>% Loss</b> = (Loss ÷ Cost Price) × 100%.",
      "<b>Simple Interest:</b> I = (P × R × T) ÷ 100; Amount = P + I.",
      "Always base profit/loss percentage on the <b>Cost Price (CP)</b> unless told otherwise."
    ],
    detail: `<h4 class="ui">Reverse Percentages</h4><p>If an item is sold for $120 at a 20% profit, $120 represents <b>120%</b> of the cost price. So Cost Price = 120 ÷ 1.20 = $100 (NOT 120 − 20% of 120!).</p>`,
    ex: [
      ["Buy for $80, sell for $100. % Profit?", "(20 / 80) × 100 = <b>25%</b>."],
      ["Simple interest on $500 at 4% for 3 years:", "(500 × 4 × 3) / 100 = <b>$60</b>."],
      ["15% discount on a $200 phone:", "200 − 30 = <b>$170</b>."]
    ],
    activities: [
      { prompt: "A shirt costs $50 and sells for $60. Find the percentage profit:", answer: "20", hint: "(10 / 50) × 100." },
      { prompt: "Find the simple interest on $400 at 5% per annum for 2 years:", answer: "40", hint: "(400 × 5 × 2) / 100." }
    ],
    q: [
      ["easy", "Find 15% of 200:", ["20", "30", "40"], 1, "0.15 × 200 = 30."],
      ["easy", "Simple interest on $1000 at 5% for 1 year is:", ["$50", "$100", "$500"], 0, "(1000 × 5 × 1)/100 = 50."],
      ["medium", "An item bought for $200 is sold for $170. Percentage loss is:", ["15%", "30%", "17%"], 0, "(30 / 200) × 100 = 15%."],
      ["medium", "After a 10% discount, a bag costs $45. Original price was:", ["$49.50", "$50", "$55"], 1, "90% = 45 -> 100% = 50."],
      ["hard", "What principal earns $90 simple interest in 3 years at 6% p.a.?", ["$500", "$600", "$450"], 0, "P = (90 × 100) / (6 × 3) = 500."]
    ]
  },
  {
    day: 12,
    topic: "Ratio, Proportion and Rates",
    intro: "Sharing profits in a business ratio or calculating worker-days are classic WASSCE Section A & B problems.",
    teach: [
      "To share a quantity in ratio <b>a : b</b>, find total parts = a + b, then multiply by a/(a+b) and b/(a+b).",
      "<b>Direct proportion:</b> more workers -> more output.",
      "<b>Inverse proportion:</b> more workers -> <i>less</i> time to finish the same job."
    ],
    detail: `<h4 class="ui">Inverse Proportion (Work Rate)</h4><p>If 6 men take 4 days to dig a trench, total man-days = 6 × 4 = 24. Then 8 men take 24 ÷ 8 = 3 days.</p>`,
    ex: [
      ["Share $120 in ratio 2 : 3.", "Total = 5 parts. $120/5 = $24. Shares: <b>$48 and $72</b>."],
      ["5 taps fill a tank in 6 hours. How long for 3 taps?", "30 tap-hours ÷ 3 = <b>10 hours</b>."],
      ["Simplify ratio 24 : 36.", "Divide by 12 -> <b>2 : 3</b>."]
    ],
    activities: [
      { prompt: "Share $100 in the ratio 3 : 2. What is the larger share?", answer: "60", hint: "3/5 of 100." },
      { prompt: "4 painters paint a house in 6 days. How many days will 3 painters take?", answer: "8", hint: "(4 × 6) ÷ 3." }
    ],
    q: [
      ["easy", "Simplify the ratio 15 : 25:", ["3 : 5", "5 : 3", "1 : 2"], 0, "Divide both by 5."],
      ["easy", "Divide $90 in ratio 1 : 2. Smaller share is:", ["$30", "$60", "$45"], 0, "1/3 of 90 = 30."],
      ["medium", "A car uses 8 L of fuel for 100 km. Fuel for 250 km is:", ["16 L", "20 L", "25 L"], 1, "2.5 × 8 = 20 L."],
      ["medium", "6 men build a wall in 10 days. 4 men will take:", ["12 days", "15 days", "6.7 days"], 1, "(6 × 10) / 4 = 15 days."],
      ["hard", "If a:b = 2:3 and b:c = 4:5, find a:c:", ["8 : 15", "2 : 5", "6 : 15"], 0, "Make b=12: a:b = 8:12, b:c = 12:15 -> a:c = 8:15."]
    ]
  },
  {
    day: 13,
    topic: "Sequences: Arithmetic & Geometric Progressions",
    intro: "Spotting patterns in numbers lets you predict the 100th term without listing all 99 terms before it.",
    teach: [
      "<b>AP (Arithmetic Progression):</b> constant common difference <b>d</b>.",
      "AP nth term: <b>Tₙ = a + (n − 1)d</b>; Sum: <b>Sₙ = (n/2)[2a + (n − 1)d]</b>.",
      "<b>GP (Geometric Progression):</b> constant common ratio <b>r</b>.",
      "GP nth term: <b>Tₙ = arⁿ⁻¹</b>."
    ],
    detail: `<h4 class="ui">AP vs GP</h4><p>Check consecutive terms: if T₂ − T₁ = T₃ − T₂, it is an <b>AP</b>. If T₂ / T₁ = T₃ / T₂, it is a <b>GP</b>.</p>`,
    ex: [
      ["AP: 3, 7, 11, ... Find the 10th term.", "a=3, d=4 -> 3 + 9(4) = <b>39</b>."],
      ["GP: 2, 6, 18, ... Find the 5th term.", "a=2, r=3 -> 2 × 3⁴ = <b>162</b>."],
      ["Sum of first 10 natural numbers:", "(10/2)(1 + 10) = <b>55</b>."]
    ],
    activities: [
      { prompt: "Find the 6th term of the AP: 5, 8, 11, ...", answer: "20", hint: "a = 5, d = 3, use a + 5d." },
      { prompt: "Find the 4th term of the GP: 3, 6, 12, ...", answer: "24", hint: "Multiply each term by r = 2." }
    ],
    q: [
      ["easy", "Next term in 4, 9, 14, 19, ... is:", ["23", "24", "25"], 1, "Add d = 5."],
      ["easy", "Common ratio of 5, 10, 20, 40 is:", ["2", "5", "10"], 0, "10 / 5 = 2."],
      ["medium", "15th term of AP 2, 5, 8, ... is:", ["44", "47", "41"], 0, "2 + 14(3) = 44."],
      ["medium", "Sum of first 5 terms of AP 2, 4, 6, 8, 10:", ["25", "30", "35"], 1, "(5/2)(2 + 10) = 30."],
      ["hard", "Sum to infinity of GP 8, 4, 2, 1, ... is:", ["15", "16", "12"], 1, "S∞ = a/(1−r) = 8/(1 − 0.5) = 16."]
    ]
  },
  {
    day: 14,
    topic: "Angles, Parallel Lines & Polygons",
    intro: "Parallel lines and polygons appear in almost every WASSCE geometry diagram. Know the angle rules by heart!",
    teach: [
      "Angles on a straight line sum to <b>180°</b>; around a point sum to <b>360°</b>.",
      "Parallel lines: <b>Alternate</b> (Z) angles are equal; <b>Corresponding</b> (F) angles are equal; <b>Co-interior</b> (C) angles sum to 180°.",
      "Sum of interior angles of an n-sided polygon = <b>(n − 2) × 180°</b>.",
      "Sum of exterior angles of <i>any</i> convex polygon = <b>360°</b>."
    ],
    detail: `<h4 class="ui">Regular Polygons Shortcut</h4><p>For a regular polygon, each exterior angle = <b>360° ÷ n</b>, and each interior angle = <b>180° − exterior angle</b>. Often finding the exterior angle first is much faster!</p>`,
    ex: [
      ["Sum of interior angles of a pentagon (n=5):", "(5 − 2) × 180° = <b>540°</b>."],
      ["Each exterior angle of a regular hexagon (n=6):", "360° / 6 = <b>60°</b>."],
      ["Each interior angle of a regular hexagon:", "180° − 60° = <b>120°</b>."]
    ],
    activities: [
      { prompt: "Find the sum of interior angles of a quadrilateral (n = 4) in degrees:", answer: "360", hint: "(4 − 2) × 180." },
      { prompt: "A regular polygon has an exterior angle of 45°. How many sides does it have?", answer: "8", hint: "n = 360 ÷ 45." }
    ],
    q: [
      ["easy", "Angles on a straight line add up to:", ["90°", "180°", "360°"], 1, "Supplementary angles sum to 180°."],
      ["easy", "Sum of exterior angles of a decagon is:", ["180°", "360°", "1440°"], 1, "Always 360° for any convex polygon."],
      ["medium", "Each interior angle of a regular octagon (8 sides) is:", ["135°", "120°", "140°"], 0, "Ext = 360/8 = 45°; Int = 180 − 45 = 135°."],
      ["medium", "A polygon's interior angles sum to 720°. Number of sides:", ["5", "6", "7"], 1, "(n−2)180 = 720 -> n−2 = 4 -> n = 6."],
      ["hard", "An interior angle of a regular polygon is 4 times its exterior angle. Sides:", ["8", "10", "12"], 1, "4e + e = 180 -> e = 36° -> n = 360/36 = 10."]
    ]
  },
  {
    day: 15,
    topic: "Triangles & Pythagoras' Theorem",
    intro: "Right-angled triangles are the backbone of carpentry, navigation, and trigonometry.",
    teach: [
      "Angles in any triangle sum to <b>180°</b>.",
      "Exterior angle of a triangle equals the sum of the two opposite interior angles.",
      "<b>Pythagoras' Theorem:</b> in a right-angled triangle, <b>c² = a² + b²</b> (c = hypotenuse).",
      "Common Pythagorean triples: <b>(3, 4, 5), (5, 12, 13), (8, 15, 17)</b>."
    ],
    detail: `<h4 class="ui">Finding a shorter side vs hypotenuse</h4><p>To find the hypotenuse (longest side opposite the 90° angle), <b>add</b> the squares: c = √(a² + b²). To find a shorter side, <b>subtract</b>: a = √(c² − b²).</p>`,
    ex: [
      ["Legs are 6 cm and 8 cm. Hypotenuse?", "√(36 + 64) = √100 = <b>10 cm</b>."],
      ["Hypotenuse 13 cm, one leg 5 cm. Other leg?", "√(169 − 25) = √144 = <b>12 cm</b>."],
      ["Isosceles triangle has base angle 50°. Vertex angle?", "180 − 50 − 50 = <b>80°</b>."]
    ],
    activities: [
      { prompt: "A right triangle has legs 3 cm and 4 cm. Find the hypotenuse in cm:", answer: "5", hint: "√(3² + 4²)." },
      { prompt: "Two angles of a triangle are 45° and 65°. Find the third angle in degrees:", answer: "70", hint: "180 − (45 + 65)." }
    ],
    q: [
      ["easy", "In an equilateral triangle, each angle is:", ["45°", "60°", "90°"], 1, "180° ÷ 3 = 60°."],
      ["easy", "Hypotenuse of a right triangle with sides 5 and 12 is:", ["13", "17", "15"], 0, "√(25 + 144) = 13."],
      ["medium", "A 10 m ladder leans against a wall, foot 6 m from wall. Height reached:", ["8 m", "4 m", "16 m"], 0, "√(10² − 6²) = √64 = 8 m."],
      ["medium", "Diagonal of a rectangle 8 cm by 6 cm is:", ["10 cm", "14 cm", "12 cm"], 0, "√(8² + 6²) = 10 cm."],
      ["hard", "Angles of a triangle are in ratio 2 : 3 : 4. Largest angle is:", ["60°", "80°", "100°"], 1, "(4/9) × 180° = 80°."]
    ]
  },
  {
    day: 16,
    topic: "Circle Theorems",
    intro: "Circle theorems look mysterious at first, but there are only about 6 core rules you need to spot in any diagram.",
    teach: [
      "Angle at the <b>centre</b> is <b>twice</b> the angle at the circumference (same arc).",
      "Angle in a <b>semicircle</b> is <b>90°</b>.",
      "Angles in the <b>same segment</b> are equal.",
      "Opposite angles of a <b>cyclic quadrilateral</b> sum to <b>180°</b>; tangent ⊥ radius (90°)."
    ],
    detail: `<h4 class="ui">Alternate Segment Theorem</h4><p>The angle between a tangent and a chord equals the angle in the alternate (opposite) segment. Also, two tangents from an external point to a circle are equal in length.</p>`,
    ex: [
      ["Angle at circumference = 35°. Angle at centre?", "2 × 35° = <b>70°</b>."],
      ["Cyclic quad has opposite angles x and 110°. Find x.", "180° − 110° = <b>70°</b>."],
      ["Triangle inscribed with diameter as one side:", "Angle opposite diameter = <b>90°</b>."]
    ],
    activities: [
      { prompt: "If the angle at the centre of a circle is 120°, what is the angle at the circumference?", answer: "60", hint: "Half of the angle at the centre." },
      { prompt: "In a cyclic quadrilateral, one angle is 85°. Find the opposite angle in degrees:", answer: "95", hint: "Opposite angles sum to 180°." }
    ],
    q: [
      ["easy", "The angle subtended by a diameter at the circumference is:", ["45°", "90°", "180°"], 1, "Angle in a semicircle is 90°."],
      ["easy", "The angle between a tangent and the radius at the point of contact is:", ["60°", "90°", "180°"], 1, "Tangent is perpendicular to radius."],
      ["medium", "Angle at circumference is 42°. Angle at centre is:", ["21°", "84°", "138°"], 1, "2 × 42° = 84°."],
      ["medium", "Opposite angles of a cyclic quadrilateral:", ["are equal", "sum to 180°", "sum to 360°"], 1, "They are supplementary (180°)."],
      ["hard", "Two tangents from P touch a circle at A and B. If ∠APB = 50°, find ∠OAB (O = centre):", ["25°", "40°", "50°"], 0, "∠AOB = 130°, triangle OAB is isosceles -> (180−130)/2 = 25°."]
    ]
  },
  {
    day: 17,
    topic: "Perimeter, Area & Arc Length / Sector",
    intro: "Finding the area of a pizza slice (sector) or the length of a curved track uses simple fractions of a full circle.",
    teach: [
      "Circle: Circumference = <b>2πr</b>; Area = <b>πr²</b>.",
      "Arc length = <b>(θ/360) × 2πr</b>.",
      "Area of sector = <b>(θ/360) × πr²</b>.",
      "Trapezium area = <b>½(a + b)h</b>."
    ],
    detail: `<h4 class="ui">Working with π = 22/7</h4><p>In WASSCE, if the radius is a multiple of 7 (like 7, 14, 21), use π = 22/7 so the 7 cancels cleanly!</p>`,
    ex: [
      ["Circumference of circle with r = 7 cm (π=22/7):", "2 × (22/7) × 7 = <b>44 cm</b>."],
      ["Area of circle with r = 7 cm:", "(22/7) × 7² = <b>154 cm²</b>."],
      ["Arc length for θ = 90°, r = 14 cm:", "(90/360) × 2 × (22/7) × 14 = <b>22 cm</b>."]
    ],
    activities: [
      { prompt: "Find the area of a trapezium with parallel sides 6 cm and 10 cm and height 5 cm (in cm²):", answer: "40", hint: "½(6 + 10) × 5." },
      { prompt: "Using π = 22/7, find the circumference of a circle with radius 14 cm (in cm):", answer: "88", hint: "2 × (22/7) × 14." }
    ],
    q: [
      ["easy", "Area of a triangle with base 10 cm and height 6 cm is:", ["30 cm²", "60 cm²", "16 cm²"], 0, "½ × 10 × 6 = 30 cm²."],
      ["easy", "Area of a circle of radius 7 cm (π = 22/7):", ["44 cm²", "154 cm²", "308 cm²"], 1, "(22/7) × 49 = 154 cm²."],
      ["medium", "A sector has angle 60° and radius 6 cm. Area in terms of π:", ["6π", "12π", "36π"], 0, "(60/360) × π × 36 = 6π."],
      ["medium", "Perimeter of a semicircle of diameter 14 cm (π = 22/7):", ["22 cm", "36 cm", "44 cm"], 1, "Curved arc (22) + diameter (14) = 36 cm."],
      ["hard", "Area of a sector is 77 cm² and r = 7 cm (π = 22/7). Angle θ is:", ["90°", "180°", "120°"], 1, "77 is half of 154, so θ = 180°."]
    ]
  },
  {
    day: 18,
    topic: "Mensuration: Surface Area & Volume of 3D Solids",
    intro: "How much water fills a cylindrical tank, or how much canvas makes a conical tent? Mensuration answers both.",
    teach: [
      "<b>Prism / Cylinder:</b> Volume = Cross-section area × height; Cylinder V = <b>πr²h</b>.",
      "<b>Cone / Pyramid:</b> Volume = <b>⅓ × base area × height</b>.",
      "<b>Sphere:</b> Volume = <b>(4/3)πr³</b>; Surface Area = <b>4πr²</b>.",
      "<b>Cylinder Curved Surface Area</b> = 2πrh."
    ],
    detail: `<h4 class="ui">Total vs Curved Surface Area</h4><p>A closed cylinder has two circular ends plus the curved wall: <b>2πr² + 2πrh</b>. A cone's curved surface area is <b>πrl</b>, where <b>l</b> is the slant height (l² = r² + h²).</p>`,
    ex: [
      ["Volume of cuboid 5 × 4 × 3 cm:", "5 × 4 × 3 = <b>60 cm³</b>."],
      ["Volume of cylinder r = 7 cm, h = 10 cm (π=22/7):", "(22/7) × 49 × 10 = <b>1540 cm³</b>."],
      ["Cone slant height if r = 3, h = 4:", "√(3² + 4²) = <b>5 cm</b>."]
    ],
    activities: [
      { prompt: "Find the volume of a cube of side 4 cm (in cm³):", answer: "64", hint: "4 × 4 × 4." },
      { prompt: "A cone has base area 30 cm² and height 7 cm. Find its volume in cm³:", answer: "70", hint: "⅓ × 30 × 7." }
    ],
    q: [
      ["easy", "Volume of a cube of edge 5 cm is:", ["25 cm³", "125 cm³", "150 cm³"], 1, "5³ = 125 cm³."],
      ["easy", "Total surface area of a cube of side 2 cm is:", ["8 cm²", "24 cm²", "12 cm²"], 1, "6 faces × 4 cm² = 24 cm²."],
      ["medium", "Volume of cone with r = 3 cm, h = 7 cm (π=22/7):", ["66 cm³", "198 cm³", "22 cm³"], 0, "⅓ × (22/7) × 9 × 7 = 66 cm³."],
      ["medium", "Curved surface area of cylinder r = 7, h = 5 (π=22/7):", ["220 cm²", "110 cm²", "770 cm²"], 0, "2 × (22/7) × 7 × 5 = 220 cm²."],
      ["hard", "If the radius of a sphere doubles, its volume is multiplied by:", ["2", "4", "8"], 2, "Volume ∝ r³, so 2³ = 8."]
    ]
  },
  {
    day: 19,
    topic: "Trigonometry: SOHCAHTOA & Special Angles",
    intro: "Using just one angle and one side of a right triangle, you can find the height of a building or tree.",
    teach: [
      "<b>sin θ = Opposite / Hypotenuse</b> (SOH).",
      "<b>cos θ = Adjacent / Hypotenuse</b> (CAH).",
      "<b>tan θ = Opposite / Adjacent</b> (TOA).",
      "Special angles: sin 30° = 0.5, cos 60° = 0.5, tan 45° = 1."
    ],
    detail: `<h4 class="ui">Angles of Elevation &amp; Depression</h4><p><b>Elevation:</b> angle looking <i>up</i> from the horizontal. <b>Depression:</b> angle looking <i>down</i> from the horizontal. By alternate angles, angle of elevation = angle of depression!</p>`,
    ex: [
      ["In a 3-4-5 triangle, sin θ (opp=3, hyp=5):", "<b>3/5 = 0.6</b>."],
      ["Find height if distance = 20 m and elevation = 45°.", "h = 20 × tan 45° = <b>20 m</b>."],
      ["cos 30° exact value:", "<b>√3 / 2</b>."]
    ],
    activities: [
      { prompt: "In a right triangle, Opposite = 6 and Hypotenuse = 10. Find sin θ as a decimal:", answer: "0.6", hint: "6 ÷ 10." },
      { prompt: "What is tan 45°?", answer: "1", hint: "Opposite equals Adjacent in a 45°-45°-90° triangle." }
    ],
    q: [
      ["easy", "sin θ equals:", ["Adj / Hyp", "Opp / Hyp", "Opp / Adj"], 1, "SOH: Sine = Opposite / Hypotenuse."],
      ["easy", "Value of sin 30° is:", ["0.5", "1", "0.866"], 0, "sin 30° = ½ = 0.5."],
      ["medium", "If cos θ = 5/13, find sin θ (acute θ):", ["12/13", "8/13", "5/12"], 0, "5-12-13 triangle -> Opp = 12, sin θ = 12/13."],
      ["medium", "A shadow is 10 m long when sun's elevation is 45°. Tree height:", ["10 m", "5 m", "14.1 m"], 0, "10 × tan 45° = 10 m."],
      ["hard", "Simplify sin² 30° + cos² 30°:", ["0.5", "1", "1.5"], 1, "sin²θ + cos²θ = 1 for all θ."]
    ]
  },
  {
    day: 20,
    topic: "Bearings & Distances",
    intro: "Pilots and ship captains navigate using three-figure bearings measured clockwise from North.",
    teach: [
      "Bearings are measured <b>clockwise from North</b> and written with <b>3 digits</b> (e.g., 045°).",
      "North = 000°, East = 090°, South = 180°, West = 270°.",
      "<b>Back bearing:</b> if bearing < 180°, add 180°; if > 180°, subtract 180°."
    ],
    detail: `<h4 class="ui">Using Cosine &amp; Sine Rules</h4><p>For non-right triangles in bearing problems: <b>Cosine rule:</b> a² = b² + c² − 2bc cos A. <b>Sine rule:</b> a/sin A = b/sin B.</p>`,
    ex: [
      ["Bearing of B from A is 070°. Bearing of A from B?", "070° + 180° = <b>250°</b>."],
      ["Bearing of South-West (SW):", "180° + 45° = <b>225°</b>."],
      ["Bearing of B from A is 310°. Bearing of A from B?", "310° − 180° = <b>130°</b>."]
    ],
    activities: [
      { prompt: "What is the 3-figure bearing of East?", answer: "090", hint: "90 degrees clockwise from North, written with 3 digits." },
      { prompt: "If the bearing of Y from X is 050°, find the bearing of X from Y:", answer: "230", hint: "Add 180° to 050°." }
    ],
    q: [
      ["easy", "The bearing of South is:", ["090°", "180°", "270°"], 1, "Clockwise from North: N=000, E=090, S=180."],
      ["easy", "North-East (NE) corresponds to bearing:", ["045°", "135°", "315°"], 0, "Halfway between 000° and 090°."],
      ["medium", "Bearing of Q from P is 215°. Bearing of P from Q is:", ["035°", "145°", "395°"], 0, "215° − 180° = 035°."],
      ["medium", "A ship sails 3 km North then 4 km East. Distance from start:", ["5 km", "7 km", "6 km"], 0, "Right triangle: √(3² + 4²) = 5 km."],
      ["hard", "Bearing of B from A is 120°. Angle between North at B and BA is:", ["60°", "120°", "30°"], 0, "Co-interior angle: 180° − 120° = 60°."]
    ]
  },
  {
    day: 21,
    topic: "Coordinate Geometry: Gradient, Midpoint & Line Equation",
    intro: "Every straight line on a graph has a simple address: y = mx + c.",
    teach: [
      "<b>Gradient (m)</b> = (y₂ − y₁) / (x₂ − x₁).",
      "<b>Midpoint</b> = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
      "<b>Distance</b> = √[(x₂ − x₁)² + (y₂ − y₁)²].",
      "Parallel lines have <b>equal gradients</b> (m₁ = m₂); perpendicular lines satisfy <b>m₁ × m₂ = −1</b>."
    ],
    detail: `<h4 class="ui">Equation of a Line</h4><p>In <b>y = mx + c</b>, <b>m</b> is the gradient and <b>c</b> is the y-intercept. Given gradient m and point (x₁, y₁), use <b>y − y₁ = m(x − x₁)</b>.</p>`,
    ex: [
      ["Gradient between (1, 2) and (3, 8):", "(8 − 2)/(3 − 1) = 6/2 = <b>3</b>."],
      ["Midpoint of (2, 4) and (6, 10):", "((2+6)/2, (4+10)/2) = <b>(4, 7)</b>."],
      ["Gradient perpendicular to m = 2:", "<b>−½</b> (since 2 × −½ = −1)."]
    ],
    activities: [
      { prompt: "Find the gradient of the line joining (0, 1) and (4, 9):", answer: "2", hint: "(9 − 1) ÷ (4 − 0)." },
      { prompt: "What is the y-intercept of y = 3x − 7?", answer: "-7", hint: "The constant c in y = mx + c." }
    ],
    q: [
      ["easy", "In y = 4x + 5, the gradient is:", ["5", "4", "9"], 1, "Coefficient of x is m = 4."],
      ["easy", "Midpoint of (0, 0) and (6, 8) is:", ["(3, 4)", "(6, 8)", "(4, 3)"], 0, "(3, 4)."],
      ["medium", "Distance between (1, 2) and (4, 6) is:", ["5", "7", "25"], 0, "√(3² + 4²) = 5."],
      ["medium", "Line parallel to y = 2x − 1 has gradient:", ["−2", "2", "−½"], 1, "Parallel lines have the same gradient."],
      ["hard", "Line perpendicular to 2y = x + 4 has gradient:", ["½", "−2", "2"], 1, "y = ½x + 2 -> m₁ = ½ -> m₂ = −2."]
    ]
  },
  {
    day: 22,
    topic: "Functions and Relations",
    intro: "A function is a mathematical machine: put x in, get one exact output f(x) out.",
    teach: [
      "Evaluate <b>f(a)</b> by replacing every x in the formula with a.",
      "A function is <b>undefined</b> where the denominator equals <b>zero</b>.",
      "<b>Inverse function f⁻¹(x):</b> swap x and y, then make y the subject."
    ],
    detail: `<h4 class="ui">Composite Functions</h4><p><b>fg(x)</b> means apply g first, then feed that result into f: <i>f(g(x))</i>. Usually fg(x) ≠ gf(x).</p>`,
    ex: [
      ["If f(x) = 2x + 3, find f(4).", "2(4) + 3 = <b>11</b>."],
      ["Where is f(x) = 5 / (x − 2) undefined?", "x − 2 = 0 -> <b>x = 2</b>."],
      ["Inverse of f(x) = x + 5:", "<b>f⁻¹(x) = x − 5</b>."]
    ],
    activities: [
      { prompt: "If f(x) = 3x − 4, find f(5):", answer: "11", hint: "3(5) − 4." },
      { prompt: "For what value of x is 1 / (x + 6) undefined?", answer: "-6", hint: "Set denominator x + 6 = 0." }
    ],
    q: [
      ["easy", "If f(x) = x² + 1, find f(3):", ["7", "10", "9"], 1, "3² + 1 = 10."],
      ["easy", "f(x) = 2/(x − 4) is undefined when x =", ["0", "4", "−4"], 1, "Denominator becomes 0 at x = 4."],
      ["medium", "If f(x) = 2x and g(x) = x + 3, find f(g(2)):", ["7", "10", "13"], 1, "g(2) = 5, f(5) = 10."],
      ["medium", "Inverse of f(x) = 3x − 1 is:", ["(x+1)/3", "(x−1)/3", "3x+1"], 0, "x = 3y − 1 -> y = (x+1)/3."],
      ["hard", "If f(x) = 2x − 5 and f(a) = 9, find a:", ["2", "7", "13"], 1, "2a − 5 = 9 -> 2a = 14 -> a = 7."]
    ]
  },
  {
    day: 23,
    topic: "Matrices (2×2 Operations)",
    intro: "Matrices organise numbers into rows and columns—used in graphics, economics, and solving equations.",
    teach: [
      "Add/subtract matrices by combining <b>corresponding entries</b>.",
      "Multiply row by column when multiplying matrices.",
      "For [[a, b], [c, d]], <b>Determinant</b> = <b>ad − bc</b>.",
      "A matrix is <b>singular</b> (no inverse) if its determinant = <b>0</b>."
    ],
    detail: `<h4 class="ui">Inverse of a 2×2 Matrix</h4><p>For A = [[a, b], [c, d]], A⁻¹ = (1 / det) × [[d, −b], [−c, a]]. Swap a and d; change signs of b and c.</p>`,
    ex: [
      ["det([[3, 2], [1, 4]])", "(3×4) − (2×1) = 12 − 2 = <b>10</b>."],
      ["2 × [[1, 3], [0, −2]]", "<b>[[2, 6], [0, −4]]</b>."],
      ["Identity matrix I₂:", "<b>[[1, 0], [0, 1]]</b>."]
    ],
    activities: [
      { prompt: "Find the determinant of [[5, 2], [3, 4]]:", answer: "14", hint: "(5×4) − (2×3)." },
      { prompt: "If [[x, 4], [2, 2]] is singular (det = 0), find x:", answer: "4", hint: "2x − 8 = 0." }
    ],
    q: [
      ["easy", "[[2, 1], [3, 4]] + [[1, 2], [0, 1]] =", ["[[3,3],[3,5]]", "[[2,2],[0,4]]", "[[3,1],[3,5]]"], 0, "Add each matching position."],
      ["easy", "Determinant of [[2, 1], [4, 3]] is:", ["2", "10", "−2"], 0, "2×3 − 1×4 = 2."],
      ["medium", "A matrix has no inverse when its determinant is:", ["1", "0", "−1"], 1, "Singular matrices have det = 0."],
      ["medium", "If [[k, 3], [4, 6]] has determinant 0, k is:", ["2", "3", "4"], 0, "6k − 12 = 0 -> k = 2."],
      ["hard", "Order of product of a (2×3) matrix and a (3×4) matrix:", ["2×4", "3×3", "4×2"], 0, "Outer dimensions give 2×4."]
    ]
  },
  {
    day: 24,
    topic: "Vectors in 2D",
    intro: "Vectors have both size and direction—perfect for describing movement on a grid.",
    teach: [
      "A column vector (x, y) moves x units right/left and y units up/down.",
      "<b>Magnitude</b> |(x, y)| = <b>√(x² + y²)</b>.",
      "<b>AB</b> = OB − OA (end minus start).",
      "Two vectors are parallel if one is a scalar multiple of the other (<b>b = ka</b>)."
    ],
    detail: `<h4 class="ui">Adding &amp; Scaling Vectors</h4><p>Add top with top, bottom with bottom: (2, 3) + (4, −1) = (6, 2). Multiply both components by a scalar k: 3(2, −1) = (6, −3).</p>`,
    ex: [
      ["Magnitude of (3, 4):", "√(3² + 4²) = <b>5</b>."],
      ["A=(1,2), B=(5,7). Find AB:", "(5−1, 7−2) = <b>(4, 5)</b>."],
      ["(2, 5) − (1, 2) =", "<b>(1, 3)</b>."]
    ],
    activities: [
      { prompt: "Find the magnitude of vector (6, 8):", answer: "10", hint: "√(6² + 8²)." },
      { prompt: "If a = (2, 3) and b = (4, 1), what is the x-component of a + b?", answer: "6", hint: "Add the top numbers." }
    ],
    q: [
      ["easy", "(3, 2) + (1, 5) =", ["(4, 7)", "(2, −3)", "(3, 10)"], 0, "3+1=4, 2+5=7."],
      ["easy", "Magnitude of (5, 12) is:", ["13", "17", "7"], 0, "√(25 + 144) = 13."],
      ["medium", "If A=(2,3) and B=(6,5), vector AB is:", ["(4, 2)", "(8, 8)", "(−4, −2)"], 0, "B − A = (6−2, 5−3)."],
      ["medium", "Which vector is parallel to (2, −3)?", ["(4, −6)", "(4, 6)", "(−3, 2)"], 0, "2 × (2, −3) = (4, −6)."],
      ["hard", "If (x, 4) has magnitude 5 and x > 0, x is:", ["1", "3", "9"], 1, "x² + 16 = 25 -> x = 3."]
    ]
  },
  {
    day: 25,
    topic: "Transformations (Reflection, Rotation, Translation, Enlargement)",
    intro: "Moving, flipping, spinning, and resizing shapes on a coordinate grid follows neat coordinate rules.",
    teach: [
      "<b>Translation</b> by (a, b): (x, y) -> (x + a, y + b).",
      "<b>Reflection in x-axis:</b> (x, y) -> (x, −y); <b>in y-axis:</b> (−x, y).",
      "<b>Rotation 90° anticlockwise</b> about origin: (x, y) -> (−y, x); <b>180°:</b> (−x, −y).",
      "<b>Enlargement</b> scale factor k from origin: (kx, ky)."
    ],
    detail: `<h4 class="ui">Area Scale Factor</h4><p>If a shape is enlarged by linear scale factor <b>k</b>, its <b>area</b> is multiplied by <b>k²</b>!</p>`,
    ex: [
      ["Reflect (3, 4) in the x-axis:", "<b>(3, −4)</b>."],
      ["Translate (2, 5) by (3, −1):", "<b>(5, 4)</b>."],
      ["Enlarge (2, −3) by scale factor 2 from origin:", "<b>(4, −6)</b>."]
    ],
    activities: [
      { prompt: "Reflect (5, 2) in the y-axis. What is the new x-coordinate?", answer: "-5", hint: "(x, y) -> (−x, y)." },
      { prompt: "Rotate (3, 4) by 180° about the origin. What is the new y-coordinate?", answer: "-4", hint: "(x, y) -> (−x, −y)." }
    ],
    q: [
      ["easy", "Image of (2, 7) under reflection in x-axis:", ["(−2, 7)", "(2, −7)", "(7, 2)"], 1, "Sign of y flips."],
      ["easy", "Translate (1, 3) by (−2, 4):", ["(−1, 7)", "(3, −1)", "(−2, 12)"], 0, "(1−2, 3+4) = (−1, 7)."],
      ["medium", "Rotate (4, 1) by 90° anticlockwise about origin:", ["(−1, 4)", "(1, −4)", "(−4, −1)"], 0, "(x, y) -> (−y, x)."],
      ["medium", "Reflect (3, 5) in the line y = x:", ["(5, 3)", "(−3, −5)", "(−5, −3)"], 0, "Reflection in y = x swaps x and y."],
      ["hard", "A triangle of area 6 cm² is enlarged by scale factor 3. New area:", ["18 cm²", "54 cm²", "36 cm²"], 1, "6 × 3² = 54 cm²."]
    ]
  },
  {
    day: 26,
    topic: "Statistics: Mean, Median, Mode & Range",
    intro: "Summarising a list of exam scores into one representative number is what averages are all about.",
    teach: [
      "<b>Mean</b> = (Sum of all values) ÷ (Number of values).",
      "<b>Median</b> = Middle value when data is arranged in <b>ascending order</b>.",
      "<b>Mode</b> = Most frequent value.",
      "<b>Range</b> = Highest value − Lowest value."
    ],
    detail: `<h4 class="ui">Grouped &amp; Frequency Tables</h4><p>From a frequency table, <b>Mean = Σ(fx) / Σf</b>. Always multiply each score x by its frequency f before summing!</p>`,
    ex: [
      ["Data: 2, 5, 3, 5, 5. Mode?", "<b>5</b> (appears 3 times)."],
      ["Data: 8, 2, 6, 4, 10. Median?", "Order: 2, 4, <b>6</b>, 8, 10 -> <b>6</b>."],
      ["Mean of 4, 6, 8, 10:", "28 / 4 = <b>7</b>."]
    ],
    activities: [
      { prompt: "Find the range of: 12, 5, 19, 8, 14:", answer: "14", hint: "Highest − Lowest (19 − 5)." },
      { prompt: "Find the mean of 10, 15, 20, 25, 30:", answer: "20", hint: "Sum ÷ 5." }
    ],
    q: [
      ["easy", "Mode of 4, 7, 4, 9, 2, 4 is:", ["4", "7", "9"], 0, "4 occurs most often."],
      ["easy", "Range of 3, 8, 12, 5 is:", ["9", "7", "12"], 0, "12 − 3 = 9."],
      ["medium", "Median of 10, 4, 8, 6, 12, 2:", ["7", "8", "6"], 0, "Ordered: 2,4,6,8,10,12 -> avg of 6 and 8 = 7."],
      ["medium", "Mean of 4 numbers is 15. Their sum is:", ["60", "3.75", "19"], 0, "Sum = Mean × Count = 15 × 4 = 60."],
      ["hard", "Mean of 5 numbers is 10. A 6th number 16 is added. New mean:", ["11", "12", "13"], 0, "Total = 50 + 16 = 66; 66 / 6 = 11."]
    ]
  },
  {
    day: 27,
    topic: "Pie Charts, Histograms & Cumulative Frequency",
    intro: "Visualising data lets you read proportions and quartiles at a glance.",
    teach: [
      "<b>Pie chart angle</b> = (Category value ÷ Total) × 360°.",
      "<b>Histogram:</b> bars touch; area (or height for equal widths) shows frequency.",
      "<b>Cumulative frequency curve (ogive):</b> used to estimate Median (50%) and Quartiles (Q₁ = 25%, Q₃ = 75%).",
      "<b>Interquartile range</b> = Q₃ − Q₁."
    ],
    detail: `<h4 class="ui">Pie Chart Conversions</h4><p>To go from angle to value: <b>Value = (Angle / 360°) × Total</b>. Always check that all angles in a pie chart add up to 360°.</p>`,
    ex: [
      ["15 out of 60 students walk. Pie angle?", "(15/60) × 360° = <b>90°</b>."],
      ["Angle is 72° out of 200 items. Value?", "(72/360) × 200 = <b>40</b>."],
      ["Position of median for 80 items:", "80 / 2 = <b>40th item</b>."]
    ],
    activities: [
      { prompt: "In a pie chart of 120 students, 30 chose Biology. What angle in degrees represents Biology?", answer: "90", hint: "(30 / 120) × 360." },
      { prompt: "A sector of a pie chart is 180° out of 500 people. How many people is that?", answer: "250", hint: "180° is half of 360°." }
    ],
    q: [
      ["easy", "Total angles in a pie chart equal:", ["180°", "360°", "100°"], 1, "Full circle = 360°."],
      ["easy", "25% on a pie chart corresponds to angle:", ["45°", "90°", "120°"], 1, "0.25 × 360° = 90°."],
      ["medium", "In a survey of 90 people, 15 like tea. Pie angle:", ["60°", "45°", "30°"], 0, "(15/90) × 360° = 60°."],
      ["medium", "Which diagram estimates the median and quartiles?", ["bar chart", "cumulative frequency curve", "pie chart"], 1, "Ogives give Q₁, Median, Q₃."],
      ["hard", "If Q₁ = 24 and Q₃ = 58, the interquartile range is:", ["34", "41", "82"], 0, "IQR = Q₃ − Q₁ = 58 − 24 = 34."]
    ]
  },
  {
    day: 28,
    topic: "Probability",
    intro: "From tossing coins to picking coloured balls from a bag, probability measures how likely an event is.",
    teach: [
      "<b>P(Event)</b> = (Favourable outcomes) ÷ (Total possible outcomes).",
      "Probability is always between <b>0</b> (impossible) and <b>1</b> (certain).",
      "<b>P(not A) = 1 − P(A)</b>.",
      "Independent events (AND): multiply probabilities; Mutually exclusive (OR): add probabilities."
    ],
    detail: `<h4 class="ui">With vs Without Replacement</h4><p>If you pick 2 balls <b>without replacement</b>, the total number of balls drops by 1 for the second pick! Always check whether the question says 'with' or 'without' replacement.</p>`,
    ex: [
      ["Die rolled: P(even number):", "3/6 = <b>½</b>."],
      ["P(rain) = 0.3. P(no rain):", "1 − 0.3 = <b>0.7</b>."],
      ["Bag: 3 red, 5 blue. P(red):", "<b>3/8</b>."]
    ],
    activities: [
      { prompt: "A fair die is rolled once. What is the probability of getting a 5? Write as a fraction like 1/6:", answer: "1/6", hint: "One 5 out of 6 faces." },
      { prompt: "If the probability of winning is 0.65, what is the probability of NOT winning?", answer: "0.35", hint: "1 − 0.65." }
    ],
    q: [
      ["easy", "Probability of an impossible event is:", ["1", "0", "0.5"], 1, "Impossible = 0."],
      ["easy", "Two coins are tossed. Total possible outcomes:", ["2", "4", "6"], 1, "HH, HT, TH, TT = 4."],
      ["medium", "A bag has 4 green and 6 yellow balls. P(green):", ["2/5", "3/5", "4/6"], 0, "4/10 = 2/5."],
      ["medium", "P(head on coin AND 6 on die):", ["1/12", "1/8", "2/3"], 0, "½ × 1/6 = 1/12."],
      ["hard", "3 red, 2 blue balls. Two picked without replacement. P(both red):", ["3/10", "9/25", "1/5"], 0, "(3/5) × (2/4) = 6/20 = 3/10."]
    ]
  },
  {
    day: 29,
    topic: "Differentiation & Integration (Intro Calculus)",
    intro: "Calculus lets you find the exact gradient of a curve at any point and the area under it!",
    teach: [
      "<b>Differentiation:</b> if y = axⁿ, then <b>dy/dx = anxⁿ⁻¹</b>.",
      "Derivative of a constant is <b>0</b>.",
      "At a <b>turning point</b> (maximum/minimum), <b>dy/dx = 0</b>.",
      "<b>Integration</b> (reverse): ∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + c."
    ],
    detail: `<h4 class="ui">Finding Turning Points</h4><p>1) Find dy/dx. 2) Set dy/dx = 0 and solve for x. 3) Substitute x back into y to get the turning point's coordinates.</p>`,
    ex: [
      ["Differentiate y = 3x⁴ + 5x − 2:", "dy/dx = <b>12x³ + 5</b>."],
      ["Gradient of y = x² at x = 3:", "dy/dx = 2x -> 2(3) = <b>6</b>."],
      ["Integrate ∫ 4x³ dx:", "(4x⁴)/4 + c = <b>x⁴ + c</b>."]
    ],
    activities: [
      { prompt: "Differentiate y = 5x². Type the coefficient of x in dy/dx:", answer: "10", hint: "5 × 2 = 10." },
      { prompt: "At what value of x does y = x² − 6x + 2 have its turning point?", answer: "3", hint: "Set dy/dx = 2x − 6 = 0." }
    ],
    q: [
      ["easy", "Differentiate y = x³:", ["3x²", "x²", "3x"], 0, "3x^(3−1) = 3x²."],
      ["easy", "Derivative of a constant 7 is:", ["7", "1", "0"], 2, "Constants have zero rate of change."],
      ["medium", "Gradient of y = 2x² − 3x at x = 2:", ["5", "8", "2"], 0, "dy/dx = 4x − 3 -> 4(2) − 3 = 5."],
      ["medium", "Integrate ∫ 6x² dx:", ["2x³ + c", "12x + c", "3x³ + c"], 0, "6x³/3 + c = 2x³ + c."],
      ["hard", "Minimum value of y = x² − 4x + 7:", ["2", "3", "7"], 1, "dy/dx=2x−4=0 -> x=2 -> y = 4 − 8 + 7 = 3."]
    ]
  },
  {
    day: 30,
    topic: "WASSCE Mathematics Final Review",
    intro: "Day 30! Let's sharpen our speed and accuracy across algebra, geometry, trigonometry, and statistics.",
    teach: [
      "Always show clear working in Paper 2—method marks (M) are awarded even if arithmetic slips.",
      "Write units (cm, cm², m/s, °) on final answers.",
      "Double-check signs when expanding brackets or solving inequalities.",
      "Do not round intermediate values too early—keep 4+ significant figures until the final step."
    ],
    detail: `<h4 class="ui">Rapid Formula Check</h4><p>• Quadratic: x = [−b ± √(b² − 4ac)] / 2a.<br>• Cylinder V = πr²h; Cone V = ⅓πr²h.<br>• Polygon interior sum = (n − 2)180°.<br>• Simple Interest I = PRT/100.</p>`,
    ex: [
      ["Solve 2x² = 18:", "x² = 9 -> <b>x = ±3</b>."],
      ["Bearing of West:", "<b>270°</b>."],
      ["Mean of 3, 7, 11:", "<b>7</b>."]
    ],
    activities: [
      { prompt: "Quick check: What is 2⁵?", answer: "32", hint: "2 × 2 × 2 × 2 × 2." },
      { prompt: "Quick check: Sum of angles in a triangle in degrees:", answer: "180", hint: "Basic triangle rule." }
    ],
    q: [
      ["easy", "Factorise x² − 16:", ["(x−4)(x+4)", "(x−4)²", "(x−8)(x+2)"], 0, "Difference of two squares."],
      ["easy", "Value of cos 60° is:", ["0.5", "1", "0"], 0, "cos 60° = ½ = 0.5."],
      ["medium", "A bag has 2 red, 3 white balls. P(white):", ["3/5", "2/5", "1/3"], 0, "3 out of 5."],
      ["medium", "Gradient of 2y = 6x − 8 is:", ["6", "3", "−4"], 1, "Divide by 2: y = 3x − 4 -> m = 3."],
      ["hard", "If 2^(x+1) = 16, x equals:", ["2", "3", "4"], 1, "2^(x+1) = 2⁴ -> x + 1 = 4 -> x = 3."]
    ]
  }
];
