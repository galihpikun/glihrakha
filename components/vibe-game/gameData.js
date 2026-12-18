export const INITIAL_PLAYER = {
  maxHp: 140,
  hp: 140,
  maxMp: 30,
  mp: 30,
  vibeShiftUsed: false,
};

export const INITIAL_ENEMIES = [
  {
    id: "abdul",
    name: "Abdul",
    title: "The Balanced One",
    maxHp: 34,
    hp: 34,
    minDmg: 8,
    maxDmg: 11,
    flavor: [
      "calculates trajectory and strikes with precision.",
      "executes standard combat protocol.",
      "readies a measured counter-attack.",
    ],
  },
  {
    id: "agung",
    name: "Agung",
    title: "The Quick One",
    maxHp: 30,
    hp: 30,
    minDmg: 6,
    maxDmg: 10,
    flavor: [
      "dashes forward with sudden rapid strikes!",
      "weaves through shadows with playful agility.",
      "delivers a lightning-fast jab!",
    ],
  },
  {
    id: "naim",
    name: "Naim",
    title: "The Heavy Tank",
    maxHp: 40,
    hp: 40,
    minDmg: 9,
    maxDmg: 13,
    flavor: [
      "stands like an iron pillar and delivers a crushing blow.",
      "charges through defenses with brutal momentum.",
      "unleashes an earth-shaking hammer strike.",
    ],
  },
];

export const COMMANDS = [
  {
    id: "attack",
    index: "01",
    name: "ATTACK",
    mpCost: 0,
    needsTarget: true,
    desc: "Standard kinetic strike. Deals 14–18 DMG.",
    minDmg: 14,
    maxDmg: 18,
  },
  {
    id: "evade",
    index: "02",
    name: "EVADE",
    mpCost: 0,
    needsTarget: false,
    desc: "Defensive stance. -65% enemy DMG next phase.",
  },
  {
    id: "overdrive",
    index: "03",
    name: "OVERDRIVE",
    mpCost: 12,
    needsTarget: true,
    desc: "Discharges stored kinetic power. Deals 30–34 DMG.",
    minDmg: 30,
    maxDmg: 34,
  },
  {
    id: "quick_circuit",
    index: "04",
    name: "QUICK CIRCUIT",
    mpCost: 5,
    needsTarget: true,
    desc: "Low-latency energy pulse. Deals 18–22 DMG.",
    minDmg: 18,
    maxDmg: 22,
  },
  {
    id: "vibe_shift",
    index: "05",
    name: "VIBE SHIFT",
    isUnique: true,
    mpCost: 0,
    needsTarget: false,
    desc: "Signature frequency reset. +25 HP, +8 MP. ONE USE ONLY.",
    healHp: 25,
    healMp: 8,
  },
];

export const CAR_ASCII = `
       .____________________.
      /  __   |   __   |   / \\
     /  /  \\  |  /  \\  |  /   \\
  .__\\_/____\\_|_/____\\_|_/_____|__.
  | [##]                     [##] |
  '-(O)-----------------------(O)-'
`;

export const TROPHY_ASCII = `
        ___________
       '._==_==_=_.'
       .-\\:      /-.
      | (|:.     |) |
       '-|:.     |-'
         \\::.    /
          '::. .'
            ) (
          _.' '._
         \`"""""""\`
`;

export const SKULL_ASCII = `
      .---.
     /     \\
    | () () |
     \\  ^  /
      |||||
`;
