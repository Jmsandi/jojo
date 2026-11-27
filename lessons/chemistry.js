window.LESSONS = window.LESSONS || {};
window.LESSONS.chemistry = [
  {
    day: 1,
    topic: "The Mole Concept",
    intro: "Chemists cannot count atoms one by one, so they count in bundles called moles—the key tool for every chemistry calculation.",
    teach: [
      "One <b>mole</b> contains <b>6.02 × 10²³</b> particles (Avogadro's number).",
      "<b>Molar mass</b> is the mass of 1 mole in g/mol (sum of relative atomic masses).",
      "<b>Moles = mass ÷ molar mass</b>.",
      "Solutions: <b>moles = concentration (mol/dm³) × volume (dm³)</b>.",
      "Gases at s.t.p.: 1 mole occupies <b>22.4 dm³</b>."
    ],
    detail: `<h4 class="ui">Three Key Formulas</h4><p>1) n = m / M. 2) n = C × V(dm³) (divide cm³ by 1000). 3) n = V_gas / 22.4 dm³ at s.t.p. Always write the balanced equation first to get the mole ratio!</p>`,
    ex: [
      ["Molar mass of H₂O (H=1, O=16):", "(2 × 1) + 16 = <b>18 g/mol</b>."],
      ["Moles in 44 g of CO₂ (C=12, O=16):", "44 ÷ 44 = <b>1 mol</b>."],
      ["Mass of 0.5 mol of NaCl (Na=23, Cl=35.5):", "0.5 × 58.5 = <b>29.25 g</b>."]
    ],
    activities: [
      { prompt: "How many moles are in 36 g of water (H₂O = 18 g/mol)?", answer: "2", hint: "36 ÷ 18." },
      { prompt: "Find the molar mass (in g/mol) of CO₂ (C = 12, O = 16):", answer: "44", hint: "12 + (2 × 16)." }
    ],
    q: [
      ["easy", "Molar mass of NaOH (Na=23, O=16, H=1) is:", ["40 g/mol", "39 g/mol", "24 g/mol"], 0, "23 + 16 + 1 = 40."],
      ["easy", "One mole of any gas at s.t.p. occupies:", ["22.4 dm³", "11.2 dm³", "1 dm³"], 0, "Molar volume at s.t.p."],
      ["medium", "Moles in 10 g of CaCO₃ (Ca=40, C=12, O=16):", ["0.1 mol", "1 mol", "10 mol"], 0, "10 ÷ 100 = 0.1 mol."],
      ["medium", "Moles in 250 cm³ of 0.2 mol/dm³ HCl:", ["0.05 mol", "0.5 mol", "0.8 mol"], 0, "0.25 dm³ × 0.2 = 0.05 mol."],
      ["hard", "Mass of 2.24 dm³ of CO₂ at s.t.p. (M=44):", ["4.4 g", "44 g", "0.44 g"], 0, "0.1 mol × 44 = 4.4 g."]
    ]
  },
  {
    day: 2,
    topic: "States of Matter & Kinetic Theory",
    intro: "Why can you smell perfume across a room, and why does ice melt at a fixed temperature?",
    teach: [
      "<b>Solids:</b> fixed shape &amp; volume, particles vibrate in fixed positions.",
      "<b>Liquids:</b> fixed volume, take container shape, particles slide past each other.",
      "<b>Gases:</b> no fixed shape/volume, fast random motion, easily compressed.",
      "<b>Sublimation:</b> solid turns directly to gas (e.g., iodine, dry ice, ammonium chloride)."
    ],
    detail: `<h4 class="ui">Graham's Law of Diffusion</h4><p>Lighter gas molecules diffuse <b>faster</b> than heavier ones! For example, NH₃ (M=17) diffuses faster than HCl (M=36.5), so the white ring of NH₄Cl forms closer to the HCl end of a tube.</p>`,
    ex: [
      ["Solid -> Gas directly:", "<b>Sublimation</b>."],
      ["Gas -> Liquid:", "<b>Condensation</b>."],
      ["Which diffuses faster: H₂ (M=2) or O₂ (M=32)?", "<b>H₂</b> (much lighter)."]
    ],
    activities: [
      { prompt: "What is the direct change of state from solid to gas called?", answer: "sublimation", hint: "Happens with iodine crystals and dry ice." },
      { prompt: "Which gas diffuses faster: CH₄ (M = 16) or CO₂ (M = 44)?", answer: "CH4", hint: "Lighter molecules move faster." }
    ],
    q: [
      ["easy", "Which state of matter is most easily compressed?", ["Solid", "Liquid", "Gas"], 2, "Large spaces between gas particles."],
      ["easy", "Change from liquid to gas below boiling point is:", ["condensation", "evaporation", "sublimation"], 1, "Surface molecules escape."],
      ["medium", "Which substance sublimes on heating?", ["Sodium chloride", "Iodine", "Water"], 1, "Iodine turns straight into purple vapour."],
      ["medium", "Which gas diffuses fastest at room temperature?", ["CO₂ (44)", "N₂ (28)", "H₂ (2)"], 2, "Lowest molar mass."],
      ["hard", "During freezing of a pure liquid, temperature:", ["drops steadily", "remains constant", "rises"], 1, "Latent heat is released at constant freezing point."]
    ]
  },
  {
    day: 3,
    topic: "Separation Techniques",
    intro: "How do we get pure drinking water from salty seawater, or separate ink dyes? Separation relies on physical properties.",
    teach: [
      "<b>Filtration:</b> insoluble solid from liquid.",
      "<b>Evaporation / Crystallisation:</b> dissolved solid from solution.",
      "<b>Simple distillation:</b> solvent from solution; <b>Fractional distillation:</b> miscible liquids with different <b>boiling points</b>.",
      "<b>Separating funnel:</b> immiscible liquids (oil &amp; water); <b>Chromatography:</b> coloured dyes."
    ],
    detail: `<h4 class="ui">Rf Value in Chromatography</h4><p><b>Rf = Distance moved by spot ÷ Distance moved by solvent front</b>. Always draw the baseline in <b>pencil</b> (ink would dissolve and run!).</p>`,
    ex: [
      ["Separate ethanol (78°C) and water (100°C):", "<b>Fractional distillation</b>."],
      ["Separate sand and water:", "<b>Filtration</b>."],
      ["Separate oil and water:", "<b>Separating funnel</b>."]
    ],
    activities: [
      { prompt: "Which technique separates two miscible liquids with different boiling points, like ethanol and water?", answer: "fractional distillation", hint: "Two words: fractional ___." },
      { prompt: "In paper chromatography, should the baseline be drawn in ink or pencil?", answer: "pencil", hint: "Graphite does not dissolve in the solvent." }
    ],
    q: [
      ["easy", "Sand is separated from water by:", ["distillation", "filtration", "chromatography"], 1, "Sand is insoluble."],
      ["easy", "Oil and water are separated using a:", ["separating funnel", "fractionating column", "filter paper"], 0, "They are immiscible layers."],
      ["medium", "Obtaining pure water from seawater uses:", ["filtration", "simple distillation", "decanting"], 1, "Boil and condense the water."],
      ["medium", "A dye moves 4 cm while the solvent moves 10 cm. Rf value is:", ["2.5", "0.4", "6"], 1, "4 / 10 = 0.4."],
      ["hard", "To get pure copper(II) sulphate crystals without decomposing them, use:", ["heating to dryness", "crystallisation", "fractional distillation"], 1, "Evaporate to saturation, then cool."]
    ]
  },
  {
    day: 4,
    topic: "Atomic Structure & Isotopes",
    intro: "Everything in the universe is made of protons, neutrons, and electrons arranged in shells.",
    teach: [
      "<b>Proton:</b> +1 charge, mass 1; <b>Neutron:</b> 0 charge, mass 1; <b>Electron:</b> −1 charge, negligible mass.",
      "<b>Atomic number (Z)</b> = protons (= electrons in neutral atom).",
      "<b>Mass number (A)</b> = protons + neutrons.",
      "<b>Isotopes:</b> atoms of the same element with same protons but different <b>neutrons</b>."
    ],
    detail: `<h4 class="ui">Electron Shells (2, 8, 8...)</h4><p>Shell 1 holds max <b>2</b> electrons; Shell 2 holds max <b>8</b>; Shell 3 holds 8 (for first 20 elements). Example: Sodium (Z=11) is <b>2, 8, 1</b>.</p>`,
    ex: [
      ["Electron configuration of Oxygen (Z=8):", "<b>2, 6</b>."],
      ["Protons, neutrons, electrons in ³⁵₁₇Cl:", "p = 17, e = 17, n = 35 − 17 = <b>18</b>."],
      ["Why do isotopes have identical chemical properties?", "Same number of <b>valence electrons</b>."]
    ],
    activities: [
      { prompt: "How many neutrons are in ³⁹₁₉K?", answer: "20", hint: "39 − 19." },
      { prompt: "An atom has 12 protons. How many electrons are in its outermost shell?", answer: "2", hint: "Configuration is 2, 8, ___." }
    ],
    q: [
      ["easy", "Which subatomic particle has a negative charge?", ["Proton", "Neutron", "Electron"], 2, "Electrons have −1 charge."],
      ["easy", "The nucleus of an atom contains:", ["protons and electrons", "protons and neutrons", "neutrons only"], 1, "Electrons orbit outside."],
      ["medium", "Electron arrangement of Aluminium (Z = 13):", ["2, 8, 3", "2, 3, 8", "2, 8, 2, 1"], 0, "2 + 8 + 3 = 13."],
      ["medium", "Isotopes differ in their number of:", ["protons", "electrons", "neutrons"], 2, "Same Z, different A."],
      ["hard", "Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Relative atomic mass:", ["35.5", "36.0", "36.5"], 0, "(0.75×35) + (0.25×37) = 35.5."]
    ]
  },
  {
    day: 5,
    topic: "The Periodic Table & Periodic Trends",
    intro: "The Periodic Table is chemistry's ultimate cheat sheet—an element's position predicts how it reacts!",
    teach: [
      "<b>Groups</b> (vertical columns) = number of <b>outer (valence) electrons</b>.",
      "<b>Periods</b> (horizontal rows) = number of <b>electron shells</b>.",
      "<b>Group 1 (Alkali metals):</b> very reactive, soft, reactivity <b>increases down</b> the group.",
      "<b>Group 7 (Halogens):</b> reactivity <b>decreases down</b> the group; <b>Group 0 (Noble gases):</b> inert (full outer shell)."
    ],
    detail: `<h4 class="ui">Why Group 1 vs Group 7 Trends Differ</h4><p>Group 1 metals react by <b>losing</b> 1 electron—easier when the outer electron is further from the nucleus (down the group). Group 7 non-metals react by <b>gaining</b> 1 electron—harder when the outer shell is further away.</p>`,
    ex: [
      ["Element with configuration 2, 8, 7:", "Period <b>3</b> (3 shells), Group <b>7</b> (7 outer e⁻)."],
      ["Most reactive halogen:", "<b>Fluorine</b> (top of Group 7)."],
      ["Why is Neon unreactive?", "Full outer shell (<b>2, 8</b>)."]
    ],
    activities: [
      { prompt: "An element has electron configuration 2, 8, 2. Which Group is it in?", answer: "2", hint: "Number of outer electrons." },
      { prompt: "In Group 1, which is more reactive: Sodium or Potassium?", answer: "potassium", hint: "Reactivity increases down Group 1." }
    ],
    q: [
      ["easy", "Elements in the same Group have the same number of:", ["shells", "valence electrons", "neutrons"], 1, "Determines chemical properties."],
      ["easy", "Group 0 elements (Noble gases) are unreactive because:", ["they are metals", "they have full outer electron shells", "they are gases"], 1, "Stable octet/duplet."],
      ["medium", "Moving left to right across Period 3, elements change from:", ["non-metals to metals", "metals to non-metals", "gases to solids"], 1, "Na, Mg, Al (metals) → Si → P, S, Cl, Ar."],
      ["medium", "Which halogen is a liquid at room temperature?", ["Chlorine", "Bromine", "Iodine"], 1, "Cl₂ is gas, Br₂ is red-brown liquid, I₂ is solid."],
      ["hard", "Chlorine displaces bromine from KBr because:", ["chlorine is more reactive than bromine", "bromine is a gas", "KBr is insoluble"], 0, "More reactive halogen displaces less reactive one."]
    ]
  },
  {
    day: 6,
    topic: "Chemical Bonding: Ionic, Covalent & Metallic",
    intro: "Table salt melts at 801°C while candle wax melts in warm water. Bonding explains why!",
    teach: [
      "<b>Ionic bonding:</b> transfer of electrons from <b>metal to non-metal</b> (high m.p., conducts when molten/aqueous).",
      "<b>Covalent bonding:</b> sharing of electrons between <b>non-metals</b> (simple molecules have low m.p., do not conduct).",
      "<b>Metallic bonding:</b> positive metal ions in a 'sea' of delocalised electrons (conducts electricity &amp; malleable).",
      "<b>Giant covalent</b> (diamond, graphite, SiO₂): very high melting points."
    ],
    detail: `<h4 class="ui">Diamond vs Graphite</h4><p>Both are pure carbon! <b>Diamond:</b> each C bonds to 4 others (hardest, insulator). <b>Graphite:</b> layers with 3 bonds per C + 1 free electron (soft/slippery, conducts electricity).</p>`,
    ex: [
      ["Bonding in NaCl:", "<b>Ionic</b> (Na⁺ and Cl⁻)."],
      ["Bonding in CH₄ (methane):", "<b>Covalent</b>."],
      ["Why does NaCl conduct when dissolved in water?", "<b>Ions are free to move</b>."]
    ],
    activities: [
      { prompt: "What type of bonding forms between a metal and a non-metal by electron transfer?", answer: "ionic", hint: "Forms positive and negative ions." },
      { prompt: "Which form of carbon conducts electricity because of delocalised electrons between layers?", answer: "graphite", hint: "Used in pencils." }
    ],
    q: [
      ["easy", "Covalent bonds are formed by:", ["transferring electrons", "sharing electrons", "losing protons"], 1, "Non-metals share electron pairs."],
      ["easy", "Which compound has ionic bonding?", ["H₂O", "MgO", "CO₂"], 1, "Metal (Mg) + non-metal (O)."],
      ["medium", "Solid NaCl does NOT conduct electricity because:", ["it has no ions", "its ions are fixed in a lattice", "it is covalent"], 1, "Ions must be mobile to conduct."],
      ["medium", "Simple covalent molecules have low boiling points due to:", ["weak intermolecular forces", "weak covalent bonds", "ionic attraction"], 0, "Forces between molecules are weak."],
      ["hard", "Metals are malleable because:", ["ions are fixed", "layers of metal ions can slide over each other", "they have covalent bonds"], 1, "Delocalised electrons hold layers together while sliding."]
    ]
  },
  {
    day: 7,
    topic: "Chemical Formulas, Valency & Equations",
    intro: "Writing MgCl₂ instead of MgCl is a classic mistake. Valency (combining power) makes every formula automatic.",
    teach: [
      "<b>Valency</b> = electrons gained, lost, or shared (Group 1→1, Group 2→2, Group 3→3, Group 5→3, Group 6→2, Group 7→1).",
      "<b>Swap-and-drop rule:</b> Mg²⁺ and Cl⁻ -> <b>MgCl₂</b>; Al³⁺ and O²⁻ -> <b>Al₂O₃</b>.",
      "Always balance equations by putting numbers <b>in front</b> of formulas, never changing subscripts.",
      "State symbols: (s) solid, (l) liquid, (g) gas, (aq) aqueous."
    ],
    detail: `<h4 class="ui">Common Polyatomic Ions</h4><p>• Hydroxide: OH⁻ (1)<br>• Nitrate: NO₃⁻ (1)<br>• Carbonate: CO₃²⁻ (2)<br>• Sulphate: SO₄²⁻ (2)<br>• Ammonium: NH₄⁺ (1)</p>`,
    ex: [
      ["Formula of Calcium nitrate (Ca²⁺, NO₃⁻):", "<b>Ca(NO₃)₂</b>."],
      ["Balance: H₂ + O₂ → H₂O", "<b>2H₂ + O₂ → 2H₂O</b>."],
      ["Formula of Aluminium sulphate (Al³⁺, SO₄²⁻):", "<b>Al₂(SO₄)₃</b>."]
    ],
    activities: [
      { prompt: "Write the chemical formula for Magnesium oxide (Mg²⁺ and O²⁻):", answer: "MgO", hint: "2 and 2 cancel out to 1:1." },
      { prompt: "In the balanced equation __ H₂ + Cl₂ → 2HCl, what number goes in front of H₂?", answer: "1", hint: "Already 2 H and 2 Cl on both sides." }
    ],
    q: [
      ["easy", "Formula of Sodium oxide (Na⁺, O²⁻) is:", ["NaO", "Na₂O", "NaO₂"], 1, "Swap valencies: 2 Na⁺ for 1 O²⁻."],
      ["easy", "State symbol for a substance dissolved in water is:", ["(l)", "(aq)", "(s)"], 1, "Aqueous solution."],
      ["medium", "Formula of Calcium carbonate (Ca²⁺, CO₃²⁻):", ["CaCO₃", "Ca₂CO₃", "Ca(CO₃)₂"], 0, "Charges +2 and −2 balance 1:1."],
      ["medium", "Sum of coefficients in balanced N₂ + 3H₂ → 2NH₃:", ["5", "6", "4"], 1, "1 + 3 + 2 = 6."],
      ["hard", "Formula of Iron(III) chloride is:", ["FeCl", "FeCl₂", "FeCl₃"], 2, "Fe³⁺ needs three Cl⁻ ions."]
    ]
  },
  {
    day: 8,
    topic: "Stoichiometry: Empirical Formula & % Yield",
    intro: "How do chemists find the formula of an unknown compound from lab mass measurements? Empirical formula!",
    teach: [
      "<b>Empirical formula:</b> simplest whole-number ratio of atoms.",
      "Steps: 1) Mass (or %) ÷ Ar = moles. 2) Divide all by smallest moles. 3) Multiply to get whole numbers.",
      "<b>Molecular formula</b> = (Empirical formula) × n, where n = Molar mass ÷ Empirical mass.",
      "<b>% Yield</b> = (Actual yield ÷ Theoretical yield) × 100%."
    ],
    detail: `<h4 class="ui">Empirical Formula Example</h4><p>4.8 g C (Ar=12) and 1.6 g H (Ar=1):<br>Moles C = 4.8/12 = 0.4; Moles H = 1.6/1 = 1.6.<br>Divide by 0.4 -> C: 1, H: 4 -> <b>CH₄</b>.</p>`,
    ex: [
      ["Empirical formula of C₆H₁₂O₆:", "Divide by 6 -> <b>CH₂O</b>."],
      ["% of O in H₂O (16/18 × 100):", "<b>88.9%</b>."],
      ["Actual 8 g, theoretical 10 g. % Yield?", "(8/10) × 100 = <b>80%</b>."]
    ],
    activities: [
      { prompt: "What is the empirical formula of ethane, C₂H₆?", answer: "CH3", hint: "Divide subscripts by 2." },
      { prompt: "A reaction should produce 20 g of product, but you collect 15 g. What is the percentage yield?", answer: "75", hint: "(15 ÷ 20) × 100." }
    ],
    q: [
      ["easy", "Empirical formula of C₄H₈ is:", ["C₂H₄", "CH₂", "CH₄"], 1, "Simplest ratio 4:8 = 1:2."],
      ["easy", "Percentage by mass of C in CO (C=12, O=16):", ["42.9%", "50%", "75%"], 0, "(12/28) × 100 = 42.9%."],
      ["medium", "Compound has empirical formula CH₂ and molar mass 42. Molecular formula:", ["C₂H₄", "C₃H₆", "C₄H₈"], 1, "CH₂ = 14; 42/14 = 3 -> C₃H₆."],
      ["medium", "2.4 g Mg (24) reacts with 1.6 g O (16). Formula:", ["MgO", "Mg₂O", "MgO₂"], 0, "0.1 mol : 0.1 mol = 1:1."],
      ["hard", "From 2H₂ + O₂ → 2H₂O, moles of water from 3 mol H₂ and excess O₂:", ["1.5 mol", "3 mol", "6 mol"], 1, "Ratio H₂ : H₂O is 1 : 1."]
    ]
  },
  {
    day: 9,
    topic: "Acids, Bases, pH & Salts",
    intro: "Lemon juice is sour (acid), soap is slippery (base), and mixing them carefully makes a neutral salt and water.",
    teach: [
      "<b>Acids</b> produce <b>H⁺</b> ions in water (pH < 7); turn blue litmus <b>red</b>.",
      "<b>Bases</b> neutralise acids; soluble bases are <b>alkalis</b> producing <b>OH⁻</b> (pH > 7); turn red litmus <b>blue</b>.",
      "<b>Neutralisation:</b> Acid + Base → Salt + Water (H⁺ + OH⁻ → H₂O).",
      "Acid + Metal → Salt + H₂; Acid + Carbonate → Salt + H₂O + CO₂."
    ],
    detail: `<h4 class="ui">Salt Preparation Methods</h4><p>1) <b>Titration:</b> soluble salt from alkali + acid (e.g., NaCl).<br>2) <b>Excess insoluble base/metal + acid:</b> filter &amp; crystallise (e.g., CuSO₄).<br>3) <b>Precipitation:</b> mix two soluble salts to get an insoluble salt (e.g., AgCl, BaSO₄).</p>`,
    ex: [
      ["pH of pure water:", "<b>7</b> (neutral)."],
      ["Gas given off when HCl reacts with CaCO₃:", "<b>Carbon dioxide (CO₂)</b>."],
      ["Method to make insoluble BaSO₄:", "<b>Precipitation</b>."]
    ],
    activities: [
      { prompt: "What colour does blue litmus paper turn in an acid?", answer: "red", hint: "Acid = Red." },
      { prompt: "What gas is produced when dilute HCl reacts with Zinc metal?", answer: "hydrogen", hint: "Burns with a squeaky pop." }
    ],
    q: [
      ["easy", "An alkali turns red litmus paper:", ["red", "blue", "colourless"], 1, "Bases/alkalis turn litmus blue."],
      ["easy", "Which pH represents a strong acid?", ["pH 1", "pH 7", "pH 13"], 0, "Lower pH = stronger acidity."],
      ["medium", "Acid + Metal Carbonate produces salt, water, and:", ["hydrogen", "carbon dioxide", "oxygen"], 1, "Fizzes with CO₂."],
      ["medium", "Which salt is best made by precipitation?", ["NaCl", "AgCl", "KNO₃"], 1, "AgCl is insoluble in water."],
      ["hard", "Why is excess copper(II) oxide added to warm H₂SO₄?", ["to make it acid", "to ensure all acid is neutralised", "to speed cooling"], 1, "Unreacted solid is then filtered off."]
    ]
  },
  {
    day: 10,
    topic: "Volumetric Analysis (Titration Calculations)",
    intro: "Titration lets you find the exact unknown concentration of an acid or alkali in the laboratory.",
    teach: [
      "Use a <b>pipette</b> for fixed volume (e.g., 25.0 cm³) into a conical flask; <b>burette</b> for the titrant.",
      "Indicators: <b>Methyl orange</b> (red in acid, yellow in alkali); <b>Phenolphthalein</b> (colourless in acid, pink in alkali).",
      "Formula: <b>(CₐVₐ) / (C_bV_b) = nₐ / n_b</b>."
    ],
    detail: `<h4 class="ui">Step-by-Step Titration Maths</h4><p>1) Find moles of known solution: n = C × V(dm³). 2) Use the balanced equation mole ratio to find moles of unknown. 3) Divide by unknown volume in dm³ to get concentration in mol/dm³.</p>`,
    ex: [
      ["25 cm³ of 0.1 M NaOH neutralises 25 cm³ HCl (1:1). [HCl]?", "<b>0.1 mol/dm³</b>."],
      ["20 cm³ of 0.1 M H₂SO₄ neutralises 40 cm³ NaOH (1:2).", "n(acid)=0.002 -> n(base)=0.004 -> C = 0.004/0.04 = <b>0.1 M</b>."]
    ],
    activities: [
      { prompt: "Which piece of glassware delivers an accurate variable volume during titration?", answer: "burette", hint: "Has a tap at the bottom." },
      { prompt: "If 25 cm³ of 0.2 mol/dm³ HCl neutralises 50 cm³ of NaOH (1:1), find [NaOH] in mol/dm³:", answer: "0.1", hint: "(0.2 × 25) ÷ 50." }
    ],
    q: [
      ["easy", "Phenolphthalein is ___ in alkaline solution.", ["colourless", "pink", "yellow"], 1, "Pink in base, colourless in acid."],
      ["easy", "To measure exactly 25.0 cm³ into a conical flask, use a:", ["beaker", "pipette", "measuring cylinder"], 1, "Pipettes measure fixed accurate volumes."],
      ["medium", "25 cm³ of 0.1 M NaOH needs 12.5 cm³ of HCl (1:1). [HCl] is:", ["0.05 M", "0.2 M", "0.1 M"], 1, "(0.1 × 25)/12.5 = 0.2 M."],
      ["medium", "Concordant titres are burette readings within:", ["1.0 cm³", "0.2 cm³ (or 0.1 cm³)", "5.0 cm³"], 1, "Shows repeatable precision."],
      ["hard", "25 cm³ of 0.1 M H₂SO₄ reacts with 25 cm³ NaOH (H₂SO₄ + 2NaOH). [NaOH] =", ["0.1 M", "0.2 M", "0.05 M"], 1, "1:2 ratio requires double the NaOH concentration."]
    ]
  },
  {
    day: 11,
    topic: "Oxidation and Reduction (Redox)",
    intro: "OIL RIG! Oxidation and reduction always happen together—whenever one atom loses electrons, another gains them.",
    teach: [
      "<b>OIL RIG:</b> <b>O</b>xidation <b>I</b>s <b>L</b>oss of electrons; <b>R</b>eduction <b>I</b>s <b>G</b>ain of electrons.",
      "Oxidation = gain of oxygen / increase in oxidation number.",
      "<b>Oxidising agent</b> gets reduced itself; <b>Reducing agent</b> gets oxidised itself.",
      "Sum of oxidation numbers in a neutral compound = <b>0</b>."
    ],
    detail: `<h4 class="ui">Finding Oxidation Numbers</h4><p>Rules: Free elements = 0. H = +1 (usually). O = −2 (usually). Group 1 = +1. Example in KMnO₄: +1 + Mn + 4(−2) = 0 -> <b>Mn = +7</b>.</p>`,
    ex: [
      ["Oxidation number of S in H₂SO₄:", "2(+1) + S + 4(−2) = 0 -> <b>+6</b>."],
      ["In Zn + Cu²⁺ → Zn²⁺ + Cu, what is oxidised?", "<b>Zn</b> (loses 2 electrons)."],
      ["Test for reducing agent with KMnO₄:", "Purple KMnO₄ turns <b>colourless</b>."]
    ],
    activities: [
      { prompt: "In OIL RIG, what does Oxidation mean in terms of electrons? (loss / gain)", answer: "loss", hint: "Oxidation Is Loss." },
      { prompt: "Find the oxidation number of N in NH₃ (H = +1):", answer: "-3", hint: "N + 3(+1) = 0." }
    ],
    q: [
      ["easy", "Reduction is the:", ["loss of electrons", "gain of electrons", "gain of oxygen"], 1, "RIG: Reduction Is Gain."],
      ["easy", "Oxidation number of any uncombined element (e.g., O₂) is:", ["+1", "0", "−2"], 1, "Free elements are 0."],
      ["medium", "In Fe²⁺ → Fe³⁺ + e⁻, iron is:", ["reduced", "oxidised", "neutralised"], 1, "Oxidation number increases from +2 to +3."],
      ["medium", "Oxidation number of Cr in Cr₂O₇²⁻:", ["+3", "+6", "+7"], 1, "2Cr + 7(−2) = −2 -> 2Cr = +12 -> Cr = +6."],
      ["hard", "In CuO + H₂ → Cu + H₂O, the reducing agent is:", ["CuO", "H₂", "Cu"], 1, "H₂ removes oxygen from CuO and gets oxidised."]
    ]
  },
  {
    day: 12,
    topic: "Electrolysis",
    intro: "Passing electricity through molten salts or solutions splits compounds into pure metals and gases!",
    teach: [
      "<b>Anode (+):</b> attracts anions (−); <b>oxidation</b> occurs (loss of electrons).",
      "<b>Cathode (−):</b> attracts cations (+); <b>reduction</b> occurs (gain of electrons).",
      "In aqueous solutions, selective discharge depends on the <b>electrochemical series</b>, concentration, and electrode type.",
      "Used to extract aluminium (from bauxite) and electroplate metals."
    ],
    detail: `<h4 class="ui">Memory Aid: AN OX, RED CAT</h4><p><b>AN</b>ode = <b>OX</b>idation. <b>RED</b>uction = <b>CAT</b>hode. In electrolysis of brine (conc. NaCl(aq)), H₂ forms at cathode and Cl₂ at anode, leaving NaOH(aq).</p>`,
    ex: [
      ["Electrolysis of molten PbBr₂:", "Cathode: <b>Pb</b>; Anode: <b>Br₂</b>."],
      ["Electroplating a spoon with silver:", "Spoon is the <b>cathode (−)</b>; silver is the anode."],
      ["Cryolite in Al extraction:", "Lowers the <b>melting point</b> of Al₂O₃."]
    ],
    activities: [
      { prompt: "Which electrode attracts positive cations: the anode or the cathode?", answer: "cathode", hint: "Cathode is negative (−)." },
      { prompt: "At which electrode does oxidation occur during electrolysis?", answer: "anode", hint: "AN OX." }
    ],
    q: [
      ["easy", "During electrolysis, cations move toward the:", ["anode", "cathode", "salt bridge"], 1, "Opposite charges attract."],
      ["easy", "Inert electrodes are commonly made of:", ["sodium", "graphite or platinum", "zinc"], 1, "They do not react with the electrolyte."],
      ["medium", "Electrolysis of dilute H₂SO₄ produces at the cathode:", ["oxygen", "hydrogen", "sulphur"], 1, "2H⁺ + 2e⁻ → H₂."],
      ["medium", "Why is cryolite added to alumina in aluminium extraction?", ["to add colour", "to lower the melting point", "to stop oxygen"], 1, "Saves huge electrical energy."],
      ["hard", "Electrolysis of CuSO₄(aq) with copper electrodes causes the anode to:", ["gain mass", "lose mass (dissolve)", "release H₂"], 1, "Cu → Cu²⁺ + 2e⁻."]
    ]
  },
  {
    day: 13,
    topic: "Metals, Reactivity Series & Extraction",
    intro: "Why is gold dug up as shiny nuggets while sodium must be extracted by electrolysis? Reactivity!",
    teach: [
      "Reactivity series: <b>K > Na > Ca > Mg > Al > (C) > Zn > Fe > Pb > (H) > Cu > Ag > Au</b>.",
      "Metals above C are extracted by <b>electrolysis</b>; below C (Zn, Fe, Pb) by <b>reduction with carbon</b>.",
      "<b>Rusting</b> of iron requires both <b>oxygen and water</b>.",
      "Prevent rusting by painting, oiling, <b>galvanising</b> (zinc coating), or sacrificial protection."
    ],
    detail: `<h4 class="ui">The Blast Furnace (Iron)</h4><p>Iron(III) oxide (haematite) is reduced by carbon monoxide: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Limestone (CaCO₃) removes sand (SiO₂) impurities as molten slag (CaSiO₃).</p>`,
    ex: [
      ["Will Zn displace Cu from CuSO₄?", "<b>Yes</b> (Zn is more reactive than Cu)."],
      ["Metal coating used in galvanising:", "<b>Zinc</b>."],
      ["Mixture of metals (e.g., brass = Cu + Zn):", "<b>Alloy</b>."]
    ],
    activities: [
      { prompt: "Which metal is used to coat iron in galvanising?", answer: "zinc", hint: "More reactive than iron, protects even if scratched." },
      { prompt: "What two substances are both required for iron to rust? Oxygen and ___.", answer: "water", hint: "Dry air alone will not rust iron." }
    ],
    q: [
      ["easy", "Which metal is most reactive?", ["Copper", "Sodium", "Iron"], 1, "Group 1 alkali metal."],
      ["easy", "An alloy of copper and zinc is:", ["steel", "brass", "bronze"], 1, "Brass = Cu + Zn; Bronze = Cu + Sn."],
      ["medium", "Iron is extracted from haematite in a blast furnace using:", ["electrolysis", "carbon / CO reduction", "chlorine"], 1, "Fe is below carbon in reactivity."],
      ["medium", "Which metal will NOT react with dilute HCl?", ["Magnesium", "Copper", "Zinc"], 1, "Copper is below hydrogen."],
      ["hard", "Why are alloys harder than pure metals?", ["different-sized atoms stop layers sliding", "they are heavier", "they have ionic bonds"], 0, "Distorted lattice resists slip."]
    ]
  },
  {
    day: 14,
    topic: "Non-Metals: Hydrogen, Oxygen, Chlorine & Nitrogen",
    intro: "Each common gas has a signature lab test—popping splints, glowing splints, and bleaching litmus!",
    teach: [
      "<b>Hydrogen (H₂):</b> lighter than air; burns with a <b>squeaky pop</b>.",
      "<b>Oxygen (O₂):</b> relights a <b>glowing splint</b>.",
      "<b>Chlorine (Cl₂):</b> greenish-yellow, pungent; turns damp blue litmus red then <b>bleaches</b> it white.",
      "<b>Ammonia (NH₃):</b> pungent alkaline gas; turns damp red litmus <b>blue</b>."
    ],
    detail: `<h4 class="ui">Industrial Processes</h4><p>• <b>Haber Process:</b> N₂ + 3H₂ ⇌ 2NH₃ (450°C, 200 atm, <b>iron catalyst</b>).<br>• <b>Contact Process</b> (H₂SO₄): 2SO₂ + O₂ ⇌ 2SO₃ (450°C, <b>V₂O₅ catalyst</b>).</p>`,
    ex: [
      ["Catalyst in the Haber process:", "<b>Iron</b>."],
      ["Test for ammonia gas:", "Turns damp red litmus <b>blue</b>."],
      ["Test for sulphur dioxide:", "Decolourises acidified KMnO₄."]
    ],
    activities: [
      { prompt: "Which gas relights a glowing wooden splint?", answer: "oxygen", hint: "Supports combustion." },
      { prompt: "Name the catalyst used in the Haber process to make ammonia:", answer: "iron", hint: "Fe." }
    ],
    q: [
      ["easy", "Which gas burns with a squeaky pop?", ["Oxygen", "Hydrogen", "Nitrogen"], 1, "H₂ + O₂ → H₂O."],
      ["easy", "Chlorine gas ___ damp litmus paper.", ["turns black", "bleaches", "freezes"], 1, "Strong oxidising bleach."],
      ["medium", "Ammonia is the only common ___ gas.", ["acidic", "alkaline", "noble"], 1, "Turns red litmus blue."],
      ["medium", "The Contact process manufactures:", ["ammonia", "sulphuric acid", "nitric acid"], 1, "Uses V₂O₅ catalyst."],
      ["hard", "In the Haber process, 200 atm pressure favours NH₃ because:", ["it is exothermic", "there are fewer gas moles on the product side (4 → 2)", "iron melts"], 1, "High pressure shifts equilibrium to fewer moles."]
    ]
  },
  {
    day: 15,
    topic: "Water, Hardness & Solubility",
    intro: "Why doesn't soap lather well in some borehole water, and how do we soften hard water?",
    teach: [
      "<b>Hard water</b> contains dissolved <b>Ca²⁺</b> or <b>Mg²⁺</b> ions (forms scum with soap).",
      "<b>Temporary hardness:</b> Ca(HCO₃)₂ / Mg(HCO₃)₂ — removed by <b>boiling</b>.",
      "<b>Permanent hardness:</b> CaSO₄ / MgSO₄ — NOT removed by boiling; use <b>washing soda (Na₂CO₃)</b> or ion-exchange.",
      "<b>Solubility</b> of solids usually increases with temperature; gas solubility decreases."
    ],
    detail: `<h4 class="ui">Tests for Pure Water</h4><p>Chemical tests: turns white anhydrous CuSO₄ <b>blue</b>; turns blue CoCl₂ paper <b>pink</b>. Physical test for purity: boils at exactly <b>100°C</b> and freezes at <b>0°C</b>.</p>`,
    ex: [
      ["Ions causing water hardness:", "<b>Ca²⁺ and Mg²⁺</b>."],
      ["Chemical test for water:", "Anhydrous CuSO₄ turns <b>white to blue</b>."],
      ["Boiling removes:", "<b>Temporary hardness</b> only."]
    ],
    activities: [
      { prompt: "What colour does white anhydrous copper(II) sulphate turn when water is added?", answer: "blue", hint: "Forms hydrated CuSO₄·5H₂O." },
      { prompt: "Which type of water hardness can be removed simply by boiling? (temporary / permanent)", answer: "temporary", hint: "Caused by hydrogencarbonates." }
    ],
    q: [
      ["easy", "Hard water forms ___ with soap.", ["steam", "scum", "oil"], 1, "Insoluble calcium/magnesium stearate."],
      ["easy", "Pure water boils at:", ["90°C", "100°C", "110°C"], 1, "At 1 atm pressure."],
      ["medium", "Temporary hardness is caused by:", ["calcium sulphate", "calcium hydrogencarbonate", "sodium chloride"], 1, "Decomposes on boiling."],
      ["medium", "Permanent hardness can be removed by adding:", ["NaCl", "Na₂CO₃ (washing soda)", "HCl"], 1, "Precipitates CaCO₃."],
      ["hard", "As water temperature rises, solubility of dissolved oxygen:", ["increases", "decreases", "stays constant"], 1, "Gases are less soluble in warm water."]
    ]
  },
  {
    day: 16,
    topic: "Energetics: Exothermic & Endothermic Reactions",
    intro: "Burning fuel releases heat (exothermic), while instant cold packs absorb heat (endothermic).",
    teach: [
      "<b>Exothermic (ΔH < 0):</b> releases heat to surroundings; temperature rises (combustion, neutralisation).",
      "<b>Endothermic (ΔH > 0):</b> absorbs heat from surroundings; temperature drops (photosynthesis, thermal decomposition).",
      "<b>Activation energy (Eₐ):</b> minimum energy needed for a reaction to start.",
      "Bond breaking is <b>endothermic</b>; bond making is <b>exothermic</b>."
    ],
    detail: `<h4 class="ui">Calculating ΔH from Bond Energies</h4><p><b>ΔH = Σ(Bonds broken) − Σ(Bonds formed)</b>. If more energy is released making new bonds than used breaking old ones, ΔH is negative (exothermic).</p>`,
    ex: [
      ["Sign of ΔH for combustion:", "<b>Negative (−)</b>."],
      ["Is bond breaking exothermic or endothermic?", "<b>Endothermic</b> (needs energy)."],
      ["Effect of a catalyst on Eₐ:", "<b>Lowers</b> activation energy."]
    ],
    activities: [
      { prompt: "Is a reaction with ΔH = −250 kJ/mol exothermic or endothermic?", answer: "exothermic", hint: "Negative ΔH means heat is given out." },
      { prompt: "Does a catalyst increase or decrease the activation energy?", answer: "decrease", hint: "Provides an easier alternative pathway." }
    ],
    q: [
      ["easy", "In an exothermic reaction, the temperature of the surroundings:", ["drops", "rises", "stays zero"], 1, "Heat is released."],
      ["easy", "Neutralisation of acid and alkali is:", ["endothermic", "exothermic", "reversible only"], 1, "Releases heat."],
      ["medium", "Thermal decomposition of CaCO₃ is:", ["exothermic", "endothermic", "combustion"], 1, "Requires continuous heating."],
      ["medium", "A catalyst speeds up a reaction by:", ["raising ΔH", "lowering activation energy", "increasing temperature"], 1, "More particles exceed Eₐ."],
      ["hard", "If bonds broken = 400 kJ and bonds formed = 550 kJ, ΔH is:", ["+150 kJ", "−150 kJ", "+950 kJ"], 1, "400 − 550 = −150 kJ."]
    ]
  },
  {
    day: 17,
    topic: "Rates of Chemical Reactions",
    intro: "Why does powdered chalk fizz much faster in acid than a big lump of chalk? Collision theory!",
    teach: [
      "Reactions happen when particles collide with energy ≥ <b>activation energy</b>.",
      "Rate increases with: <b>higher temperature, higher concentration/pressure, smaller particle size (larger surface area), and catalysts</b>.",
      "<b>Rate</b> = Change in quantity ÷ Time."
    ],
    detail: `<h4 class="ui">Why Temperature Has a Huge Effect</h4><p>Raising temperature makes particles move faster (more collisions) AND gives a much larger fraction of particles energy ≥ Eₐ.</p>`,
    ex: [
      ["Powdered Mg vs ribbon in HCl:", "Powder reacts <b>faster</b> (larger surface area)."],
      ["40 cm³ of H₂ collected in 10 s. Average rate?", "40 / 10 = <b>4 cm³/s</b>."],
      ["Why does a graph level off at the end?", "One reactant is <b>used up</b>."]
    ],
    activities: [
      { prompt: "Which reacts faster with dilute HCl: marble chips or powdered marble?", answer: "powdered marble", hint: "Greater surface area exposed." },
      { prompt: "If 60 cm³ of gas is produced in 15 s, what is the average rate in cm³/s?", answer: "4", hint: "60 ÷ 15." }
    ],
    q: [
      ["easy", "Crushing a solid reactant into powder increases its:", ["mass", "surface area", "activation energy"], 1, "More particles exposed to collide."],
      ["easy", "Which slows down a reaction?", ["Adding a catalyst", "Cooling the mixture", "Increasing concentration"], 1, "Lower kinetic energy."],
      ["medium", "Doubling concentration increases rate because:", ["Eₐ drops", "more collisions per second occur", "particles get larger"], 1, "More particles per unit volume."],
      ["medium", "A catalyst is:", ["used up in the reaction", "chemically unchanged at the end", "always a liquid"], 1, "Can be reused."],
      ["hard", "To make 50 cm³ of gas faster WITHOUT changing total gas volume:", ["add more acid in excess", "use a catalyst or warm the acid", "double the limiting metal"], 1, "Doubling limiting reactant would double gas volume."]
    ]
  },
  {
    day: 18,
    topic: "Reversible Reactions & Chemical Equilibrium",
    intro: "Some reactions go both forward and backward at the same time—and Le Chatelier tells us how to push them our way.",
    teach: [
      "<b>Dynamic equilibrium:</b> forward rate = reverse rate; concentrations stay constant (in a <b>closed system</b>).",
      "<b>Le Chatelier's Principle:</b> system shifts to oppose any change in T, P, or concentration.",
      "Increasing temperature favours the <b>endothermic</b> direction.",
      "Increasing pressure favours the side with <b>fewer gas moles</b>."
    ],
    detail: `<h4 class="ui">Catalysts and Equilibrium</h4><p>A catalyst speeds up BOTH forward and reverse reactions equally—so it helps reach equilibrium <b>faster</b>, without changing the equilibrium position or yield.</p>`,
    ex: [
      ["N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92 kJ). Effect of higher pressure?", "Shifts <b>right</b> (4 gas moles → 2)."],
      ["Effect of raising temperature on exothermic forward reaction?", "Shifts <b>left</b> (endothermic direction)."],
      ["Effect of a catalyst on equilibrium yield:", "<b>No change</b>."]
    ],
    activities: [
      { prompt: "At dynamic equilibrium, the rate of the forward reaction equals the rate of the ___ reaction.", answer: "reverse", hint: "Also 'backward'." },
      { prompt: "Does increasing temperature favour the exothermic or endothermic direction?", answer: "endothermic", hint: "Absorbs the extra heat." }
    ],
    q: [
      ["easy", "Dynamic equilibrium can only occur in a:", ["open beaker", "closed system", "vacuum"], 1, "No reactants/products escape."],
      ["easy", "At equilibrium, concentrations of reactants and products:", ["are equal", "remain constant", "drop to zero"], 1, "Rates are equal, not necessarily amounts."],
      ["medium", "For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), higher pressure shifts equilibrium:", ["left", "right", "nowhere"], 1, "3 gas moles → 2 gas moles."],
      ["medium", "Adding a catalyst to an equilibrium mixture:", ["increases product yield", "reaches equilibrium faster", "stops the reverse reaction"], 1, "Lowers Eₐ equally both ways."],
      ["hard", "If A + B ⇌ C is endothermic (ΔH > 0), cooling the mixture shifts equilibrium:", ["right", "left", "unchanged"], 1, "Cooling favours exothermic reverse direction."]
    ]
  },
  {
    day: 19,
    topic: "Organic Chemistry: Alkanes & Crude Oil",
    intro: "Crude oil is a mixture of hydrocarbons—from bottled cooking gas to petrol and tar on the roads.",
    teach: [
      "<b>Hydrocarbon:</b> compound containing <b>carbon and hydrogen only</b>.",
      "<b>Alkanes:</b> saturated (single C–C bonds only); general formula <b>CₙH₂ₙ₊₂</b>.",
      "First 4: Methane (CH₄), Ethane (C₂H₆), Propane (C₃H₈), Butane (C₄H₁₀).",
      "<b>Fractional distillation</b> separates crude oil by boiling point; <b>Cracking</b> breaks long alkanes into shorter alkanes + alkenes."
    ],
    detail: `<h4 class="ui">Complete vs Incomplete Combustion</h4><p><b>Complete</b> (plenty of O₂): gives CO₂ + H₂O.<br><b>Incomplete</b> (limited O₂): gives toxic <b>carbon monoxide (CO)</b> and soot (C).</p>`,
    ex: [
      ["Formula of Pentane (n=5):", "C₅H₂(5)+2 = <b>C₅H₁₂</b>."],
      ["Reaction of alkanes with chlorine in UV light:", "<b>Substitution reaction</b>."],
      ["Why crack long hydrocarbons?", "Shorter ones (petrol) and alkenes are in <b>higher demand</b>."]
    ],
    activities: [
      { prompt: "What is the molecular formula of propane (3 carbons)?", answer: "C3H8", hint: "CₙH₂ₙ₊₂ with n = 3." },
      { prompt: "What toxic gas is formed during incomplete combustion of petrol?", answer: "carbon monoxide", hint: "CO." }
    ],
    q: [
      ["easy", "General formula of alkanes is:", ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂"], 1, "Saturated hydrocarbons."],
      ["easy", "Which fraction has the lowest boiling point?", ["Bitumen", "Refinery gas", "Diesel"], 1, "Smallest molecules rise to top of column."],
      ["medium", "Alkanes are called saturated because they have:", ["only single C–C bonds", "double bonds", "oxygen atoms"], 0, "No C=C double bonds."],
      ["medium", "Cracking C₁₀H₂₂ produces C₈H₁₈ and:", ["C₂H₆", "C₂H₄", "CH₄"], 1, "10−8=2 C, 22−18=4 H -> ethene (C₂H₄)."],
      ["hard", "Reaction of methane with Cl₂ in sunlight is:", ["addition", "substitution", "polymerisation"], 1, "Cl replaces H atom."]
    ]
  },
  {
    day: 20,
    topic: "Alkenes, Alkynes & Isomerism",
    intro: "One double bond (C=C) makes alkenes far more reactive than alkanes—and lets them turn bromine water colourless!",
    teach: [
      "<b>Alkenes:</b> unsaturated (contain C=C); general formula <b>CₙH₂ₙ</b> (starts at Ethene, C₂H₄).",
      "<b>Test for unsaturation:</b> decolourises <b>bromine water</b> (orange/brown → colourless).",
      "Alkenes undergo <b>addition reactions</b> (with H₂, Br₂, H₂O steam).",
      "<b>Isomers:</b> same molecular formula, different structural arrangement."
    ],
    detail: `<h4 class="ui">Alkynes (C≡C)</h4><p><b>Alkynes</b> have a triple bond and general formula <b>CₙH₂ₙ₋₂</b> (e.g., Ethyne, C₂H₂, used in welding torches).</p>`,
    ex: [
      ["Formula of Propene (n=3):", "<b>C₃H₆</b>."],
      ["Ethene + H₂ (Ni catalyst) →", "<b>Ethane (C₂H₆)</b>."],
      ["Ethene + Steam (H₃PO₄ catalyst) →", "<b>Ethanol (C₂H₅OH)</b>."]
    ],
    activities: [
      { prompt: "What reagent turns from orange-brown to colourless when shaken with an alkene?", answer: "bromine water", hint: "Two words: bromine ___." },
      { prompt: "What is the molecular formula of butene (4 carbons)?", answer: "C4H8", hint: "CₙH₂ₙ." }
    ],
    q: [
      ["easy", "General formula of alkenes is:", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂"], 1, "One double bond removes 2 H."],
      ["easy", "Alkenes undergo mainly ___ reactions.", ["substitution", "addition", "neutralisation"], 1, "Double bond opens up to add atoms."],
      ["medium", "Which hydrocarbon decolourises bromine water?", ["Ethane", "Ethene", "Propane"], 1, "Ethene is unsaturated."],
      ["medium", "Ethene reacts with hydrogen (Ni catalyst) to form:", ["ethanol", "ethane", "ethyne"], 1, "Hydrogenation."],
      ["hard", "Butane and 2-methylpropane (both C₄H₁₀) are:", ["isotopes", "structural isomers", "allotropes"], 1, "Same molecular formula, different structure."]
    ]
  },
  {
    day: 21,
    topic: "Alcohols, Carboxylic Acids & Esters",
    intro: "Ethanol fuels spirits and sanitisers, ethanoic acid gives vinegar its tang, and esters give fruits their sweet smell!",
    teach: [
      "<b>Alcohols (-OH):</b> general formula CₙH₂ₙ₊₁OH (e.g., Ethanol C₂H₅OH).",
      "Ethanol is made by <b>fermentation</b> of glucose (yeast, 30–37°C, anaerobic) or hydration of ethene.",
      "<b>Carboxylic acids (-COOH):</b> weak acids (e.g., Ethanoic acid CH₃COOH).",
      "<b>Esterification:</b> Alcohol + Carboxylic acid ⇌ <b>Ester + Water</b> (conc. H₂SO₄ catalyst)."
    ],
    detail: `<h4 class="ui">Oxidation of Ethanol</h4><p>Ethanol + oxidising agent (acidified K₂Cr₂O₇, orange → green) → <b>Ethanoic acid</b>. That is why wine left open in air turns sour into vinegar!</p>`,
    ex: [
      ["Ethanol + Ethanoic acid →", "<b>Ethyl ethanoate</b> + water."],
      ["Functional group of carboxylic acids:", "<b>-COOH</b>."],
      ["Why use yeast at ~35°C for fermentation?", "Too hot <b>denatures</b> yeast enzymes."]
    ],
    activities: [
      { prompt: "What sweet-smelling compound is formed when an alcohol reacts with a carboxylic acid?", answer: "ester", hint: "Used in perfumes and flavourings." },
      { prompt: "What acid is formed when ethanol is oxidised (found in vinegar)?", answer: "ethanoic acid", hint: "Two words: ethanoic ___." }
    ],
    q: [
      ["easy", "The functional group of alcohols is:", ["-COOH", "-OH", "-C=C-"], 1, "Hydroxyl group."],
      ["easy", "Fermentation of glucose produces ethanol and:", ["oxygen", "carbon dioxide", "hydrogen"], 1, "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂."],
      ["medium", "Ethanoic acid is a weak acid because it:", ["has pH 14", "partially ionises in water", "contains no H"], 1, "Only a small fraction donates H⁺."],
      ["medium", "Catalyst for esterification is:", ["iron", "concentrated H₂SO₄", "nickel"], 1, "Acts as catalyst and dehydrating agent."],
      ["hard", "Propanol + Methanoic acid forms:", ["methyl propanoate", "propyl methanoate", "ethyl ethanoate"], 1, "Alcohol gives '-yl', acid gives '-oate'."]
    ]
  },
  {
    day: 22,
    topic: "Polymers & Plastics",
    intro: "Polythene bags, PVC pipes, and nylon ropes are giant molecules built by linking thousands of small monomers.",
    teach: [
      "<b>Addition polymerisation:</b> unsaturated monomers (alkenes) join with <b>no other product</b> (e.g., ethene → poly(ethene)).",
      "<b>Condensation polymerisation:</b> two different monomers join and eliminate a small molecule like <b>H₂O</b> or HCl.",
      "Synthetic condensation polymers: <b>Nylon</b> (polyamide) and <b>Terylene</b> (polyester).",
      "Natural polymers: <b>Proteins</b> (polyamides), <b>Starch</b>, and <b>DNA</b>."
    ],
    detail: `<h4 class="ui">Plastic Pollution</h4><p>Addition polymers like polythene are <b>non-biodegradable</b> because their strong C–C bonds resist bacteria. Solutions include recycling, reusing, and biodegradable plastics.</p>`,
    ex: [
      ["Monomer of poly(ethene):", "<b>Ethene</b>."],
      ["Small molecule lost in making nylon:", "<b>H₂O</b> (or HCl)."],
      ["Natural polyamide:", "<b>Protein</b>."]
    ],
    activities: [
      { prompt: "What type of polymerisation joins alkene monomers without losing any small molecule? (addition / condensation)", answer: "addition", hint: "Double bonds open and add together." },
      { prompt: "Name the monomer used to make PVC (poly(chloroethene)):", answer: "chloroethene", hint: "Drop 'poly'." }
    ],
    q: [
      ["easy", "Small molecules that join to form a polymer are:", ["isotopes", "monomers", "esters"], 1, "Mono = one, poly = many."],
      ["easy", "Poly(ethene) is made by:", ["condensation", "addition polymerisation", "cracking"], 1, "Ethene monomers add together."],
      ["medium", "Which is a condensation polymer?", ["Poly(propene)", "Nylon", "PVC"], 1, "Nylon forms with loss of H₂O/HCl."],
      ["medium", "Proteins are natural polymers made of:", ["glucose", "amino acids", "fatty acids"], 1, "Linked by peptide (amide) bonds."],
      ["hard", "Hydrolysis of starch produces:", ["amino acids", "glucose", "ethanol"], 1, "Starch is a polymer of glucose."]
    ]
  },
  {
    day: 23,
    topic: "Qualitative Analysis: Cation & Anion Tests",
    intro: "A mystery white salt is in your test tube! Flame tests and NaOH drops reveal its exact identity.",
    teach: [
      "<b>NaOH(aq) test:</b> Cu²⁺ → blue ppt; Fe²⁺ → green ppt; Fe³⁺ → red-brown ppt; Zn²⁺/Al³⁺/Pb²⁺ → white ppt (dissolves in excess).",
      "<b>NH₃(aq) test:</b> Cu²⁺ → blue ppt dissolving to <b>deep blue</b>; Zn²⁺ → white ppt dissolving in excess.",
      "<b>Anions:</b> CO₃²⁻ + acid → CO₂; Cl⁻ + HNO₃ + AgNO₃ → <b>white ppt</b>; SO₄²⁻ + HCl + BaCl₂ → <b>white ppt</b>."
    ],
    detail: `<h4 class="ui">Flame Tests</h4><p>• <b>Na⁺:</b> golden yellow<br>• <b>K⁺:</b> lilac<br>• <b>Ca²⁺:</b> brick-red<br>• <b>Cu²⁺:</b> blue-green</p>`,
    ex: [
      ["Blue ppt with NaOH, deep blue solution in excess NH₃:", "<b>Cu²⁺</b>."],
      ["Green ppt with NaOH:", "<b>Fe²⁺</b>."],
      ["White ppt with AgNO₃(aq):", "<b>Cl⁻ (chloride)</b>."]
    ],
    activities: [
      { prompt: "What colour precipitate forms when NaOH(aq) is added to a solution containing Fe³⁺ ions?", answer: "red-brown", hint: "Colour of rust." },
      { prompt: "What flame colour is produced by Sodium (Na⁺) ions?", answer: "yellow", hint: "Golden ___." }
    ],
    q: [
      ["easy", "Cu²⁺ ions give what colour precipitate with NaOH?", ["Green", "Blue", "Brown"], 1, "Cu(OH)₂ is light blue."],
      ["easy", "Flame test for Potassium (K⁺) is:", ["yellow", "lilac", "green"], 1, "Pale purple/lilac."],
      ["medium", "To test for sulphate (SO₄²⁻), add dilute HCl followed by:", ["AgNO₃", "BaCl₂", "NaOH"], 1, "Forms insoluble white BaSO₄."],
      ["medium", "Warming a salt with NaOH gives a gas turning red litmus blue. Cation is:", ["Cu²⁺", "NH₄⁺", "Fe²⁺"], 1, "Ammonium ions release NH₃ gas."],
      ["hard", "Which ion gives a yellow precipitate with acidified AgNO₃?", ["Cl⁻", "Br⁻", "I⁻"], 2, "AgCl = white, AgBr = cream, AgI = yellow."]
    ]
  },
  {
    day: 24,
    topic: "Air, Combustion & Atmospheric Pollution",
    intro: "Air is mostly nitrogen and oxygen—but trace pollutants from engines and factories cause smog and acid rain.",
    teach: [
      "Clean dry air: <b>78% N₂, 21% O₂, 0.9% Ar, 0.04% CO₂</b>.",
      "<b>CO:</b> from incomplete combustion; binds to haemoglobin and stops O₂ transport.",
      "<b>SO₂ &amp; NOₓ:</b> cause <b>acid rain</b> (corrodes limestone buildings, kills aquatic life).",
      "<b>Catalytic converters</b> turn CO + NO → CO₂ + N₂."
    ],
    detail: `<h4 class="ui">Separating Air</h4><p>Air is cooled and compressed into a liquid, then separated by <b>fractional distillation</b> because N₂ (−196°C) and O₂ (−183°C) have different boiling points.</p>`,
    ex: [
      ["Percentage of nitrogen in dry air:", "<b>78%</b>."],
      ["Why is CO poisonous?", "Forms carboxyhaemoglobin, blocking <b>oxygen</b>."],
      ["Gas that causes global warming:", "<b>CO₂ / CH₄</b>."]
    ],
    activities: [
      { prompt: "What percentage of clean dry air is oxygen?", answer: "21", hint: "About one-fifth." },
      { prompt: "What device in car exhausts converts CO and NO into harmless CO₂ and N₂?", answer: "catalytic converter", hint: "Two words: catalytic ___." }
    ],
    q: [
      ["easy", "The most abundant gas in dry air is:", ["Oxygen", "Nitrogen", "Carbon dioxide"], 1, "78% nitrogen."],
      ["easy", "Liquid air is separated into N₂ and O₂ by:", ["filtration", "fractional distillation", "electrolysis"], 1, "Uses different boiling points."],
      ["medium", "Which pollutant causes acid rain?", ["Argon", "Sulphur dioxide", "Nitrogen gas"], 1, "SO₂ forms sulphurous/sulphuric acid."],
      ["medium", "Carbon monoxide is dangerous because it:", ["smells bad", "blocks oxygen transport in blood", "causes acid rain"], 1, "Binds strongly to haemoglobin."],
      ["hard", "Why does acid rain damage marble statues?", ["marble is iron", "marble (CaCO₃) reacts with acid", "it freezes them"], 1, "Carbonates react with acids to give CO₂."]
    ]
  },
  {
    day: 25,
    topic: "Shapes of Molecules & Intermolecular Forces",
    intro: "Why is water a liquid at room temperature while hydrogen sulphide (H₂S) is a smelly gas? Hydrogen bonding!",
    teach: [
      "<b>CH₄</b> is tetrahedral (109.5°); <b>NH₃</b> is trigonal pyramidal (107°); <b>H₂O</b> is bent/V-shaped (104.5°); <b>CO₂</b> is linear (180°).",
      "<b>Van der Waals forces:</b> weak forces between all molecules (increase with molecular size).",
      "<b>Hydrogen bonding:</b> strong attraction when H is bonded to <b>F, O, or N</b> (explains water's high boiling point)."
    ],
    detail: `<h4 class="ui">Lone Pairs Squeeze Bond Angles</h4><p>Lone pairs repel more strongly than bonding pairs. Methane (0 lone pairs) = 109.5°, Ammonia (1 lone pair) = 107°, Water (2 lone pairs) = 104.5°.</p>`,
    ex: [
      ["Shape of CO₂:", "<b>Linear (180°)</b>."],
      ["Why does H₂O boil at 100°C vs H₂S at −60°C?", "Water has <b>hydrogen bonding</b>."],
      ["Shape of CH₄:", "<b>Tetrahedral</b>."]
    ],
    activities: [
      { prompt: "What is the shape of a CO₂ molecule? (linear / tetrahedral / bent)", answer: "linear", hint: "180° bond angle." },
      { prompt: "Hydrogen bonding occurs when hydrogen is bonded to N, O, or which halogen?", answer: "fluorine", hint: "Symbol F." }
    ],
    q: [
      ["easy", "Shape of a methane (CH₄) molecule is:", ["linear", "tetrahedral", "bent"], 1, "4 bonding pairs around C."],
      ["easy", "Water's unusually high boiling point is due to:", ["ionic bonds", "hydrogen bonding", "metallic bonds"], 1, "H bonded to electronegative O."],
      ["medium", "Bond angle in CO₂ is:", ["104.5°", "109.5°", "180°"], 2, "Two double bonds, no lone pairs on C."],
      ["medium", "Shape of a water (H₂O) molecule is:", ["linear", "bent (V-shaped)", "trigonal planar"], 1, "2 lone pairs on oxygen bend the molecule."],
      ["hard", "Why do boiling points of alkanes increase down the series?", ["stronger covalent bonds", "stronger van der Waals forces with larger size", "more hydrogen bonds"], 1, "More electrons increase temporary dipoles."]
    ]
  },
  {
    day: 26,
    topic: "Transition Metals",
    intro: "Iron, copper, and cobalt sit in the middle block of the Periodic Table—famous for bright colours and catalysts!",
    teach: [
      "Properties: <b>high density, high melting points</b>, hard and strong.",
      "Form <b>coloured compounds</b> (e.g., Cu²⁺ blue, Fe²⁺ green, Fe³⁺ brown).",
      "Show <b>variable oxidation states</b> (e.g., Fe²⁺ and Fe³⁺; Mn²⁺ to Mn⁷⁺).",
      "Act as <b>catalysts</b> (Fe in Haber, V₂O₅ in Contact, Ni in hydrogenation)."
    ],
    detail: `<h4 class="ui">Transition Metals vs Group 1</h4><p>Compared to Group 1 metals (soft, low density, white compounds, +1 only), transition metals are much harder, denser, less reactive with water, and form coloured ions.</p>`,
    ex: [
      ["Colour of aqueous CuSO₄:", "<b>Blue</b>."],
      ["Catalyst in making margarine (hydrogenation):", "<b>Nickel (Ni)</b>."],
      ["Oxidation states of Iron:", "<b>+2 and +3</b>."]
    ],
    activities: [
      { prompt: "What colour are aqueous copper(II) (Cu²⁺) solutions?", answer: "blue", hint: "Copper(II) sulphate crystals are this colour." },
      { prompt: "Which transition metal catalyst is used in the hydrogenation of alkenes?", answer: "nickel", hint: "Symbol Ni." }
    ],
    q: [
      ["easy", "Which is a typical property of transition metals?", ["Low melting point", "Form coloured compounds", "Soft like butter"], 1, "d-orbitals produce coloured ions."],
      ["easy", "Transition metals often act as:", ["acids", "catalysts", "insulators"], 1, "Fe, Ni, Pt, V₂O₅."],
      ["medium", "Which ion is NOT from a transition metal?", ["Fe³⁺", "Na⁺", "Cu²⁺"], 1, "Sodium is in Group 1."],
      ["medium", "Variable oxidation states mean an element can:", ["melt easily", "form ions with different charges", "glow in the dark"], 1, "e.g., Fe²⁺ and Fe³⁺."],
      ["hard", "Which catalyst is used in the Contact process?", ["Fe", "V₂O₅", "Al₂O₃"], 1, "Vanadium(V) oxide."]
    ]
  },
  {
    day: 27,
    topic: "Nuclear Chemistry & Half-Life in Chemistry",
    intro: "Carbon-14 dating tells archaeologists the age of ancient bones, while Cobalt-60 treats cancer.",
    teach: [
      "Radioisotopes have unstable nuclei that emit α, β, or γ radiation.",
      "<b>Half-life</b> is independent of temperature, pressure, or chemical combination.",
      "<b>Carbon-14</b> dates ancient organic remains; <b>Cobalt-60</b> is used in radiotherapy.",
      "<b>Iodine-131</b> is used as a medical tracer for the thyroid gland."
    ],
    detail: `<h4 class="ui">Balancing Nuclear Equations</h4><p>Mass numbers (top) and atomic numbers (bottom) must balance on both sides! Alpha = ⁴₂He; Beta = ⁰₋₁e.</p>`,
    ex: [
      ["Radioisotope for dating wood/bones:", "<b>Carbon-14</b>."],
      ["64 g decays with t₁/₂ = 10 min. Mass after 30 min?", "64 → 32 → 16 → <b>8 g</b>."],
      ["Particle emitted when Z increases by 1:", "<b>Beta particle</b>."]
    ],
    activities: [
      { prompt: "Which radioisotope is used to estimate the age of ancient wooden artefacts?", answer: "carbon-14", hint: "An isotope of carbon." },
      { prompt: "If 40 g of a radioisotope has a half-life of 2 hours, how much remains after 4 hours (in g)?", answer: "10", hint: "40 -> 20 -> ___." }
    ],
    q: [
      ["easy", "Carbon-14 is used for:", ["making plastics", "archaeological dating", "water purification"], 1, "Radiocarbon dating."],
      ["easy", "Does heating a radioisotope speed up its decay?", ["Yes", "No", "Only in water"], 1, "Nuclear decay ignores temperature."],
      ["medium", "Sample drops from 80 g to 10 g in 12 days. Half-life is:", ["3 days", "4 days", "6 days"], 1, "80→40→20→10 is 3 half-lives; 12/3 = 4 days."],
      ["medium", "In alpha decay, atomic number decreases by:", ["1", "2", "4"], 1, "Loses 2 protons."],
      ["hard", "Medical tracer used to check thyroid function:", ["Carbon-14", "Iodine-131", "Uranium-235"], 1, "Thyroid absorbs iodine."]
    ]
  },
  {
    day: 28,
    topic: "Industrial Chemistry: Limestone, Fertilizers & Soap",
    intro: "Chemistry turns rocks into cement, air into fertilisers, and vegetable oil into soap!",
    teach: [
      "<b>Limestone (CaCO₃):</b> heated in a kiln to make <b>quicklime (CaO)</b> + CO₂.",
      "CaO + H₂O → <b>slaked lime Ca(OH)₂</b> (used to neutralise acidic soil).",
      "<b>NPK fertilisers:</b> supply <b>Nitrogen (N), Phosphorus (P), Potassium (K)</b>.",
      "<b>Saponification:</b> Fat/oil + NaOH → <b>Soap + Glycerol</b>."
    ],
    detail: `<h4 class="ui">Why Farmers Lime Soil</h4><p>Acidic soil reduces crop yield. Adding CaO or Ca(OH)₂ neutralises excess H⁺ ions. Never add lime and ammonium fertilisers at the same time—alkali releases NH₃ gas, wasting nitrogen!</p>`,
    ex: [
      ["Chemical name of limestone:", "<b>Calcium carbonate (CaCO₃)</b>."],
      ["Products of saponification:", "<b>Soap and glycerol</b>."],
      ["Three main elements in NPK:", "<b>Nitrogen, Phosphorus, Potassium</b>."]
    ],
    activities: [
      { prompt: "What gas is released when limestone (CaCO₃) is heated strongly?", answer: "carbon dioxide", hint: "CaCO₃ → CaO + ___." },
      { prompt: "Making soap by boiling vegetable oil with NaOH produces soap and ___.", answer: "glycerol", hint: "Starts with 'glyc...'." }
    ],
    q: [
      ["easy", "Heating CaCO₃ produces CaO and:", ["O₂", "CO₂", "H₂"], 1, "Thermal decomposition."],
      ["easy", "NPK fertilisers provide nitrogen, phosphorus, and:", ["calcium", "potassium", "sodium"], 1, "K = Potassium."],
      ["medium", "Reaction of fat/oil with NaOH to make soap is:", ["esterification", "saponification", "fermentation"], 1, "Alkaline hydrolysis of esters."],
      ["medium", "Slaked lime is chemically:", ["CaO", "Ca(OH)₂", "CaCO₃"], 1, "Calcium hydroxide."],
      ["hard", "Why should ammonium nitrate NOT be mixed with slaked lime?", ["it explodes", "alkali drives off ammonia gas", "it turns blue"], 1, "NH₄⁺ + OH⁻ → NH₃ + H₂O."]
    ]
  },
  {
    day: 29,
    topic: "Laboratory Safety & Practical Calculations",
    intro: "Always add acid to water (never water to acid!), and know how to handle burettes, indicators, and gas collection.",
    teach: [
      "<b>Gas collection:</b> upward delivery (lighter than air, e.g., NH₃, H₂); downward delivery (denser than air, e.g., CO₂, Cl₂); over water (insoluble gases like O₂, H₂).",
      "<b>Drying gases:</b> conc. H₂SO₄ dries acidic/neutral gases (NOT NH₃!); CaO dries NH₃.",
      "<b>Safety:</b> wear goggles; dilute concentrated acid by pouring acid slowly into water."
    ],
    detail: `<h4 class="ui">Why Conc. H₂SO₄ Cannot Dry Ammonia</h4><p>Ammonia (NH₃) is alkaline and sulphuric acid (H₂SO₄) is an acid—they react to form solid (NH₄)₂SO₄ instead of drying the gas! Use quicklime (CaO) to dry NH₃.</p>`,
    ex: [
      ["Collect CO₂ in the lab:", "<b>Downward delivery</b> (denser than air)."],
      ["Dry ammonia gas:", "Pass over <b>quicklime (CaO)</b>."],
      ["Rinse a burette before filling:", "With the <b>solution it will hold</b>."]
    ],
    activities: [
      { prompt: "Why is ammonia collected by upward delivery? Because it is ___ than air. (lighter / denser)", answer: "lighter", hint: "Molar mass of NH₃ is 17 vs air ~29." },
      { prompt: "Which drying agent is used for ammonia gas: conc. H₂SO₄ or CaO?", answer: "CaO", hint: "Acid would react with alkaline NH₃." }
    ],
    q: [
      ["easy", "When diluting concentrated H₂SO₄, always add:", ["water to acid", "acid slowly to water", "both at once"], 1, "Prevents violent boiling/splashing."],
      ["easy", "A gas denser than air is collected by:", ["upward delivery", "downward delivery", "crystallisation"], 1, "Sinks to the bottom of the gas jar."],
      ["medium", "Which gas CANNOT be collected over water?", ["O₂", "H₂", "NH₃"], 2, "Ammonia is extremely soluble in water."],
      ["medium", "Drying agent suitable for ammonia is:", ["conc. H₂SO₄", "quicklime (CaO)", "water"], 1, "CaO is basic so it does not react with NH₃."],
      ["hard", "Before titration, a conical flask is rinsed with:", ["acid", "distilled water only", "alkali"], 1, "So exact moles from the pipette are not changed."]
    ]
  },
  {
    day: 30,
    topic: "WASSCE Chemistry Final Review",
    intro: "Day 30! Let's review moles, bonding, periodic trends, redox, and organic chemistry for exam day.",
    teach: [
      "Always balance equations before doing mole-ratio calculations.",
      "Convert cm³ to dm³ (÷ 1000) in all concentration calculations.",
      "Remember OIL RIG for redox and AN OX / RED CAT for electrolysis.",
      "Check functional groups carefully: -OH (alcohol), -COOH (carboxylic acid), C=C (alkene)."
    ],
    detail: `<h4 class="ui">Final Formula Summary</h4><p>• n = m / M = C × V(dm³) = V_gas / 22.4 dm³<br>• % Yield = (actual / theoretical) × 100%<br>• Rf = spot distance / solvent front distance<br>• Alkanes CₙH₂ₙ₊₂, Alkenes CₙH₂ₙ, Alkynes CₙH₂ₙ₋₂</p>`,
    ex: [
      ["Moles in 4 g NaOH (M=40):", "4 / 40 = <b>0.1 mol</b>."],
      ["Test for alkene:", "Decolourises <b>bromine water</b>."],
      ["Oxidation number of Mn in MnO₄⁻:", "<b>+7</b>."]
    ],
    activities: [
      { prompt: "Quick check: What is the molar mass (g/mol) of CaCO₃ (Ca=40, C=12, O=16)?", answer: "100", hint: "40 + 12 + (3 × 16)." },
      { prompt: "Quick check: What is the pH of a neutral solution at 25°C?", answer: "7", hint: "Middle of the 0–14 scale." }
    ],
    q: [
      ["easy", "Moles in 24 g of Carbon (C = 12):", ["1 mol", "2 mol", "0.5 mol"], 1, "24 / 12 = 2 mol."],
      ["easy", "Which gas turns limewater milky?", ["O₂", "CO₂", "H₂"], 1, "Forms CaCO₃ precipitate."],
      ["medium", "Bonding in water (H₂O) molecules is:", ["ionic", "covalent", "metallic"], 1, "Non-metals share electrons."],
      ["medium", "At the cathode during electrolysis, ions undergo:", ["oxidation", "reduction", "neutralisation"], 1, "Gain electrons (RED CAT)."],
      ["hard", "Volume of 0.5 mol of O₂ gas at s.t.p. is:", ["11.2 dm³", "22.4 dm³", "44.8 dm³"], 0, "0.5 × 22.4 = 11.2 dm³."]
    ]
  }
];
