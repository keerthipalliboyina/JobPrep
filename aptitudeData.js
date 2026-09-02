const aptitudeData = {

"Quantitative Aptitude": [
{
title: "Number System",
youtube: "CareerRide Number System Aptitude",
formulas: [
"LCM × HCF = Product of two numbers (a × b)",
"Sum of first n natural numbers = n(n + 1) / 2",
"Sum of squares of first n natural numbers = n(n + 1)(2n + 1) / 6",
"Sum of cubes of first n natural numbers = [n(n + 1) / 2]^2",
"Divisibility Rules: 2 (even last digit), 3 (sum of digits div by 3), 4 (last 2 digits div by 4), 8 (last 3 digits div by 8), 9 (sum of digits div by 9), 11 (diff of alternating sums is 0 or div by 11)."
],
tricks: [
"Unit digit of a power repeats in cycles of 4 (cyclicity of 2, 3, 7, 8 is 4).",
"Remainder theorem: (a + b) % m = ((a % m) + (b % m)) % m."
],
practice: [
"IndiaBIX Number System Practice",
"GeeksforGeeks Quantitative Aptitude Numbers",
"PrepInsta Quantitative Numbers"
]
},

{
title: "Percentages",
youtube: "CareerRide Percentage Aptitude",
formulas: [
"Percentage = (Value / Total) × 100",
"Percentage Increase = (Increase / Original Value) × 100",
"Percentage Decrease = (Decrease / Original Value) × 100",
"Successive Percentage Change = (a + b + (ab / 100))%",
"If A is r% more than B, B is [r / (100 + r)] × 100% less than A."
],
tricks: [
"Fraction shortcuts: 1/2 = 50%, 1/3 = 33.33%, 1/4 = 25%, 1/5 = 20%, 1/6 = 16.67%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%.",
"x% of y = y% of x (e.g., 16% of 50 = 50% of 16 = 8)."
],
practice: [
"IndiaBIX Percentage",
"PrepInsta Percentages",
"GeeksforGeeks Percentage MCQs"
]
},

{
title: "Profit and Loss",
youtube: "CareerRide Profit and Loss",
formulas: [
"Gain (Profit) = Selling Price (SP) - Cost Price (CP)",
"Loss = Cost Price (CP) - Selling Price (SP)",
"Gain % = (Gain / CP) × 100",
"Loss % = (Loss / CP) × 100",
"SP = [(100 + Gain%) / 100] × CP",
"SP = [(100 - Loss%) / 100] × CP",
"Discount = Marked Price (MP) - SP; Discount % = (Discount / MP) × 100"
],
tricks: [
"When two items are sold at the same price, one at x% gain and other at x% loss, overall is always a loss of (x / 10)^2 %.",
"False weights: Gain % = [Error / (True Value - Error)] × 100."
],
practice: [
"IndiaBIX Profit & Loss",
"PrepInsta Profit and Loss",
"GeeksforGeeks Profit and Loss"
]
},

{
title: "Simple & Compound Interest",
youtube: "CareerRide Simple and Compound Interest",
formulas: [
"Simple Interest (SI) = (P × R × T) / 100",
"Total Amount (A) = P + SI = P[1 + (RT / 100)]",
"Compound Interest (CI) Amount = P[1 + (R / 100)]^T",
"CI = Amount - Principal = P([1 + (R / 100)]^T - 1)",
"Difference between CI and SI for 2 years = P(R / 100)^2",
"Difference between CI and SI for 3 years = P(R / 100)^2 × [(300 + R) / 100]"
],
tricks: [
"Rule of 72: Doubling time for compound interest ≈ 72 / R years.",
"Half-yearly compounding: Rate becomes R/2, Time becomes 2T."
],
practice: [
"IndiaBIX Simple Interest",
"IndiaBIX Compound Interest",
"GeeksforGeeks Interest Practice"
]
},

{
title: "Ratio and Proportion & Mixtures",
youtube: "CareerRide Ratio and Proportion",
formulas: [
"If a:b = c:d, then Product of Extremes (a × d) = Product of Means (b × c)",
"Compounded Ratio of (a:b) and (c:d) is (ac : bd)",
"Duplicate Ratio of a:b is a^2 : b^2; Sub-duplicate is √a : √b",
"Rule of Alligation: (Cheaper Quantity / Dearer Quantity) = (Dearer Price - Mean Price) / (Mean Price - Cheaper Price)"
],
tricks: [
"To combine a:b and b:c, multiply both ratios to make the common term equal.",
"Repeated dilution formula: Final pure liquid = Initial Volume × [1 - (Removed / Initial)]^n."
],
practice: [
"IndiaBIX Ratio and Proportion",
"PrepInsta Mixtures and Alligations"
]
},

{
title: "Time and Work & Pipes and Cisterns",
youtube: "CareerRide Time and Work",
formulas: [
"Work = Time × Efficiency",
"If A does a work in n days, A's 1 day work = 1 / n",
"If A and B do work in x and y days, together they take (xy) / (x + y) days.",
"Chain Rule: (M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2",
"Inlet pipe fills at rate 1/x per hour; Outlet pipe empties at rate 1/y per hour. Net rate = (1/x - 1/y)."
],
tricks: [
"Use Total Work = LCM of individual times to assign integer work units and compute individual efficiencies.",
"Negative work represents emptying or leakage."
],
practice: [
"IndiaBIX Time and Work",
"IndiaBIX Pipes and Cistern",
"GeeksforGeeks Time and Work"
]
},

{
title: "Time, Speed, Distance & Trains",
youtube: "CareerRide Time Speed Distance",
formulas: [
"Speed = Distance / Time",
"Conversion: x km/hr = x × (5 / 18) m/s; y m/s = y × (18 / 5) km/hr",
"Average Speed (equal distances) = (2xy) / (x + y)",
"Relative Speed (Opposite Direction) = S1 + S2",
"Relative Speed (Same Direction) = |S1 - S2|",
"Time to cross a pole / stationary man = Length of train / Speed of train",
"Time to cross platform / bridge = (Length of train + Length of platform) / Speed"
],
tricks: [
"Boats & Streams: Downstream Speed (u) = Boat + Stream; Upstream Speed (v) = Boat - Stream.",
"Speed in still water = (u + v) / 2; Speed of stream = (u - v) / 2."
],
practice: [
"IndiaBIX Time Speed Distance",
"IndiaBIX Problems on Trains",
"IndiaBIX Boats and Streams"
]
},

{
title: "Permutations, Combinations & Probability",
youtube: "CareerRide Permutation and Combination",
formulas: [
"nPr (Arrangements where order matters) = n! / (n - r)!",
"nCr (Selections where order does NOT matter) = n! / [r! × (n - r)!]",
"nCr = nC(n - r)",
"Circular Permutation of n objects = (n - 1)!",
"Probability P(E) = Number of favorable outcomes / Total possible outcomes",
"P(A ∪ B) = P(A) + P(B) - P(A ∩ B); For mutually exclusive events, P(A ∩ B) = 0."
],
tricks: [
"Together trick: Tie objects that must stay together into 1 single bundle.",
"Never together = Total Arrangements - Arrangements where they are together."
],
practice: [
"IndiaBIX Permutation and Combination",
"IndiaBIX Probability",
"GeeksforGeeks Probability"
]
},

{
title: "Clocks and Calendars",
youtube: "CareerRide Clocks and Calendars",
formulas: [
"Angle between hands of a clock = |30H - (11/2)M| degrees",
"Speed of Hour Hand = 0.5 degrees per minute; Speed of Minute Hand = 6 degrees per minute.",
"Relative speed between minute and hour hand = 5.5 degrees per minute (55 minute spaces in 60 mins).",
"Hands coincide 22 times in 24 hours; Hands are at right angles 44 times in 24 hours.",
"Leap Year: Divisible by 4, except century years which must be divisible by 400 (e.g. 2000 is leap, 1900 is not).",
"Odd days: Ordinary year has 1 odd day (365 = 52 weeks + 1 day); Leap year has 2 odd days."
],
tricks: [
"In any clock, at H hours, the hands are at right angles at (5H ± 15) × (12/11) minutes.",
"100 years have 5 odd days, 200 years have 3 odd days, 300 years have 1 odd day, 400 years have 0 odd days."
],
practice: [
"IndiaBIX Clock Questions",
"IndiaBIX Calendar Questions"
]
}
],

"Logical Reasoning": [
{
title: "Blood Relations",
youtube: "CareerRide Blood Relations",
tricks: [
"Draw standard Family Tree: Horizontal line for siblings (-), Double line for married couples (=), Vertical line for generation gaps (|).",
"Use symbols for gender: [+] or Square for Male, [-] or Circle for Female.",
"Always start from yourself ('Pointing to a photograph, he said... My father's only son -> Myself')."
],
practice: [
"IndiaBIX Blood Relations",
"PrepInsta Blood Relations",
"GeeksforGeeks Blood Relations"
]
},

{
title: "Seating Arrangement & Puzzles",
youtube: "CareerRide Seating Arrangement",
tricks: [
"Linear Arrangement: Facing North (Right is your right, Left is your left); Facing South (Right is your left, Left is your right).",
"Circular Arrangement: Facing Center (Right is Anti-Clockwise, Left is Clockwise); Facing Outside (Right is Clockwise, Left is Anti-Clockwise).",
"Always fix definite direct statements first (e.g. 'A sits third to the left of B'), then connect conditional clues."
],
practice: [
"IndiaBIX Seating Arrangement",
"PrepInsta Circular Seating",
"GeeksforGeeks Puzzles"
]
},

{
title: "Coding-Decoding & Series",
youtube: "CareerRide Coding Decoding",
tricks: [
"Remember letter positions: EJOTY (5, 10, 15, 20, 25) and CFILORUX (3, 6, 9, 12, 15, 18, 21, 24).",
"Opposite letter pairs (sum = 27): AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN.",
"Check common series patterns: Differences, Multiplications, Squares/Cubes (n^2 ± 1, n^3 ± 1), Alternating series."
],
practice: [
"IndiaBIX Coding Decoding",
"IndiaBIX Number Series",
"IndiaBIX Letter and Symbol Series"
]
},

{
title: "Direction Sense",
youtube: "CareerRide Direction Sense",
tricks: [
"Standard Cardinal Compass: North (Top), South (Bottom), East (Right), West (Left).",
"Remember: Right turn = 90° Clockwise; Left turn = 90° Anti-Clockwise.",
"Use Pythagoras Theorem for shortest straight-line distance: Distance = √(Base^2 + Height^2)."
],
practice: [
"IndiaBIX Direction Sense Test",
"PrepInsta Direction Sense"
]
},

{
title: "Syllogisms & Venn Diagrams",
youtube: "CareerRide Syllogism",
tricks: [
"Standard Quantifiers: All A are B (Subset), Some A are B (Intersection), No A is B (Disjoint), Some A are not B.",
"Rule: A conclusion is DEFINITELY TRUE only if it holds in EVERY possible Venn diagram.",
"Complementary Pairs (Either-Or): 1) 'Some A are B' + 'No A is B', 2) 'All A are B' + 'Some A are not B'."
],
practice: [
"IndiaBIX Syllogism",
"IndiaBIX Venn Diagrams"
]
}
],

"Verbal Ability": [
{
title: "Reading Comprehension",
youtube: "CareerRide Reading Comprehension",
tips: [
"Reverse Strategy: Skim the questions first before reading the passage to identify focus keywords.",
"Identify Tone & Main Idea: Pay attention to transitional pivot words (However, Although, Furthermore, In contrast).",
"Avoid outside knowledge: Base all answers strictly on the author's statements in the passage."
],
practice: [
"IndiaBIX Reading Comprehension",
"GeeksforGeeks Verbal Ability RC",
"PrepInsta Reading Comprehension"
]
},

{
title: "Error Spotting & Sentence Correction",
youtube: "CareerRide Error Spotting",
tips: [
"Subject-Verb Agreement: Singular subjects take singular verbs ('The group of students IS going').",
"Parallelism: Elements in a list must have matching grammatical form ('He likes swimming, running, and biking').",
"Modifiers: Ensure descriptive clauses directly touch the noun they modify.",
"Tenses: Match past/present tense consistency across dependent clauses."
],
practice: [
"IndiaBIX Spotting Errors",
"IndiaBIX Sentence Correction",
"PrepInsta Sentence Improvement"
]
},

{
title: "Vocabulary, Synonyms & Antonyms",
youtube: "CareerRide Vocabulary",
tips: [
"Root Words, Prefixes & Suffixes (e.g. 'Bene' = Good, 'Mal' = Bad, 'Chron' = Time, 'Omni' = All).",
"Context Clues: Use sentence tone and surrounding contrast words to deduce unfamiliar word meanings.",
"Elimination Method: Group answer options into positive vs negative connotations."
],
practice: [
"IndiaBIX Synonyms",
"IndiaBIX Antonyms",
"IndiaBIX One Word Substitution"
]
},

{
title: "Para Jumbles & Fill in the Blanks",
youtube: "CareerRide Para Jumbles",
tips: [
"Identify the Opening Sentence: Must introduce the independent subject/topic without ambiguous pronouns (He, She, It, These).",
"Find Mandatory Pairs: Look for cause-and-effect links, chronological order, acronym followed by full form.",
"Identify the Concluding Sentence: Usually begins with Hence, Therefore, Thus, Finally."
],
practice: [
"IndiaBIX Ordering of Sentences",
"IndiaBIX Paragraph Formation",
"IndiaBIX Selecting Words"
]
}
]

};