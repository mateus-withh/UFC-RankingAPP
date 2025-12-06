export const initialRankings = [
  {
    position: 0,
    id: 1,
    name: "Leon Edwards",
    category: "Welterweight",
    record: "22-3-0 (1NC)",
    image_url: "https://a.espncdn.com/combiner/i?img=/i/headshots/mma/players/full/3932929.png",
    nickname: "Rocky",
    age: 32,
    height: "6'2\"",
    weight: "170 lbs",
    country: "England",
    fighting_out_of: "Birmingham, England",
    recent_fights: [
      { opponent: "Colby Covington", result: "W", method: "Decision", date: "2023-12-16", event: "UFC 296" },
      { opponent: "Kamaru Usman", result: "W", method: "Decision", date: "2023-03-18", event: "UFC 286" },
      { opponent: "Kamaru Usman", result: "W", method: "KO", date: "2022-08-20", event: "UFC 278" }
    ],
    title_defenses: 2,
    next_fight: null,
    career_history: [
      { date: "2022-08-20", event: "UFC 278", opponent: "Kamaru Usman", result: "W", method: "KO", round: 5, time: "4:04" },
      { date: "2021-06-12", event: "UFC 263", opponent: "Nate Diaz", result: "W", method: "Decision", round: 5, time: "5:00" }
    ]
  },
  {
    position: 1,
    id: 2,
    name: "Belal Muhammad",
    category: "Welterweight",
    record: "23-3-0",
    image_url: "https://a.espncdn.com/combiner/i?img=/i/headshots/mma/players/full/3158585.png",
    nickname: "Remember the Name",
    age: 35,
    height: "5'11\"",
    weight: "170 lbs",
    country: "USA",
    fighting_out_of: "Chicago, Illinois",
    recent_fights: [
      { opponent: "Gilbert Burns", result: "W", method: "Decision", date: "2023-05-06", event: "UFC 288" },
      { opponent: "Sean Brady", result: "W", method: "TKO", date: "2022-10-22", event: "UFC 280" },
      { opponent: "Vicente Luque", result: "W", method: "Decision", date: "2022-04-16", event: "UFC on ESPN 34" }
    ],
    title_defenses: 0,
    next_fight: null,
    career_history: [
      { date: "2023-05-06", event: "UFC 288", opponent: "Gilbert Burns", result: "W", method: "Decision", round: 3, time: "5:00" },
      { date: "2022-10-22", event: "UFC 280", opponent: "Sean Brady", result: "W", method: "TKO", round: 2, time: "4:47" }
    ]
  },
  {
    position: 2,
    id: 3,
    name: "Shavkat Rakhmonov",
    category: "Welterweight",
    record: "18-0-0",
    image_url: "https://a.espncdn.com/combiner/i?img=/i/headshots/mma/players/full/4423880.png",
    nickname: "Nomad",
    age: 29,
    height: "6'1\"",
    weight: "170 lbs",
    country: "Kazakhstan",
    fighting_out_of: "Almaty, Kazakhstan",
    recent_fights: [
      { opponent: "Stephen Thompson", result: "W", method: "Submission", date: "2023-12-16", event: "UFC 296" },
      { opponent: "Geoff Neal", result: "W", method: "Submission", date: "2023-03-04", event: "UFC 285" },
      { opponent: "Neil Magny", result: "W", method: "Submission", date: "2022-06-25", event: "UFC on ESPN 38" }
    ],
    title_defenses: 0,
    next_fight: null,
    career_history: [
      { date: "2023-12-16", event: "UFC 296", opponent: "Stephen Thompson", result: "W", method: "Submission", round: 2, time: "4:56" },
      { date: "2023-03-04", event: "UFC 285", opponent: "Geoff Neal", result: "W", method: "Submission", round: 3, time: "4:17" }
    ]
  }
];

export const weightClasses = [
  { id: 'welterweight', name: 'Welterweight', limit: '170 lbs' },
  { id: 'middleweight', name: 'Middleweight', limit: '185 lbs' },
  { id: 'lightweight', name: 'Lightweight', limit: '155 lbs' },
  { id: 'heavyweight', name: 'Heavyweight', limit: '265 lbs' },
  { id: 'featherweight', name: 'Featherweight', limit: '145 lbs' },
  { id: 'lightheavyweight', name: 'Light Heavyweight', limit: '205 lbs' },
  { id: 'bantamweight', name: 'Bantamweight', limit: '135 lbs' },
  { id: 'flyweight', name: 'Flyweight', limit: '125 lbs' }
];