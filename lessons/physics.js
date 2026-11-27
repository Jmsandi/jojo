window.LESSONS = window.LESSONS || {};
window.LESSONS.physics = [
  {
    day: 1,
    topic: "Speed, Velocity and Acceleration",
    intro: "An okada and a trailer leave Freetown together. Which arrives first? To answer, you need speed, velocity, and acceleration.",
    teach: [
      "<b>Speed</b> = distance ÷ time (scalar, unit m/s).",
      "<b>Velocity</b> = displacement ÷ time (vector, direction matters).",
      "<b>Acceleration</b> a = (v − u) ÷ t (unit m/s²).",
      "Equations of motion: <b>v = u + at</b>; <b>s = ut + ½at²</b>; <b>v² = u² + 2as</b>.",
      "On a velocity-time graph: gradient = acceleration; area under graph = distance."
    ],
    detail: `<h4 class="ui">Solving Motion Problems</h4><p>1) List u, v, a, t, s ('starts from rest' -> u = 0; 'comes to rest' -> v = 0). 2) Convert km/h to m/s by dividing by 3.6. 3) Pick the equation with your 4 quantities and include units.</p>`,
    ex: [
      ["Car travels 150 m in 10 s. Speed?", "150 ÷ 10 = <b>15 m/s</b>."],
      ["From 5 m/s to 25 m/s in 4 s. Acceleration?", "(25 − 5) ÷ 4 = <b>5 m/s²</b>."],
      ["From rest, a = 2 m/s² for 6 s. Distance?", "½ × 2 × 36 = <b>36 m</b>."]
    ],
    activities: [
      { prompt: "A runner covers 100 m in 12.5 s. What is the average speed in m/s?", answer: "8", hint: "100 ÷ 12.5." },
      { prompt: "A car accelerates from rest to 18 m/s in 6 s. Find acceleration in m/s²:", answer: "3", hint: "(18 − 0) ÷ 6." }
    ],
    q: [
      ["easy", "The SI unit of acceleration is:", ["m/s", "m/s²", "m"], 1, "Change in velocity per second."],
      ["easy", "A body covers 60 m in 5 s. Speed is:", ["12 m/s", "300 m/s", "0.08 m/s"], 0, "60 ÷ 5 = 12."],
      ["medium", "A car accelerates from rest to 20 m/s in 5 s. Acceleration:", ["4 m/s²", "100 m/s²", "0.25 m/s²"], 0, "20 ÷ 5 = 4."],
      ["medium", "The gradient of a velocity-time graph gives:", ["Distance", "Acceleration", "Speed"], 1, "Gradient = Δv / Δt."],
      ["hard", "Starts from rest with a = 3 m/s². Velocity after 24 m:", ["12 m/s", "144 m/s", "8 m/s"], 0, "v² = 2×3×24 = 144 -> v = 12 m/s."]
    ]
  },
  {
    day: 2,
    topic: "Scalars, Vectors & Resultant Force",
    intro: "Walking 3 km East and 4 km North puts you 5 km from home—not 7 km! That is how vectors add.",
    teach: [
      "<b>Scalar:</b> magnitude only (mass, speed, distance, time, energy).",
      "<b>Vector:</b> magnitude + direction (force, velocity, displacement, acceleration, momentum).",
      "Two perpendicular vectors Fₓ and Fᵧ have resultant <b>R = √(Fₓ² + Fᵧ²)</b>.",
      "Same direction: add; opposite direction: subtract."
    ],
    detail: `<h4 class="ui">Resolving a Vector</h4><p>A force F at angle θ to the horizontal has horizontal component <b>F cos θ</b> and vertical component <b>F sin θ</b>.</p>`,
    ex: [
      ["Forces 6 N East and 8 N North. Resultant?", "√(6² + 8²) = <b>10 N</b>."],
      ["12 N right and 5 N left. Net force?", "12 − 5 = <b>7 N right</b>."],
      ["Is temperature a scalar or vector?", "<b>Scalar</b>."]
    ],
    activities: [
      { prompt: "Two perpendicular forces of 3 N and 4 N act on a body. Find the resultant force in N:", answer: "5", hint: "√(3² + 4²)." },
      { prompt: "Is momentum a scalar or a vector?", answer: "vector", hint: "Momentum = mass × velocity." }
    ],
    q: [
      ["easy", "Which of the following is a vector quantity?", ["Mass", "Velocity", "Temperature"], 1, "Velocity has both size and direction."],
      ["easy", "Which is a scalar?", ["Force", "Speed", "Acceleration"], 1, "Speed has magnitude only."],
      ["medium", "Forces of 5 N and 12 N act at 90° to each other. Resultant:", ["17 N", "13 N", "7 N"], 1, "√(25 + 144) = 13 N."],
      ["medium", "Horizontal component of 20 N at 60° to horizontal:", ["10 N", "17.3 N", "20 N"], 0, "20 cos 60° = 20 × 0.5 = 10 N."],
      ["hard", "Two equal forces F at 120° have a resultant equal to:", ["2F", "F", "0"], 1, "R = √(F² + F² + 2F²cos120°) = F."]
    ]
  },
  {
    day: 3,
    topic: "Newton's Laws of Motion & Momentum",
    intro: "Why do passengers lurch forward when a bus brakes suddenly? Newton's First Law (inertia) explains it.",
    teach: [
      "<b>1st Law (Inertia):</b> a body stays at rest or constant velocity unless a net force acts.",
      "<b>2nd Law:</b> <b>F = ma</b> (unit: Newton, N).",
      "<b>3rd Law:</b> every action has an equal and opposite reaction.",
      "<b>Momentum p = mv</b>; Conservation: total momentum before = total momentum after collision."
    ],
    detail: `<h4 class="ui">Impulse</h4><p><b>Impulse = F × t = mv − mu</b> (change in momentum). Crumple zones and airbags increase collision time <b>t</b>, which reduces the force <b>F</b> on passengers!</p>`,
    ex: [
      ["Mass 4 kg accelerated at 3 m/s². Force?", "F = 4 × 3 = <b>12 N</b>."],
      ["Momentum of 2 kg ball at 5 m/s:", "2 × 5 = <b>10 kg·m/s</b>."],
      ["Impulse of 10 N for 3 s:", "10 × 3 = <b>30 N·s</b>."]
    ],
    activities: [
      { prompt: "A 5 kg mass accelerates at 4 m/s². Find the net force in N:", answer: "20", hint: "F = m × a." },
      { prompt: "Find the momentum (in kg·m/s) of a 3 kg trolley moving at 6 m/s:", answer: "18", hint: "p = m × v." }
    ],
    q: [
      ["easy", "The property of a body to resist changes in motion is:", ["momentum", "inertia", "friction"], 1, "Newton's 1st Law is the law of inertia."],
      ["easy", "Force = mass × ___:", ["velocity", "acceleration", "time"], 1, "F = ma."],
      ["medium", "A 10 N force acts on a 2 kg mass. Acceleration is:", ["5 m/s²", "20 m/s²", "0.2 m/s²"], 0, "a = F/m = 10/2 = 5 m/s²."],
      ["medium", "Seatbelts and airbags reduce injury by:", ["increasing collision time", "decreasing mass", "increasing speed"], 0, "Larger t lowers F = Δp/t."],
      ["hard", "2 kg ball at 4 m/s hits stationary 2 kg ball and sticks. Common speed:", ["2 m/s", "4 m/s", "1 m/s"], 0, "8 = (2+2)v -> v = 2 m/s."]
    ]
  },
  {
    day: 4,
    topic: "Work, Energy and Power",
    intro: "Carrying a heavy box horizontally does zero physics work against gravity! Learn the exact definitions.",
    teach: [
      "<b>Work done</b> W = F × d (in direction of force); unit: <b>Joule (J)</b>.",
      "<b>Kinetic Energy:</b> KE = <b>½mv²</b>.",
      "<b>Gravitational Potential Energy:</b> PE = <b>mgh</b>.",
      "<b>Power</b> P = Work ÷ time = F × v; unit: <b>Watt (W)</b>."
    ],
    detail: `<h4 class="ui">Conservation of Energy</h4><p>Energy cannot be created or destroyed, only transformed. For a falling object (no air resistance), PE lost at top = KE gained at bottom: <b>mgh = ½mv²</b> -> <b>v = √(2gh)</b>.</p>`,
    ex: [
      ["Push with 20 N for 5 m. Work done?", "20 × 5 = <b>100 J</b>."],
      ["KE of 2 kg mass at 3 m/s:", "½ × 2 × 9 = <b>9 J</b>."],
      ["600 J of work in 10 s. Power?", "600 / 10 = <b>60 W</b>."]
    ],
    activities: [
      { prompt: "Calculate the work done (in J) when a 15 N force moves an object 4 m:", answer: "60", hint: "W = F × d." },
      { prompt: "A machine does 1000 J of work in 5 s. What is its power in Watts?", answer: "200", hint: "P = W ÷ t." }
    ],
    q: [
      ["easy", "The SI unit of energy is the:", ["Watt", "Joule", "Newton"], 1, "Work and energy are measured in Joules."],
      ["easy", "Power is defined as:", ["Force × distance", "Work ÷ time", "Mass × acceleration"], 1, "Rate of doing work."],
      ["medium", "PE of a 4 kg stone 5 m high (g = 10 m/s²):", ["20 J", "200 J", "50 J"], 1, "mgh = 4 × 10 × 5 = 200 J."],
      ["medium", "KE of a 2 kg object moving at 4 m/s:", ["8 J", "16 J", "32 J"], 1, "½ × 2 × 16 = 16 J."],
      ["hard", "A ball falls from 20 m (g = 10 m/s²). Speed just before hitting ground:", ["10 m/s", "20 m/s", "40 m/s"], 1, "v = √(2×10×20) = √400 = 20 m/s."]
    ]
  },
  {
    day: 5,
    topic: "Simple Machines, Efficiency & Moments",
    intro: "Levers, pulleys, and gears let a small effort lift a huge load—but never with more than 100% efficiency.",
    teach: [
      "<b>Moment</b> = Force × perpendicular distance from pivot (unit: N·m).",
      "<b>Principle of moments:</b> Sum of clockwise moments = Sum of anticlockwise moments (in equilibrium).",
      "<b>Mechanical Advantage (MA)</b> = Load / Effort.",
      "<b>Velocity Ratio (VR)</b> = Distance moved by effort / Distance moved by load; <b>Efficiency</b> = (MA / VR) × 100%."
    ],
    detail: `<h4 class="ui">Why Efficiency is Always &lt; 100%</h4><p>Some input work is always lost overcoming <b>friction</b> and lifting the moving parts of the machine itself (e.g., pulley block weight).</p>`,
    ex: [
      ["10 N force at 0.5 m from pivot. Moment?", "10 × 0.5 = <b>5 N·m</b>."],
      ["Load = 200 N, Effort = 50 N. MA?", "200 / 50 = <b>4</b>."],
      ["MA = 4, VR = 5. Efficiency?", "(4 / 5) × 100 = <b>80%</b>."]
    ],
    activities: [
      { prompt: "A force of 12 N acts 3 m from a pivot. What is the moment in N·m?", answer: "36", hint: "Moment = Force × distance." },
      { prompt: "A machine has MA = 3 and VR = 4. Find its efficiency in %:", answer: "75", hint: "(3 ÷ 4) × 100." }
    ],
    q: [
      ["easy", "The SI unit of moment of a force is:", ["N/m", "N·m", "J/s"], 1, "Force (N) × distance (m)."],
      ["easy", "Mechanical Advantage equals:", ["Effort / Load", "Load / Effort", "Load × Effort"], 1, "MA = L / E."],
      ["medium", "A 20 N weight at 2 m left of pivot balances X at 4 m right. X =", ["10 N", "40 N", "20 N"], 0, "20×2 = 4X -> X = 10 N."],
      ["medium", "Efficiency of a machine is:", ["(VR / MA) × 100%", "(MA / VR) × 100%", "MA × VR"], 1, "Output work / Input work = MA / VR."],
      ["hard", "A pulley system has 4 supporting ropes (VR = 4) and efficiency 75%. Effort to lift 300 N:", ["75 N", "100 N", "125 N"], 1, "MA = 0.75 × 4 = 3; Effort = 300/3 = 100 N."]
    ]
  },
  {
    day: 6,
    topic: "Density, Pressure & Upthrust (Archimedes)",
    intro: "Why does a massive steel ship float while a tiny iron nail sinks? Density and upthrust explain it!",
    teach: [
      "<b>Density (ρ)</b> = Mass ÷ Volume (kg/m³ or g/cm³); water = 1000 kg/m³ = 1 g/cm³.",
      "<b>Pressure</b> = Force ÷ Area (unit: Pascal, Pa = N/m²).",
      "<b>Liquid pressure:</b> <b>P = ρgh</b> (depends on depth h, not container shape).",
      "<b>Archimedes' Principle:</b> Upthrust = Weight of fluid displaced."
    ],
    detail: `<h4 class="ui">Law of Flotation</h4><p>A floating object displaces its own <b>weight</b> of fluid. A steel ship is hollow inside, so its <i>average</i> density (steel + air) is less than water's density.</p>`,
    ex: [
      ["Mass = 200 g, Volume = 50 cm³. Density?", "200 / 50 = <b>4 g/cm³</b>."],
      ["Force 100 N on area 0.5 m². Pressure?", "100 / 0.5 = <b>200 Pa</b>."],
      ["Water pressure at depth 3 m (ρ=1000, g=10):", "1000 × 10 × 3 = <b>30,000 Pa</b>."]
    ],
    activities: [
      { prompt: "An object has mass 120 g and volume 30 cm³. Find its density in g/cm³:", answer: "4", hint: "Mass ÷ Volume." },
      { prompt: "A 50 N force acts on an area of 2 m². Find the pressure in Pa:", answer: "25", hint: "P = F ÷ A." }
    ],
    q: [
      ["easy", "SI unit of pressure is the:", ["Newton", "Pascal", "Joule"], 1, "1 Pa = 1 N/m²."],
      ["easy", "Density of pure water is:", ["1 kg/m³", "1000 kg/m³", "100 g/cm³"], 1, "1 g/cm³ = 1000 kg/m³."],
      ["medium", "Why do tractors have wide tyres?", ["To increase pressure", "To reduce pressure on soft soil", "To go faster"], 1, "Larger area lowers pressure."],
      ["medium", "Liquid pressure at depth 5 m in water (ρ=1000, g=10):", ["500 Pa", "50,000 Pa", "5000 Pa"], 1, "1000 × 10 × 5 = 50,000 Pa."],
      ["hard", "A stone weighs 10 N in air and 7 N in water. Upthrust is:", ["3 N", "7 N", "17 N"], 0, "Upthrust = apparent weight loss = 10 − 7 = 3 N."]
    ]
  },
  {
    day: 7,
    topic: "Thermal Expansion & Thermometers",
    intro: "Why are gaps left between railway tracks, and why does water expand when it freezes?",
    teach: [
      "Solids, liquids, and gases generally <b>expand when heated</b> and contract when cooled.",
      "<b>Bimetallic strip:</b> two metals expanding at different rates bend when heated (used in thermostats).",
      "<b>Anomalous expansion of water:</b> between 0°C and 4°C, water contracts on heating (maximum density at <b>4°C</b>).",
      "<b>Kelvin</b> = °C + 273."
    ],
    detail: `<h4 class="ui">Clinical vs Laboratory Thermometer</h4><p>A clinical thermometer has a narrow range (35°C–42°C) and a <b>constriction</b> to stop mercury from falling back before reading.</p>`,
    ex: [
      ["Convert 27°C to Kelvin:", "27 + 273 = <b>300 K</b>."],
      ["Temperature at which water is densest:", "<b>4°C</b>."],
      ["Why leave sag in overhead power cables?", "So they don't snap when <b>contracting</b> in cold weather."]
    ],
    activities: [
      { prompt: "Convert 100°C to Kelvin:", answer: "373", hint: "Add 273." },
      { prompt: "At what temperature (°C) does pure water have its maximum density?", answer: "4", hint: "Between 0°C and 10°C." }
    ],
    q: [
      ["easy", "Convert 0°C to Kelvin:", ["0 K", "273 K", "−273 K"], 1, "0 + 273 = 273 K."],
      ["easy", "Which expands MOST for the same temperature rise?", ["Solids", "Liquids", "Gases"], 2, "Gas particles have weakest forces."],
      ["medium", "A bimetallic strip bends on heating because:", ["one metal melts", "the two metals expand at different rates", "air pushes it"], 1, "Different linear expansivities."],
      ["medium", "Water has its maximum density at:", ["0°C", "4°C", "100°C"], 1, "Ice at 0°C floats on 4°C water."],
      ["hard", "Absolute zero (0 K) equals:", ["0°C", "−273°C", "273°C"], 1, "0 K = −273°C."]
    ]
  },
  {
    day: 8,
    topic: "Heat Capacity & Latent Heat",
    intro: "Why does boiling water stay at 100°C even though the stove keeps heating it? That hidden energy is latent heat!",
    teach: [
      "<b>Specific Heat Capacity (c):</b> heat to raise 1 kg by 1 K; <b>Q = mcΔT</b>.",
      "<b>Latent Heat:</b> heat absorbed/released during a <b>change of state</b> at constant temperature; <b>Q = mL</b>.",
      "Water has a very high c (4200 J/kg·K), making it great for car radiators.",
      "<b>Evaporation</b> cools a liquid because the fastest-moving molecules escape."
    ],
    detail: `<h4 class="ui">Boiling vs Evaporation</h4><p><b>Boiling</b> occurs throughout the liquid at a fixed temperature (boiling point). <b>Evaporation</b> occurs only at the surface at any temperature below boiling.</p>`,
    ex: [
      ["Heat to warm 2 kg water by 10°C (c=4200):", "2 × 4200 × 10 = <b>84,000 J</b>."],
      ["Why does sweating cool you down?", "Sweat absorbs <b>latent heat</b> from your skin as it evaporates."],
      ["Temperature during melting of pure ice:", "Stays constant at <b>0°C</b>."]
    ],
    activities: [
      { prompt: "Calculate the heat energy (in J) needed to raise 1 kg of water (c = 4200) by 5°C:", answer: "21000", hint: "Q = m × c × ΔT." },
      { prompt: "During melting, does the temperature of pure ice rise, fall, or stay constant?", answer: "stay constant", hint: "Energy goes into breaking bonds, not raising KE." }
    ],
    q: [
      ["easy", "Formula for heat causing temperature change is:", ["Q = mL", "Q = mcΔT", "Q = mgh"], 1, "Specific heat capacity equation."],
      ["easy", "Evaporation happens at:", ["boiling point only", "any temperature at the surface", "0°C only"], 1, "Surface molecules escape at all temperatures."],
      ["medium", "Heat to melt 2 kg of ice at 0°C (L = 334,000 J/kg):", ["668,000 J", "167,000 J", "334,000 J"], 0, "Q = mL = 2 × 334,000."],
      ["medium", "During boiling, added heat energy is used to:", ["raise temperature", "break intermolecular bonds", "increase mass"], 1, "Latent heat of vaporisation."],
      ["hard", "Which factors speed up evaporation?", ["High humidity and cold", "High temperature, wind, large surface area", "Covering the container"], 1, "More energetic surface molecules escape."]
    ]
  },
  {
    day: 9,
    topic: "Heat Transfer: Conduction, Convection & Radiation",
    intro: "How does heat from the sun cross empty space to reach Earth, and why are cooking pots metal with plastic handles?",
    teach: [
      "<b>Conduction:</b> heat transfer in solids via vibrating particles and free electrons (metals are best).",
      "<b>Convection:</b> heat transfer in fluids (liquids/gases) by rising warm, less-dense fluid.",
      "<b>Radiation:</b> heat transfer via infrared electromagnetic waves (works in a <b>vacuum</b>).",
      "Black, dull surfaces are best <b>absorbers &amp; emitters</b>; shiny silver surfaces are best <b>reflectors</b>."
    ],
    detail: `<h4 class="ui">The Vacuum (Thermos) Flask</h4><p>• <b>Vacuum</b> between walls stops conduction and convection.<br>• <b>Silvered walls</b> reduce radiation.<br>• <b>Plastic stopper</b> reduces conduction and evaporation.</p>`,
    ex: [
      ["How heat reaches Earth from the Sun:", "<b>Radiation</b> (vacuum of space)."],
      ["Why is the freezer at the top of a fridge?", "Cold air sinks by <b>convection</b> to cool the whole fridge."],
      ["Best colour for solar water heater pipes:", "<b>Dull black</b>."]
    ],
    activities: [
      { prompt: "Which mode of heat transfer can travel through a vacuum?", answer: "radiation", hint: "Infrared waves need no medium." },
      { prompt: "Which surface is the best absorber of thermal radiation: shiny white or dull black?", answer: "dull black", hint: "Dark matte surfaces absorb heat best." }
    ],
    q: [
      ["easy", "Metals conduct heat well mainly because of:", ["air pockets", "free (delocalised) electrons", "convection"], 1, "Free electrons carry kinetic energy rapidly."],
      ["easy", "Sea breezes are caused by:", ["conduction", "convection", "radiation"], 1, "Warm air rises over land, cool sea air flows in."],
      ["medium", "A vacuum flask reduces radiation using:", ["a plastic cap", "silvered inner walls", "a thick base"], 1, "Shiny surfaces reflect infrared."],
      ["medium", "Which is the WORST absorber of heat radiation?", ["Dull black", "Shiny silver", "Dark grey"], 1, "Shiny silver reflects radiation."],
      ["hard", "Why does a metal spoon feel colder than a wooden spoon at room temperature?", ["metal is actually colder", "metal conducts heat away from your hand faster", "wood radiates heat"], 1, "Both are at room temperature, but metal is a better conductor."]
    ]
  },
  {
    day: 10,
    topic: "Waves: Properties, Frequency & Speed",
    intro: "Ripples on a pond, sound from a drum, and light from a torch all obey one simple wave equation: v = fλ.",
    teach: [
      "<b>Transverse waves:</b> vibrations ⊥ direction of travel (light, water, EM waves).",
      "<b>Longitudinal waves:</b> vibrations ∥ direction of travel (sound); have compressions and rarefactions.",
      "<b>Wave equation:</b> <b>v = fλ</b> (speed = frequency × wavelength).",
      "<b>Frequency (f)</b> = 1 / Period (T), unit: <b>Hertz (Hz)</b>."
    ],
    detail: `<h4 class="ui">Wave Behaviours</h4><p><b>Reflection</b> (bounces back), <b>Refraction</b> (bends due to speed change), <b>Diffraction</b> (spreads through a gap), <b>Interference</b> (waves overlap).</p>`,
    ex: [
      ["f = 50 Hz, λ = 2 m. Wave speed?", "50 × 2 = <b>100 m/s</b>."],
      ["Period T = 0.02 s. Frequency?", "1 / 0.02 = <b>50 Hz</b>."],
      ["Example of longitudinal wave:", "<b>Sound</b>."]
    ],
    activities: [
      { prompt: "A wave has frequency 10 Hz and wavelength 3 m. Find its speed in m/s:", answer: "30", hint: "v = f × λ." },
      { prompt: "If the period of a wave is 0.5 s, what is its frequency in Hz?", answer: "2", hint: "f = 1 ÷ T." }
    ],
    q: [
      ["easy", "The unit of frequency is the:", ["Metre", "Hertz", "Second"], 1, "1 Hz = 1 cycle per second."],
      ["easy", "Sound is an example of a:", ["transverse wave", "longitudinal wave", "electromagnetic wave"], 1, "Air particles vibrate parallel to wave travel."],
      ["medium", "Speed is 340 m/s and frequency is 170 Hz. Wavelength is:", ["2 m", "0.5 m", "510 m"], 0, "λ = v/f = 340/170 = 2 m."],
      ["medium", "Maximum displacement from rest position is the:", ["wavelength", "amplitude", "frequency"], 1, "Amplitude measures wave height/energy."],
      ["hard", "When a wave enters shallower water, its speed and wavelength:", ["increase", "decrease (frequency stays constant)", "stay the same"], 1, "Frequency never changes on refraction."]
    ]
  },
  {
    day: 11,
    topic: "Light: Reflection & Refraction",
    intro: "Why does a pencil look bent in a glass of water, and how do fibre-optic internet cables trap light?",
    teach: [
      "<b>Law of reflection:</b> angle of incidence (i) = angle of reflection (r).",
      "Plane mirror image: <b>virtual, upright, same size, laterally inverted</b>, same distance behind mirror.",
      "<b>Snell's Law:</b> <b>n = sin i / sin r</b>.",
      "<b>Total Internal Reflection (TIR):</b> happens when light goes from denser to less dense medium at i > <b>critical angle (c)</b>."
    ],
    detail: `<h4 class="ui">Critical Angle Formula</h4><p><b>sin c = 1 / n</b>. TIR is used in <b>optical fibres</b>, periscopes (prisms), and road reflectors.</p>`,
    ex: [
      ["Angle between ray and mirror is 30°. Angle of incidence?", "90° − 30° = <b>60°</b> (measured from normal)."],
      ["Refractive index n = 1.5, sin i = 0.6. sin r?", "0.6 / 1.5 = <b>0.4</b>."],
      ["Speed of light in vacuum:", "<b>3 × 10⁸ m/s</b>."]
    ],
    activities: [
      { prompt: "A ray hits a plane mirror at an angle of incidence of 35°. What is the angle of reflection in degrees?", answer: "35", hint: "i = r." },
      { prompt: "If refractive index n = 2, what is sin c (where c is the critical angle)?", answer: "0.5", hint: "sin c = 1 / n." }
    ],
    q: [
      ["easy", "An image in a plane mirror is always:", ["real and inverted", "virtual and upright", "magnified"], 1, "Plane mirrors form virtual, same-size images."],
      ["easy", "Angles of incidence and reflection are measured from the:", ["mirror surface", "normal", "edge"], 1, "Normal is 90° to the surface."],
      ["medium", "Refraction occurs because light changes ___ in a new medium.", ["frequency", "speed", "colour"], 1, "Speed change bends the ray."],
      ["medium", "Total internal reflection is used in:", ["optical fibres", "plane mirrors", "magnifying glasses"], 0, "Light bounces along glass fibres."],
      ["hard", "If sin c = 0.5 for a glass block, refractive index n is:", ["1.5", "2.0", "0.5"], 1, "n = 1 / sin c = 1 / 0.5 = 2.0."]
    ]
  },
  {
    day: 12,
    topic: "Lenses & Optical Instruments",
    intro: "Cameras, projectors, and magnifying glasses all rely on converging (convex) lenses.",
    teach: [
      "<b>Convex (converging) lens:</b> thicker in the middle; brings parallel rays to a real focus.",
      "<b>Concave (diverging) lens:</b> thinner in the middle; spreads rays out (always virtual, diminished image).",
      "<b>Lens formula:</b> <b>1/f = 1/u + 1/v</b>.",
      "<b>Magnification:</b> m = v/u = image height / object height."
    ],
    detail: `<h4 class="ui">Convex Lens Image Rules</h4><p>• Object beyond 2F -> real, inverted, smaller (camera).<br>• Object at 2F -> real, inverted, same size.<br>• Object between F and 2F -> real, inverted, magnified (projector).<br>• Object inside F -> <b>virtual, upright, magnified</b> (magnifying glass).</p>`,
    ex: [
      ["Object at 2F of convex lens:", "Image at <b>2F</b>, same size, real, inverted."],
      ["Focal length f = 10 cm, u = 20 cm. Find v.", "1/v = 1/10 − 1/20 = 1/20 -> <b>v = 20 cm</b>."],
      ["Lens used as a magnifying glass:", "<b>Convex lens</b> with object inside F."]
    ],
    activities: [
      { prompt: "Which type of lens is thicker in the middle than at the edges? (convex / concave)", answer: "convex", hint: "Converging lens." },
      { prompt: "An object is placed at 20 cm and its real image forms at 40 cm. What is the magnification?", answer: "2", hint: "m = v ÷ u." }
    ],
    q: [
      ["easy", "A diverging lens is also called a:", ["convex lens", "concave lens", "prism"], 1, "Thinner at centre."],
      ["easy", "A magnifying glass uses a convex lens with the object placed:", ["beyond 2F", "inside F", "at infinity"], 1, "Gives an upright magnified virtual image."],
      ["medium", "A camera forms an image that is:", ["real, inverted, diminished", "virtual, upright, magnified", "real, upright, same size"], 0, "Object is beyond 2F."],
      ["medium", "If f = 12 cm and u = 24 cm, image distance v is:", ["12 cm", "24 cm", "36 cm"], 1, "Object at 2F -> image at 2F."],
      ["hard", "Power of a lens of focal length 0.5 m (in Dioptres) is:", ["+0.5 D", "+2 D", "+5 D"], 1, "P = 1 / f(in m) = 1 / 0.5 = +2 D."]
    ]
  },
  {
    day: 13,
    topic: "Sound Waves & Echoes",
    intro: "Clap near a tall cliff and you hear an echo—and ships use that exact trick (sonar) to measure ocean depth!",
    teach: [
      "Sound requires a <b>medium</b> (cannot travel in a vacuum).",
      "Speed in air ≈ <b>330–340 m/s</b>; travels fastest in <b>solids</b>, slowest in gases.",
      "<b>Pitch</b> depends on <b>frequency</b>; <b>Loudness</b> depends on <b>amplitude</b>.",
      "<b>Echo distance:</b> <b>d = (v × t) / 2</b> (because sound goes there and back!)."
    ],
    detail: `<h4 class="ui">Ultrasound &amp; Human Hearing</h4><p>Human hearing range is <b>20 Hz to 20,000 Hz</b>. Frequencies above 20,000 Hz are <b>ultrasound</b> (used in prenatal scans and sonar).</p>`,
    ex: [
      ["Echo heard 2 s later (v = 340 m/s). Cliff distance?", "(340 × 2) / 2 = <b>340 m</b>."],
      ["Higher frequency means higher:", "<b>Pitch</b>."],
      ["Larger amplitude means greater:", "<b>Loudness</b>."]
    ],
    activities: [
      { prompt: "A boy claps and hears an echo 3 s later. If speed of sound is 340 m/s, how far is the wall in metres?", answer: "510", hint: "d = (340 × 3) ÷ 2." },
      { prompt: "What is the upper limit of human hearing in Hz?", answer: "20000", hint: "20 Hz to ___ Hz." }
    ],
    q: [
      ["easy", "Sound CANNOT travel through a:", ["solid", "liquid", "vacuum"], 2, "Needs particles to vibrate."],
      ["easy", "Loudness of sound is determined by:", ["frequency", "amplitude", "wavelength"], 1, "Bigger amplitude = louder sound."],
      ["medium", "Sound travels fastest in:", ["air", "water", "steel"], 2, "Particles are closest in solids."],
      ["medium", "A ship sends sonar and receives an echo in 4 s (v = 1500 m/s). Depth:", ["3000 m", "6000 m", "1500 m"], 0, "(1500 × 4) / 2 = 3000 m."],
      ["hard", "Ultrasound has frequency:", ["below 20 Hz", "above 20,000 Hz", "20–200 Hz"], 1, "Above human hearing limit."]
    ]
  },
  {
    day: 14,
    topic: "Electrostatics & Electric Fields",
    intro: "Rub a plastic pen on your hair and it picks up paper bits—static electricity at work!",
    teach: [
      "<b>Like charges repel; unlike charges attract.</b>",
      "Charging by friction transfers <b>electrons</b> (negative charges), never protons.",
      "An object that <i>gains</i> electrons becomes <b>negatively charged</b>; one that <i>loses</i> electrons becomes <b>positive</b>.",
      "Electric field lines point from <b>positive to negative</b>."
    ],
    detail: `<h4 class="ui">Lightning Conductors</h4><p>A tall copper rod on a roof safely conducts charge between storm clouds and the Earth, protecting buildings from lightning strikes.</p>`,
    ex: [
      ["Polythene rod rubbed with wool gains electrons. Its charge?", "<b>Negative</b>."],
      ["Two positively charged balloons brought together:", "<b>Repel</b> each other."],
      ["Unit of electric charge:", "<b>Coulomb (C)</b>."]
    ],
    activities: [
      { prompt: "Which subatomic particle is transferred when objects are charged by friction?", answer: "electron", hint: "Or 'electrons'." },
      { prompt: "If an object loses electrons, is its net charge positive or negative?", answer: "positive", hint: "Fewer negative charges left." }
    ],
    q: [
      ["easy", "SI unit of electric charge is the:", ["Volt", "Ampere", "Coulomb"], 2, "Measured in Coulombs (C)."],
      ["easy", "Two negative charges will:", ["attract", "repel", "do nothing"], 1, "Like charges repel."],
      ["medium", "When a glass rod is rubbed with silk and becomes positive, it has:", ["gained protons", "lost electrons", "gained neutrons"], 1, "Only electrons move in solids."],
      ["medium", "Electric field lines point:", ["from − to +", "from + to −", "in circles"], 1, "Direction a positive test charge would move."],
      ["hard", "Instrument used to detect electric charge:", ["ammeter", "gold-leaf electroscope", "barometer"], 1, "Leaves diverge when charged."]
    ]
  },
  {
    day: 15,
    topic: "Current, Voltage, Resistance & Ohm's Law",
    intro: "Understanding V = IR is the key to every electric circuit question in WASSCE.",
    teach: [
      "<b>Current (I)</b> = Q / t (unit: Ampere, A; measured with an <b>ammeter in series</b>).",
      "<b>Voltage (V)</b> = W / Q (unit: Volt, V; measured with a <b>voltmeter in parallel</b>).",
      "<b>Ohm's Law:</b> <b>V = IR</b> (at constant temperature, I ∝ V).",
      "Resistance increases with length and temperature, and decreases with thickness (area)."
    ],
    detail: `<h4 class="ui">Ohmic vs Non-Ohmic Conductors</h4><p>A metallic wire at constant temperature obeys Ohm's law (straight-line I–V graph). A filament bulb is non-ohmic because its resistance rises as it gets hotter.</p>`,
    ex: [
      ["12 C passes in 4 s. Current?", "I = 12 / 4 = <b>3 A</b>."],
      ["V = 12 V, R = 4 Ω. Current?", "I = 12 / 4 = <b>3 A</b>."],
      ["How is an ammeter connected?", "In <b>series</b>."]
    ],
    activities: [
      { prompt: "A 6 Ω resistor carries a current of 2 A. Find the voltage across it in Volts:", answer: "12", hint: "V = I × R." },
      { prompt: "If 20 C of charge flows in 4 s, what is the current in Amperes?", answer: "5", hint: "I = Q ÷ t." }
    ],
    q: [
      ["easy", "Unit of electrical resistance is the:", ["Volt", "Ohm", "Watt"], 1, "Symbol Ω (Ohm)."],
      ["easy", "A voltmeter must be connected in:", ["series", "parallel", "diagonal"], 1, "Measures potential difference across a component."],
      ["medium", "If V = 24 V and I = 3 A, resistance is:", ["8 Ω", "72 Ω", "0.125 Ω"], 0, "R = V/I = 24/3 = 8 Ω."],
      ["medium", "Doubling the length of a uniform wire ___ its resistance.", ["halves", "doubles", "quarters"], 1, "R ∝ L."],
      ["hard", "Charge passing when 2 A flows for 3 minutes:", ["6 C", "360 C", "60 C"], 1, "Q = It = 2 × (3×60) = 360 C."]
    ]
  },
  {
    day: 16,
    topic: "Series & Parallel Circuits",
    intro: "Why do house lights stay on when one bulb blows, while old fairy lights all go out together? Parallel vs series!",
    teach: [
      "<b>Series:</b> same current everywhere (I₁ = I₂); voltages add (V = V₁ + V₂); <b>R_total = R₁ + R₂</b>.",
      "<b>Parallel:</b> same voltage across each branch; currents add (I = I₁ + I₂); <b>1/R = 1/R₁ + 1/R₂</b>.",
      "For two parallel resistors: <b>R = (R₁R₂) / (R₁ + R₂)</b>."
    ],
    detail: `<h4 class="ui">Why Homes Use Parallel Circuits</h4><p>1) Every appliance gets full mains voltage (230 V). 2) Each appliance can be switched on/off independently. 3) If one fails, others keep working.</p>`,
    ex: [
      ["3 Ω and 5 Ω in series:", "3 + 5 = <b>8 Ω</b>."],
      ["6 Ω and 3 Ω in parallel:", "(6×3)/(6+3) = 18/9 = <b>2 Ω</b>."],
      ["Two equal 10 Ω resistors in parallel:", "10 / 2 = <b>5 Ω</b>."]
    ],
    activities: [
      { prompt: "Find the total resistance (in Ω) of 4 Ω and 6 Ω connected in series:", answer: "10", hint: "Add them." },
      { prompt: "Find the combined resistance (in Ω) of two 8 Ω resistors connected in parallel:", answer: "4", hint: "(8 × 8) ÷ (8 + 8)." }
    ],
    q: [
      ["easy", "In a series circuit, the ___ is the same at every point.", ["voltage", "current", "resistance"], 1, "Only one path for current."],
      ["easy", "Total resistance of 2 Ω, 3 Ω, and 5 Ω in series:", ["10 Ω", "1 Ω", "30 Ω"], 0, "2 + 3 + 5 = 10 Ω."],
      ["medium", "Combined resistance of 4 Ω and 4 Ω in parallel:", ["8 Ω", "2 Ω", "16 Ω"], 1, "(4×4)/(4+4) = 2 Ω."],
      ["medium", "In parallel, total resistance is always ___ the smallest resistor.", ["greater than", "less than", "equal to"], 1, "More paths reduce overall resistance."],
      ["hard", "A 12 V battery drives two 3 Ω resistors in series. Total current:", ["2 A", "4 A", "6 A"], 0, "R = 6 Ω; I = 12/6 = 2 A."]
    ]
  },
  {
    day: 17,
    topic: "Electrical Energy, Power & Domestic Safety",
    intro: "How do you calculate your electricity bill in kWh, and why does a plug have a fuse and an earth wire?",
    teach: [
      "<b>Power:</b> <b>P = IV = I²R = V²/R</b>.",
      "<b>Energy:</b> E = Pt = IVt (Joules); Electricity bills use <b>kWh</b> (1 kWh = 3.6 × 10⁶ J).",
      "<b>Fuse / Circuit breaker:</b> placed on the <b>live</b> wire; melts/trips if current is too high.",
      "<b>Earth wire:</b> connects metal casing to ground to prevent electric shock."
    ],
    detail: `<h4 class="ui">Choosing the Right Fuse</h4><p>Calculate normal current I = P / V, then pick the fuse rating <b>just above</b> I (standard ratings: 3 A, 5 A, 13 A).</p>`,
    ex: [
      ["2300 W kettle at 230 V. Current?", "2300 / 230 = <b>10 A</b> (use 13 A fuse)."],
      ["2 kW heater used for 3 hours. Energy?", "2 × 3 = <b>6 kWh</b>."],
      ["Which wire is at 230 V?", "<b>Live wire</b>."]
    ],
    activities: [
      { prompt: "A bulb draws 2 A at 12 V. What is its power in Watts?", answer: "24", hint: "P = I × V." },
      { prompt: "A 3 kW oven runs for 4 hours. How many kWh of electrical energy does it use?", answer: "12", hint: "kW × hours." }
    ],
    q: [
      ["easy", "Formula for electrical power is:", ["P = I / V", "P = I × V", "P = V / R"], 1, "P = IV."],
      ["easy", "A fuse must always be connected to the:", ["earth wire", "live wire", "neutral wire"], 1, "Disconnects the high-voltage supply."],
      ["medium", "A 1200 W iron runs on 240 V. Best fuse rating:", ["3 A", "5 A", "13 A"], 2, "I = 1200/240 = 5 A; choose next higher (13 A)."],
      ["medium", "Energy used by a 100 W lamp in 10 seconds:", ["10 J", "1000 J", "100 J"], 1, "E = 100 × 10 = 1000 J."],
      ["hard", "If 1 kWh costs $0.20, cost of running a 2 kW AC for 5 hours:", ["$1.00", "$2.00", "$10.00"], 1, "10 kWh × $0.20 = $2.00."]
    ]
  },
  {
    day: 18,
    topic: "Magnetism & Electromagnetism",
    intro: "A wire carrying electric current acts like a magnet—powering electric bells, relays, and speakers.",
    teach: [
      "<b>Like poles repel; unlike poles attract.</b>",
      "Magnetic materials: <b>Iron, Steel, Nickel, Cobalt</b>.",
      "<b>Soft iron</b> magnetises and demagnetises easily (good for electromagnets); <b>steel</b> keeps magnetism (permanent magnets).",
      "Strengthen an electromagnet by: increasing <b>current</b>, more <b>turns</b>, or adding a <b>soft iron core</b>."
    ],
    detail: `<h4 class="ui">Right-Hand Grip Rule</h4><p>Grip a wire with your right thumb pointing in the direction of conventional current (+ to −); your fingers curl in the direction of the magnetic field.</p>`,
    ex: [
      ["Core material for an electromagnet:", "<b>Soft iron</b>."],
      ["Direction of magnetic field lines:", "From <b>North to South</b> outside a magnet."],
      ["How to demagnetise a magnet:", "Use <b>AC</b> in a coil and slowly withdraw it (or heat/hammer it)."]
    ],
    activities: [
      { prompt: "Which material is better for a temporary electromagnet core: soft iron or steel?", answer: "soft iron", hint: "Loses magnetism as soon as current turns off." },
      { prompt: "Outside a bar magnet, magnetic field lines point from North to ___.", answer: "south", hint: "N -> S." }
    ],
    q: [
      ["easy", "Which metal is NOT magnetic?", ["Iron", "Copper", "Nickel"], 1, "Copper is non-magnetic."],
      ["easy", "Two North poles brought together will:", ["attract", "repel", "spark"], 1, "Like poles repel."],
      ["medium", "Which makes an electromagnet stronger?", ["Fewer turns", "Higher current", "Wooden core"], 1, "More current = stronger magnetic field."],
      ["medium", "Permanent magnets are usually made of:", ["soft iron", "steel", "aluminium"], 1, "Steel retains magnetism."],
      ["hard", "To demagnetise a steel magnet cleanly, place it in a solenoid with:", ["strong DC", "AC and slowly pull it out", "ice water"], 1, "Alternating field scrambles domains."]
    ]
  },
  {
    day: 19,
    topic: "Motor Effect & Electromagnetic Induction",
    intro: "Electric motors turn electricity into motion; generators do the reverse—turning motion into electricity!",
    teach: [
      "<b>Motor effect:</b> current-carrying wire in a magnetic field feels a force (<b>Fleming's Left-Hand Rule</b>).",
      "<b>Split-ring commutator</b> in a DC motor reverses current every half turn to keep rotation in one direction.",
      "<b>Electromagnetic induction:</b> moving a wire across magnetic field lines induces an EMF (<b>Faraday's Law</b>).",
      "<b>Lenz's Law:</b> induced current opposes the change producing it."
    ],
    detail: `<h4 class="ui">Left-Hand vs Right-Hand Rule</h4><p><b>Left</b> = Motor (Electricity -> Motion). <b>Right</b> = Generator (Motion -> Electricity). Thumb = Motion/Force, First finger = Field, Second finger = Current.</p>`,
    ex: [
      ["Part that reverses current in a DC motor:", "<b>Split-ring commutator</b>."],
      ["Increase induced EMF in a generator:", "Move <b>faster</b>, stronger magnet, or <b>more turns</b>."],
      ["Rule for direction of force on a wire:", "<b>Fleming's Left-Hand Rule</b>."]
    ],
    activities: [
      { prompt: "Which Fleming's rule predicts the direction of force in an electric motor? (left-hand / right-hand)", answer: "left-hand", hint: "Motor = Left." },
      { prompt: "What component in a DC motor reverses the current every half rotation?", answer: "commutator", hint: "Split-ring ___." }
    ],
    q: [
      ["easy", "An electric motor converts electrical energy into:", ["heat", "kinetic (mechanical) energy", "sound"], 1, "Produces rotation."],
      ["easy", "Induced EMF increases when you move the magnet:", ["slower", "faster", "not at all"], 1, "Rate of cutting flux increases."],
      ["medium", "Lenz's law is a consequence of conservation of:", ["charge", "energy", "mass"], 1, "Opposing motion requires mechanical work."],
      ["medium", "An AC generator uses ___ instead of a split-ring commutator.", ["slip rings", "magnets", "diodes"], 0, "Slip rings maintain continuous AC output."],
      ["hard", "If a magnet sits stationary inside a coil, induced current is:", ["maximum", "zero", "alternating"], 1, "Flux must be changing to induce EMF."]
    ]
  },
  {
    day: 20,
    topic: "Transformers & Power Transmission",
    intro: "Why are overhead power lines carried at hundreds of thousands of volts before stepping down for your home?",
    teach: [
      "<b>Transformer equation:</b> <b>Vₚ / Vₛ = Nₚ / Nₛ</b>.",
      "<b>Step-up:</b> Nₛ > Nₚ (increases voltage). <b>Step-down:</b> Nₛ < Nₚ (decreases voltage).",
      "Ideal transformer: <b>VₚIₚ = VₛIₛ</b>.",
      "High-voltage transmission lowers current (I = P/V), drastically cutting <b>I²R heat loss</b> in cables."
    ],
    detail: `<h4 class="ui">Why Transformers Need AC</h4><p>Transformers only work with <b>Alternating Current (AC)</b> because a constantly changing magnetic field is needed to induce voltage in the secondary coil. DC produces zero steady output.</p>`,
    ex: [
      ["Nₚ = 100, Nₛ = 500, Vₚ = 20 V. Find Vₛ.", "20 × (500/100) = <b>100 V</b>."],
      ["Why step up voltage for national grid?", "To reduce current and cut <b>I²R power loss</b>."],
      ["Why laminate the iron core?", "To reduce <b>eddy current</b> heat loss."]
    ],
    activities: [
      { prompt: "A transformer has 200 primary turns and 400 secondary turns. If input is 12 V AC, what is output voltage (in V)?", answer: "24", hint: "Doubles the turns -> doubles the voltage." },
      { prompt: "Do transformers work with steady DC? (yes / no)", answer: "no", hint: "Changing magnetic flux is required." }
    ],
    q: [
      ["easy", "A step-up transformer increases:", ["current", "voltage", "frequency"], 1, "Nₛ > Nₚ increases voltage."],
      ["easy", "Transformers operate only on:", ["DC", "AC", "batteries"], 1, "AC creates changing magnetic flux."],
      ["medium", "Primary has 500 turns (240 V), secondary has 50 turns. Output voltage:", ["24 V", "2400 V", "120 V"], 0, "240 × (50/500) = 24 V."],
      ["medium", "High voltage in power lines reduces:", ["cable length", "I²R heat loss", "resistance"], 1, "Lower current slashes I²R loss."],
      ["hard", "100% efficient transformer: Vₚ=240 V, Iₚ=2 A, Vₛ=12 V. Secondary current Iₛ:", ["0.1 A", "40 A", "20 A"], 1, "240×2 = 12×Iₛ -> Iₛ = 40 A."]
    ]
  },
  {
    day: 21,
    topic: "Electronics: Diodes, LDRs & Thermistors",
    intro: "Diodes act like one-way valves for electricity—essential for turning AC into DC for your phone charger.",
    teach: [
      "<b>Diode:</b> allows current in <b>one direction only</b> (forward bias); converts AC to DC (<b>rectification</b>).",
      "<b>LED:</b> Light-Emitting Diode—glows when forward-biased.",
      "<b>LDR (Light-Dependent Resistor):</b> resistance <b>decreases</b> as light intensity increases.",
      "<b>Thermistor (NTC):</b> resistance <b>decreases</b> as temperature increases."
    ],
    detail: `<h4 class="ui">Potential Dividers</h4><p>An LDR or thermistor in series with a fixed resistor forms a sensor circuit (e.g., street lamps turn on automatically when darkness raises LDR resistance and voltage).</p>`,
    ex: [
      ["Process of converting AC to DC:", "<b>Rectification</b>."],
      ["What happens to LDR resistance in bright sunlight?", "It <b>drops</b>."],
      ["Use of a thermistor:", "Digital thermometer / thermostat."]
    ],
    activities: [
      { prompt: "What happens to the resistance of an LDR when light shines on it? (increases / decreases)", answer: "decreases", hint: "More light = more charge carriers = lower resistance." },
      { prompt: "What is the process of converting AC to DC using a diode called?", answer: "rectification", hint: "Starts with 'rect...'." }
    ],
    q: [
      ["easy", "A diode allows current to flow in:", ["both directions", "one direction only", "zero directions"], 1, "Acts as a one-way valve."],
      ["easy", "As temperature rises, an NTC thermistor's resistance:", ["increases", "decreases", "stays constant"], 1, "NTC = Negative Temperature Coefficient."],
      ["medium", "Turning AC into DC is called:", ["amplification", "rectification", "induction"], 1, "Diodes rectify AC."],
      ["medium", "In the dark, an LDR's resistance is:", ["very high", "very low", "zero"], 0, "Dark = high resistance."],
      ["hard", "Logic gate that outputs 1 ONLY when both inputs are 1:", ["OR", "AND", "NOT"], 1, "AND requires A=1 and B=1."]
    ]
  },
  {
    day: 22,
    topic: "Atomic Structure & Radioactivity",
    intro: "Unstable nuclei emit alpha, beta, or gamma radiation—each with very different penetrating power.",
    teach: [
      "<b>Atomic number (Z)</b> = protons; <b>Mass number (A)</b> = protons + neutrons.",
      "<b>Isotopes:</b> same element (same Z), different number of neutrons (different A).",
      "<b>Alpha (α):</b> ⁴₂He nucleus; +2 charge; stopped by <b>paper</b>; strongly ionising.",
      "<b>Beta (β):</b> fast electron; −1 charge; stopped by <b>aluminium</b>. <b>Gamma (γ):</b> EM wave; stopped by thick <b>lead</b>."
    ],
    detail: `<h4 class="ui">Balancing Nuclear Equations</h4><p>In α-decay, A drops by 4 and Z drops by 2. In β-decay, A stays the same and Z increases by 1 (a neutron turns into a proton + electron).</p>`,
    ex: [
      ["Neutrons in ¹⁴₆C:", "14 − 6 = <b>8 neutrons</b>."],
      ["Most ionising radiation:", "<b>Alpha (α)</b>."],
      ["Radiation unaffected by magnetic fields:", "<b>Gamma (γ)</b> (uncharged)."]
    ],
    activities: [
      { prompt: "How many neutrons are in an atom of ²³₁₁Na?", answer: "12", hint: "Mass number − Atomic number (23 − 11)." },
      { prompt: "Which type of nuclear radiation is stopped by a sheet of paper?", answer: "alpha", hint: "Heaviest and most ionising." }
    ],
    q: [
      ["easy", "Isotopes of an element have the same number of:", ["neutrons", "protons", "nucleons"], 1, "Same atomic number Z."],
      ["easy", "Which radiation is an electromagnetic wave?", ["Alpha", "Beta", "Gamma"], 2, "Gamma rays have no mass or charge."],
      ["medium", "Beta particles are stopped by:", ["a sheet of paper", "a few mm of aluminium", "air alone"], 1, "More penetrating than alpha, less than gamma."],
      ["medium", "After α-decay of ²³⁸₉₂U, the new mass number is:", ["234", "238", "236"], 0, "238 − 4 = 234."],
      ["hard", "After β-decay of ¹⁴₆C, the new atomic number is:", ["5", "6", "7"], 2, "6 + 1 = 7 (Nitrogen-14)."]
    ]
  },
  {
    day: 23,
    topic: "Half-Life & Nuclear Energy",
    intro: "Radioactive decay is random, yet we can predict with certainty when half the atoms will have decayed.",
    teach: [
      "<b>Half-life (t₁/₂):</b> time taken for half the radioactive nuclei (or activity) to decay.",
      "After n half-lives, remaining fraction = <b>(½)ⁿ</b>.",
      "<b>Nuclear fission:</b> splitting a heavy nucleus (e.g., U-235) into lighter nuclei + energy.",
      "<b>Nuclear fusion:</b> joining light nuclei (e.g., hydrogen in the Sun) to form helium + huge energy."
    ],
    detail: `<h4 class="ui">Background Radiation</h4><p>Always subtract <b>background count</b> from total detector readings before calculating half-life!</p>`,
    ex: [
      ["Half-life = 4 days. Remaining of 80 g after 12 days?", "12/4 = 3 half-lives: 80 → 40 → 20 → <b>10 g</b>."],
      ["Process powering the Sun:", "<b>Nuclear fusion</b>."],
      ["Process in nuclear power stations:", "<b>Nuclear fission</b>."]
    ],
    activities: [
      { prompt: "A sample of 100 g has a half-life of 5 years. How many grams remain after 15 years?", answer: "12.5", hint: "15 ÷ 5 = 3 half-lives: 100 -> 50 -> 25 -> ___." },
      { prompt: "Which nuclear reaction powers stars like our Sun? (fission / fusion)", answer: "fusion", hint: "Light nuclei fuse together." }
    ],
    q: [
      ["easy", "After 1 half-life, what percentage of a sample remains?", ["25%", "50%", "75%"], 1, "Half decays, half remains."],
      ["easy", "Splitting a heavy uranium nucleus is called:", ["fusion", "fission", "ionisation"], 1, "Fission = splitting."],
      ["medium", "Activity drops from 400 to 50 Bq in 18 hours. Half-life:", ["3 hours", "6 hours", "9 hours"], 1, "400→200→100→50 is 3 half-lives; 18/3 = 6 h."],
      ["medium", "Radioactive decay is:", ["sped up by heating", "random and spontaneous", "stopped by pressure"], 1, "Unaffected by temperature or chemical state."],
      ["hard", "Total count is 110 cpm, background is 10 cpm. After 2 half-lives, total count will be:", ["25 cpm", "35 cpm", "27.5 cpm"], 1, "Sample = 100 -> 25; add back 10 background = 35 cpm."]
    ]
  },
  {
    day: 24,
    topic: "Circular Motion & Gravitation",
    intro: "Why doesn't the Moon fall onto Earth, or a car fly off a roundabout? Centripetal force keeps them turning!",
    teach: [
      "An object in circular motion is <b>accelerating</b> toward the centre because its <b>direction</b> changes.",
      "<b>Centripetal force:</b> F = <b>mv² / r</b> (always acts toward the centre).",
      "<b>Newton's Law of Gravitation:</b> F = <b>Gm₁m₂ / r²</b>.",
      "<b>Weight</b> = mg (varies with g); <b>Mass</b> is constant everywhere."
    ],
    detail: `<h4 class="ui">Geostationary Satellites</h4><p>A geostationary satellite orbits above the equator with a period of <b>24 hours</b>, staying over the same spot on Earth for TV and communications.</p>`,
    ex: [
      ["Direction of centripetal force:", "<b>Toward the centre</b> of the circle."],
      ["If orbital radius r doubles, gravitational force becomes:", "<b>¼</b> of original (inverse square law)."],
      ["Mass 60 kg on Earth (g=10) vs Moon (g=1.6):", "Mass = 60 kg; Weight = 600 N vs 96 N."]
    ],
    activities: [
      { prompt: "A 2 kg mass moves in a circle of radius 2 m at 4 m/s. Find the centripetal force in N:", answer: "16", hint: "F = m × v² ÷ r." },
      { prompt: "What is the orbital period (in hours) of a geostationary satellite?", answer: "24", hint: "Matches Earth's rotation." }
    ],
    q: [
      ["easy", "An object moving in a circle at constant speed has changing:", ["mass", "velocity", "kinetic energy"], 1, "Direction changes continuously."],
      ["easy", "Centripetal force always acts:", ["outward", "toward the centre", "along the tangent"], 1, "Pulls object into circular path."],
      ["medium", "If speed v doubles in circular motion, centripetal force:", ["doubles", "quadruples (×4)", "halves"], 1, "F ∝ v²."],
      ["medium", "On the Moon, an astronaut's ___ stays the same as on Earth.", ["weight", "mass", "gravitational pull"], 1, "Mass is amount of matter."],
      ["hard", "If distance between two planets triples, gravitational force becomes:", ["1/3", "1/9", "1/6"], 1, "F ∝ 1/r² -> 1/3² = 1/9."]
    ]
  },
  {
    day: 25,
    topic: "Elasticity & Hooke's Law",
    intro: "Stretch a spring too far and it won't bounce back! Hooke's Law governs springs up to the elastic limit.",
    teach: [
      "<b>Hooke's Law:</b> Extension (e) is directly proportional to load (F), provided the <b>elastic limit</b> is not exceeded: <b>F = ke</b>.",
      "<b>k</b> is the spring constant (unit: N/m).",
      "<b>Elastic potential energy</b> stored = <b>½Fe = ½ke²</b> (area under F–e graph).",
      "<b>Stress</b> = F / A; <b>Strain</b> = e / L; <b>Young's Modulus</b> = Stress / Strain."
    ],
    detail: `<h4 class="ui">Extension vs Total Length</h4><p>Watch out! If a spring is 10 cm long and stretches to 14 cm under a load, the <b>extension e is 4 cm</b> (0.04 m), NOT 14 cm!</p>`,
    ex: [
      ["Force 10 N stretches spring by 2 cm (0.02 m). k?", "10 / 0.02 = <b>500 N/m</b>."],
      ["Energy stored when F = 20 N, e = 0.1 m:", "½ × 20 × 0.1 = <b>1 J</b>."],
      ["Beyond the elastic limit:", "Spring suffers <b>permanent deformation</b>."]
    ],
    activities: [
      { prompt: "A force of 15 N extends a spring by 0.05 m. Find the spring constant k in N/m:", answer: "300", hint: "k = F ÷ e." },
      { prompt: "A 10 cm spring stretches to 16 cm under a 12 N load. What is the extension in cm?", answer: "6", hint: "New length − original length." }
    ],
    q: [
      ["easy", "In F = ke, 'e' stands for:", ["total length", "extension", "energy"], 1, "Change in length from unstretched state."],
      ["easy", "Unit of spring constant k is:", ["N·m", "N/m", "Pa"], 1, "k = F/e."],
      ["medium", "A spring stretches 3 cm under 6 N. Extension under 10 N (within limit):", ["5 cm", "6 cm", "18 cm"], 0, "2 N per cm -> 10/2 = 5 cm."],
      ["medium", "Energy stored in a stretched spring equals:", ["ke", "½ke²", "F/e"], 1, "Area under F-e triangle."],
      ["hard", "Strain has:", ["unit of N/m²", "no units (dimensionless)", "unit of m"], 1, "Extension (m) ÷ original length (m) cancels units."]
    ]
  },
  {
    day: 26,
    topic: "Projectiles & Falling Bodies",
    intro: "Kick a football at an angle and it follows a curved parabola—horizontal and vertical motions act independently!",
    teach: [
      "<b>Horizontal motion:</b> constant velocity (<b>aₓ = 0</b>, ignoring air resistance); x = (u cos θ) t.",
      "<b>Vertical motion:</b> constant downward acceleration <b>g ≈ 10 m/s²</b>.",
      "At maximum height, vertical velocity <b>vᵧ = 0</b>.",
      "Maximum horizontal range occurs at launch angle <b>45°</b>."
    ],
    detail: `<h4 class="ui">Bullet Dropped vs Bullet Fired Horizontally</h4><p>If one ball is dropped from rest and another is thrown horizontally from the same height at the same time, <b>both hit the ground at the exact same instant</b> because vertical gravity acts equally on both!</p>`,
    ex: [
      ["Time to reach max height for uᵧ = 30 m/s (g=10):", "t = 30 / 10 = <b>3 s</b>."],
      ["Total time of flight:", "2 × 3 = <b>6 s</b>."],
      ["Angle for maximum range on level ground:", "<b>45°</b>."]
    ],
    activities: [
      { prompt: "A ball is thrown straight up at 20 m/s (g = 10 m/s²). How many seconds does it take to reach maximum height?", answer: "2", hint: "t = u ÷ g." },
      { prompt: "At what launch angle (in degrees) does a projectile achieve maximum horizontal range?", answer: "45", hint: "Halfway between 0° and 90°." }
    ],
    q: [
      ["easy", "At the highest point of a projectile's path, vertical velocity is:", ["maximum", "zero", "10 m/s"], 1, "Stops rising before falling."],
      ["easy", "Horizontal acceleration of a projectile (no air resistance) is:", ["10 m/s²", "0", "9.8 m/s²"], 1, "Gravity only acts vertically."],
      ["medium", "Ball thrown upward at 40 m/s (g = 10 m/s²). Total time in air:", ["4 s", "8 s", "2 s"], 1, "4 s up + 4 s down = 8 s."],
      ["medium", "Ball thrown horizontally at 10 m/s from a 20 m cliff (g=10). Time to fall:", ["2 s", "4 s", "1 s"], 0, "20 = ½(10)t² -> t² = 4 -> t = 2 s."],
      ["hard", "In the previous question (t=2 s, uₓ=10 m/s), horizontal distance from cliff:", ["10 m", "20 m", "40 m"], 1, "x = 10 × 2 = 20 m."]
    ]
  },
  {
    day: 27,
    topic: "Electromagnetic Spectrum",
    intro: "Radio waves, X-rays, and visible light are all members of the same family—travelling at 3 × 10⁸ m/s in vacuum.",
    teach: [
      "Order (long λ / low f → short λ / high f): <b>Radio → Microwave → Infrared → Visible → UV → X-ray → Gamma</b>.",
      "All travel at <b>c = 3 × 10⁸ m/s</b> in a vacuum.",
      "<b>Gamma &amp; X-rays:</b> highest frequency, highest energy, ionising.",
      "Uses: Microwaves (satellites/cooking), IR (remotes/night vision), UV (sterilising), X-rays (bone imaging)."
    ],
    detail: `<h4 class="ui">Memory Trick (RMIVUXG)</h4><p><b>R</b>ed <b>M</b>onkeys <b>I</b>n <b>V</b>ests <b>U</b>se <b>X</b>-ray <b>G</b>oggles: Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma.</p>`,
    ex: [
      ["Longest wavelength EM wave:", "<b>Radio waves</b>."],
      ["Highest frequency EM wave:", "<b>Gamma rays</b>."],
      ["Wave used in TV remote controls:", "<b>Infrared</b>."]
    ],
    activities: [
      { prompt: "Which electromagnetic wave has the longest wavelength?", answer: "radio", hint: "Used for broadcasting." },
      { prompt: "Which EM wave is used in hospitals to photograph broken bones?", answer: "x-ray", hint: "Or 'X-rays'." }
    ],
    q: [
      ["easy", "All electromagnetic waves in a vacuum have the same:", ["wavelength", "speed", "frequency"], 1, "Speed c = 3 × 10⁸ m/s."],
      ["easy", "Which EM wave has the highest frequency?", ["Radio", "Infrared", "Gamma"], 2, "Gamma has shortest λ, highest f."],
      ["medium", "TV remote controls use:", ["ultraviolet", "infrared", "microwaves"], 1, "IR pulses transmit signals."],
      ["medium", "Excess exposure to UV light can cause:", ["hearing loss", "skin cancer / sunburn", "broken bones"], 1, "UV is ionising."],
      ["hard", "A radio station broadcasts at 100 MHz (10⁸ Hz). Wavelength (c = 3×10⁸ m/s):", ["3 m", "30 m", "0.3 m"], 0, "λ = c/f = 3×10⁸ / 10⁸ = 3 m."]
    ]
  },
  {
    day: 28,
    topic: "Measuring Instruments: Vernier Calipers & Micrometer",
    intro: "In WASSCE Physics Practical, reading a vernier caliper or micrometer screw gauge accurately earns easy marks!",
    teach: [
      "<b>Metre rule:</b> precision 1 mm (0.1 cm).",
      "<b>Vernier caliper:</b> precision <b>0.01 cm (0.1 mm)</b>; measures internal/external diameters.",
      "<b>Micrometer screw gauge:</b> precision <b>0.01 mm</b>; measures wire thickness/paper.",
      "Always check for <b>zero error</b> and avoid <b>parallax error</b> (read perpendicular to scale)."
    ],
    detail: `<h4 class="ui">How to Read a Micrometer</h4><p>Total = <b>Main scale reading (mm) + (Thimble division × 0.01 mm)</b>. Example: Main = 3.5 mm, Thimble = 24 -> 3.5 + 0.24 = <b>3.74 mm</b>.</p>`,
    ex: [
      ["Best tool for diameter of a thin copper wire:", "<b>Micrometer screw gauge</b>."],
      ["Vernier main = 2.3 cm, vernier mark 6 aligns:", "2.3 + 0.06 = <b>2.36 cm</b>."],
      ["Error from viewing scale at an angle:", "<b>Parallax error</b>."]
    ],
    activities: [
      { prompt: "What is the precision (least count) of a micrometer screw gauge in mm?", answer: "0.01", hint: "One hundredth of a millimetre." },
      { prompt: "Which instrument measures the internal diameter of a test tube? (vernier caliper / metre rule)", answer: "vernier caliper", hint: "Has inside jaws." }
    ],
    q: [
      ["easy", "Precision of a standard metre rule is:", ["0.01 mm", "1 mm (0.1 cm)", "1 m"], 1, "Smallest division is 1 mm."],
      ["easy", "To measure the thickness of a coin accurately, use a:", ["tape measure", "micrometer screw gauge", "spring balance"], 1, "Reads to 0.01 mm."],
      ["medium", "Reading a scale from an angle causes:", ["zero error", "parallax error", "random error"], 1, "Keep eye perpendicular to scale."],
      ["medium", "Micrometer main scale = 4.5 mm, thimble = 18. Reading:", ["4.68 mm", "4.18 mm", "6.30 mm"], 0, "4.5 + 0.18 = 4.68 mm."],
      ["hard", "If a micrometer reads +0.03 mm when closed, you must ___ 0.03 mm from readings.", ["add", "subtract", "multiply by"], 1, "Positive zero error is subtracted."]
    ]
  },
  {
    day: 29,
    topic: "Gas Laws: Boyle's, Charles' & Pressure Law",
    intro: "Why does a bicycle tyre feel harder after pumping, and why do balloons expand in the sun?",
    teach: [
      "<b>Boyle's Law</b> (constant T): <b>P₁V₁ = P₂V₂</b> (P ∝ 1/V).",
      "<b>Charles' Law</b> (constant P): <b>V₁ / T₁ = V₂ / T₂</b> (T in <b>Kelvin</b>!).",
      "<b>Pressure Law</b> (constant V): <b>P₁ / T₁ = P₂ / T₂</b>.",
      "<b>General Gas Law:</b> <b>(P₁V₁)/T₁ = (P₂V₂)/T₂</b>."
    ],
    detail: `<h4 class="ui">Always Use Kelvin!</h4><p>In Charles' Law and Pressure Law, temperature MUST be in <b>Kelvin (K = °C + 273)</b>—never °C! Kinetic theory explains pressure as gas molecules colliding with container walls.</p>`,
    ex: [
      ["Boyle's Law: P₁=100 kPa, V₁=4 L. Find V₂ at P₂=200 kPa.", "100×4 / 200 = <b>2 L</b>."],
      ["Convert 27°C to Kelvin for gas laws:", "<b>300 K</b>."],
      ["Why does heating a sealed tin raise pressure?", "Molecules move faster and hit walls <b>more often and harder</b>."]
    ],
    activities: [
      { prompt: "A gas at 100 kPa occupies 6 L. If compressed to 3 L at constant temperature, what is the new pressure in kPa?", answer: "200", hint: "P₁V₁ = P₂V₂." },
      { prompt: "In gas law calculations, temperature must always be converted to what unit?", answer: "kelvin", hint: "°C + 273." }
    ],
    q: [
      ["easy", "Boyle's law relates pressure and volume at constant:", ["mass only", "temperature", "density"], 1, "P₁V₁ = P₂V₂ at constant T."],
      ["easy", "If volume is halved at constant temperature, pressure:", ["halves", "doubles", "stays same"], 1, "Inversely proportional."],
      ["medium", "Gas volume is 2 L at 300 K. Volume at 600 K (constant P):", ["1 L", "4 L", "6 L"], 1, "V ∝ T -> doubles to 4 L."],
      ["medium", "Gas pressure rises on heating at constant volume because molecules:", ["expand in size", "hit walls harder and more frequently", "multiply"], 1, "Higher kinetic energy."],
      ["hard", "A gas at 27°C (300 K) has pressure 150 kPa. Pressure at 127°C (400 K):", ["200 kPa", "300 kPa", "112.5 kPa"], 0, "150 × (400/300) = 200 kPa."]
    ]
  },
  {
    day: 30,
    topic: "WASSCE Physics Final Review",
    intro: "Day 30! Let's lock in the core formulas, SI units, and practical tips for exam success.",
    teach: [
      "Always write the formula first, substitute with SI units, and include the unit on your final answer.",
      "Convert cm to m, g to kg, minutes to seconds, and °C to Kelvin before plugging into formulas.",
      "In graphs, plot points neatly, draw a best-fit line, and use a large triangle for gradient.",
      "Check vector directions and signs carefully."
    ],
    detail: `<h4 class="ui">Top 8 Must-Know Equations</h4><p>1) v = u + at; s = ut + ½at²; v² = u² + 2as<br>2) F = ma; p = mv<br>3) W = Fd; KE = ½mv²; PE = mgh<br>4) Q = mcΔT; Q = mL<br>5) v = fλ<br>6) V = IR; P = IV<br>7) Vₚ/Vₛ = Nₚ/Nₛ<br>8) P₁V₁/T₁ = P₂V₂/T₂</p>`,
    ex: [
      ["SI unit of Power:", "<b>Watt (W)</b>."],
      ["SI unit of Energy:", "<b>Joule (J)</b>."],
      ["Speed of light in vacuum:", "<b>3 × 10⁸ m/s</b>."]
    ],
    activities: [
      { prompt: "Quick check: What is the SI unit of Force?", answer: "newton", hint: "Symbol N." },
      { prompt: "Quick check: A 10 V battery across a 5 Ω resistor produces what current in A?", answer: "2", hint: "I = V ÷ R." }
    ],
    q: [
      ["easy", "SI unit of electrical current is:", ["Volt", "Ampere", "Ohm"], 1, "Measured in Amperes (A)."],
      ["easy", "Which is a scalar quantity?", ["Weight", "Mass", "Momentum"], 1, "Mass has no direction."],
      ["medium", "A 4 kg object moving at 5 m/s has kinetic energy:", ["20 J", "50 J", "100 J"], 1, "½ × 4 × 25 = 50 J."],
      ["medium", "Wave speed 300 m/s, wavelength 1.5 m. Frequency:", ["200 Hz", "450 Hz", "150 Hz"], 0, "f = 300 / 1.5 = 200 Hz."],
      ["hard", "Two 6 Ω resistors in parallel with a 12 V battery draw total current:", ["1 A", "4 A", "2 A"], 1, "R_total = 3 Ω; I = 12/3 = 4 A."]
    ]
  }
];
