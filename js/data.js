/* =========================================================================
   Core Quiz & Lore Data: 6 Axes, 18 Interleaved Questions,
   14 Calibrated Society Colors, and 16 Original-Trilogy Characters
   ========================================================================= */

(function (global) {
  'use strict';

  const BQC = (global.BQC = global.BQC || {});

  const AXES = [
    { id: 'ambition', name: 'Ambition', short: 'Ambition', desc: 'Drive to lead, conquer, and rise vs. contentment & grounding' },
    { id: 'logic',    name: 'Logic',    short: 'Logic',    desc: 'Analytical precision & systems thinking vs. gut instinct' },
    { id: 'autonomy', name: 'Autonomy', short: 'Autonomy', desc: 'Independent maverick & rule-breaker vs. order & duty' },
    { id: 'grit',     name: 'Grit',     short: 'Grit',     desc: 'Resilience, physicality, and composure under pressure' },
    { id: 'empathy',  name: 'Empathy',  short: 'Empathy',  desc: 'Emotional intelligence, diplomacy, and reading people' },
    { id: 'craft',    name: 'Craft',    short: 'Craft',    desc: 'Building, mastering a skill, technical or artistic creation' }
  ];

  const LIKERT_OPTIONS = [
    { value: 1, label: 'Strongly Disagree', key: '1' },
    { value: 2, label: 'Disagree',          key: '2' },
    { value: 3, label: 'Neutral',           key: '3' },
    { value: 4, label: 'Agree',             key: '4' },
    { value: 5, label: 'Strongly Agree',    key: '5' }
  ];

  // 18 coworker-friendly questions interleaved across 3 rounds of 6 axes
  // (3 questions per axis: 2 forward-scored, 1 reverse-scored; no adjacent axis repeats)
  const QUESTIONS = [
    // Round 1 (axes: 0, 1, 2, 3, 4, 5)
    { text: "When a high-stakes project has no clear owner, I naturally step up to take command.", axis: 0, reverse: false },
    { text: "I trust my gut instinct and emotional read of a situation more than a spreadsheet.", axis: 1, reverse: true },
    { text: "If a rule or process gets in the way of the right outcome, I have no problem bending or ignoring it.", axis: 2, reverse: false },
    { text: "I prefer environments where conflict is minimal and the pace stays steady and predictable.", axis: 3, reverse: true },
    { text: "I can usually tell what someone in a meeting is actually thinking before they say a word.", axis: 4, reverse: false },
    { text: "I prefer big-picture strategy and delegation over getting into the technical weeds myself.", axis: 5, reverse: true },

    // Round 2 (axes: 3, 0, 5, 1, 4, 2)
    { text: "When everything goes sideways at the worst possible moment, I stay calm and lock in.", axis: 3, reverse: false },
    { text: "I would rather master my own quiet corner of the world than compete for a seat at the top.", axis: 0, reverse: true },
    { text: "I get deeply absorbed in building, fixing, designing, or perfecting something with my own hands or mind.", axis: 5, reverse: false },
    { text: "In a heated debate, I focus on objective data and structural flaws rather than how everyone feels.", axis: 1, reverse: false },
    { text: "I'd rather deliver a blunt, uncomfortable truth than spend energy managing someone's reaction.", axis: 4, reverse: true },
    { text: "Clear hierarchy, chain of command, and established protocols make teams perform at their best.", axis: 2, reverse: true },

    // Round 3 (axes: 0, 4, 1, 3, 2, 5)
    { text: "I am energized by ambitious, long-term goals—even when the odds are stacked against me.", axis: 0, reverse: false },
    { text: "Building genuine trust and harmony between people is one of my strongest superpowers.", axis: 4, reverse: false },
    { text: "I enjoy breaking complex, messy systems down into clean, predictable rules.", axis: 1, reverse: false },
    { text: "I take pride in pushing through exhaustion or tough obstacles that would make others quit.", axis: 3, reverse: false },
    { text: "I do my best work when given total freedom to improvise rather than following a strict playbook.", axis: 2, reverse: false },
    { text: "Seeing a tangible, well-crafted result of my work matters more to me than public recognition.", axis: 5, reverse: false }
  ];

  // All 14 Society Colors calibrated to balanced 6D target vectors
  // Vector order: [Ambition, Logic, Autonomy, Grit, Empathy, Craft]
  const COLORS = [
    {
      id: 'gold',
      name: 'Gold',
      archetype: 'The Sovereign Strategist',
      role: 'Leadership, Strategy & Command',
      colorHex: '#D4AF37',
      textHex: '#F3D059',
      glowRgba: 'rgba(212, 175, 55, 0.25)',
      idealVector: [92, 68, 62, 86, 36, 34],
      description: "Driven, commanding, and relentlessly competitive. You naturally step into the vacuum of leadership, think three moves ahead, and expect excellence from yourself and everyone around you.",
      notableCharacters: [
        { name: 'Virginia "Mustang" au Augustus', note: 'Brilliant reformer who leads with intellect and vision.' },
        { name: 'Sevro au Barca', note: 'Fiercely loyal maverick who breaks every rule to win.' },
        { name: 'Victra au Julii', note: 'Unapologetically fierce, sharp, and relentlessly capable.' },
        { name: 'Cassius au Bellona', note: 'Guided by honor, charisma, and a heavy sense of duty.' }
      ]
    },
    {
      id: 'silver',
      name: 'Silver',
      archetype: 'The Venture Architect',
      role: 'Finance, Enterprise & Logistics',
      colorHex: '#CBD5E1',
      textHex: '#E2E8F0',
      glowRgba: 'rgba(203, 213, 225, 0.22)',
      idealVector: [90, 86, 78, 34, 48, 40],
      description: "Sharp, opportunistic, and fluent in leverage. You see the hidden economy behind every room and know how to turn raw ideas into scalable empires.",
      notableCharacters: [
        { name: 'Regulus ag Sun (Quicksilver)', note: 'Visionary financier who built a shadow empire.' },
        { name: 'Society Role', note: 'Real-world archetype: Founders, dealmakers, and strategic operators.' }
      ]
    },
    {
      id: 'white',
      name: 'White',
      archetype: 'The Moral Compass',
      role: 'Philosophy, Law & Arbiter of Order',
      colorHex: '#F8FAFC',
      textHex: '#FFFFFF',
      glowRgba: 'rgba(248, 250, 252, 0.22)',
      idealVector: [40, 80, 15, 52, 86, 34],
      description: "Measured, principled, and serene under chaos. People come to you for impartial judgment, ethical clarity, and the long-term perspective everyone else misses.",
      notableCharacters: [
        { name: 'The Guild of Whites', note: 'Arbiters of law, ceremony, and institutional memory.' },
        { name: 'Society Role', note: 'Real-world archetype: Mediators, ethicists, and trusted advisors.' }
      ]
    },
    {
      id: 'copper',
      name: 'Copper',
      archetype: 'The Systems Bureaucrat',
      role: 'Administration, Policy & Operations',
      colorHex: '#C87533',
      textHex: '#E89B5A',
      glowRgba: 'rgba(200, 117, 51, 0.25)',
      idealVector: [74, 88, 15, 40, 26, 56],
      description: "The master of frameworks, budgets, and organizational machinery. While others argue over grand speeches, you are the one who actually knows how to make the system run.",
      notableCharacters: [
        { name: 'Timony cu Podginus', note: 'Shrewd administrator who mastered the levers of Martian governance.' },
        { name: 'Society Role', note: 'Real-world archetype: Ops leads, program managers, and process architects.' }
      ]
    },
    {
      id: 'blue',
      name: 'Blue',
      archetype: 'The Void Navigator',
      role: 'Piloting, Spatial Logic & Fleet Command',
      colorHex: '#3B82F6',
      textHex: '#60A5FA',
      glowRgba: 'rgba(59, 130, 246, 0.25)',
      idealVector: [58, 88, 34, 74, 24, 72],
      description: "Cool-headed, hyper-analytical, and synchronized with complex machinery. You thrive in high-velocity environments where split-second precision beats emotion every time.",
      notableCharacters: [
        { name: 'Orion xe Aquarii', note: 'Fearless, razor-sharp fleet commander with unmatched tactical instincts.' },
        { name: 'Society Role', note: 'Real-world archetype: Systems engineers, pilots, and incident commanders.' }
      ]
    },
    {
      id: 'yellow',
      name: 'Yellow',
      archetype: 'The Empirical Scientist',
      role: 'Medicine, Research & Discovery',
      colorHex: '#EAB308',
      textHex: '#FACC15',
      glowRgba: 'rgba(234, 179, 8, 0.24)',
      idealVector: [36, 92, 48, 32, 74, 80],
      description: "Curious, methodical, and quietly brilliant. You want to understand how the universe works at a fundamental level—and use that knowledge to solve real problems.",
      notableCharacters: [
        { name: 'Dr. Virany', note: 'Dedicated physician and researcher committed to healing.' },
        { name: 'Society Role', note: 'Real-world archetype: Researchers, clinicians, and data scientists.' }
      ]
    },
    {
      id: 'green',
      name: 'Green',
      archetype: 'The Codebreaker',
      role: 'Software, Networks & Digital Architecture',
      colorHex: '#10B981',
      textHex: '#34D399',
      glowRgba: 'rgba(16, 185, 129, 0.25)',
      idealVector: [40, 82, 80, 34, 30, 86],
      description: "Inventive, unconventional, and fluent in systems. You love finding elegant hacks, automating the boring stuff, and building digital worlds from scratch.",
      notableCharacters: [
        { name: "The Sons' Tech Cells", note: 'Hackers and network architects who kept the Rising invisible.' },
        { name: 'Society Role', note: 'Real-world archetype: Software engineers, tinkerers, and security specialists.' }
      ]
    },
    {
      id: 'violet',
      name: 'Violet',
      archetype: 'The Visionary Creator',
      role: 'Art, Design & Bio-Sculpting',
      colorHex: '#A855F7',
      textHex: '#C084FC',
      glowRgba: 'rgba(168, 85, 247, 0.25)',
      idealVector: [50, 36, 90, 28, 74, 90],
      description: "Expressive, boundary-pushing, and obsessed with originality. You refuse to color inside the lines and bring beauty, narrative, and bold imagination to everything you touch.",
      notableCharacters: [
        { name: 'Mickey the Carver', note: 'Eccentric artistic genius who reshaped the fate of the Worlds.' },
        { name: 'Society Role', note: 'Real-world archetype: Designers, writers, and creative directors.' }
      ]
    },
    {
      id: 'orange',
      name: 'Orange',
      archetype: 'The Master Builder',
      role: 'Engineering, Mechanics & Infrastructure',
      colorHex: '#F97316',
      textHex: '#FB923C',
      glowRgba: 'rgba(249, 115, 22, 0.25)',
      idealVector: [30, 70, 62, 78, 42, 94],
      description: "Pragmatic, resourceful, and hands-on. Give you a broken engine and a tight deadline, and you'll have it running better than factory spec before anyone finishes complaining.",
      notableCharacters: [
        { name: 'Harnassus & Fleet Engineers', note: 'The mechanical geniuses keeping starships and cities alive.' },
        { name: 'Society Role', note: 'Real-world archetype: Mechanical engineers, builders, and pragmatic problem-solvers.' }
      ]
    },
    {
      id: 'gray',
      name: 'Gray',
      archetype: 'The Tactical Professional',
      role: 'Security, Discipline & Field Operations',
      colorHex: '#64748B',
      textHex: '#94A3B8',
      glowRgba: 'rgba(148, 163, 184, 0.25)',
      idealVector: [38, 62, 15, 94, 36, 64],
      description: "Unflappable, loyal, and razor-sharp under pressure. You don't need the spotlight—you value preparation, clear comms, and having your team's back when it counts.",
      notableCharacters: [
        { name: 'Holiday ti Nakamura', note: 'Ice-cold tactician, fiercely loyal and endlessly dependable.' },
        { name: 'Trigg ti Nakamura', note: 'Calm, brave, and unshakable under impossible odds.' }
      ]
    },
    {
      id: 'brown',
      name: 'Brown',
      archetype: 'The Unshakable Backbone',
      role: 'Stewardship, Sustenance & Continuity',
      colorHex: '#92400E',
      textHex: '#D97706',
      glowRgba: 'rgba(217, 119, 6, 0.24)',
      idealVector: [16, 50, 24, 68, 84, 78],
      description: "Grounded, observant, and quietly indispensable. You notice the small details everyone else overlooks and keep the entire ecosystem running smoothly without ego.",
      notableCharacters: [
        { name: 'The Stewards of the Worlds', note: 'The quiet force of caretakers, chefs, and logistics keepers.' },
        { name: 'Society Role', note: 'Real-world archetype: The dependable teammates who keep every project alive.' }
      ]
    },
    {
      id: 'obsidian',
      name: 'Obsidian',
      archetype: 'The Unbreakable Vanguard',
      role: 'Protection, Strength & Primal Honor',
      colorHex: '#475569',
      textHex: '#E2E8F0',
      glowRgba: 'rgba(226, 232, 240, 0.2)',
      idealVector: [48, 18, 68, 96, 28, 60],
      description: "Fierce, protective, and forged in fire. You speak with actions rather than empty words, and once someone earns your trust, you will walk through a storm for them.",
      notableCharacters: [
        { name: 'Ragnar Volarus', note: 'A shield of immense strength with a deeply poetic heart.' },
        { name: 'Sefi the Quiet', note: 'Stoic, commanding leader who carries the weight of her people.' }
      ]
    },
    {
      id: 'pink',
      name: 'Pink',
      archetype: 'The Master Diplomat',
      role: 'Emotional Intelligence, Influence & Grace',
      colorHex: '#EC4899',
      textHex: '#F472B6',
      glowRgba: 'rgba(236, 72, 153, 0.25)',
      idealVector: [56, 62, 62, 18, 96, 34],
      description: "Perceptive, articulate, and effortlessly tuned in to human motivation. You read the room in seconds and navigate delicate social dynamics with poise and precision.",
      notableCharacters: [
        { name: 'Matteo', note: 'Sharp-witted mentor with impeccable taste and fierce devotion.' },
        { name: 'Theodora', note: 'Master of intelligence, diplomacy, and quiet political influence.' }
      ]
    },
    {
      id: 'red',
      name: 'Red',
      archetype: 'The Spark of Grit',
      role: 'Heart, Resilience & Grassroots Courage',
      colorHex: '#DC2626',
      textHex: '#F87171',
      glowRgba: 'rgba(220, 38, 38, 0.25)',
      idealVector: [64, 34, 84, 86, 84, 66],
      description: "Passionate, defiant, and fiercely loyal to your people. You don't bow to pretension—you lead with heart, humor, and the stubborn courage to build a better world.",
      notableCharacters: [
        { name: 'Darrow of Lykos', note: 'Born a Helldiver, forged into the Reaper who broke the chains.' },
        { name: 'Dancer', note: 'Strategic, compassionate heart of the Martian underground.' },
        { name: 'Eo of Lykos', note: 'Unbreakable spirit whose song ignited a revolution.' }
      ]
    }
  ];

  // 16 Iconic, Spoiler-Safe Original Trilogy Characters in the same 6D vector space
  // Vector order: [Ambition, Logic, Autonomy, Grit, Empathy, Craft]
  const CHARACTERS = [
    { name: 'Darrow of Lykos', colorId: 'red', vector: [96, 72, 85, 98, 70, 68], blurb: "Relentless, adaptive, and fueled by loyalty. You refuse to accept the rules of a rigged game—you'd rather change the paradigm entirely." },
    { name: 'Virginia "Mustang" au Augustus', colorId: 'gold', vector: [90, 95, 55, 78, 82, 55], blurb: "Brilliant, diplomatic, and ten steps ahead. You combine razor-sharp analytical rigor with genuine empathy to build systems that actually last." },
    { name: 'Sevro au Barca', colorId: 'gold', vector: [55, 55, 98, 95, 50, 75], blurb: "Chaotic good incarnate. You hate corporate polish, thrive in the trenches, and are fiercely, unconditionally loyal to your inner circle." },
    { name: 'Victra au Julii', colorId: 'gold', vector: [92, 70, 72, 92, 42, 48], blurb: "Bold, unapologetic, and razor-sharp. You don't wait for permission—you command the room and back up every word with results." },
    { name: 'Cassius au Bellona', colorId: 'gold', vector: [82, 55, 40, 86, 65, 60], blurb: "Charismatic, principled, and deeply driven by personal honor. You care about doing things the right way, even when it's the hardest path." },
    { name: 'Ragnar Volarus', colorId: 'obsidian', vector: [52, 35, 65, 99, 68, 62], blurb: "Quiet strength paired with a fierce moral core. You protect the people you care about without hesitation and let your actions speak." },
    { name: 'Dancer', colorId: 'red', vector: [68, 65, 80, 82, 88, 65], blurb: "The steady, principled organizer. You see the human cost behind every decision and rally people through trust and conviction." },
    { name: 'Eo of Lykos', colorId: 'red', vector: [75, 30, 95, 88, 90, 50], blurb: "Fiercely idealistic and fearless. You refuse to settle for a small life and inspire others to imagine something far greater." },
    { name: 'Holiday ti Nakamura', colorId: 'gray', vector: [48, 72, 28, 94, 52, 72], blurb: "The ultimate professional. Calm under fire, tactically sharp, and the exact person everyone wants on their side during a crisis." },
    { name: 'Orion xe Aquarii', colorId: 'blue', vector: [68, 96, 48, 86, 28, 88], blurb: "Pure tactical velocity. You process complex systems at lightning speed and thrive when the stakes are highest." },
    { name: 'Matteo', colorId: 'pink', vector: [55, 68, 52, 55, 95, 72], blurb: "Witty, refined, and razor-perceptive. You elevate everyone around you with honest feedback, style, and deep emotional intelligence." },
    { name: 'Theodora', colorId: 'pink', vector: [60, 82, 42, 58, 96, 52], blurb: "A master of quiet influence and reading between the lines. You know what's really happening in every room long before anyone else." },
    { name: 'Regulus ag Sun (Quicksilver)', colorId: 'silver', vector: [94, 92, 82, 48, 45, 55], blurb: "Audacious, analytical, and relentlessly forward-looking. You spot opportunities years early and aren't afraid to disrupt the status quo." },
    { name: 'Mickey the Carver', colorId: 'violet', vector: [58, 48, 96, 38, 72, 98], blurb: "A brilliant, eccentric visionary. You live to create the impossible and treat your craft as a form of rebellion." },
    { name: 'Fitchner au Barca', colorId: 'gold', vector: [76, 78, 88, 80, 62, 55], blurb: "Deceptively laid-back, secretly playing 4D chess. People underestimate you at their own peril." },
    { name: 'Kavax au Telemanus', colorId: 'gold', vector: [62, 48, 52, 90, 92, 45], blurb: "Warm, boisterous, and fiercely protective. You lead with generosity, humor, and an unshakable sense of family." }
  ];

  BQC.DATA = {
    AXES,
    LIKERT_OPTIONS,
    QUESTIONS,
    COLORS,
    CHARACTERS
  };
})(window);
