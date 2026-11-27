window.LESSONS = window.LESSONS || {};
window.LESSONS.biology = [
  {
    day: 1,
    topic: "Photosynthesis: How Plants Make Food",
    intro: "A tiny seed becomes a huge mango tree. Where does all that mass come from? Mostly from air and water, and today you learn how.",
    teach: [
      "<b>Photosynthesis</b> is the process by which green plants make glucose using light energy.",
      "Equation: <b>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</b> (in light, with chlorophyll).",
      "<b>Chlorophyll</b> in chloroplasts traps light; CO₂ enters via <b>stomata</b>; water travels up the <b>xylem</b>.",
      "Limiting factors: light intensity, CO₂ concentration, and temperature.",
      "Starch test: iodine turns <b>blue-black</b>."
    ],
    detail: `<h4 class="ui">Leaf Adaptations &amp; Starch Test</h4><p>The leaf is thin and flat for short diffusion distance, with a transparent upper epidermis and palisade cells packed with chloroplasts. To test for starch: 1) Boil in water to kill cells. 2) Warm in ethanol (water bath) to remove chlorophyll. 3) Rinse in warm water. 4) Add iodine solution.</p>`,
    ex: [
      ["Name the gas given off in photosynthesis.", "<b>Oxygen</b> (relights a glowing splint)."],
      ["Why boil the leaf in alcohol?", "To <b>remove chlorophyll</b> so colour change is visible."],
      ["Why destarch a plant before an experiment?", "To ensure any starch found was made <b>during</b> the test."]
    ],
    activities: [
      { prompt: "A pot plant is kept in the dark for 48 hours, then tested with iodine. What colour do you expect? (blue-black / brown)", answer: "brown", hint: "No light means no starch was made." },
      { prompt: "Which vessel carries water from roots to leaves?", answer: "xylem", hint: "Starts with 'x'." }
    ],
    q: [
      ["easy", "Which pigment traps light for photosynthesis?", ["Haemoglobin", "Chlorophyll", "Melanin"], 1, "Chlorophyll is the green pigment in chloroplasts."],
      ["easy", "Which gas do plants take in for photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide"], 2, "CO₂ enters through stomata."],
      ["medium", "Where does photosynthesis mainly occur in a cell?", ["Nucleus", "Chloroplast", "Mitochondrion"], 1, "Chloroplasts contain chlorophyll."],
      ["medium", "Which reagent tests for starch?", ["Iodine solution", "Benedict's solution", "Limewater"], 0, "Iodine turns blue-black with starch."],
      ["hard", "When raising light stops increasing the rate, the limiting factor is:", ["Too much oxygen", "CO₂ or temperature", "Excess water"], 1, "Another factor is now in shortest supply."]
    ]
  },
  {
    day: 2,
    topic: "Cell Structure: Plant vs Animal Cells",
    intro: "Every living organism—from bacteria to elephants—is built from cells. Knowing their parts is the foundation of Biology.",
    teach: [
      "<b>Nucleus:</b> controls cell activities and holds DNA.",
      "<b>Mitochondrion:</b> site of aerobic respiration (releases energy/ATP).",
      "<b>Ribosome:</b> synthesises proteins.",
      "<b>Plant cells only:</b> cellulose cell wall, chloroplasts, and a large permanent vacuole."
    ],
    detail: `<h4 class="ui">Prokaryotes vs Eukaryotes</h4><p><b>Eukaryotes</b> (plants, animals, fungi) have a true membrane-bound nucleus. <b>Prokaryotes</b> (bacteria) lack a true nucleus—their DNA floats free in the cytoplasm.</p>`,
    ex: [
      ["Why do muscle cells have many mitochondria?", "They need lots of <b>energy</b> for contraction."],
      ["What gives a plant cell its rigid shape?", "The <b>cellulose cell wall</b>."],
      ["Which organelle controls what enters and leaves the cell?", "<b>Cell membrane</b> (selectively permeable)."]
    ],
    activities: [
      { prompt: "Which organelle is known as the powerhouse of the cell because it carries out respiration?", answer: "mitochondrion", hint: "Starts with 'mito...'." },
      { prompt: "Name the tough material that makes up plant cell walls:", answer: "cellulose", hint: "A polysaccharide starting with 'cell...'." }
    ],
    q: [
      ["easy", "Which structure is found in plant cells but NOT animal cells?", ["Nucleus", "Cell wall", "Cytoplasm"], 1, "Animal cells lack a cell wall."],
      ["easy", "Where are proteins made in a cell?", ["Ribosomes", "Vacuole", "Cell wall"], 0, "Ribosomes carry out protein synthesis."],
      ["medium", "Which cell lacks a true membrane-bound nucleus?", ["Amoeba", "Bacterium", "Onion cell"], 1, "Bacteria are prokaryotes."],
      ["medium", "The large central vacuole in plants stores:", ["cell sap", "starch grains", "haemoglobin"], 0, "Cell sap maintains turgor pressure."],
      ["hard", "If a cell has many chloroplasts and is column-shaped, it is likely a:", ["root hair cell", "palisade mesophyll cell", "red blood cell"], 1, "Palisade cells are specialised for photosynthesis."]
    ]
  },
  {
    day: 3,
    topic: "Diffusion, Osmosis & Active Transport",
    intro: "Why do wilted vegetables become crisp again in cold water? The answer is osmosis!",
    teach: [
      "<b>Diffusion:</b> net movement of particles from high to low concentration (passive).",
      "<b>Osmosis:</b> movement of <b>water</b> from high water potential to low water potential across a partially permeable membrane.",
      "<b>Active transport:</b> movement <i>against</i> a concentration gradient using <b>ATP energy</b>.",
      "Plant cells in pure water become <b>turgid</b>; in strong salt solution they become <b>plasmolysed</b>."
    ],
    detail: `<h4 class="ui">Animal Cells in Different Solutions</h4><p>Animal cells have no cell wall! In pure water, a red blood cell swells and bursts (<b>lysis/haemolysis</b>). In concentrated salt solution, it shrinks and wrinkles (<b>crenation</b>).</p>`,
    ex: [
      ["How does oxygen enter blood in the lungs?", "By <b>diffusion</b>."],
      ["How do root hair cells absorb mineral ions when soil concentration is low?", "By <b>active transport</b> (uses ATP)."],
      ["Potato strip in concentrated sugar solution:", "Loses water by <b>osmosis</b> and shrinks."]
    ],
    activities: [
      { prompt: "Which process requires energy (ATP) to move substances against a concentration gradient?", answer: "active transport", hint: "Two words: active ___." },
      { prompt: "What happens to a plant cell placed in concentrated salt solution? It becomes ___ (turgid / plasmolysed)", answer: "plasmolysed", hint: "Cytoplasm pulls away from the cell wall." }
    ],
    q: [
      ["easy", "Osmosis specifically involves the movement of:", ["salt", "water", "glucose"], 1, "Osmosis is water movement across a semi-permeable membrane."],
      ["easy", "Oxygen moves from alveoli into blood by:", ["osmosis", "diffusion", "active transport"], 1, "Gas exchange occurs by diffusion."],
      ["medium", "A red blood cell placed in distilled water will:", ["crenate", "burst (lyse)", "plasmolyse"], 1, "Water enters by osmosis and there is no cell wall."],
      ["medium", "Root hairs absorb nitrates against a gradient via:", ["diffusion", "osmosis", "active transport"], 2, "Requires energy from respiration."],
      ["hard", "Which condition makes a plant wilt?", ["turgor pressure", "loss of turgor (flaccidity)", "active transport"], 1, "Cells lose water and become flaccid."]
    ]
  },
  {
    day: 4,
    topic: "Biological Molecules & Food Tests",
    intro: "Benedict's, Biuret, Iodine—knowing which reagent tests which nutrient is a staple WASSCE practical question.",
    teach: [
      "<b>Carbohydrates</b> (C, H, O): energy source; monomers are simple sugars (glucose).",
      "<b>Proteins</b> (C, H, O, N): growth and repair; monomers are <b>amino acids</b>.",
      "<b>Lipids</b> (fats/oils): energy store & insulation; made of fatty acids + glycerol.",
      "<b>Food tests:</b> Starch = Iodine (blue-black); Reducing sugar = Benedict's + heat (brick-red); Protein = Biuret (purple/violet)."
    ],
    detail: `<h4 class="ui">Lipid Emulsion Test</h4><p>Shake food with <b>ethanol</b>, then pour into water: a <b>cloudy white emulsion</b> forms if fats/oils are present. (Or rub on filter paper for a translucent grease spot).</p>`,
    ex: [
      ["Food turns purple with Biuret reagent:", "Contains <b>protein</b>."],
      ["Blue Benedict's turns brick-red on heating:", "Contains <b>reducing sugar</b> (e.g., glucose)."],
      ["Building blocks of proteins:", "<b>Amino acids</b>."]
    ],
    activities: [
      { prompt: "Which reagent is used to test for protein (turns purple)?", answer: "biuret", hint: "Starts with 'B'." },
      { prompt: "What colour does Benedict's solution turn when heated with glucose?", answer: "brick-red", hint: "Also accepted: orange-red / brick-red." }
    ],
    q: [
      ["easy", "The monomer of proteins is:", ["glucose", "amino acid", "fatty acid"], 1, "Proteins are chains of amino acids."],
      ["easy", "Iodine turns blue-black in the presence of:", ["protein", "starch", "fat"], 1, "Standard test for starch."],
      ["medium", "Which test requires heating in a water bath?", ["Biuret test", "Benedict's test", "Iodine test"], 1, "Benedict's test requires heat."],
      ["medium", "A cloudy white emulsion with ethanol and water indicates:", ["lipids", "glucose", "vitamins"], 0, "Emulsion test detects fats/oils."],
      ["hard", "Which element is found in proteins but NOT in pure carbohydrates?", ["Carbon", "Nitrogen", "Oxygen"], 1, "Amino acids contain nitrogen."]
    ]
  },
  {
    day: 5,
    topic: "Enzymes",
    intro: "Enzymes speed up digestion and metabolism thousands of times—without them, life would grind to a halt.",
    teach: [
      "<b>Enzymes</b> are biological catalysts made of <b>protein</b>.",
      "They are <b>specific</b> (lock-and-key model: substrate fits the active site).",
      "<b>Temperature:</b> rate rises to an optimum (~37°C in humans), then drops sharply as the enzyme <b>denatures</b>.",
      "<b>pH:</b> each enzyme has an optimum pH (pepsin = pH 2; amylase = pH 7)."
    ],
    detail: `<h4 class="ui">Why Denaturation is Permanent</h4><p>High heat or extreme pH breaks bonds holding the enzyme's 3D shape. The <b>active site</b> changes shape so the substrate no longer fits. Note: enzymes are <i>not</i> 'killed'—they are denatured!</p>`,
    ex: [
      ["Enzyme that breaks down starch:", "<b>Amylase</b> (to maltose)."],
      ["Enzyme that breaks down fats:", "<b>Lipase</b> (to fatty acids + glycerol)."],
      ["Why does pepsin work best in the stomach?", "Stomach HCl provides acidic <b>pH 2</b>."]
    ],
    activities: [
      { prompt: "What term describes an enzyme losing its active site shape due to excessive heat?", answer: "denaturation", hint: "Or 'denatured'—starts with 'denat...'." },
      { prompt: "Name the enzyme in saliva that digests starch:", answer: "amylase", hint: "Starts with 'am...'." }
    ],
    q: [
      ["easy", "Enzymes are chemically:", ["carbohydrates", "proteins", "lipids"], 1, "Enzymes are globular proteins."],
      ["easy", "The region on an enzyme where the substrate binds is the:", ["active site", "nucleus", "vacuole"], 0, "Lock-and-key fit occurs at the active site."],
      ["medium", "At 0°C, enzyme activity is low because:", ["the enzyme is denatured", "molecules have low kinetic energy", "substrate is destroyed"], 1, "Low temperature slows collisions without denaturing."],
      ["medium", "Lipase digests lipids into:", ["amino acids", "glucose", "fatty acids and glycerol"], 2, "Fats break down into fatty acids and glycerol."],
      ["hard", "Pepsin stops working in the small intestine because:", ["pH becomes alkaline", "temperature is too high", "there is no protein"], 0, "Alkaline bile/pancreatic juice denatures pepsin."]
    ]
  },
  {
    day: 6,
    topic: "Human Nutrition & Digestion",
    intro: "Follow a plate of rice and fish from your mouth through the gut as it is broken down and absorbed.",
    teach: [
      "<b>Mouth:</b> teeth chew (mechanical); salivary amylase digests starch.",
      "<b>Stomach:</b> HCl kills bacteria; pepsin digests proteins.",
      "<b>Small intestine:</b> bile (from liver) emulsifies fats; pancreatic enzymes finish digestion; <b>villi</b> absorb nutrients.",
      "<b>Large intestine:</b> absorbs water; forms faeces."
    ],
    detail: `<h4 class="ui">Adaptations of Villi</h4><p>Villi have: 1) Huge surface area (folds + microvilli). 2) One-cell-thick wall for short diffusion. 3) Rich blood capillary network (absorbs glucose/amino acids) and lacteal (absorbs fats).</p>`,
    ex: [
      ["Where is bile made and stored?", "Made in the <b>liver</b>, stored in the <b>gall bladder</b>."],
      ["Role of bile in fat digestion:", "<b>Emulsifies</b> fats into tiny droplets (increases surface area)."],
      ["Wave-like muscle contraction pushing food down:", "<b>Peristalsis</b>."]
    ],
    activities: [
      { prompt: "Which organ produces bile?", answer: "liver", hint: "It is stored in the gall bladder, but made in the ___." },
      { prompt: "Name the finger-like projections in the small intestine that absorb digested food:", answer: "villi", hint: "Singular: villus." }
    ],
    q: [
      ["easy", "Protein digestion begins in the:", ["mouth", "stomach", "large intestine"], 1, "Pepsin in the stomach starts protein digestion."],
      ["easy", "Water is mainly absorbed in the:", ["oesophagus", "stomach", "large intestine"], 2, "Colon absorbs remaining water."],
      ["medium", "Bile helps digestion by:", ["digesting starch", "emulsifying fats", "producing acid"], 1, "Bile breaks large fat globules into droplets."],
      ["medium", "Glucose is absorbed into the ___ of a villus.", ["lacteal", "blood capillaries", "cell wall"], 1, "Water-soluble nutrients enter capillaries."],
      ["hard", "Deficiency of Vitamin C causes:", ["rickets", "scurvy", "kwashiorkor"], 1, "Vitamin C deficiency causes bleeding gums (scurvy)."]
    ]
  },
  {
    day: 7,
    topic: "Cellular Respiration & Gas Exchange",
    intro: "Breathing is not the same as respiration! Breathing moves air; respiration releases energy inside every cell.",
    teach: [
      "<b>Aerobic respiration:</b> C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + <b>lots of energy (ATP)</b>.",
      "<b>Anaerobic respiration in muscles:</b> Glucose → <b>Lactic acid</b> + little energy (causes oxygen debt).",
      "<b>Anaerobic in yeast (fermentation):</b> Glucose → <b>Ethanol + CO₂</b>.",
      "<b>Alveoli</b> are adapted for gas exchange: thin walls, moist, huge surface area, rich blood supply."
    ],
    detail: `<h4 class="ui">Inhaling vs Exhaling</h4><p><b>Inhaling:</b> Diaphragm contracts and flattens; external intercostal muscles contract (ribs move up &amp; out); chest volume increases, pressure drops, air rushes in.</p>`,
    ex: [
      ["Test for CO₂ gas:", "Turns <b>limewater milky</b>."],
      ["Why do we pant after sprinting?", "To repay <b>oxygen debt</b> and break down lactic acid."],
      ["Gas exchange surface in fish:", "<b>Gills</b>."]
    ],
    activities: [
      { prompt: "What toxic acid builds up in human muscles during vigorous exercise without enough oxygen?", answer: "lactic acid", hint: "Two words: lactic ___." },
      { prompt: "In yeast fermentation, glucose is converted into CO₂ and ___.", answer: "ethanol", hint: "An alcohol used in brewing and biofuels." }
    ],
    q: [
      ["easy", "Respiration occurs in which organelle?", ["Chloroplast", "Mitochondrion", "Ribosome"], 1, "Aerobic respiration takes place in mitochondria."],
      ["easy", "Limewater turns milky in the presence of:", ["Oxygen", "Carbon dioxide", "Nitrogen"], 1, "CO₂ forms insoluble calcium carbonate."],
      ["medium", "During inhalation, the diaphragm:", ["relaxes and domes up", "contracts and flattens", "stops moving"], 1, "Flattening increases thoracic volume."],
      ["medium", "Anaerobic respiration in yeast produces:", ["lactic acid", "ethanol and CO₂", "oxygen"], 1, "Fermentation yields alcohol and CO₂."],
      ["hard", "Alveoli have one-cell-thick walls mainly to:", ["trap dust", "shorten the diffusion distance", "store air"], 1, "Thin walls speed up gas diffusion."]
    ]
  },
  {
    day: 8,
    topic: "Transport in Humans: Heart, Blood & Vessels",
    intro: "Your heart beats over 100,000 times a day, pumping blood through a double circuit.",
    teach: [
      "<b>Arteries:</b> carry blood <i>away</i> from heart; thick muscular walls, high pressure, no valves.",
      "<b>Veins:</b> carry blood <i>to</i> heart; thin walls, low pressure, have <b>valves</b> to prevent backflow.",
      "<b>Capillaries:</b> one-cell-thick walls for exchange of materials.",
      "<b>Blood components:</b> Red blood cells (O₂ via haemoglobin), White blood cells (immunity), Platelets (clotting), Plasma (liquid)."
    ],
    detail: `<h4 class="ui">Why the Left Ventricle is Thickest</h4><p>The right ventricle pumps blood only to the nearby lungs. The <b>left ventricle</b> has a much thicker muscular wall because it must pump blood at high pressure to the <b>entire body</b>.</p>`,
    ex: [
      ["Which vessel carries oxygenated blood from lungs to heart?", "<b>Pulmonary vein</b>."],
      ["Which vessel carries deoxygenated blood from heart to lungs?", "<b>Pulmonary artery</b>."],
      ["Shape of red blood cells:", "<b>Biconcave disc</b> without a nucleus (more room for haemoglobin)."]
    ],
    activities: [
      { prompt: "Which blood vessels contain valves to prevent backflow of blood?", answer: "veins", hint: "They carry blood at low pressure back to the heart." },
      { prompt: "Which blood cells lack a nucleus in mammals to carry more oxygen?", answer: "red blood cells", hint: "They contain haemoglobin." }
    ],
    q: [
      ["easy", "Which blood component helps blood to clot?", ["Red blood cells", "Platelets", "Plasma"], 1, "Platelets trigger clotting at wounds."],
      ["easy", "Vessels carrying blood away from the heart are:", ["veins", "arteries", "capillaries"], 1, "A for Away = Artery."],
      ["medium", "Which chamber of the heart has the thickest wall?", ["Right atrium", "Left ventricle", "Right ventricle"], 1, "Pumps blood to the whole body."],
      ["medium", "The only artery carrying deoxygenated blood is the:", ["aorta", "pulmonary artery", "renal artery"], 1, "Goes from right ventricle to lungs."],
      ["hard", "White blood cells fight infection by phagocytosis and producing:", ["haemoglobin", "antibodies", "fibrin"], 1, "Lymphocytes produce antibodies."]
    ]
  },
  {
    day: 9,
    topic: "Transport in Plants: Xylem, Phloem & Transpiration",
    intro: "How does water reach the top of a 30-metre tree without a heart? Transpiration pull!",
    teach: [
      "<b>Xylem:</b> dead, hollow tubes strengthened with lignin; carries <b>water and minerals</b> up only.",
      "<b>Phloem:</b> living sieve tubes; carries <b>sucrose and amino acids</b> up and down (translocation).",
      "<b>Transpiration:</b> loss of water vapour from leaves through <b>stomata</b>.",
      "Transpiration rate increases with high <b>temperature, wind, light</b>, and low <b>humidity</b>."
    ],
    detail: `<h4 class="ui">Potometer &amp; Stomata</h4><p>A <b>potometer</b> measures the rate of water uptake (which estimates transpiration). High humidity slows transpiration because the air outside is already moist, reducing the diffusion gradient.</p>`,
    ex: [
      ["Instrument used to measure transpiration rate:", "<b>Potometer</b>."],
      ["Movement of sugars in phloem:", "<b>Translocation</b>."],
      ["Effect of high humidity on transpiration:", "<b>Decreases</b> the rate."]
    ],
    activities: [
      { prompt: "Name the transport of manufactured food (sucrose) in the phloem:", answer: "translocation", hint: "Starts with 'transloc...'." },
      { prompt: "Does high wind speed increase or decrease transpiration? (increase / decrease)", answer: "increase", hint: "Wind blows away moist air around the leaf." }
    ],
    q: [
      ["easy", "Water moves up the stem in:", ["phloem", "xylem", "cortex"], 1, "Xylem transports water and minerals."],
      ["easy", "Water vapour escapes from leaves mainly through:", ["cuticle", "stomata", "roots"], 1, "Stomatal pores allow gas and vapour exchange."],
      ["medium", "Which factor DECREASES transpiration?", ["High wind", "High humidity", "High temperature"], 1, "Moist air lowers the concentration gradient."],
      ["medium", "Phloem transports:", ["water only", "sucrose and amino acids", "oxygen"], 1, "Phloem carries dissolved food."],
      ["hard", "Xylem walls are thickened with ___ to prevent collapse.", ["cellulose", "lignin", "chitin"], 1, "Lignin provides waterproof strength."]
    ]
  },
  {
    day: 10,
    topic: "Excretion & Homeostasis",
    intro: "Your body constantly removes toxic wastes like urea and keeps temperature and water balanced.",
    teach: [
      "<b>Excretion:</b> removal of metabolic waste (CO₂ from lungs, urea &amp; excess salts/water from <b>kidneys</b>).",
      "<b>Egestion</b> is NOT excretion (undigested faeces were never made by cells).",
      "<b>Liver</b> converts excess amino acids into <b>urea</b> (deamination).",
      "<b>Kidney nephron:</b> ultrafiltration in Bowman's capsule, selective reabsorption of all glucose."
    ],
    detail: `<h4 class="ui">Temperature Regulation (Skin)</h4><p><b>Too hot:</b> sweat glands secrete sweat (evaporation cools); arterioles <b>vasodilate</b> (more blood near surface).<br><b>Too cold:</b> shivering generates heat; arterioles <b>vasoconstrict</b> (less heat lost); hairs stand up.</p>`,
    ex: [
      ["Where is urea formed?", "In the <b>liver</b> (excreted by kidneys)."],
      ["Why is there no glucose in healthy urine?", "100% of glucose is <b>reabsorbed</b> in the nephron."],
      ["Role of ADH hormone:", "Makes collecting ducts more permeable to reabsorb more <b>water</b>."]
    ],
    activities: [
      { prompt: "Which organ converts excess amino acids into urea?", answer: "liver", hint: "Process is called deamination." },
      { prompt: "When you are hot, skin arterioles widen to lose heat. What is this called? (vasodilation / vasoconstriction)", answer: "vasodilation", hint: "'Dilation' means widening." }
    ],
    q: [
      ["easy", "The main nitrogenous waste excreted by human kidneys is:", ["starch", "urea", "glucose"], 1, "Urea is filtered from blood by kidneys."],
      ["easy", "Which organ excretes carbon dioxide?", ["Kidney", "Lung", "Skin"], 1, "CO₂ is exhaled by the lungs."],
      ["medium", "Removal of faeces from the anus is called:", ["excretion", "egestion", "secretion"], 1, "Faeces are undigested food, not metabolic waste."],
      ["medium", "In a healthy person, all ___ is reabsorbed in the kidney.", ["urea", "glucose", "excess salt"], 1, "Glucose in urine indicates diabetes."],
      ["hard", "When blood is too concentrated, the pituitary releases more:", ["insulin", "ADH", "adrenaline"], 1, "ADH increases water reabsorption."]
    ]
  },
  {
    day: 11,
    topic: "Nervous System & Reflex Actions",
    intro: "Touch a hot iron and your hand pulls back before you even feel pain—that is a reflex arc saving you from injury.",
    teach: [
      "<b>CNS:</b> Brain + Spinal cord.",
      "<b>Three neurones:</b> Sensory (receptor -> CNS), Relay (inside CNS), Motor (CNS -> effector).",
      "<b>Synapse:</b> tiny gap between neurones crossed by chemical <b>neurotransmitters</b>.",
      "<b>Reflex action:</b> rapid, automatic, involuntary response."
    ],
    detail: `<h4 class="ui">The Reflex Arc</h4><p>Stimulus -> Receptor -> Sensory neurone -> Relay neurone (spinal cord) -> Motor neurone -> Effector (muscle/gland) -> Response.</p>`,
    ex: [
      ["Example of an effector:", "A <b>muscle</b> (contracts) or <b>gland</b> (secretes)."],
      ["How does an impulse cross a synapse?", "By diffusion of <b>neurotransmitters</b>."],
      ["Part of brain controlling balance &amp; posture:", "<b>Cerebellum</b>."]
    ],
    activities: [
      { prompt: "Which neurone carries impulses from a receptor to the CNS?", answer: "sensory", hint: "Detects senses." },
      { prompt: "What is the tiny gap between two neurones called?", answer: "synapse", hint: "Starts with 'syn...'." }
    ],
    q: [
      ["easy", "The central nervous system consists of the brain and:", ["heart", "spinal cord", "muscles"], 1, "CNS = brain + spinal cord."],
      ["easy", "Which neurone carries impulses to muscles?", ["Sensory", "Motor", "Relay"], 1, "Motor neurones activate effectors."],
      ["medium", "A reflex action is:", ["slow and conscious", "fast and automatic", "controlled only by hormones"], 1, "Reflexes bypass conscious thought for speed."],
      ["medium", "Which part of the brain controls breathing and heartbeat?", ["Cerebellum", "Medulla oblongata", "Cerebrum"], 1, "Medulla handles involuntary vital functions."],
      ["hard", "Impulses cross a synapse via:", ["electrical sparks", "neurotransmitters", "red blood cells"], 1, "Chemicals diffuse across the synaptic cleft."]
    ]
  },
  {
    day: 12,
    topic: "Hormones & Endocrine System",
    intro: "Hormones are chemical messengers in the blood—slower than nerves, but their effects last much longer.",
    teach: [
      "<b>Hormone:</b> chemical messenger secreted by an endocrine gland into the <b>blood</b>.",
      "<b>Insulin</b> (pancreas): lowers blood glucose by converting it to glycogen in liver.",
      "<b>Adrenaline</b> (adrenal glands): 'fight or flight'—raises heart rate, breathing, and blood glucose.",
      "<b>Auxin</b> (plant hormone): controls phototropism and geotropism."
    ],
    detail: `<h4 class="ui">Nerves vs Hormones</h4><p>Nerves: electrical impulses along neurones, fast, short-lived, local. Hormones: chemicals in blood, slower, longer-lasting, widespread.</p>`,
    ex: [
      ["Hormone that lowers high blood sugar:", "<b>Insulin</b>."],
      ["Why do shoots bend toward light?", "<b>Auxin</b> gathers on the shaded side, making those cells elongate faster."],
      ["Deficiency of insulin causes:", "<b>Diabetes mellitus</b>."]
    ],
    activities: [
      { prompt: "Name the hormone secreted by the pancreas when blood glucose is too high:", answer: "insulin", hint: "People with Type 1 diabetes inject it." },
      { prompt: "Which plant hormone causes shoots to grow toward light?", answer: "auxin", hint: "Starts with 'au...'." }
    ],
    q: [
      ["easy", "Hormones travel to target organs via the:", ["neurones", "bloodstream", "xylem"], 1, "Endocrine glands secrete into blood."],
      ["easy", "Adrenaline prepares the body for:", ["sleep", "fight or flight", "digestion"], 1, "Increases heart rate and alertness."],
      ["medium", "Insulin converts excess glucose into:", ["urea", "glycogen", "starch"], 1, "Stored as glycogen in liver and muscles."],
      ["medium", "Growth of a plant root downward toward gravity is:", ["positive phototropism", "positive geotropism", "negative geotropism"], 1, "Geo = gravity."],
      ["hard", "Thyroxine controls metabolic rate and requires the mineral:", ["iron", "iodine", "calcium"], 1, "Lack of iodine causes goitre."]
    ]
  },
  {
    day: 13,
    topic: "The Eye & Sense Organs",
    intro: "Your eye works like a living camera, bending light onto the retina and adjusting to bright sun or dim rooms.",
    teach: [
      "<b>Cornea &amp; Lens:</b> refract (focus) light onto the <b>retina</b>.",
      "<b>Iris:</b> controls pupil size (bright light -> pupil constricts; dim light -> pupil dilates).",
      "<b>Accommodation:</b> ciliary muscles contract -> lens becomes <b>thicker</b> to focus near objects.",
      "<b>Rods</b> (dim light, black/white); <b>Cones</b> (bright light, colour)."
    ],
    detail: `<h4 class="ui">Short-sight vs Long-sight</h4><p><b>Short-sightedness (Myopia):</b> distant objects focus in front of retina; corrected with a <b>concave (diverging)</b> lens.<br><b>Long-sightedness (Hypermetropia):</b> near objects focus behind retina; corrected with a <b>convex (converging)</b> lens.</p>`,
    ex: [
      ["Light-sensitive layer at back of eye:", "<b>Retina</b>."],
      ["Lens needed for short-sightedness:", "<b>Concave lens</b>."],
      ["Carries signals from eye to brain:", "<b>Optic nerve</b>."]
    ],
    activities: [
      { prompt: "In bright light, does the pupil constrict or dilate? (constrict / dilate)", answer: "constrict", hint: "Less light should enter to protect the retina." },
      { prompt: "Which photoreceptors in the retina detect colour?", answer: "cones", hint: "Rods or ___." }
    ],
    q: [
      ["easy", "Which part of the eye contains light-sensitive cells?", ["Iris", "Retina", "Cornea"], 1, "Rods and cones are in the retina."],
      ["easy", "The coloured part of the eye that regulates pupil size is the:", ["lens", "iris", "sclera"], 1, "Iris muscles adjust the pupil."],
      ["medium", "To focus on a NEAR object, the lens becomes:", ["thinner", "thicker (more curved)", "flat"], 1, "Ciliary muscles contract, suspensory ligaments slacken."],
      ["medium", "Short-sightedness (myopia) is corrected with a:", ["convex lens", "concave lens", "plane mirror"], 1, "Diverges light slightly before it enters the eye."],
      ["hard", "The point where the optic nerve leaves the eye has no rods or cones and is called the:", ["fovea", "blind spot", "iris"], 1, "No photoreceptors exist at the blind spot."]
    ]
  },
  {
    day: 14,
    topic: "Skeleton, Joints & Muscles",
    intro: "Bones give support and protect organs, while muscles work in opposing pairs to move them.",
    teach: [
      "<b>Functions of skeleton:</b> support, protection (skull/ribs), movement, blood cell production.",
      "<b>Ball-and-socket joint</b> (shoulder, hip): movement in all planes.",
      "<b>Hinge joint</b> (elbow, knee): movement in one plane (like a door).",
      "<b>Antagonistic muscles:</b> work in pairs (e.g., biceps contracts while triceps relaxes to bend the arm)."
    ],
    detail: `<h4 class="ui">Ligaments vs Tendons</h4><p><b>Ligaments</b> join <b>bone to bone</b> (elastic, hold joints together). <b>Tendons</b> join <b>muscle to bone</b> (non-elastic, transmit pulling force).</p>`,
    ex: [
      ["Tissue joining muscle to bone:", "<b>Tendon</b>."],
      ["Fluid that lubricates a movable joint:", "<b>Synovial fluid</b>."],
      ["Muscle that contracts to straighten the arm:", "<b>Triceps</b>."]
    ],
    activities: [
      { prompt: "What type of joint is found at the shoulder and hip? (hinge / ball-and-socket)", answer: "ball-and-socket", hint: "Allows rotation in all directions." },
      { prompt: "Which tissue connects bone to bone at a joint?", answer: "ligament", hint: "Starts with 'lig...'." }
    ],
    q: [
      ["easy", "The elbow is an example of a:", ["hinge joint", "ball-and-socket joint", "fixed joint"], 0, "Moves in one plane."],
      ["easy", "Tendons attach:", ["bone to bone", "muscle to bone", "muscle to skin"], 1, "Tendons anchor muscles to bones."],
      ["medium", "To bend the arm at the elbow:", ["biceps contracts, triceps relaxes", "triceps contracts, biceps relaxes", "both relax"], 0, "Antagonistic pair action."],
      ["medium", "Cartilage at the ends of bones serves to:", ["produce blood", "reduce friction and absorb shock", "store fat"], 1, "Smooth cartilage prevents bone grinding."],
      ["hard", "Which vitamin is needed for strong bones (prevents rickets)?", ["Vitamin C", "Vitamin D", "Vitamin K"], 1, "Vitamin D aids calcium absorption."]
    ]
  },
  {
    day: 15,
    topic: "Reproduction in Flowering Plants",
    intro: "Flowers are not just pretty—they are the reproductive organs that produce seeds and fruits.",
    teach: [
      "<b>Stamen</b> (male): anther (makes pollen) + filament.",
      "<b>Carpel/Pistil</b> (female): stigma, style, ovary (contains ovules).",
      "<b>Pollination:</b> transfer of pollen from anther to stigma (by insects or wind).",
      "<b>Fertilisation:</b> male gamete fuses with female ovule; ovary becomes <b>fruit</b>, ovule becomes <b>seed</b>."
    ],
    detail: `<h4 class="ui">Insect vs Wind-Pollinated Flowers</h4><p><b>Insect:</b> large bright petals, scent, nectar, sticky pollen.<br><b>Wind:</b> small dull petals, no scent/nectar, feathery stigma hanging outside, huge amounts of light smooth pollen.</p>`,
    ex: [
      ["Part of flower that becomes the fruit:", "<b>Ovary</b>."],
      ["Part that becomes the seed:", "<b>Ovule</b>."],
      ["Conditions needed for seed germination:", "<b>Water, Oxygen, Warmth</b> (WOW)."]
    ],
    activities: [
      { prompt: "After fertilisation, what does the ovary develop into?", answer: "fruit", hint: "Ovule -> seed; ovary -> ___." },
      { prompt: "Name the female part of a flower that receives pollen grains:", answer: "stigma", hint: "Sticky top of the carpel." }
    ],
    q: [
      ["easy", "Pollen is produced in the:", ["stigma", "anther", "ovary"], 1, "Anther is part of the male stamen."],
      ["easy", "Which is NOT needed for germination of most seeds?", ["Water", "Sunlight", "Oxygen"], 1, "Seeds germinate underground without light."],
      ["medium", "Wind-pollinated flowers typically have:", ["bright petals and nectar", "feathery stigmas and light pollen", "sticky pollen"], 1, "Feathery stigmas catch airborne pollen."],
      ["medium", "The fusion of male and female gametes is:", ["pollination", "fertilisation", "dispersal"], 1, "Pollination only brings pollen to stigma."],
      ["hard", "Seed dispersal prevents:", ["germination", "overcrowding and competition", "pollination"], 1, "Spreading seeds reduces competition for light/water."]
    ]
  },
  {
    day: 16,
    topic: "Human Reproduction & Pregnancy",
    intro: "Understanding gametes, the menstrual cycle, and how the placenta nourishes a developing baby.",
    teach: [
      "<b>Male gamete:</b> sperm (made in testes); <b>Female gamete:</b> ovum/egg (released by ovary).",
      "<b>Fertilisation</b> usually occurs in the <b>oviduct (fallopian tube)</b>.",
      "<b>Placenta:</b> exchanges O₂, nutrients, and wastes (CO₂, urea) between mother and fetus without mixing blood.",
      "<b>Amniotic fluid:</b> cushions and protects the fetus from mechanical shock."
    ],
    detail: `<h4 class="ui">Menstrual Cycle (28 days)</h4><p>Day 1–5: menstruation (lining sheds). Day 14: <b>ovulation</b> (egg released). Progesterone keeps the uterus lining thick if pregnancy occurs.</p>`,
    ex: [
      ["Site of fertilisation in humans:", "<b>Oviduct (fallopian tube)</b>."],
      ["Site of implantation:", "<b>Uterus lining</b>."],
      ["Why must mother's and fetus's blood not mix?", "Different <b>blood groups/pressures</b> could harm the fetus."]
    ],
    activities: [
      { prompt: "Where in the female reproductive system does fertilisation normally happen?", answer: "oviduct", hint: "Also called the fallopian tube." },
      { prompt: "On roughly which day of a 28-day menstrual cycle does ovulation occur?", answer: "14", hint: "Halfway through 28 days." }
    ],
    q: [
      ["easy", "Sperm are produced in the:", ["prostate", "testes", "scrotum"], 1, "Testes produce sperm and testosterone."],
      ["easy", "The fluid that protects the fetus from knocks is:", ["bile", "amniotic fluid", "plasma"], 1, "Contained inside the amniotic sac."],
      ["medium", "Which substance passes from fetus to mother across the placenta?", ["Oxygen", "Urea and CO₂", "Glucose"], 1, "Wastes go from fetus to mother."],
      ["medium", "Release of an egg from the ovary is called:", ["implantation", "ovulation", "menstruation"], 1, "Occurs around day 14."],
      ["hard", "Which hormone maintains the uterus lining during pregnancy?", ["Adrenaline", "Progesterone", "Insulin"], 1, "Progesterone prevents shedding of the lining."]
    ]
  },
  {
    day: 17,
    topic: "Mitosis & Meiosis (Cell Division)",
    intro: "How does one fertilised egg grow into trillions of cells, and why do siblings look different from each other?",
    teach: [
      "<b>Mitosis:</b> produces <b>2 genetically identical</b> diploid (2n) cells for growth and repair.",
      "<b>Meiosis:</b> produces <b>4 genetically different</b> haploid (n) gametes (sperm/egg).",
      "Human body cells have <b>46 chromosomes</b> (diploid); gametes have <b>23 chromosomes</b> (haploid).",
      "Meiosis creates genetic variation via crossing over and independent assortment."
    ],
    detail: `<h4 class="ui">Mitosis vs Meiosis Summary</h4><p><b>M</b>itosis = <b>M</b>aintenance &amp; growth (2 identical cells). <b>Me</b>iosis = <b>Me</b> &amp; you (gametes, half chromosome number, 4 varied cells).</p>`,
    ex: [
      ["Cell division for healing a skin cut:", "<b>Mitosis</b>."],
      ["Chromosome number in a human sperm cell:", "<b>23</b>."],
      ["Number of daughter cells from one meiosis:", "<b>4</b>."]
    ],
    activities: [
      { prompt: "If a body cell has 20 chromosomes, how many chromosomes will its gametes have after meiosis?", answer: "10", hint: "Meiosis halves the chromosome number." },
      { prompt: "Which cell division produces genetically identical cells for growth?", answer: "mitosis", hint: "Starts with 'mit...'." }
    ],
    q: [
      ["easy", "How many daughter cells are formed by mitosis?", ["2", "4", "8"], 0, "One cell divides into two identical cells."],
      ["easy", "Human gametes contain how many chromosomes?", ["46", "23", "92"], 1, "Haploid number n = 23."],
      ["medium", "Meiosis takes place in:", ["skin cells", "testes and ovaries", "liver cells"], 1, "Produces gametes in gonads."],
      ["medium", "Genetic variation in offspring arises mainly from:", ["mitosis", "meiosis and fertilisation", "binary fission"], 1, "Meiosis shuffles alleles."],
      ["hard", "After fertilisation of two haploid gametes (n), the zygote is:", ["haploid (n)", "diploid (2n)", "triploid (3n)"], 1, "n + n = 2n."]
    ]
  },
  {
    day: 18,
    topic: "Genetics & Mendelian Inheritance",
    intro: "Why can two brown-eyed parents have a blue-eyed child? Dominant and recessive alleles explain it!",
    teach: [
      "<b>Gene:</b> section of DNA coding for a protein; <b>Allele:</b> alternative form of a gene.",
      "<b>Dominant</b> allele (T) masks <b>recessive</b> allele (t) in a heterozygote (Tt).",
      "<b>Genotype:</b> genetic makeup (TT, Tt, tt); <b>Phenotype:</b> observable trait (tall, short).",
      "Monohybrid cross Tt × Tt gives <b>3 : 1</b> phenotypic ratio."
    ],
    detail: `<h4 class="ui">Sex Determination in Humans</h4><p>Females are <b>XX</b>; males are <b>XY</b>. Every egg carries X; sperm carry either X or Y. Therefore, there is always a <b>50%</b> chance of a boy or girl at each birth.</p>`,
    ex: [
      ["Cross Tt × Tt -> genotypes:", "<b>1 TT : 2 Tt : 1 tt</b>."],
      ["Phenotype of 'tt' if T = tall, t = short:", "<b>Short</b>."],
      ["Homozygous recessive genotype:", "<b>tt</b>."]
    ],
    activities: [
      { prompt: "If B (brown) is dominant over b (blue), what colour eyes will a person with genotype Bb have?", answer: "brown", hint: "Dominant allele masks recessive." },
      { prompt: "In a cross between Tt and Tt, what fraction of offspring are expected to be tt? Write as 1/4 or 25%:", answer: "1/4", hint: "One out of four boxes in the Punnett square." }
    ],
    q: [
      ["easy", "An organism with two identical alleles (e.g., TT) is:", ["heterozygous", "homozygous", "recessive"], 1, "Homo = same."],
      ["easy", "Human sex chromosomes in a male are:", ["XX", "XY", "YY"], 1, "Males have X and Y."],
      ["medium", "Cross Tt × tt gives what ratio of tall to short?", ["3 : 1", "1 : 1", "2 : 1"], 1, "50% Tt (tall), 50% tt (short)."],
      ["medium", "The physical appearance of an organism is its:", ["genotype", "phenotype", "allele"], 1, "Phenotype = physical trait."],
      ["hard", "Two carrier parents for sickle cell (HbA HbS) have what chance of a sickle-cell child (HbS HbS)?", ["25%", "50%", "75%"], 0, "1 in 4 (25%)."]
    ]
  },
  {
    day: 19,
    topic: "Variation, Natural Selection & Evolution",
    intro: "Why are some bacteria resistant to antibiotics today? Evolution by natural selection happens right before our eyes.",
    teach: [
      "<b>Continuous variation:</b> range of values (height, weight); influenced by genes + environment.",
      "<b>Discontinuous variation:</b> distinct categories (blood group A, B, AB, O); genes only.",
      "<b>Natural selection:</b> variation -> competition -> survival of the fittest -> pass advantageous alleles to offspring.",
      "<b>Mutation:</b> random change in DNA that creates new alleles."
    ],
    detail: `<h4 class="ui">Antibiotic Resistance</h4><p>A random mutation makes one bacterium resistant. When antibiotics are used, non-resistant bacteria die while the resistant one survives, reproduces, and passes on the resistance gene.</p>`,
    ex: [
      ["Example of discontinuous variation:", "<b>Blood group</b> or tongue rolling."],
      ["Example of continuous variation:", "<b>Height</b> or leaf length."],
      ["Source of all new alleles:", "<b>Mutation</b>."]
    ],
    activities: [
      { prompt: "Is human blood group an example of continuous or discontinuous variation?", answer: "discontinuous", hint: "You fall into distinct categories (A, B, AB, O)." },
      { prompt: "What random change in DNA produces new alleles?", answer: "mutation", hint: "Starts with 'mut...'." }
    ],
    q: [
      ["easy", "Which is an example of continuous variation?", ["Blood group", "Height", "Sex"], 1, "Height shows a smooth range."],
      ["easy", "A sudden change in a gene or chromosome is a:", ["mitosis", "mutation", "transpiration"], 1, "Mutations alter DNA."],
      ["medium", "In natural selection, organisms best adapted to their environment:", ["die young", "survive and reproduce more", "stop mutating"], 1, "Pass advantageous genes to offspring."],
      ["medium", "Discontinuous variation is controlled mainly by:", ["diet alone", "genes alone", "climate"], 1, "Little or no environmental effect."],
      ["hard", "Why should you finish a full course of antibiotics?", ["to save pills", "to kill all bacteria and reduce resistance", "to boost viruses"], 1, "Stopping early lets partially resistant bacteria survive."]
    ]
  },
  {
    day: 20,
    topic: "Classification of Living Organisms",
    intro: "Scientists group millions of species using a universal two-name system (binomial nomenclature).",
    teach: [
      "Hierarchy: <b>Kingdom → Phylum → Class → Order → Family → Genus → Species</b>.",
      "<b>Binomial system:</b> <i>Genus species</i> (e.g., <i>Homo sapiens</i>).",
      "Five Kingdoms: <b>Prokaryotae (Bacteria), Protoctista, Fungi, Plantae, Animalia</b>.",
      "<b>Vertebrates:</b> Fish, Amphibians, Reptiles, Birds, Mammals."
    ],
    detail: `<h4 class="ui">Arthropod Classes</h4><p><b>Insects:</b> 3 body parts, 6 legs, usually wings. <b>Arachnids</b> (spiders): 2 body parts, 8 legs. <b>Crustaceans</b> (crabs): 5+ pairs of legs, hard shell. <b>Myriapods</b> (centipedes): many segments and legs.</p>`,
    ex: [
      ["Cell walls of Fungi are made of:", "<b>Chitin</b> (not cellulose)."],
      ["Mammal features:", "<b>Hair/fur</b>, mammary glands, warm-blooded."],
      ["Largest group of invertebrates:", "<b>Arthropods</b> (jointed legs)."]
    ],
    activities: [
      { prompt: "How many legs do insects have?", answer: "6", hint: "Three pairs of legs." },
      { prompt: "In the scientific name 'Homo sapiens', which word is the genus?", answer: "homo", hint: "The first, capitalised word." }
    ],
    q: [
      ["easy", "Which vertebrate group has feathers?", ["Reptiles", "Birds", "Mammals"], 1, "Only birds have feathers."],
      ["easy", "Spiders belong to which arthropod class?", ["Insects", "Arachnids", "Crustaceans"], 1, "Spiders have 8 legs -> arachnids."],
      ["medium", "Fungi obtain food by:", ["photosynthesis", "saprophytic/parasitic absorption", "chewing"], 1, "Fungi lack chlorophyll."],
      ["medium", "In binomial nomenclature, the second word is the:", ["kingdom", "species", "family"], 1, "Genus + species."],
      ["hard", "Which organisms are NOT made of cells (non-living outside a host)?", ["Bacteria", "Viruses", "Fungi"], 1, "Viruses are acellular particles."]
    ]
  },
  {
    day: 21,
    topic: "Microorganisms, Disease & Immunity",
    intro: "Bacteria, viruses, and parasites cause diseases—but vaccines and white blood cells protect us.",
    teach: [
      "<b>Pathogen:</b> disease-causing microorganism (bacteria, virus, fungus, protoctist).",
      "<b>Malaria</b> is caused by <i>Plasmodium</i> (protoctist) and spread by the female <i>Anopheles</i> mosquito (vector).",
      "<b>Active immunity:</b> body makes its own antibodies (via infection or <b>vaccination</b>).",
      "<b>Passive immunity:</b> ready-made antibodies received (e.g., mother's breast milk)."
    ],
    detail: `<h4 class="ui">How Vaccines Work</h4><p>A vaccine contains a dead or weakened pathogen (antigens). White blood cells make antibodies and <b>memory cells</b>. If the real pathogen enters later, memory cells respond rapidly.</p>`,
    ex: [
      ["Vector for malaria:", "Female <b>Anopheles</b> mosquito."],
      ["Antibiotics kill:", "<b>Bacteria</b> (NOT viruses!)."],
      ["Why is passive immunity short-lived?", "No <b>memory cells</b> are made."]
    ],
    activities: [
      { prompt: "Name the organism that transmits malaria from person to person (the vector):", answer: "mosquito", hint: "Female Anopheles ___." },
      { prompt: "Do antibiotics cure viral infections like the flu? (yes / no)", answer: "no", hint: "Antibiotics only target bacteria." }
    ],
    q: [
      ["easy", "Malaria is caused by:", ["a virus", "Plasmodium", "a bacterium"], 1, "Plasmodium is a protoctist parasite."],
      ["easy", "Antibiotics are effective against:", ["viruses", "bacteria", "all diseases"], 1, "Antibiotics target bacterial cell walls/processes."],
      ["medium", "Vaccination produces:", ["passive immunity", "active immunity", "no immunity"], 1, "Stimulates memory cell production."],
      ["medium", "Cholera is spread mainly through:", ["mosquitoes", "contaminated water/food", "sunlight"], 1, "Vibrio cholerae spreads via contaminated water."],
      ["hard", "A baby receiving antibodies in breast milk is an example of:", ["natural active immunity", "natural passive immunity", "artificial immunity"], 1, "Ready-made antibodies from mother."]
    ]
  },
  {
    day: 22,
    topic: "Ecology: Food Chains, Webs & Pyramids",
    intro: "Every meal connects you to the sun through plants, herbivores, and carnivores.",
    teach: [
      "<b>Producer:</b> green plant that makes food via photosynthesis.",
      "<b>Consumers:</b> primary (herbivore), secondary, tertiary.",
      "<b>Decomposers</b> (bacteria, fungi): break down dead matter and recycle nutrients.",
      "Only ~<b>10%</b> of energy passes from one trophic level to the next (rest lost as heat/respiration/waste)."
    ],
    detail: `<h4 class="ui">Why Food Chains Rarely Exceed 4–5 Links</h4><p>Because ~90% of energy is lost at each step, very little energy remains at the 4th or 5th trophic level to support a large population of top predators.</p>`,
    ex: [
      ["Grass → Grasshopper → Lizard → Hawk. Primary consumer?", "<b>Grasshopper</b>."],
      ["Shape of a pyramid of energy:", "Always <b>upright</b> (broad base, narrow top)."],
      ["Why do decomposers matter?", "They return <b>mineral ions</b> to the soil."]
    ],
    activities: [
      { prompt: "In 'Algae → Tilapia → Eagle', which organism is the producer?", answer: "algae", hint: "Makes its own food using sunlight." },
      { prompt: "Roughly what percentage of energy is passed from one trophic level to the next?", answer: "10", hint: "About 90% is lost." }
    ],
    q: [
      ["easy", "Every food chain begins with a:", ["carnivore", "producer", "decomposer"], 1, "Producers capture solar energy."],
      ["easy", "Organisms that feed only on plants are:", ["carnivores", "herbivores", "omnivores"], 1, "Herbivores are primary consumers."],
      ["medium", "Which pyramid is ALWAYS upright?", ["Pyramid of numbers", "Pyramid of energy", "Pyramid of biomass"], 1, "Energy always decreases up trophic levels."],
      ["medium", "Energy is lost between trophic levels mainly through:", ["photosynthesis", "respiration and heat", "water uptake"], 1, "Metabolism releases heat."],
      ["hard", "If all lizards are killed in 'Grass → Locust → Lizard → Snake', locusts will initially:", ["decrease", "increase", "stay same"], 1, "Fewer predators means locusts multiply."]
    ]
  },
  {
    day: 23,
    topic: "Carbon & Nitrogen Cycles",
    intro: "Atoms of carbon and nitrogen in your body were once in ancient plants, soil, and the atmosphere!",
    teach: [
      "<b>Carbon cycle:</b> photosynthesis removes CO₂; respiration, combustion, and decay release CO₂.",
      "<b>Nitrogen fixation:</b> lightning and bacteria (<i>Rhizobium</i> in legume root nodules) turn N₂ gas into nitrates.",
      "<b>Nitrification:</b> ammonia -> nitrites -> nitrates (by nitrifying bacteria).",
      "<b>Denitrification:</b> turns nitrates back into N₂ gas in waterlogged soil."
    ],
    detail: `<h4 class="ui">Legumes and Crop Rotation</h4><p>Farmers plant beans/groundnuts (legumes) because <b>Rhizobium</b> bacteria in their root nodules convert atmospheric N₂ into nitrates, naturally enriching the soil!</p>`,
    ex: [
      ["Process removing CO₂ from air:", "<b>Photosynthesis</b>."],
      ["Bacteria converting ammonia to nitrates:", "<b>Nitrifying bacteria</b>."],
      ["Effect of waterlogged soil on nitrates:", "<b>Denitrifying bacteria</b> convert nitrates to N₂."]
    ],
    activities: [
      { prompt: "Which process removes carbon dioxide from the atmosphere?", answer: "photosynthesis", hint: "Carried out by green plants." },
      { prompt: "Name the nitrogen-fixing bacteria found in legume root nodules:", answer: "rhizobium", hint: "Starts with 'Rhiz...'." }
    ],
    q: [
      ["easy", "Which process adds CO₂ to the atmosphere?", ["Photosynthesis", "Respiration", "Transpiration"], 1, "Respiration releases CO₂."],
      ["easy", "Plants absorb nitrogen from soil mainly as:", ["nitrogen gas", "nitrate ions", "proteins"], 1, "Nitrates dissolve in soil water."],
      ["medium", "Root nodules of beans contain:", ["denitrifying bacteria", "nitrogen-fixing bacteria", "viruses"], 1, "Rhizobium fixes N₂."],
      ["medium", "Burning fossil fuels affects the carbon cycle by:", ["reducing CO₂", "increasing atmospheric CO₂", "creating nitrogen"], 1, "Combustion releases stored carbon as CO₂."],
      ["hard", "Denitrifying bacteria thrive in:", ["well-aerated soil", "waterlogged, anaerobic soil", "dry sand"], 1, "They use nitrates when oxygen is scarce."]
    ]
  },
  {
    day: 24,
    topic: "Human Impact: Pollution, Eutrophication & Conservation",
    intro: "How do fertilisers washed into rivers kill fish, and how can we protect biodiversity?",
    teach: [
      "<b>Eutrophication:</b> excess fertiliser -> algal bloom -> blocks light -> plants die -> bacteria decompose them and use up <b>dissolved oxygen</b> -> fish suffocate.",
      "<b>Greenhouse gases</b> (CO₂, methane): trap heat -> global warming.",
      "<b>Acid rain</b> (SO₂, NOₓ): damages forests and acidifies lakes.",
      "<b>Conservation:</b> replanting trees, national parks, quotas, recycling."
    ],
    detail: `<h4 class="ui">Bioaccumulation</h4><p>Non-biodegradable pesticides (like DDT) do not break down; they build up to toxic levels in top predators along a food chain.</p>`,
    ex: [
      ["What actually kills fish in eutrophication?", "<b>Lack of dissolved oxygen</b> (used by decomposers)."],
      ["Gas mainly responsible for acid rain:", "<b>Sulphur dioxide (SO₂)</b>."],
      ["Main greenhouse gas from cattle and rice paddies:", "<b>Methane (CH₄)</b>."]
    ],
    activities: [
      { prompt: "In eutrophication, what do decomposing bacteria consume that fish need to survive?", answer: "oxygen", hint: "Dissolved ___ in the water." },
      { prompt: "Which gas causes acid rain when released from burning coal? (SO₂ / O₂ / N₂)", answer: "SO₂", hint: "Sulphur dioxide." }
    ],
    q: [
      ["easy", "Deforestation increases atmospheric:", ["oxygen", "carbon dioxide", "nitrogen"], 1, "Fewer trees absorb CO₂."],
      ["easy", "Excess nitrate fertilisers in rivers cause:", ["eutrophication", "ozone layer repair", "more oxygen"], 0, "Leads to algal blooms."],
      ["medium", "In eutrophication, fish die because:", ["algae eat them", "bacteria use up dissolved oxygen", "water turns to ice"], 1, "Decomposers respire aerobically."],
      ["medium", "Which gas traps infrared heat in the atmosphere?", ["Nitrogen", "Carbon dioxide", "Argon"], 1, "CO₂ is a greenhouse gas."],
      ["hard", "Sustainable forestry involves:", ["clear-cutting everything", "replanting trees and selective felling", "burning forests"], 1, "Ensures future supply."]
    ]
  },
  {
    day: 25,
    topic: "Ecological Sampling & Soil",
    intro: "You cannot count every blade of grass in a field—so ecologists use quadrats and transects to estimate populations.",
    teach: [
      "<b>Quadrat:</b> square frame placed randomly to estimate plant/slow animal abundance.",
      "<b>Transect:</b> line across a habitat to study how species change with a gradient (e.g., seashore).",
      "<b>Mark-release-recapture:</b> estimates mobile animal population = (n₁ × n₂) / m.",
      "<b>Soil components:</b> mineral particles, humus, air, water, living organisms."
    ],
    detail: `<h4 class="ui">Soil Types</h4><p><b>Sandy soil:</b> large particles, drains fast, poor nutrients. <b>Clay soil:</b> tiny particles, holds water, poorly aerated. <b>Loam:</b> balanced mix + humus (best for farming).</p>`,
    ex: [
      ["Best soil for agriculture:", "<b>Loam</b>."],
      ["Tool for measuring light intensity:", "<b>Light meter</b>."],
      ["Sampling plants randomly:", "<b>Quadrat</b>."]
    ],
    activities: [
      { prompt: "What square frame is used to sample plant populations?", answer: "quadrat", hint: "Starts with 'quad...'." },
      { prompt: "Which soil type is best for most crops because it balances drainage and water retention?", answer: "loam", hint: "Sand, clay, or ___." }
    ],
    q: [
      ["easy", "A quadrat is best used for sampling:", ["birds", "plants", "fish"], 1, "Used for stationary organisms."],
      ["easy", "Decayed organic matter in soil is called:", ["clay", "humus", "sand"], 1, "Humus adds nutrients and holds moisture."],
      ["medium", "To study how vegetation changes from shade to sunlight, use a:", ["quadrat only", "belt/line transect", "pooter"], 1, "Transects show distribution along a gradient."],
      ["medium", "Which soil drains water fastest?", ["Clay", "Sandy", "Loam"], 1, "Large air spaces between sand grains."],
      ["hard", "20 beetles marked and released. Next day 15 caught, 3 marked. Estimated population:", ["100", "300", "60"], 0, "(20 × 15) / 3 = 100."]
    ]
  },
  {
    day: 26,
    topic: "Growth, Development & Metamorphosis",
    intro: "From tadpole to frog, or caterpillar to butterfly—animals grow and transform in remarkable ways.",
    teach: [
      "<b>Growth:</b> permanent, irreversible increase in dry mass and cell number.",
      "<b>Complete metamorphosis</b> (butterfly, mosquito): Egg → Larva → Pupa → Adult.",
      "<b>Incomplete metamorphosis</b> (grasshopper, cockroach): Egg → Nymph → Adult.",
      "<b>Ecdysis (moulting):</b> shedding the exoskeleton so an arthropod can grow."
    ],
    detail: `<h4 class="ui">Dry Mass vs Wet Mass</h4><p><b>Dry mass</b> (oven-dried to constant mass) is the most accurate measure of growth because water content fluctuates daily.</p>`,
    ex: [
      ["4 stages of mosquito life cycle:", "Egg → Larva → Pupa → Adult."],
      ["Why do insects moult?", "Hard <b>exoskeleton</b> cannot stretch."],
      ["Region of cell division at plant root tip:", "<b>Meristem</b>."]
    ],
    activities: [
      { prompt: "What are the 4 stages of complete metamorphosis? Egg, ___, pupa, adult.", answer: "larva", hint: "In butterflies, it is the caterpillar." },
      { prompt: "In incomplete metamorphosis (like a grasshopper), the young stage is called a ___.", answer: "nymph", hint: "Looks like a small wingless adult." }
    ],
    q: [
      ["easy", "Most accurate measure of plant growth is:", ["height", "dry mass", "fresh mass"], 1, "Dry mass ignores changing water levels."],
      ["easy", "Which insect undergoes complete metamorphosis?", ["Cockroach", "Butterfly", "Grasshopper"], 1, "Has larva and pupa stages."],
      ["medium", "Shedding the exoskeleton in insects is called:", ["metamorphosis", "ecdysis (moulting)", "germination"], 1, "Allows growth before new cuticle hardens."],
      ["medium", "Incomplete metamorphosis lacks which stage?", ["Egg", "Pupa", "Adult"], 1, "Egg → Nymph → Adult."],
      ["hard", "Plant growth occurs at tips (meristems) by:", ["meiosis", "mitosis and cell elongation", "osmosis only"], 1, "Apical meristems divide by mitosis."]
    ]
  },
  {
    day: 27,
    topic: "Adaptation & Survival Strategies",
    intro: "How does a cactus survive the desert while a water lily floats on a pond? Every feature has a purpose.",
    teach: [
      "<b>Xerophytes</b> (desert plants): thick waxy cuticle, spines instead of leaves, deep/wide roots, sunken stomata.",
      "<b>Hydrophytes</b> (water plants): air spaces (aerenchyma) for buoyancy, stomata on upper surface.",
      "<b>Camouflage:</b> blending with surroundings to hide from predators or prey.",
      "<b>Hibernation / Aestivation:</b> dormancy in cold winters / hot dry seasons."
    ],
    detail: `<h4 class="ui">Fish &amp; Bird Adaptations</h4><p><b>Fish:</b> streamlined body, fins for steering/balance, gills for O₂, swim bladder for buoyancy.<br><b>Birds:</b> hollow light bones, feathers, streamlined shape, strong pectoral muscles.</p>`,
    ex: [
      ["Why do cacti have spines instead of broad leaves?", "To <b>reduce transpiration</b> (water loss)."],
      ["Why do water lilies have stomata on top?", "Lower surface is in <b>water</b>, not air."],
      ["Function of swim bladder in fish:", "Controls <b>buoyancy</b> (depth)."]
    ],
    activities: [
      { prompt: "Plants adapted to live in very dry desert habitats are called ___ (hydrophytes / xerophytes)", answer: "xerophytes", hint: "'Xero' means dry." },
      { prompt: "Why do birds have hollow bones? To reduce ___.", answer: "weight", hint: "Or 'mass'—makes flight easier." }
    ],
    q: [
      ["easy", "Cactus leaves are reduced to spines mainly to:", ["attract insects", "reduce water loss", "absorb light"], 1, "Smaller surface area cuts transpiration."],
      ["easy", "Water-dwelling plants are called:", ["xerophytes", "hydrophytes", "mesophytes"], 1, "Hydro = water."],
      ["medium", "Air spaces in water lily stems help with:", ["photosynthesis", "buoyancy (floating)", "water uptake"], 1, "Keeps leaves at the water surface."],
      ["medium", "A chameleon changing colour to match leaves is:", ["mimicry", "camouflage", "hibernation"], 1, "Blends into background."],
      ["hard", "Sunken stomata in xerophytes reduce transpiration by:", ["trapping moist air", "increasing wind", "stopping CO₂"], 0, "Moist air pocket lowers diffusion gradient."]
    ]
  },
  {
    day: 28,
    topic: "Biotechnology & Genetic Engineering",
    intro: "Bacteria are tiny factories! Today we use them to make bread, yoghurt, and even human insulin.",
    teach: [
      "<b>Yeast</b> respires anaerobically to produce CO₂ (makes bread rise) and ethanol (brewing).",
      "<b>Lactobacillus</b> bacteria turn lactose sugar in milk into lactic acid (makes <b>yoghurt</b>).",
      "<b>Genetic engineering:</b> inserting a human gene (e.g., insulin) into bacterial <b>plasmid DNA</b>.",
      "Modified bacteria multiply fast in fermenters to produce pure human insulin."
    ],
    detail: `<h4 class="ui">Steps in Making Human Insulin</h4><p>1) Cut human insulin gene using <b>restriction enzymes</b>. 2) Cut bacterial plasmid with the same enzyme. 3) Join them with <b>DNA ligase</b>. 4) Put recombinant plasmid into bacteria and grow in a fermenter.</p>`,
    ex: [
      ["Gas that makes bread dough rise:", "<b>Carbon dioxide</b>."],
      ["Enzyme that cuts DNA:", "<b>Restriction enzyme</b>."],
      ["Enzyme that joins DNA:", "<b>DNA ligase</b>."]
    ],
    activities: [
      { prompt: "Which gas produced by yeast makes bread dough rise?", answer: "carbon dioxide", hint: "Produced during anaerobic respiration." },
      { prompt: "Which enzyme joins the human gene into a bacterial plasmid? (ligase / amylase)", answer: "ligase", hint: "'Ligase' ligates (glues) DNA." }
    ],
    q: [
      ["easy", "Microorganism used to make bread rise is:", ["Lactobacillus", "Yeast", "Plasmodium"], 1, "Yeast produces CO₂ bubbles."],
      ["easy", "Yoghurt is made by bacteria producing:", ["ethanol", "lactic acid", "methane"], 1, "Lactic acid thickens and sours milk."],
      ["medium", "Circular DNA in bacteria used as a vector is a:", ["nucleus", "plasmid", "ribosome"], 1, "Plasmids carry foreign genes."],
      ["medium", "Enzymes used to cut DNA at specific sites are:", ["ligases", "restriction enzymes", "lipases"], 1, "Restriction enzymes act as molecular scissors."],
      ["hard", "Why is genetically engineered human insulin better than pig insulin?", ["it is identical to human insulin and avoids allergies", "it is blue", "it contains starch"], 0, "Exact human protein with unlimited supply."]
    ]
  },
  {
    day: 29,
    topic: "Biological Drawings & Practical Skills",
    intro: "WASSCE Paper 3 (Practical) rewards neat, accurate biological drawings and careful observation.",
    teach: [
      "Draw with a <b>sharp HB pencil</b>: use single, continuous, clear lines (no sketching/shading).",
      "Make drawings <b>large</b> (at least half a page) and proportional.",
      "Label lines must be drawn with a <b>ruler</b>, never cross each other, and have no arrowheads.",
      "<b>Magnification</b> = Image (drawing) size ÷ Actual specimen size."
    ],
    detail: `<h4 class="ui">Magnification Calculations</h4><p>Always convert both measurements to the <b>same unit</b> (usually mm) before dividing! Example: Drawing = 60 mm, Actual = 15 mm -> Magnification = ×4.</p>`,
    ex: [
      ["Drawing = 8 cm, Actual = 2 cm. Magnification?", "8 / 2 = <b>×4</b>."],
      ["Should you shade a biological drawing?", "<b>No</b>—use clean outlines only."],
      ["Do label lines have arrows?", "<b>No</b>—straight ruled lines touching the part."]
    ],
    activities: [
      { prompt: "A leaf is 50 mm long and your drawing is 100 mm long. What is the magnification? (e.g. 2)", answer: "2", hint: "Drawing size ÷ Actual size." },
      { prompt: "Should you shade biological drawings in WASSCE? (yes / no)", answer: "no", hint: "Shading is penalised in biological diagrams." }
    ],
    q: [
      ["easy", "Magnification equals:", ["Actual ÷ Image", "Image ÷ Actual", "Image × Actual"], 1, "I / A = M."],
      ["easy", "Which is allowed in a biological drawing?", ["Shading", "Single continuous pencil lines", "Crossing label lines"], 1, "Clean continuous lines only."],
      ["medium", "A specimen is 4 mm and drawn at 40 mm. Magnification is:", ["×0.1", "×10", "×36"], 1, "40 / 4 = ×10."],
      ["medium", "Label lines in biology diagrams should:", ["be wavy", "be ruled and not cross", "have arrowheads"], 1, "Use a ruler with no arrows."],
      ["hard", "If a cell is 0.05 mm and drawn at 25 mm, magnification is:", ["×50", "×500", "×5"], 1, "25 / 0.05 = 500."]
    ]
  },
  {
    day: 30,
    topic: "WASSCE Biology Final Review",
    intro: "Day 30! Let's review the biggest exam concepts across cells, physiology, genetics, and ecology.",
    teach: [
      "Always name specific enzymes, substrates, and products in digestion questions.",
      "Distinguish clearly between <b>osmosis</b> (water), <b>diffusion</b> (particles), and <b>active transport</b> (ATP).",
      "In genetics, show parent genotypes, gametes, Punnett square, and phenotypic ratio.",
      "Read practical questions carefully—state colour changes (e.g., 'blue to brick-red', not just 'positive')."
    ],
    detail: `<h4 class="ui">High-Yield Checklist</h4><p>• Photosynthesis: chloroplast, 6CO₂ + 6H₂O -> C₆H₁₂O₆ + 6O₂.<br>• Respiration: mitochondrion, releases ATP.<br>• Kidney: ultrafiltration + selective reabsorption of glucose.<br>• Mitosis (2 identical) vs Meiosis (4 haploid gametes).</p>`,
    ex: [
      ["Test for starch:", "Iodine turns <b>blue-black</b>."],
      ["Vessel with valves:", "<b>Veins</b>."],
      ["Primary consumer feeds on:", "<b>Producers</b>."]
    ],
    activities: [
      { prompt: "Quick check: Which organelle makes proteins?", answer: "ribosome", hint: "Starts with 'ribo...'." },
      { prompt: "Quick check: How many chromosomes are in a human body cell?", answer: "46", hint: "Double of 23." }
    ],
    q: [
      ["easy", "Which organelle carries out photosynthesis?", ["Mitochondrion", "Chloroplast", "Ribosome"], 1, "Contains chlorophyll."],
      ["easy", "Which blood vessel has the thickest wall?", ["Vein", "Artery", "Capillary"], 1, "Withstands high pressure."],
      ["medium", "Excess amino acids are deaminated in the:", ["kidney", "liver", "stomach"], 1, "Liver forms urea."],
      ["medium", "A cross between Rr and Rr gives what phenotype ratio?", ["1 : 1", "3 : 1", "2 : 1"], 1, "Standard monohybrid ratio."],
      ["hard", "Which process moves water into root hairs?", ["Active transport", "Osmosis", "Translocation"], 1, "Soil has higher water potential than root hair sap."]
    ]
  }
];
