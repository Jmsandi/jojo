window.LESSONS = window.LESSONS || {};
window.LESSONS.english = [
  {
    day: 1,
    topic: "Concord: Subject-Verb Agreement",
    intro: "Which is correct: 'The team is winning' or 'The team are winning'? Examiners love this question, and today you will master it.",
    teach: [
      "<b>Concord</b> means grammatical agreement. A singular subject takes a singular verb; a plural subject takes a plural verb.",
      "Words between the subject and the verb (like 'of the boys', 'together with') do not change the verb.",
      "Collective nouns (team, committee, class) take a singular verb when acting as one unit.",
      "Indefinite pronouns like <i>everybody, each, neither, nobody</i> are always singular.",
      "With <i>either...or</i> and <i>neither...nor</i>, the verb agrees with the noun nearest to it."
    ],
    detail: `<h4 class="ui">Step 1: Find the true subject</h4><p>Every sentence has a <b>subject</b> (who or what does the action) and a <b>verb</b>. In <i>The box of books is heavy</i>, the subject is <b>box</b>, not <i>books</i>. Cross out prepositional phrases like 'of books' to see the real subject clearly.</p><h4 class="ui">Step 2: Intervening phrases</h4><p>Phrases such as <i>together with, as well as, along with, in addition to</i> do not make a singular subject plural. Example: <i>The principal, together with the teachers, is attending.</i></p><h4 class="ui">Step 3: Tricky singulars &amp; proximity rule</h4><p><b>Always singular:</b> each, every, everyone, everybody, someone, nobody, anyone, neither, either. <b>Proximity rule:</b> in <i>Neither the teacher nor the students were present</i>, 'were' matches 'students' because it is closest to the verb.</p>`,
    ex: [
      ["The list of names ___ long. (is/are)", "Subject = 'list' (singular). Answer: <b>is</b>."],
      ["Neither the teacher nor the students ___ present. (was/were)", "Nearest noun = 'students' (plural). Answer: <b>were</b>."],
      ["Each of the girls ___ a prize. (has/have)", "'Each' is singular. Answer: <b>has</b>."]
    ],
    activities: [
      { prompt: "Correction: Find the right verb for 'Everybody in the class ___ finished their work.' (has/have)", answer: "has", hint: "'Everybody' is always singular." },
      { prompt: "Fill the gap: 'The captain, along with his players, ___ arrived.' (has/have)", answer: "has", hint: "Ignore 'along with his players'; the subject is 'captain'." }
    ],
    q: [
      ["easy", "Choose the correct sentence.", ["The boys is playing.", "The boys are playing.", "The boys am playing."], 1, "'Boys' is plural, so we use 'are'."],
      ["easy", "My sister ___ in Freetown.", ["live", "lives", "living"], 1, "'Sister' is singular, so the verb takes -s."],
      ["medium", "The committee ___ reached a decision.", ["have", "has", "are"], 1, "The committee acts as one unit, so use singular 'has'."],
      ["medium", "Neither the driver nor the passengers ___ hurt.", ["was", "were", "is"], 1, "The nearest noun 'passengers' is plural."],
      ["hard", "The principal, together with the teachers, ___ attending.", ["are", "were", "is"], 2, "'Together with' does not make the subject plural; 'principal' is singular."]
    ]
  },
  {
    day: 2,
    topic: "Tenses: Present, Past and Future",
    intro: "Mixing up 'I have seen him yesterday' and 'I saw him yesterday' costs easy marks in WASSCE essays and Lexis & Structure.",
    teach: [
      "<b>Simple Present</b> expresses habits, general truths, and permanent states (e.g., <i>Water boils at 100°C</i>).",
      "<b>Simple Past</b> is used for completed actions at a specific past time (e.g., <i>yesterday, last week, in 2020</i>).",
      "<b>Present Perfect</b> (has/have + past participle) connects a past action to the present without a specific past time.",
      "<b>Past Perfect</b> (had + past participle) shows the earlier of two past actions."
    ],
    detail: `<h4 class="ui">Simple Past vs Present Perfect</h4><p>Never use a specific past time marker (yesterday, ago, last year) with the present perfect. Say <i>I saw him yesterday</i>, NOT <i>I have seen him yesterday</i>. Use present perfect when the time is unspecified or still continuing: <i>I have lived here for five years.</i></p><h4 class="ui">Past Perfect for two past events</h4><p>When two actions happened in the past, the earlier one takes <b>had + past participle</b> and the later one takes simple past: <i>When we arrived, the train had already left.</i></p><h4 class="ui">Continuous tenses</h4><p>Use <i>is/are + -ing</i> for actions happening right now, and <i>was/were + -ing</i> for an ongoing past action interrupted by another event.</p>`,
    ex: [
      ["By the time I reached the hall, the exam ___ (start).", "Earlier past action = <b>had started</b>."],
      ["She ___ to school every morning. (walk/walks)", "Habitual action = <b>walks</b>."],
      ["I ___ my keys; I cannot open the door now. (lost/have lost)", "Past action with present result = <b>have lost</b>."]
    ],
    activities: [
      { prompt: "Complete: 'Yesterday, we ___ a lion at the zoo.' (see / saw / have seen)", answer: "saw", hint: "'Yesterday' is a specific past time, so use simple past." },
      { prompt: "Complete: 'Before the bell rang, the students ___ finished writing.' (have / had)", answer: "had", hint: "This action happened before another past action ('rang')." }
    ],
    q: [
      ["easy", "The sun ___ in the east.", ["rise", "rises", "rose"], 1, "General truths use the simple present tense."],
      ["easy", "They ___ the match last Saturday.", ["win", "won", "have won"], 1, "'Last Saturday' requires simple past."],
      ["medium", "She ___ in Accra since 2019.", ["lives", "has lived", "lived"], 1, "'Since 2019' shows an action continuing to the present."],
      ["medium", "When the teacher entered, the pupils ___ noise.", ["were making", "are making", "make"], 0, "Ongoing past action interrupted by 'entered'."],
      ["hard", "Hardly ___ the house when it began to rain.", ["I had left", "had I left", "have I left"], 1, "Negative adverbs like 'Hardly' at the start invert subject and auxiliary: 'had I left'."]
    ]
  },
  {
    day: 3,
    topic: "Parts of Speech & Word Classes",
    intro: "A single word like 'fast' or 'water' can be a noun, verb, adjective, or adverb depending on how it is used in a sentence.",
    teach: [
      "<b>Nouns</b> name people, places, things, or ideas; <b>Pronouns</b> replace nouns.",
      "<b>Adjectives</b> describe nouns/pronouns; <b>Adverbs</b> modify verbs, adjectives, or other adverbs.",
      "<b>Prepositions</b> show relationships of time, place, or direction (in, on, under, beside).",
      "<b>Conjunctions</b> join words, phrases, or clauses (and, but, although, because)."
    ],
    detail: `<h4 class="ui">Context decides word class</h4><p>In <i>He runs fast</i>, <b>fast</b> is an adverb modifying 'runs'. In <i>He is a fast runner</i>, <b>fast</b> is an adjective describing 'runner'. In <i>Muslims keep a fast</i>, <b>fast</b> is a noun.</p><h4 class="ui">Adjective vs Adverb</h4><p>After linking verbs (seem, look, feel, taste, become), use an <b>adjective</b>, not an adverb: <i>The soup tastes good</i> (not <i>well</i>). Most adverbs of manner end in -ly (quickly, carefully), but exceptions include fast, hard, well, and late.</p>`,
    ex: [
      ["Identify the part of speech of 'beautifully' in 'She sang beautifully'.", "It modifies the verb 'sang', so it is an <b>adverb</b>."],
      ["In 'The flower smells sweet', what is 'sweet'?", "After linking verb 'smells', it describes 'flower' -> <b>adjective</b>."],
      ["In 'Water the plants', what is 'Water'?", "It expresses an action -> <b>verb</b>."]
    ],
    activities: [
      { prompt: "What part of speech is 'under' in 'The cat is under the table'?", answer: "preposition", hint: "It shows the position relationship between 'cat' and 'table'." },
      { prompt: "Choose the right word: 'The patient feels ___ today.' (good / well / badly)", answer: "good", hint: "'Feels' is a linking verb, so use an adjective (or 'well' for health, here 'good' fits best)." }
    ],
    q: [
      ["easy", "Which word is an adjective in 'The tall boy ran away'?", ["boy", "tall", "away"], 1, "'Tall' describes the noun 'boy'."],
      ["easy", "In 'Ouch! That hurt', 'Ouch!' is an:", ["adverb", "interjection", "conjunction"], 1, "Interjections express sudden emotion."],
      ["medium", "In 'He worked hard to pass', 'hard' is an:", ["adjective", "adverb", "noun"], 1, "'Hard' modifies the verb 'worked'."],
      ["medium", "The mangoes taste ___.", ["sweetly", "sweet", "sweetness"], 1, "Linking verb 'taste' takes an adjective."],
      ["hard", "In 'I will wait until you return', 'until' functions as a:", ["preposition", "conjunction", "pronoun"], 1, "It joins two clauses ('I will wait' and 'you return'), so it is a conjunction."]
    ]
  },
  {
    day: 4,
    topic: "Active and Passive Voice",
    intro: "In formal reports and science writing, you often focus on what was done rather than who did it. That is the passive voice.",
    teach: [
      "<b>Active voice</b>: Subject performs the action (<i>Kofi wrote the letter</i>).",
      "<b>Passive voice</b>: Subject receives the action (<i>The letter was written by Kofi</i>).",
      "Passive structure = <b>appropriate form of 'be' + past participle</b>.",
      "The tense of the original active sentence must be preserved in the verb 'be'."
    ],
    detail: `<h4 class="ui">How to convert Active to Passive</h4><p>1) Move the object to the subject position. 2) Insert the verb <b>to be</b> in the same tense as the active verb. 3) Change the main verb to its <b>past participle</b>. 4) Optionally add <i>by + original subject</i>.</p><h4 class="ui">Tense conversion guide</h4><p>Simple Present: <i>writes</i> -> <i>is/are written</i>. Simple Past: <i>wrote</i> -> <i>was/were written</i>. Present Continuous: <i>is writing</i> -> <i>is being written</i>. Present Perfect: <i>has written</i> -> <i>has been written</i>. Modal: <i>must write</i> -> <i>must be written</i>.</p>`,
    ex: [
      ["Active: 'The chef cooks the meal.' -> Passive:", "<b>The meal is cooked by the chef.</b>"],
      ["Active: 'They are repairing the road.' -> Passive:", "<b>The road is being repaired.</b>"],
      ["Active: 'Someone stole my bag.' -> Passive:", "<b>My bag was stolen.</b>"]
    ],
    activities: [
      { prompt: "Complete the passive: 'The letter ___ posted yesterday.' (was / is / were)", answer: "was", hint: "'Yesterday' is past tense and 'letter' is singular." },
      { prompt: "Complete: 'The bridge is ___ built by engineers.' (been / being / be)", answer: "being", hint: "Continuous passive uses 'is/are + being + past participle'." }
    ],
    q: [
      ["easy", "Passive of 'Ada kicked the ball' is:", ["The ball is kicked by Ada.", "The ball was kicked by Ada.", "The ball kicks Ada."], 1, "Simple past 'kicked' becomes 'was kicked'."],
      ["easy", "Which sentence is in the passive voice?", ["The dog chased the cat.", "The window was broken.", "She is reading a book."], 1, "'Was broken' is 'be + past participle'."],
      ["medium", "Passive of 'The students have completed the project':", ["The project has been completed by the students.", "The project had been completed.", "The project is completed."], 0, "Present perfect 'have completed' -> 'has been completed'."],
      ["medium", "Passive of 'You must obey the rules':", ["The rules must obeyed.", "The rules must be obeyed.", "The rules are obeying."], 1, "Modal + be + past participle."],
      ["hard", "Passive of 'Who wrote this poem?':", ["By whom was this poem written?", "Who was written this poem?", "By who is this poem written?"], 0, "'Who' as subject becomes 'By whom' in formal passive."]
    ]
  },
  {
    day: 5,
    topic: "Direct and Indirect (Reported) Speech",
    intro: "Reporting what someone else said requires careful shifts in tense, pronouns, and time expressions.",
    teach: [
      "<b>Direct speech</b> quotes exact words inside quotation marks.",
      "<b>Indirect speech</b> reports the meaning without quotation marks, usually introduced by 'that'.",
      "When the reporting verb is in the past ('said', 'told'), tenses backshift (present -> past, past -> past perfect).",
      "Time/place words shift: <i>now -> then, today -> that day, tomorrow -> the next day, here -> there</i>."
    ],
    detail: `<h4 class="ui">Tense Backshift Rules</h4><p>Simple present -> simple past (<i>am -> was</i>). Present continuous -> past continuous. Simple past -> past perfect (<i>went -> had gone</i>). <i>Will -> would, can -> could, may -> might</i>. <b>Exception:</b> Do not backshift universal truths (<i>The teacher said that the earth orbits the sun</i>).</p><h4 class="ui">Reporting questions &amp; commands</h4><p>Yes/No questions use <b>if/whether</b> and normal statement word order (not question order): <i>He asked if I was ready</i>. Commands use <b>told/ordered + object + to-infinitive</b>: <i>She told us to sit down.</i></p>`,
    ex: [
      ["'I am tired,' said Musa. ->", "<b>Musa said that he was tired.</b>"],
      ["'Where do you live?' she asked me. ->", "<b>She asked me where I lived.</b>"],
      ["'Open the door,' the teacher told Ben. ->", "<b>The teacher told Ben to open the door.</b>"]
    ],
    activities: [
      { prompt: "Change to reported speech: He said, 'I will travel tomorrow.' -> He said he ___ travel the next day.", answer: "would", hint: "'Will' backshifts to 'would'." },
      { prompt: "Complete: She asked me ___ I had seen her pen. (that / if / did)", answer: "if", hint: "Yes/No reported questions use 'if' or 'whether'." }
    ],
    q: [
      ["easy", "Direct: 'I like mangoes,' said Ama. Reported:", ["Ama said that she likes mangoes.", "Ama said that she liked mangoes.", "Ama says she liked mangoes."], 1, "Present 'like' backshifts to past 'liked'."],
      ["easy", "'Tomorrow' in direct speech usually becomes ___ in reported speech.", ["yesterday", "the next day", "today"], 1, "Future time shifts forward to 'the next day' or 'the following day'."],
      ["medium", "'Don't touch the wire,' he warned us.", ["He warned us not to touch the wire.", "He warned us to not touch.", "He warned us don't touch."], 0, "Negative commands use 'not to + verb'."],
      ["medium", "She asked, 'Are you coming?' ->", ["She asked was I coming.", "She asked if I was coming.", "She asked that I was coming."], 1, "Use 'if' and statement word order ('I was')."],
      ["hard", "The teacher said, 'Water freezes at 0°C.' ->", ["The teacher said that water freezes at 0°C.", "The teacher said water had frozen at 0°C.", "The teacher said water would freeze."], 0, "Scientific/universal truths stay in the present tense."]
    ]
  },
  {
    day: 6,
    topic: "Prepositions and Phrasal Verbs",
    intro: "Why do we say 'good at maths' but 'interested in science'? Prepositions are small words that carry huge weight in WASSCE.",
    teach: [
      "Common collocations: <i>afraid of, proud of, good at, interested in, depend on, suffer from, congratulate on</i>.",
      "Time prepositions: <b>at</b> (exact time: at 6 pm), <b>on</b> (days/dates: on Monday), <b>in</b> (months/years/seasons: in July).",
      "<b>Phrasal verbs</b> combine a verb + preposition/adverb to create a new meaning (e.g., <i>give up</i> = stop trying)."
    ],
    detail: `<h4 class="ui">High-frequency WASSCE collocations</h4><p>Memorise these pairs: <i>accuse of, insist on, abstain from, comply with, proficient in, similar to, different from, prefer A to B</i> (never 'prefer A than B').</p><h4 class="ui">Key Phrasal Verbs</h4><p><b>Put off</b> = postpone. <b>Put out</b> = extinguish (a fire). <b>Call off</b> = cancel. <b>Look up to</b> = respect. <b>Look down on</b> = despise. <b>Run into</b> = meet by chance. <b>Turn down</b> = reject.</p>`,
    ex: [
      ["I prefer tea ___ coffee.", "Always <b>to</b> (prefer X to Y)."],
      ["The match was called ___ due to rain.", "<b>off</b> (cancelled)."],
      ["She was congratulated ___ her success.", "<b>on</b> (congratulate someone on something)."]
    ],
    activities: [
      { prompt: "Fill in: 'We must abstain ___ smoking.' (of / from / with)", answer: "from", hint: "The verb 'abstain' always pairs with 'from'." },
      { prompt: "What phrasal verb means 'postpone'? 'Put ___'", answer: "off", hint: "To delay an event to a later time is to put it ___." }
    ],
    q: [
      ["easy", "The meeting will be held ___ Monday.", ["in", "on", "at"], 1, "Days of the week take 'on'."],
      ["easy", "She is very good ___ mathematics.", ["in", "at", "on"], 1, "'Good at' is the standard collocation for skills."],
      ["medium", "He was accused ___ stealing the phone.", ["for", "of", "with"], 1, "'Accused of' is the correct preposition."],
      ["medium", "The firemen quickly put ___ the blaze.", ["off", "out", "away"], 1, "'Put out' means to extinguish a fire."],
      ["hard", "You must comply ___ the school regulations.", ["to", "with", "for"], 1, "'Comply' always takes 'with'."]
    ]
  },
  {
    day: 7,
    topic: "Clauses: Noun, Adjective and Adverbial",
    intro: "Understanding clauses helps you write complex sentences and answer grammatical-name-and-function questions in WASSCE Comprehension.",
    teach: [
      "A <b>clause</b> is a group of words containing a subject and a finite verb.",
      "<b>Main (independent) clause</b> can stand alone; <b>Subordinate (dependent) clause</b> cannot stand alone.",
      "<b>Noun clause</b> acts as subject or object (often starts with <i>that, what, whether</i>).",
      "<b>Adjective (relative) clause</b> modifies a noun (starts with <i>who, which, that, whose</i>)."
    ],
    detail: `<h4 class="ui">How to identify clause types in WASSCE</h4><p>Ask what job the underlined clause does in the sentence:</p><p>1) <b>Noun clause:</b> Replace it with 'it' or 'something'. If it fits as subject or object, it is a noun clause: <i><u>What he said</u> surprised us</i> (Subject of the verb 'surprised').</p><p>2) <b>Adjectival clause:</b> Sits right after a noun and describes it: <i>The boy <u>who won the prize</u> is my friend</i> (Qualifies the noun 'boy').</p><p>3) <b>Adverbial clause:</b> Answers when, where, why, how, or under what condition: <i>We left <u>when the rain stopped</u></i> (Modifies the verb 'left').</p>`,
    ex: [
      ["'The book <u>that I bought</u> is interesting.'", "Adjectival clause qualifying 'book'."],
      ["'<u>Because he was ill</u>, he stayed home.'", "Adverbial clause of reason modifying 'stayed'."],
      ["'I know <u>where she lives</u>.'", "Noun clause, object of the verb 'know'."]
    ],
    activities: [
      { prompt: "In 'The girl who sang is my sister', what noun does 'who sang' qualify?", answer: "girl", hint: "Look at the noun immediately before 'who'." },
      { prompt: "What type of clause answers 'when', 'where', or 'why'?", answer: "adverbial", hint: "It modifies a verb just like an adverb." }
    ],
    q: [
      ["easy", "A clause must always contain a subject and a:", ["preposition", "finite verb", "adjective"], 1, "A finite verb is essential to form a clause."],
      ["easy", "In 'I ran because I was late', 'because I was late' is an:", ["adverbial clause", "noun clause", "adjectival clause"], 0, "It gives the reason for 'ran'."],
      ["medium", "In 'The car which hit the tree sped off', 'which hit the tree' qualifies:", ["tree", "car", "sped"], 1, "It describes 'the car'."],
      ["medium", "In 'What you did is wrong', 'What you did' functions as:", ["object of 'is'", "subject of 'is'", "adverbial"], 1, "It comes before the verb 'is' as the subject."],
      ["hard", "Which relative pronoun shows possession?", ["whom", "whose", "which"], 1, "'Whose' indicates ownership (e.g., 'the boy whose bag was lost')."]
    ]
  },
  {
    day: 8,
    topic: "Conditional Sentences (If-Clauses)",
    intro: "If I study hard, I will pass. If I had studied, I would have passed. Knowing the 3 conditionals prevents tense errors.",
    teach: [
      "<b>Type 1 (Real/Likely):</b> If + Simple Present, <i>will</i> + base verb.",
      "<b>Type 2 (Unreal/Imaginary present):</b> If + Simple Past (or 'were'), <i>would</i> + base verb.",
      "<b>Type 3 (Unreal past/Regret):</b> If + Past Perfect (had + p.p.), <i>would have</i> + p.p.",
      "<b>Zero Conditional (Facts):</b> If + Simple Present, Simple Present."
    ],
    detail: `<h4 class="ui">Matching the two halves</h4><p>WASSCE loves testing the pairing of 'if' clauses with main clauses. Never put <i>will</i> or <i>would</i> inside the 'if' clause itself in standard conditionals.</p><p><b>Type 2 subjunctive:</b> Use <i>were</i> for all persons in formal imaginary situations: <i>If I were the president, I would build more schools.</i></p><p><b>Type 3:</b> Used when it is too late to change the past: <i>If he had left earlier, he would not have missed the bus.</i></p>`,
    ex: [
      ["If it rains, we ___ stay indoors.", "Type 1 -> <b>will</b>."],
      ["If I ___ you, I would apologise.", "Type 2 -> <b>were</b>."],
      ["If she had worked harder, she ___ passed.", "Type 3 -> <b>would have</b>."]
    ],
    activities: [
      { prompt: "Complete Type 2: 'If he knew the answer, he ___ tell us.' (will / would)", answer: "would", hint: "'Knew' is simple past, so pair it with 'would'." },
      { prompt: "Complete Type 3: 'If they had invited me, I would ___ attended.' (have / had)", answer: "have", hint: "Type 3 main clause uses 'would have + past participle'." }
    ],
    q: [
      ["easy", "If you heat ice, it ___.", ["melts", "would melt", "melted"], 0, "Zero conditional for scientific facts uses simple present."],
      ["easy", "If she studies well, she ___ pass the exam.", ["would", "will", "had"], 1, "Type 1 conditional pairs present with 'will'."],
      ["medium", "If I ___ rich, I would travel the world.", ["am", "were", "will be"], 1, "Unreal present conditional uses 'were'."],
      ["medium", "If we had taken a taxi, we ___ arrived on time.", ["will have", "would have", "would"], 1, "Type 3 pairs past perfect with 'would have'."],
      ["hard", "Had I known, I ___ not have gone there.", ["will", "would", "shall"], 1, "'Had I known' is an inverted Type 3 if-clause ('If I had known')."]
    ]
  },
  {
    day: 9,
    topic: "Question Tags",
    intro: "'You are coming, aren't you?' Question tags look simple, but negative words like 'seldom' and 'nobody' trip up many candidates.",
    teach: [
      "Positive statement -> <b>negative tag</b>. Negative statement -> <b>positive tag</b>.",
      "Always repeat the <b>auxiliary verb</b> (is, can, have, will) or use <b>do/does/did</b> if there is no auxiliary.",
      "Always use a <b>pronoun</b> in the tag (never repeat a noun name).",
      "Words like <i>seldom, rarely, hardly, scarcely, never, nobody</i> make a statement negative, so the tag must be positive."
    ],
    detail: `<h4 class="ui">Special Question Tag Rules</h4><p>1) <b>I am</b> -> <i>aren't I?</i> (e.g., <i>I am right, aren't I?</i>).<br>2) <b>Let's...</b> -> <i>shall we?</i><br>3) <b>Imperatives</b> (Close the door) -> <i>will you?</i><br>4) <b>Everybody / Nobody</b> -> use the pronoun <b>they</b> in the tag: <i>Nobody called, did they?</i></p>`,
    ex: [
      ["Kofi likes football, ___?", "No auxiliary + positive -> <b>doesn't he?</b>"],
      ["She seldom visits us, ___?", "'Seldom' is negative -> <b>does she?</b>"],
      ["Let's go home, ___?", "Suggestion with 'Let's' -> <b>shall we?</b>"]
    ],
    activities: [
      { prompt: "Add the tag: 'They have finished the work, ___?'", answer: "haven't they", hint: "Positive statement with 'have' -> negative tag." },
      { prompt: "Add the tag: 'I am your friend, ___?'", answer: "aren't i", hint: "Special rule for 'I am' in question tags." }
    ],
    q: [
      ["easy", "Mary can swim, ___?", ["can she", "can't she", "doesn't she"], 1, "Positive 'can' takes negative 'can't she'."],
      ["easy", "He didn't come yesterday, ___?", ["did he", "didn't he", "does he"], 0, "Negative 'didn't' takes positive 'did he'."],
      ["medium", "She hardly speaks in class, ___?", ["doesn't she", "does she", "is she"], 1, "'Hardly' is negative, so the tag is positive 'does she'."],
      ["medium", "Let us pray, ___?", ["will we", "shall we", "do we"], 1, "'Let's / Let us' takes 'shall we'."],
      ["hard", "Everyone enjoyed the party, ___?", ["didn't he", "didn't they", "don't they"], 1, "'Everyone' takes 'they' in the question tag."]
    ]
  },
  {
    day: 10,
    topic: "Punctuation and Capitalisation",
    intro: "A misplaced comma or apostrophe can completely change the meaning of a sentence. Good punctuation also boosts essay scores.",
    teach: [
      "<b>Apostrophe ('):</b> shows possession (<i>the boy's bag, the boys' bags</i>) or contraction (<i>it's = it is</i>).",
      "<b>Its</b> (no apostrophe) = possessive; <b>It's</b> = it is / it has.",
      "<b>Semicolon (;):</b> joins two closely related independent clauses without a conjunction.",
      "<b>Colon (:):</b> introduces a list, explanation, or quotation."
    ],
    detail: `<h4 class="ui">Mastering the Apostrophe</h4><p>For singular nouns, add <b>'s</b> (<i>the girl's book</i>). For plural nouns ending in -s, add only <b>'</b> (<i>the girls' hostel</i>). For irregular plurals not ending in -s, add <b>'s</b> (<i>children's toys, men's shoes</i>). Never use an apostrophe to form a simple plural (NOT <i>apple's for sale</i>).</p><h4 class="ui">Comma Splices</h4><p>Do not join two complete sentences with only a comma: <i>I went home, I slept</i> is wrong. Fix it with a full stop, a semicolon (<i>I went home; I slept</i>), or a conjunction (<i>I went home and I slept</i>).</p>`,
    ex: [
      ["The dog wagged ___ tail. (its / it's)", "Possessive -> <b>its</b>."],
      ["All the ___ uniforms were clean. (students' / student's)", "Plural 'all' -> <b>students'</b>."],
      ["___ raining outside. (Its / It's)", "Short for 'It is' -> <b>It's</b>."]
    ],
    activities: [
      { prompt: "Choose the correct form: 'The ___ shoes are on the rack.' (children's / childrens')", answer: "children's", hint: "'Children' is already plural and does not end in -s." },
      { prompt: "Which punctuation mark introduces a list after a complete clause?", answer: "colon", hint: "It consists of two vertical dots (:)." }
    ],
    q: [
      ["easy", "Which is correct?", ["Its a nice day.", "It's a nice day.", "Its' a nice day."], 1, "'It's' means 'It is'."],
      ["easy", "The ___ meeting is at 4 pm. (all teachers)", ["teacher's", "teachers'", "teachers"], 1, "Plural possessive ending in -s takes apostrophe after the s."],
      ["medium", "Which sentence is punctuated correctly?", ["I bought pens, books and rulers.", "I bought pens; books; and rulers.", "I bought: pens, books."], 0, "Commas separate items in a simple list."],
      ["medium", "A semicolon (;) is used to:", ["end a question", "join two related main clauses", "show possession"], 1, "Semicolons link two closely related independent clauses."],
      ["hard", "Identify the correctly punctuated sentence:", ["'Where are you going?' asked Paul.", "'Where are you going'? asked Paul.", "'Where are you going,' asked Paul?"], 0, "The question mark belongs inside the quotation marks."]
    ]
  },
  {
    day: 11,
    topic: "Synonyms and Antonyms",
    intro: "WASSCE Lexis and Structure tests your vocabulary by asking for words 'nearest in meaning' (synonyms) and 'most nearly opposite' (antonyms).",
    teach: [
      "<b>Synonyms</b> have similar meanings (e.g., <i>enormous / huge, candid / frank</i>).",
      "<b>Antonyms</b> have opposite meanings (e.g., <i>generous / stingy, permanent / temporary</i>).",
      "Always check the <b>part of speech</b>: a noun must be replaced by a noun, an adjective by an adjective.",
      "Use <b>context clues</b> in the sentence (words like 'but', 'although', 'therefore') to guess unfamiliar words."
    ],
    detail: `<h4 class="ui">Exam strategy for vocabulary</h4><p>1) Read the whole sentence to understand the tone (positive or negative). 2) Plug each option back into the blank to see if it sounds natural and keeps the same grammar. 3) Watch out for 'false friends'—words that look like the target word but mean something else (e.g., <i>credible</i> vs <i>credulous</i>).</p>`,
    ex: [
      ["Nearest in meaning to 'frugal': (extravagant / thrifty / lazy)", "<b>thrifty</b> (careful with money)."],
      ["Opposite of 'mandatory': (compulsory / optional / urgent)", "<b>optional</b>."],
      ["Nearest in meaning to 'lucid': (clear / dark / noisy)", "<b>clear</b>."]
    ],
    activities: [
      { prompt: "Give a synonym for 'abundant' from: (scarce / plentiful / tiny)", answer: "plentiful", hint: "'Abundant' means existing in large quantities." },
      { prompt: "Give an antonym for 'lenient' from: (strict / kind / gentle)", answer: "strict", hint: "'Lenient' means mild or forgiving in discipline." }
    ],
    q: [
      ["easy", "Nearest in meaning to 'ancient':", ["modern", "old", "new"], 1, "'Ancient' means very old."],
      ["easy", "Opposite of 'victory':", ["triumph", "defeat", "success"], 1, "Defeat is the opposite of victory."],
      ["medium", "Nearest in meaning to 'reluctant':", ["eager", "unwilling", "happy"], 1, "'Reluctant' means hesitant or unwilling."],
      ["medium", "Opposite of 'transparent':", ["clear", "opaque", "bright"], 1, "Opaque means not allowing light through."],
      ["hard", "Nearest in meaning to 'ubiquitous':", ["rare", "everywhere", "hidden"], 1, "'Ubiquitous' means found everywhere."]
    ]
  },
  {
    day: 12,
    topic: "Idioms and Figurative Expressions",
    intro: "If someone says 'the exam was a piece of cake', they are not talking about food! Idioms cannot be understood word for word.",
    teach: [
      "An <b>idiom</b> is a fixed expression whose meaning differs from the literal words.",
      "Examples: <i>spill the beans</i> (reveal a secret), <i>bite the bullet</i> (face difficulty bravely).",
      "<b>Simile</b> compares using 'like' or 'as'; <b>Metaphor</b> states one thing is another.",
      "Never change the words inside an idiom (say 'kick the bucket', not 'kick the pail')."
    ],
    detail: `<h4 class="ui">Common WASSCE Idioms</h4><p><b>Once in a blue moon</b> = very rarely. <b>Burn the midnight oil</b> = study/work late into the night. <b>Sit on the fence</b> = refuse to take sides. <b>Turn a deaf ear</b> = ignore advice or pleading. <b>At the eleventh hour</b> = at the very last moment. <b>A blessing in disguise</b> = something that seems bad at first but turns out good.</p>`,
    ex: [
      ["'He passed with flying colours.'", "He passed <b>very successfully</b>."],
      ["'Don't count your chickens before they hatch.'", "Do not assume success <b>before it happens</b>."],
      ["'She let the cat out of the bag.'", "She <b>accidentally revealed a secret</b>."]
    ],
    activities: [
      { prompt: "What does 'at the eleventh hour' mean? (very early / at the last moment / at midnight)", answer: "at the last moment", hint: "Think of a 12-hour clock approaching 12." },
      { prompt: "If you 'sit on the fence' in an argument, you are ___ (neutral / angry / winning)", answer: "neutral", hint: "You have not jumped to either side." }
    ],
    q: [
      ["easy", "'A piece of cake' means:", ["very delicious", "very easy", "very expensive"], 1, "It means an easy task."],
      ["easy", "'To burn the midnight oil' means to:", ["waste fuel", "study or work late at night", "cook dinner"], 1, "Refers to staying up late working by lamplight."],
      ["medium", "'Turn a deaf ear' means to:", ["lose hearing", "ignore deliberately", "listen carefully"], 1, "To refuse to listen to advice or requests."],
      ["medium", "'Once in a blue moon' means:", ["every month", "very rarely", "at night"], 1, "Blue moons are rare, so it means rarely."],
      ["hard", "'To beat about the bush' means to:", ["cut grass", "avoid getting to the main point", "search carefully"], 1, "Talking indirectly instead of addressing the core issue."]
    ]
  },
  {
    day: 13,
    topic: "Sentence Types and Structure",
    intro: "Varying your sentence types makes your essays flow smoothly and prevents boring, repetitive writing.",
    teach: [
      "<b>Simple sentence:</b> one main clause (one subject + one finite verb).",
      "<b>Compound sentence:</b> two or more main clauses joined by FANBOYS (for, and, nor, but, or, yet, so).",
      "<b>Complex sentence:</b> one main clause + at least one subordinate clause.",
      "<b>Compound-complex:</b> at least two main clauses + at least one subordinate clause."
    ],
    detail: `<h4 class="ui">Building better sentences</h4><p><b>Simple:</b> <i>The bell rang.</i><br><b>Compound:</b> <i>The bell rang, and the students rushed out.</i> (Both halves can stand alone).<br><b>Complex:</b> <i>When the bell rang, the students rushed out.</i> ('When the bell rang' cannot stand alone).</p><h4 class="ui">Avoiding Fragments</h4><p>A subordinate clause alone (e.g., <i>Because I was tired.</i>) is a sentence fragment, not a complete sentence. Always attach it to a main clause.</p>`,
    ex: [
      ["'She smiled and waved.'", "Simple sentence (one subject 'She' with compound verb)."],
      ["'I wanted to go, but it rained.'", "Compound sentence (two main clauses joined by 'but')."],
      ["'Although it rained, we played.'", "Complex sentence ('Although it rained' is subordinate)."]
    ],
    activities: [
      { prompt: "What type of sentence is 'When the sun set, the farmers returned home'? (simple / compound / complex)", answer: "complex", hint: "'When the sun set' is a subordinate clause." },
      { prompt: "Which conjunction in FANBOYS shows contrast? (and / but / so)", answer: "but", hint: "It introduces an opposite or contrasting idea." }
    ],
    q: [
      ["easy", "A simple sentence has:", ["two subordinate clauses", "one main clause", "no verb"], 1, "One independent clause makes a simple sentence."],
      ["easy", "Which word is NOT a coordinating conjunction?", ["and", "because", "but"], 1, "'Because' is a subordinating conjunction."],
      ["medium", "'He studied hard, so he passed' is a:", ["simple sentence", "compound sentence", "complex sentence"], 1, "Two independent clauses joined by 'so'."],
      ["medium", "'The girl who won the race is my cousin' is a:", ["simple sentence", "compound sentence", "complex sentence"], 2, "It contains a relative subordinate clause ('who won the race')."],
      ["hard", "Which of the following is a sentence fragment?", ["Run!", "Although she tried her best.", "Birds fly."], 1, "'Although she tried her best' is a dependent clause with no main clause."]
    ]
  },
  {
    day: 14,
    topic: "Modifiers, Dangling & Misplaced Modifiers",
    intro: "'Walking down the street, the trees looked tall.' Wait—were the trees walking? Learn how to fix funny modifier errors!",
    teach: [
      "A <b>modifier</b> must be placed right next to the word it describes.",
      "A <b>misplaced modifier</b> sits near the wrong word, creating an unintended meaning.",
      "A <b>dangling modifier</b> has no clear subject in the sentence to modify.",
      "Fix dangling modifiers by naming the doer right after the comma."
    ],
    detail: `<h4 class="ui">Spotting and fixing errors</h4><p><b>Misplaced:</b> <i>She served sandwiches to the guests on paper plates.</i> (Were the guests on paper plates?) -> <b>Fix:</b> <i>She served sandwiches on paper plates to the guests.</i></p><p><b>Dangling:</b> <i>Having finished the homework, the TV was turned on.</i> (The TV didn't finish homework!) -> <b>Fix:</b> <i>Having finished the homework, <u>I</u> turned on the TV.</i></p>`,
    ex: [
      ["Dangling: 'Driving to work, a deer crossed the road.'", "Fix: 'Driving to work, <b>I saw</b> a deer cross the road.'"],
      ["Misplaced: 'He nearly drove for six hours.'", "Fix: 'He drove for <b>nearly six hours</b>.'"],
      ["'Only John loves Mary' vs 'John loves only Mary'", "Placement of 'only' changes the entire meaning!"]
    ],
    activities: [
      { prompt: "In 'Running to catch the bus, my bag fell', what is the grammatical error? (dangling / concord / spelling)", answer: "dangling", hint: "The bag was not running to catch the bus!" },
      { prompt: "Where should 'almost' go in 'He ate almost the whole cake' vs 'He almost ate the whole cake' if he ate 95% of it? (before 'the' / before 'ate')", answer: "before 'the'", hint: "If he 'almost ate' it, he didn't eat any of it." }
    ],
    q: [
      ["easy", "Which sentence is clearest?", ["I saw a puppy walking to school.", "Walking to school, I saw a puppy.", "Walking to school, a puppy was seen."], 1, "'I' was walking to school, placed right after the comma."],
      ["easy", "'She only has two dollars' is better written as:", ["She has only two dollars.", "Only she has two dollars.", "She has two only dollars."], 0, "Place 'only' directly before 'two dollars'."],
      ["medium", "Identify the error in 'Burnt to a crisp, I could not eat the toast':", ["dangling modifier", "wrong tense", "double negative"], 0, "'Burnt to a crisp' seems to describe 'I' instead of 'the toast'."],
      ["medium", "Fix: 'To pass WASSCE, hard work is needed.'", ["To pass WASSCE, you must work hard.", "Hard work to pass WASSCE is needed.", "To pass, hard work."], 0, "Name the person ('you') who wants to pass."],
      ["hard", "Which sentence has NO misplaced modifier?", ["The boy bought a bike from a man with red wheels.", "The boy bought a bike with red wheels from a man.", "With red wheels, the man sold a bike."], 1, "'With red wheels' clearly modifies 'a bike'."]
    ]
  },
  {
    day: 15,
    topic: "Commonly Confused Words (Homophones & Pairs)",
    intro: "Affect vs effect, stationary vs stationery, lose vs loose—these pairs appear in almost every WASSCE paper.",
    teach: [
      "<b>Affect</b> (verb = influence) vs <b>Effect</b> (noun = result).",
      "<b>Stationary</b> (not moving) vs <b>Stationery</b> (pens, paper, envelopes).",
      "<b>Practice</b> (noun) vs <b>Practise</b> (verb); <b>Advice</b> (noun) vs <b>Advise</b> (verb).",
      "<b>Lose</b> (misplace/fail to win) vs <b>Loose</b> (not tight)."
    ],
    detail: `<h4 class="ui">Quick Memory Tricks</h4><p>• <b>Affect</b> = <b>A</b>ction (verb). <b>Effect</b> = <b>E</b>nd result (noun).<br>• Station<b>e</b>ry has <b>e</b> for <b>e</b>nvelopes and p<b>e</b>ns.<br>• Princ<b>ipal</b> is your <b>pal</b> (head of school); princ<b>iple</b> is a r<b>ule</b>.<br>• <b>Advise</b> (with s) is a verb; <b>Advice</b> (with c) is a noun (never say 'advices').</p>`,
    ex: [
      ["The rain will ___ the match. (affect/effect)", "Verb needed -> <b>affect</b>."],
      ["The ___ of the storm was severe. (affect/effect)", "Noun needed -> <b>effect</b>."],
      ["My shoes are too ___. (lose/loose)", "Adjective 'not tight' -> <b>loose</b>."]
    ],
    activities: [
      { prompt: "Fill in: 'The teacher gave us good ___.' (advice / advise)", answer: "advice", hint: "A noun is needed after 'good'." },
      { prompt: "Fill in: 'The bus remained ___ at the traffic light.' (stationary / stationery)", answer: "stationary", hint: "Means standing still, not writing materials." }
    ],
    q: [
      ["easy", "Don't ___ your keys!", ["loose", "lose", "loss"], 1, "'Lose' is the verb meaning to misplace."],
      ["easy", "I need to buy envelopes from the ___ shop.", ["stationary", "stationery", "station"], 1, "Writing materials = stationery."],
      ["medium", "The new law had a positive ___ on safety.", ["affect", "effect", "effective"], 1, "Noun 'result' = effect."],
      ["medium", "You must ___ your handwriting daily.", ["practice", "practise", "practical"], 1, "In British/WASSCE English, 'practise' is the verb."],
      ["hard", "She is a woman of high moral ___.", ["principals", "principles", "principally"], 1, "Rules or beliefs = principles."]
    ]
  },
  {
    day: 16,
    topic: "Articles (A, An, The) & Determiners",
    intro: "Why do we say 'an hour' and 'a university'? Articles follow sound, not just spelling!",
    teach: [
      "Use <b>an</b> before vowel <i>sounds</i> (an apple, an hour, an honest man).",
      "Use <b>a</b> before consonant <i>sounds</i> (a book, a university, a European).",
      "Use <b>the</b> for specific/known nouns, unique things (the sun), and superlatives (the best).",
      "<b>Countable vs Uncountable:</b> use <i>many/few</i> for countable; <i>much/little</i> for uncountable."
    ],
    detail: `<h4 class="ui">Sound, not spelling!</h4><p>'Hour' starts with a silent 'h', so it sounds like 'our' (vowel sound) -> <b>an hour</b>. 'University' starts with a 'yoo' sound (consonant sound) -> <b>a university</b>.</p><h4 class="ui">Few vs A few; Little vs A little</h4><p><b>Few / little</b> (without 'a') means almost none (negative idea). <b>A few / a little</b> means some, enough to be useful (positive idea).</p>`,
    ex: [
      ["He is ___ honest leader.", "'Honest' starts with a vowel sound -> <b>an</b>."],
      ["She has ___ friends, so she is lonely.", "Negative idea (almost none) -> <b>few</b>."],
      ["There is ___ water left in the jug, enough for tea.", "Uncountable, positive -> <b>a little</b>."]
    ],
    activities: [
      { prompt: "Fill in 'a' or 'an': 'She attends ___ university in Kumasi.'", answer: "a", hint: "'University' starts with a 'y' consonant sound." },
      { prompt: "Fill in 'many' or 'much': 'How ___ sugar do you want?'", answer: "much", hint: "'Sugar' is an uncountable noun." }
    ],
    q: [
      ["easy", "I waited for ___ hour.", ["a", "an", "the"], 1, "Silent 'h' gives a vowel sound -> 'an hour'."],
      ["easy", "He is ___ tallest boy in the class.", ["a", "an", "the"], 2, "Superlatives take 'the'."],
      ["medium", "We saw ___ European tourist yesterday.", ["a", "an", "some"], 0, "'European' starts with a 'yoo' consonant sound."],
      ["medium", "There is very ___ information about the event.", ["few", "many", "little"], 2, "'Information' is uncountable, so use 'little'."],
      ["hard", "___ knowledge is a dangerous thing.", ["A few", "A little", "Many"], 1, "'Knowledge' is uncountable; 'A little' is the famous proverb."]
    ]
  },
  {
    day: 17,
    topic: "Comparison of Adjectives & Adverbs",
    intro: "Never write 'more better' or 'most tallest'! Learn the exact rules for comparatives and superlatives.",
    teach: [
      "<b>Comparative</b> (-er / more) compares <b>two</b> things; <b>Superlative</b> (-est / most) compares <b>three or more</b>.",
      "Short words (1 syllable) add <b>-er / -est</b> (tall, taller, tallest).",
      "Long words (2+ syllables) use <b>more / most</b> (beautiful, more beautiful, most beautiful).",
      "Never use double comparatives (like 'more smarter')."
    ],
    detail: `<h4 class="ui">Irregular Comparisons</h4><p><b>Good / well</b> -> better -> best.<br><b>Bad / badly</b> -> worse -> worst.<br><b>Many / much</b> -> more -> most.<br><b>Little</b> -> less -> least.<br><b>Far</b> -> farther/further -> farthest/furthest.</p><h4 class="ui">Comparing two things</h4><p>When comparing only two items, use the comparative with 'of the two': <i>She is the taller of the two sisters</i> (NOT <i>the tallest of the two</i>).</p>`,
    ex: [
      ["Between Musa and Ali, Musa is the ___ (taller/tallest).", "Two people -> <b>taller</b>."],
      ["This is the ___ movie I have ever seen. (bad)", "Superlative -> <b>worst</b>."],
      ["Gold is ___ than silver. (expensive)", "Long adjective -> <b>more expensive</b>."]
    ],
    activities: [
      { prompt: "Give the comparative form of 'bad':", answer: "worse", hint: "Bad, ___, worst." },
      { prompt: "Fix 'She is more cleverer than me' by typing the correct comparative word:", answer: "cleverer", hint: "Drop 'more' (or use 'more clever', here 'cleverer' is one word)." }
    ],
    q: [
      ["easy", "Mount Everest is the ___ mountain in the world.", ["higher", "highest", "most high"], 1, "Comparing all mountains -> superlative 'highest'."],
      ["easy", "Her handwriting is ___ than mine.", ["good", "better", "best"], 1, "Comparative of 'good' is 'better'."],
      ["medium", "Of the two brothers, John is the ___.", ["oldest", "older", "more old"], 1, "Comparing two -> comparative 'older'."],
      ["medium", "Today's weather is ___ than yesterday's.", ["worse", "worst", "badder"], 0, "Comparative of 'bad' is 'worse'."],
      ["hard", "The ___ you climb, the colder it becomes.", ["high", "higher", "highest"], 1, "Parallel comparison uses 'The + comparative, the + comparative'."]
    ]
  },
  {
    day: 18,
    topic: "Reading Comprehension Strategies",
    intro: "Comprehension carries heavy marks in WASSCE Paper 2. Learn how to find answers fast and write them in your own words.",
    teach: [
      "Read the <b>questions first</b> so you know what to look for while reading the passage.",
      "Use <b>skimming</b> for the main idea and <b>scanning</b> for specific names, dates, or facts.",
      "Answer in <b>your own words</b> where required; do not blindly copy whole paragraphs.",
      "For vocabulary replacement questions, ensure your replacement fits both <b>meaning and grammar</b>."
    ],
    detail: `<h4 class="ui">Types of Comprehension Questions</h4><p>1) <b>Factual:</b> Answer is stated directly in the text.<br>2) <b>Inferential:</b> Read between the lines using clues.<br>3) <b>Figurative:</b> Identify metaphors, similes, or irony and explain their meaning in plain English.<br>4) <b>Grammatical:</b> Name the clause/phrase (e.g., adverbial clause of time) and state its function (e.g., modifies the verb 'arrived').</p>`,
    ex: [
      ["Question asks: 'Why did the villagers flee?'", "Find the reason in the text and state it concisely."],
      ["Replace 'perturbed' in 'He was perturbed by the news.'", "Adjective (past participle) -> 'worried' or 'disturbed'."],
      ["'The news spread like wildfire.' Figure of speech?", "<b>Simile</b> (uses 'like')."]
    ],
    activities: [
      { prompt: "What reading technique do you use to quickly find a specific date or name in a text?", answer: "scanning", hint: "Starts with 'sc...'." },
      { prompt: "If a word to be replaced in a passage is a past-tense verb, what must your replacement be? (noun / past-tense verb / adjective)", answer: "past-tense verb", hint: "Match the exact grammatical form." }
    ],
    q: [
      ["easy", "Reading quickly to get the general idea of a passage is called:", ["scanning", "skimming", "memorising"], 1, "Skimming looks for the overall gist."],
      ["easy", "When replacing a word in a passage, your answer must match the original:", ["length", "part of speech and meaning", "first letter"], 1, "It must fit grammatically and semantically."],
      ["medium", "'He is a lion on the pitch' is an example of:", ["simile", "metaphor", "oxymoron"], 1, "Direct comparison without 'like' or 'as'."],
      ["medium", "Inferential questions require you to:", ["guess wildly", "use clues in the text to deduce meaning", "copy the first sentence"], 1, "Inference combines text clues with reasoning."],
      ["hard", "If asked for the function of an adjectival clause, you write that it:", ["modifies a verb", "qualifies a noun", "acts as a conjunction"], 1, "Adjectival clauses qualify nouns or pronouns."]
    ]
  },
  {
    day: 19,
    topic: "Summary Writing Skills",
    intro: "Summary writing is not copying sentences! WASSCE penalises mindless lifting and rewards concise, clear points.",
    teach: [
      "Identify the exact <b>focus</b> of each summary question (e.g., 'causes of...', 'ways to prevent...').",
      "Strip out examples, illustrations, statistics, and repetitions.",
      "Write each point as a <b>complete, simple sentence</b> in your own words.",
      "Stick strictly to the requested number of sentences (e.g., 'In three sentences...')."
    ],
    detail: `<h4 class="ui">How to avoid 'Lifting'</h4><p><b>Original:</b> <i>Many young people today spend hours scrolling on social media, playing video games, and watching movies instead of reading their textbooks.</i><br><b>Bad (lifted):</b> <i>Young people spend hours on social media, video games and movies instead of reading.</i><br><b>Good summary:</b> <i>Youths waste study time on entertainment and social media.</i></p><h4 class="ui">Golden Rules</h4><p>• One main point per sentence.<br>• Never combine two separate points into one long run-on sentence.<br>• Do not include your personal opinion.</p>`,
    ex: [
      ["'State two benefits of trees' ->", "1. Trees provide oxygen. 2. Trees prevent soil erosion."],
      ["Remove examples from 'Fruits such as mangoes, oranges and pawpaws give vitamins.'", "Summarise as: <b>Fruits provide vitamins.</b>"],
      ["Why avoid phrases like 'The passage says...'?", "It wastes words; state the point directly."]
    ],
    activities: [
      { prompt: "True or false: You should include detailed examples and statistics in a WASSCE summary.", answer: "false", hint: "Summaries only keep main ideas, not examples." },
      { prompt: "Each summary point should be written as a complete ___.", answer: "sentence", hint: "Not a fragment or a bullet phrase." }
    ],
    q: [
      ["easy", "What should be left out of a summary?", ["main ideas", "examples and repetitions", "complete sentences"], 1, "Illustrations and repetitions are excluded."],
      ["easy", "Copying word-for-word from the passage is called:", ["paraphrasing", "mindless lifting", "skimming"], 1, "Lifting loses marks in WASSCE summary."],
      ["medium", "If a question asks for three causes in three sentences, you should write:", ["one long paragraph", "three separate, clear sentences", "six short phrases"], 1, "Match the exact number of sentences requested."],
      ["medium", "Which is the best summary of 'Cars, buses and lorries emit smoke that harms our lungs'?", ["Cars and buses emit smoke.", "Vehicle exhaust pollutes the air and damages health.", "Lorries are bad."], 1, "It captures the full idea concisely in new words."],
      ["hard", "Writing a summary point as 'To reduce poverty.' instead of a full sentence is:", ["acceptable", "a fragment that loses marks", "encouraged"], 1, "Summary answers must be complete sentences."]
    ]
  },
  {
    day: 20,
    topic: "Formal Letter Writing",
    intro: "Writing to a principal, editor, or minister requires a strict layout and polite, formal tone—no slang or contractions!",
    teach: [
      "Include <b>two addresses</b>: writer's address (top right) + date, and recipient's title & address (left).",
      "Salutation: <b>Dear Sir/Madam</b> (or Dear Sir,).",
      "Include a clear, underlined or capitalised <b>heading/title</b> before the body.",
      "Subscription (closing): <b>Yours faithfully</b>, signature, and your full name."
    ],
    detail: `<h4 class="ui">Tone &amp; Structure</h4><p>• <b>No contractions</b> (write <i>cannot, do not</i>, never <i>can't, don't</i>).<br>• <b>No slang or colloquialisms.</b><br>• <b>Paragraph 1:</b> State your purpose clearly.<br>• <b>Body paragraphs:</b> Develop 2–3 points with reasons and examples.<br>• <b>Conclusion:</b> Polite call to action or hope for a favourable response.<br>• <b>Signature rule:</b> Always use <i>Yours faithfully</i> when you start with <i>Dear Sir/Madam</i>.</p>`,
    ex: [
      ["Recipient: The Editor, Daily Graphic, Accra.", "Placed on the left below your date."],
      ["Title: APPLICATION FOR THE POST OF LIBRARY PREFECT", "Summarises the letter in one line."],
      ["Closing for 'Dear Sir,':", "<b>Yours faithfully,</b> + signature + full name."]
    ],
    activities: [
      { prompt: "Which closing pairs with 'Dear Sir,' in a formal letter? 'Yours ___'", answer: "faithfully", hint: "Not 'sincerely' (that is for named recipients like 'Dear Mr. Mensah')." },
      { prompt: "Should you use contractions like 'I'm' or 'can't' in a formal letter? (yes / no)", answer: "no", hint: "Formal writing avoids contractions." }
    ],
    q: [
      ["easy", "How many addresses does a formal letter have?", ["one", "two", "three"], 1, "Writer's address and recipient's address."],
      ["easy", "Which salutation is correct for an unknown recipient?", ["Hi Sir,", "Dear Sir,", "Hello Friend,"], 1, "'Dear Sir,' or 'Dear Madam,' is standard."],
      ["medium", "After 'Yours faithfully,' you write:", ["nickname only", "signature and full name", "date"], 1, "Formal letters require signature and full name."],
      ["medium", "Which is inappropriate in a formal letter?", ["I look forward to your reply.", "I'm gonna need this asap.", "I write to complain about..."], 1, "Slang and contractions are unacceptable."],
      ["hard", "If you address the recipient by name ('Dear Dr. Kamara,'), the correct closing is:", ["Yours faithfully,", "Yours sincerely,", "Yours ever,"], 1, "Named recipient -> 'Yours sincerely'."]
    ]
  },
  {
    day: 21,
    topic: "Informal & Semi-Formal Letters",
    intro: "Writing to a friend or relative lets you be warm and personal, while still keeping your grammar sharp.",
    teach: [
      "Informal letters have only <b>one address</b> (yours, top right) + date.",
      "Salutation: <b>Dear Ama,</b> / <b>Dear Uncle Kofi,</b>.",
      "Tone is friendly, conversational, and contractions (I'm, don't) are allowed.",
      "Closing: <b>Yours sincerely,</b> / <b>Your loving friend,</b> + <b>first name only</b>."
    ],
    detail: `<h4 class="ui">Informal vs Semi-Formal</h4><p><b>Informal (to a friend/sibling):</b> Warm greetings, ask about their wellbeing, share news naturally, sign off with first name only.<br><b>Semi-formal (to a parent's friend, class teacher, or elder):</b> One address, respectful tone (no slang), 'Dear Mr. Osei,', close with 'Yours sincerely,' and full name or first name depending on closeness.</p>`,
    ex: [
      ["Opening to a friend: 'How are you doing? I hope school is treating you well.'", "Warm and natural."],
      ["Closing to a best friend:", "<b>Your friend, / Yours sincerely,</b> + first name."],
      ["Address count in an informal letter:", "<b>One</b> (only the writer's address)."]
    ],
    activities: [
      { prompt: "How many addresses are in an informal letter? (one / two)", answer: "one", hint: "You do not write your friend's address at the top." },
      { prompt: "In a letter to your best friend, do you sign with your first name only or full name + signature? (first name / full name)", answer: "first name", hint: "Friends know your surname." }
    ],
    q: [
      ["easy", "An informal letter is written to:", ["a bank manager", "a friend or family member", "a newspaper editor"], 1, "Personal contacts receive informal letters."],
      ["easy", "How many addresses appear in an informal letter?", ["one", "two", "none"], 0, "Only the sender's address."],
      ["medium", "Which closing is best for a letter to your cousin?", ["Yours faithfully,", "Your loving cousin,", "Sir,"], 1, "Warm personal closing."],
      ["medium", "Contractions like 'I've' and 'we'll' are:", ["forbidden in all letters", "acceptable in informal letters", "only for formal letters"], 1, "They fit the conversational tone of informal letters."],
      ["hard", "A letter to your class teacher about missing a test is:", ["informal", "semi-formal", "strictly official with two addresses"], 1, "Respectful tone without slang = semi-formal."]
    ]
  },
  {
    day: 22,
    topic: "Essay Writing: Narrative & Descriptive",
    intro: "Stories and descriptions come alive when you show the reader what happened instead of just telling them.",
    teach: [
      "<b>Narrative essay</b> tells a story with a clear beginning, climax, and resolution.",
      "Usually written in the <b>past tense</b> with consistent point of view.",
      "<b>Descriptive essay</b> paints a picture using the five senses (sight, sound, smell, taste, touch).",
      "Use strong verbs and vivid adjectives ('sprinted' instead of 'ran fast')."
    ],
    detail: `<h4 class="ui">Show, Don't Tell</h4><p><b>Telling:</b> <i>The market was very noisy and busy.</i><br><b>Showing:</b> <i>Hawkers shouted prices above the roar of trotro horns, while shoppers squeezed past stalls piled with bright red tomatoes.</i></p><h4 class="ui">Story Structure</h4><p>1) Hook the reader in paragraph 1. 2) Build tension toward a turning point (climax). 3) Resolve the conflict and show the lesson learned.</p>`,
    ex: [
      ["Proverb essay: 'Make hay while the sun shines.'", "Write a story illustrating why acting early pays off."],
      ["Sensory detail for rain:", "'Cold droplets drummed loudly on the zinc roof.'"],
      ["Main tense for past narratives:", "<b>Simple past</b> (with past continuous/perfect where needed)."]
    ],
    activities: [
      { prompt: "Which sense is used in 'The aroma of roasted plantain filled the street'? (sight / smell / sound)", answer: "smell", hint: "'Aroma' refers to a pleasant scent." },
      { prompt: "The most exciting turning point in a story is called the ___.", answer: "climax", hint: "Starts with 'cl...'." }
    ],
    q: [
      ["easy", "A narrative essay mainly:", ["argues a point", "tells a story", "gives instructions"], 1, "Narration is storytelling."],
      ["easy", "Which tense is most common in narrative essays?", ["future tense", "past tense", "present continuous"], 1, "Stories are usually told as past events."],
      ["medium", "Descriptive writing relies heavily on:", ["statistics", "the five senses", "formal addresses"], 1, "Sensory details help the reader picture the scene."],
      ["medium", "The turning point of highest tension in a story is the:", ["introduction", "climax", "appendix"], 1, "Climax is the peak of the action."],
      ["hard", "When given a proverb as a story prompt, you should:", ["define the proverb for 400 words", "tell a story whose events prove the proverb", "write a formal letter"], 1, "Illustrate the proverb through a realistic story."]
    ]
  },
  {
    day: 23,
    topic: "Essay Writing: Argumentative & Expository",
    intro: "In debates and articles, your job is to persuade or explain with clear logic, evidence, and respectful counterarguments.",
    teach: [
      "<b>Argumentative / Debate:</b> Take a clear stand ('for' or 'against') and defend it.",
      "Address the audience properly in a speech/debate ('Mr. Chairman, Panel of Judges...').",
      "Acknowledge the opposing side briefly, then refute it with stronger points.",
      "<b>Expository essay:</b> Explains a process, cause, or solution objectively."
    ],
    detail: `<h4 class="ui">Paragraph Structure (PEEL)</h4><p><b>P</b>oint: State your main idea in a topic sentence.<br><b>E</b>xplain: Elaborate on why it matters.<br><b>E</b>vidence/Example: Give a real-world or logical example.<br><b>L</b>ink: Connect back to your thesis.</p><h4 class="ui">Linking Words</h4><p>Use transitions: <i>Furthermore, In addition, However, On the other hand, Consequently, Therefore.</i></p>`,
    ex: [
      ["Debate opening:", "'Good morning, Mr. Chairman, Panel of Judges, Timekeeper, and fellow students.'"],
      ["Refuting an opponent:", "'While some argue that phones distract students, proper school rules can turn them into learning tools.'"],
      ["Expository topic:", "'Causes and solutions to youth unemployment.'"]
    ],
    activities: [
      { prompt: "In a debate, should you sit on the fence or take a clear side? (sit on the fence / take a clear side)", answer: "take a clear side", hint: "A debater must argue for or against the motion." },
      { prompt: "Which transition word introduces a contrast? (Furthermore / However / Therefore)", answer: "however", hint: "It signals an opposing idea." }
    ],
    q: [
      ["easy", "An argumentative essay aims to:", ["tell a fairy tale", "persuade the reader to accept a viewpoint", "describe a sunset"], 1, "Argumentation is about persuasion."],
      ["easy", "Which transition adds another supporting point?", ["However", "Furthermore", "Despite"], 1, "'Furthermore' adds information."],
      ["medium", "In a debate speech, you should begin with:", ["Yours faithfully", "Vocatives (Mr. Chairman, Judges...)", "Once upon a time"], 1, "Debates require formal audience vocatives."],
      ["medium", "An expository essay primarily:", ["explains or informs", "quarrels", "writes poetry"], 0, "Exposition explains how or why something happens."],
      ["hard", "Mentioning an opponent's point only to show why it is weak is called:", ["plagiarism", "rebuttal / counterargument", "digression"], 1, "Rebutting counterarguments strengthens your case."]
    ]
  },
  {
    day: 24,
    topic: "Article Writing for Publication",
    intro: "Writing an article for a school magazine or national newspaper is a popular WASSCE option—do not confuse it with a letter!",
    teach: [
      "An article has a <b>catchy title/heading</b> at the top (no addresses, no 'Dear Editor').",
      "Include a <b>by-line</b> (your full name and class/town) at the end of the article.",
      "Keep the tone semi-formal to formal, engaging the general public or students.",
      "Do not write 'Yours faithfully' at the end of an article."
    ],
    detail: `<h4 class="ui">Article vs Letter to the Editor</h4><p>Many students lose marks by putting addresses on an article. <b>Rule:</b> If the question says <i>Write an article for publication in your school magazine</i>, write ONLY the title, the body paragraphs, and your name at the bottom (e.g., <i>By Ibrahim Sesay, SSS 3</i>). Only use addresses if it says <i>Write a letter to the Editor</i>.</p>`,
    ex: [
      ["Title:", "<b>THE DANGERS OF EXAMINATION MALPRACTICE</b>"],
      ["By-line at the end:", "<i>Kofi Mensah, Accra.</i>"],
      ["Opening hook:", "Start with a striking fact, question, or observation."]
    ],
    activities: [
      { prompt: "Does an article for a newspaper have your home address at the top right? (yes / no)", answer: "no", hint: "Only letters have addresses." },
      { prompt: "Where do you write your name in an article? (top right / bottom)", answer: "bottom", hint: "Placed as a by-line at the end." }
    ],
    q: [
      ["easy", "An article for publication must begin with a:", ["home address", "title / heading", "Yours sincerely"], 1, "Every article needs a clear heading."],
      ["easy", "Where does the writer's name go in a WASSCE article?", ["inside the title", "at the end as a by-line", "nowhere"], 1, "Put your full name (and town/school) at the end."],
      ["medium", "Which feature does NOT belong in an article?", ["subheadings or clear paragraphs", "Dear Sir,", "engaging introduction"], 1, "'Dear Sir,' belongs in a letter, not an article."],
      ["medium", "The tone of a national newspaper article should be:", ["full of slang", "clear, polite and informative", "like a text message"], 1, "Aim for educated, readable English."],
      ["hard", "If asked to write 'a letter to the editor', you should:", ["omit addresses", "use full formal letter format with two addresses", "sign with first name only"], 1, "A letter to the editor is a formal letter."]
    ]
  },
  {
    day: 25,
    topic: "Oral English: Vowel Sounds",
    intro: "In English, spelling does not always match sound: 'ship' and 'sheep' differ by one tiny vowel length that WASSCE Oral English tests!",
    teach: [
      "<b>Short vs Long vowels:</b> /ɪ/ (sit, ship) vs /iː/ (seat, sheep).",
      "<b>/æ/ vs /ɑː/:</b> /æ/ (cat, hat) vs /ɑː/ (cart, heart, father).",
      "<b>/ʊ/ vs /uː/:</b> /ʊ/ (put, book) vs /uː/ (pool, food).",
      "<b>Diphthongs</b> glide from one vowel to another: /eɪ/ (make), /aɪ/ (my), /ɔɪ/ (boy)."
    ],
    detail: `<h4 class="ui">Tricky Vowel Pairs in WASSCE</h4><p>• <b>/ʌ/</b> (cup, blood, come, love) vs <b>/ɜː/</b> (bird, word, nurse, work).<br>• <b>/ɒ/</b> (hot, wash, cough) vs <b>/ɔː/</b> (port, law, court, caught).<br>• <b>/e/</b> (bed, head, said) vs <b>/eɪ/</b> (late, wait, great).</p><p>Notice how 'blood' and 'love' share the /ʌ/ sound even though one is spelled 'oo' and the other 'o'!</p>`,
    ex: [
      ["Same vowel as 'seat': (sit / key / bread)", "<b>key</b> (/iː/)."],
      ["Same vowel as 'cup': (put / blood / book)", "<b>blood</b> (/ʌ/)."],
      ["Same vowel as 'bird': (work / fork / heart)", "<b>work</b> (/ɜː/)."]
    ],
    activities: [
      { prompt: "Which word has the same vowel sound as 'food'? (book / pool / put)", answer: "pool", hint: "Long /uː/ sound." },
      { prompt: "Which word has the same vowel sound as 'heart'? (cat / cart / hurt)", answer: "cart", hint: "Long /ɑː/ sound." }
    ],
    q: [
      ["easy", "Which word has the same vowel sound as 'sheep'?", ["ship", "beat", "bit"], 1, "'Sheep' and 'beat' both have /iː/."],
      ["easy", "Which word contains a diphthong?", ["cat", "boy", "sit"], 1, "'Boy' has the gliding diphthong /ɔɪ/."],
      ["medium", "Which word has the same vowel sound as 'come'?", ["comb", "blood", "home"], 1, "Both 'come' and 'blood' have /ʌ/."],
      ["medium", "Which word has the same vowel sound as 'head'?", ["heat", "said", "bead"], 1, "Both 'head' and 'said' have short /e/."],
      ["hard", "Which word has the same vowel sound as 'nurse'?", ["north", "word", "warm"], 1, "Both 'nurse' and 'word' have /ɜː/."]
    ]
  },
  {
    day: 26,
    topic: "Oral English: Consonant Sounds & Silent Letters",
    intro: "Why is 'k' silent in 'knife' and 'ch' pronounced /k/ in 'chemistry'? Mastering consonant sounds unlocks Paper 3!",
    teach: [
      "<b>Voiced vs Voiceless:</b> /b, d, g, v, z/ vibrate the throat; /p, t, k, f, s/ do not.",
      "<b>'th'</b> has two sounds: voiceless /θ/ (think, bath) and voiced /ð/ (this, mother).",
      "<b>'ch'</b> can be /tʃ/ (church), /k/ (school, chemistry), or /ʃ/ (machine, chef).",
      "<b>Silent letters:</b> k (knee), b (comb, debt), w (write), l (calm, palm), t (castle, listen)."
    ],
    detail: `<h4 class="ui">Final -ed and -s pronunciations</h4><p>• After voiceless sounds (/p, k, f, s, ʃ, tʃ/), <b>-ed</b> sounds like <b>/t/</b> (washed, kicked, laughed).<br>• After voiced sounds, <b>-ed</b> sounds like <b>/d/</b> (played, loved).<br>• After /t/ or /d/, <b>-ed</b> sounds like <b>/ɪd/</b> (wanted, needed).</p>`,
    ex: [
      ["Same consonant as 'ph' in 'photo': (pin / fan / van)", "<b>fan</b> (/f/)."],
      ["Which word has a silent 'b'?", "<b>comb</b> / <b>debt</b> / <b>thumb</b>."],
      ["How is '-ed' pronounced in 'laughed'?", "<b>/t/</b> (because 'gh' = /f/, voiceless)."]
    ],
    activities: [
      { prompt: "Which word has the same 'ch' sound as 'chemistry'? (church / school / chef)", answer: "school", hint: "Both use the /k/ sound." },
      { prompt: "Which letter is silent in 'castle'?", answer: "t", hint: "Pronounced like 'cas-le'." }
    ],
    q: [
      ["easy", "Which word has a silent 'k'?", ["kite", "knee", "kick"], 1, "'Knee' is pronounced /niː/."],
      ["easy", "Which word starts with the same sound as 'phone'?", ["pan", "fish", "van"], 1, "'Ph' sounds like /f/."],
      ["medium", "Which word has the voiced 'th' /ð/ sound?", ["think", "mother", "bath"], 1, "Feel your throat vibrate on 'mother'."],
      ["medium", "In which word is '-ed' pronounced /t/?", ["played", "kicked", "begged"], 1, "'Kick' ends in voiceless /k/, so -ed = /t/."],
      ["hard", "Which word has a silent 'b'?", ["habit", "subtle", "rubber"], 1, "In 'subtle', the 'b' is silent (/ˈsʌt.əl/)."]
    ]
  },
  {
    day: 27,
    topic: "Word Stress & Emphatic Stress",
    intro: "Say 'PREsent' (a gift) vs 'preSENT' (to give). Stress placement changes both word class and meaning!",
    teach: [
      "Two-syllable <b>nouns/adjectives</b> usually stress the 1st syllable (REcord, IMport).",
      "Two-syllable <b>verbs</b> usually stress the 2nd syllable (reCORD, imPORT).",
      "Words ending in <b>-tion, -sion, -ic, -ical</b> stress the syllable right before the ending (eduCAtion, ecoNOmic).",
      "<b>Emphatic stress</b> highlights a word in CAPS to contrast it with another word."
    ],
    detail: `<h4 class="ui">How to answer Emphatic Stress questions</h4><p>Example: <i>JOHN bought a new car yesterday.</i><br>Look for the question that <b>contradicts ONLY the stressed word</b> (JOHN):<br>Correct match: <i>Did <u>Peter</u> buy a new car yesterday?</i> (Everything else—bought, new, car, yesterday—stays the same!)</p>`,
    ex: [
      ["Stress in 'eduCAtion':", "3rd syllable (right before -tion)."],
      ["'Mary wore a RED dress.' Matching question:", "'Did Mary wear a <b>blue</b> dress?'"],
      ["Verb 'to protest' stress:", "proTEST (2nd syllable)."]
    ],
    activities: [
      { prompt: "Which syllable is stressed in the noun 'REcord' vs verb 'reCORD'? Type '1st' or '2nd' for the verb:", answer: "2nd", hint: "Two-syllable verbs stress the second syllable." },
      { prompt: "For 'Ali travelled to Lagos by BUS', which word should the matching question change? (Ali / Lagos / train)", answer: "train", hint: "Contrast the word in CAPS ('BUS')." }
    ],
    q: [
      ["easy", "Where is the stress in 'inFORmation'?", ["1st syllable", "3rd syllable (before -tion)", "4th syllable"], 1, "Stress falls on the syllable right before -tion."],
      ["easy", "Which is stressed on the 1st syllable?", ["reLAX", "DOCtor", "aRRIVE"], 1, "Two-syllable noun 'DOCtor' stresses the 1st syllable."],
      ["medium", "In 'My father IS a teacher', the matching question is:", ["Is your mother a teacher?", "Isn't your father a teacher?", "Is your father a doctor?"], 1, "Contrast the stressed verb 'IS' with 'Isn't'."],
      ["medium", "Where is the stress in 'elecTRICity'?", ["1st syllable", "3rd syllable (-TRIC-)", "last syllable"], 1, "Words ending in -ity stress the 3rd syllable from the end."],
      ["hard", "'The thief stole the GOLD watch.' Which question fits?", ["Did the thief steal the silver watch?", "Did the police steal the gold watch?", "Did the thief buy the gold watch?"], 0, "Only 'GOLD' is replaced by 'silver'."]
    ]
  },
  {
    day: 28,
    topic: "Registers & Vocabulary in Context",
    intro: "Every field—law, medicine, banking, farming—has its own special vocabulary called a register.",
    teach: [
      "<b>Register</b> refers to words specific to a profession or situation.",
      "<b>Banking:</b> deposit, withdraw, overdraft, interest, ledger, cheque.",
      "<b>Law/Court:</b> plaintiff, defendant, verdict, adjourn, bail, witness.",
      "<b>Medicine:</b> diagnosis, prescription, symptom, ward, dosage."
    ],
    detail: `<h4 class="ui">Answering Cloze (Gap-fill) Passages</h4><p>WASSCE Paper 1 gives a short passage on a topic (e.g., agriculture, aviation, journalism) with numbered gaps. Read the whole passage first to spot the theme, then choose words that fit the exact register and grammar of each blank.</p>`,
    ex: [
      ["The doctor wrote a ___ for antibiotics.", "<b>prescription</b>."],
      ["The judge decided to ___ the case until Monday.", "<b>adjourn</b>."],
      ["He took out an ___ when his account had zero balance.", "<b>overdraft</b>."]
    ],
    activities: [
      { prompt: "In a law court, the person accused of a crime is the ___ (plaintiff / defendant / jury)", answer: "defendant", hint: "They defend themselves against the charge." },
      { prompt: "In farming, adding manure or NPK to soil to boost yield is applying ___.", answer: "fertiliser", hint: "Starts with 'fert...' (or 'fertilizer')." }
    ],
    q: [
      ["easy", "A doctor's written order for medicine is a:", ["receipt", "prescription", "verdict"], 1, "Doctors issue prescriptions."],
      ["easy", "In banking, putting money into an account is a:", ["withdrawal", "deposit", "loan"], 1, "You deposit money in and withdraw it out."],
      ["medium", "The person who brings a civil case to court is the:", ["defendant", "plaintiff", "convict"], 1, "The plaintiff initiates the lawsuit."],
      ["medium", "A journalist's headline story on page one is the:", ["editorial", "lead story", "obituary"], 1, "The main front-page news is the lead story."],
      ["hard", "When a parliament session is paused until a future date, it is:", ["adjourned", "abolished", "acquitted"], 0, "'Adjourn' means to suspend a meeting/court until later."]
    ]
  },
  {
    day: 29,
    topic: "Common Grammatical Errors & Redundancy",
    intro: "'Return back', 'discuss about', 'more better'—spotting everyday errors will instantly polish your WASSCE writing.",
    teach: [
      "<b>Redundancy:</b> repeating meaning unnecessarily (e.g., <i>return back</i> -> <i>return</i>; <i>repeat again</i> -> <i>repeat</i>).",
      "Do not add 'about' after <b>discuss</b> (say <i>discuss the matter</i>, not <i>discuss about the matter</i>).",
      "<b>Uncountable nouns</b> have no plural -s: <i>information, advice, equipment, furniture, luggage</i>.",
      "Avoid double negatives: say <i>I don't have any</i>, not <i>I don't have none</i>."
    ],
    detail: `<h4 class="ui">Top 5 WASSCE Error Traps</h4><p>1) <i>Comprise of</i> -> Wrong! Use <b>comprise</b> or <b>consist of</b>.<br>2) <i>Equipments / furnitures</i> -> Wrong! Always singular.<br>3) <i>Despite of</i> -> Wrong! Use <b>Despite</b> or <b>In spite of</b>.<br>4) <i>Congratulate for</i> -> Wrong! Use <b>Congratulate on</b>.<br>5) <i>One of my friend</i> -> Wrong! Use <b>One of my friends</b> (plural noun + singular verb).</p>`,
    ex: [
      ["'Please repeat that again.' ->", "<b>Please repeat that.</b>"],
      ["'Despite of the rain, we went out.' ->", "<b>Despite the rain, we went out.</b>"],
      ["'One of the boy is missing.' ->", "<b>One of the boys is missing.</b>"]
    ],
    activities: [
      { prompt: "Correct the error: 'We bought new furnitures.' Type the right noun:", answer: "furniture", hint: "'Furniture' is uncountable and never takes -s." },
      { prompt: "Fill in: 'In ___ of the traffic, we arrived early.' (despite / spite)", answer: "spite", hint: "'In ___ of' = 'Despite'." }
    ],
    q: [
      ["easy", "Which sentence is correct?", ["He returned back home.", "He returned home.", "He return back."], 1, "'Return' already means 'go back'."],
      ["easy", "Which noun is always uncountable in English?", ["table", "equipment", "chair"], 1, "Never write 'equipments'."],
      ["medium", "Choose the correct sentence:", ["We discussed about the plan.", "We discussed the plan.", "We discussed on the plan."], 1, "'Discuss' takes a direct object with no preposition."],
      ["medium", "One of the ___ broken.", ["chairs is", "chair is", "chairs are"], 0, "'One of the + plural noun' takes a singular verb ('is')."],
      ["hard", "Which is correct?", ["The team comprises of 11 players.", "The team comprises 11 players.", "The team is comprise 11 players."], 1, "'Comprise' does not take 'of'."]
    ]
  },
  {
    day: 30,
    topic: "WASSCE English Final Review & Exam Strategy",
    intro: "Congratulations on reaching Day 30! Today we tie together grammar, essay timing, comprehension, and oral English for exam day.",
    teach: [
      "<b>Time management:</b> Allocate time strictly—do not spend all your time on Essay and rush Summary.",
      "In <b>Essay</b>, plan 5 minutes before writing; check concord, tenses, and paragraphing.",
      "In <b>Comprehension & Summary</b>, read questions carefully and answer only what is asked.",
      "In <b>Objective (Paper 1)</b>, eliminate clearly wrong options first."
    ],
    detail: `<h4 class="ui">Final Exam Checklist</h4><p>1) <b>Concord:</b> Match subject to verb, ignoring intervening phrases.<br>2) <b>Tenses:</b> Keep past narratives in past tense; watch conditional pairings.<br>3) <b>Essays:</b> Check format (two addresses for formal letters, title + by-line for articles, vocatives for debates).<br>4) <b>Summary:</b> Complete sentences, own words, no examples.<br>5) <b>Proofread:</b> Spend the last 5 minutes fixing spelling, apostrophes, and missing words.</p>`,
    ex: [
      ["'Neither Musa nor his friends ___ ready.'", "<b>are</b> (nearest noun 'friends' is plural)."],
      ["'If she had called, I ___ helped.'", "<b>would have</b> (Type 3 conditional)."],
      ["'The news ___ encouraging.'", "<b>is</b> ('news' is singular)."]
    ],
    activities: [
      { prompt: "Quick check: 'The police ___ investigating the case.' (is / are)", answer: "are", hint: "'Police' is always treated as a plural noun in English." },
      { prompt: "Quick check: 'Physics ___ my favourite subject.' (is / are)", answer: "is", hint: "Subject names ending in -ics take a singular verb." }
    ],
    q: [
      ["easy", "Mathematics ___ an interesting subject.", ["are", "is", "were"], 1, "Academic subjects ending in -ics take a singular verb."],
      ["easy", "She gave me some useful ___.", ["advices", "advice", "advise"], 1, "'Advice' is an uncountable noun."],
      ["medium", "Hardly had we sat down ___ the lights went out.", ["than", "when", "then"], 1, "'Hardly... when' is the standard correlative pair."],
      ["medium", "If I were you, I ___ accept the offer.", ["will", "would", "shall"], 1, "Type 2 conditional pairs 'were' with 'would'."],
      ["hard", "No sooner had he arrived ___ it started raining.", ["when", "than", "that"], 1, "'No sooner... than' is the correct pair."]
    ]
  }
];
