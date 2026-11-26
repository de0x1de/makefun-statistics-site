// Japan in Numbers — data file. All figures are drawn from published
// official statistics of Japan (see the Sources view in the app for the
// exact publications). Values are rounded as noted on each page.

export const kpis = [
  { label: "Total population", value: "123.80 million", note: "Estimate, 1 Oct 2024", delta: "-0.44% on the year" },
  { label: "Share aged 65 and over", value: "29.3%", note: "Highest share on record, 2024", delta: "36.24 million people" },
  { label: "Nominal GDP", value: "¥609 trillion", note: "Calendar 2024, preliminary", delta: "About US$4.0 trillion" },
  { label: "Unemployment rate", value: "2.5%", note: "Annual average, 2024", delta: "Fully employed: 67.81 million" },
  { label: "Births", value: "720,988", note: "Calendar 2024, preliminary", delta: "Deaths: 1,605,298" },
  { label: "Life expectancy", value: "87.14 / 81.09 yrs", note: "Women / men, 2023", delta: "Among the world's longest" },
];

export const populationTrend = [
  { year: 1920, pop: 55.96 }, { year: 1940, pop: 73.11 },
  { year: 1960, pop: 94.30 }, { year: 1970, pop: 104.67 },
  { year: 1980, pop: 117.06 }, { year: 1990, pop: 123.61 },
  { year: 2000, pop: 126.93 }, { year: 2010, pop: 128.06 },
  { year: 2015, pop: 127.09 }, { year: 2020, pop: 126.15 },
  { year: 2024, pop: 123.80 },
];

export const ageGroups = [
  { band: "0–14", share: 11.2, millions: 13.89 },
  { band: "15–64", share: 59.5, millions: 73.68 },
  { band: "65–74", share: 13.3, millions: 16.46 },
  { band: "75 and over", share: 16.0, millions: 19.78 },
];

export const prefectures = [
  { name: "Tokyo", pop: 14047594, area: 2194, capital: "Shinjuku (Tokyo Metropolis)" },
  { name: "Kanagawa", pop: 9237337, area: 2416, capital: "Yokohama" },
  { name: "Osaka", pop: 8837685, area: 1905, capital: "Osaka" },
  { name: "Aichi", pop: 7542415, area: 5173, capital: "Nagoya" },
  { name: "Saitama", pop: 7344765, area: 3798, capital: "Saitama" },
  { name: "Chiba", pop: 6284480, area: 5158, capital: "Chiba" },
  { name: "Hyogo", pop: 5465002, area: 8401, capital: "Kobe" },
  { name: "Hokkaido", pop: 5224614, area: 83424, capital: "Sapporo" },
  { name: "Fukuoka", pop: 5135214, area: 4987, capital: "Fukuoka" },
  { name: "Shizuoka", pop: 3633202, area: 7777, capital: "Shizuoka" },
  { name: "Ibaraki", pop: 2867009, area: 6097, capital: "Mito" },
  { name: "Hiroshima", pop: 2799702, area: 8479, capital: "Hiroshima" },
  { name: "Kyoto", pop: 2578087, area: 4612, capital: "Kyoto" },
  { name: "Miyagi", pop: 2301996, area: 7282, capital: "Sendai" },
  { name: "Niigata", pop: 2201272, area: 12584, capital: "Niigata" },
  { name: "Nagano", pop: 2048614, area: 13562, capital: "Nagano" },
  { name: "Gifu", pop: 1978742, area: 10621, capital: "Gifu" },
  { name: "Tochigi", pop: 1933110, area: 6408, capital: "Utsunomiya" },
  { name: "Gunma", pop: 1939110, area: 6362, capital: "Maebashi" },
  { name: "Okayama", pop: 1888432, area: 7115, capital: "Okayama" },
  { name: "Fukushima", pop: 1833152, area: 13784, capital: "Fukushima" },
  { name: "Mie", pop: 1770254, area: 5774, capital: "Tsu" },
  { name: "Kumamoto", pop: 1738301, area: 7409, capital: "Kumamoto" },
  { name: "Kagoshima", pop: 1588256, area: 9187, capital: "Kagoshima" },
  { name: "Okinawa", pop: 1467480, area: 2281, capital: "Naha" },
];

export const economyTrend = [
  { year: 2015, gdp: 538.0, cpi: 0.8, unemp: 3.4 },
  { year: 2016, gdp: 544.0, cpi: -0.1, unemp: 3.1 },
  { year: 2017, gdp: 561.7, cpi: 0.5, unemp: 2.8 },
  { year: 2018, gdp: 574.2, cpi: 1.0, unemp: 2.4 },
  { year: 2019, gdp: 579.9, cpi: 0.5, unemp: 2.4 },
  { year: 2020, gdp: 551.8, cpi: 0.0, unemp: 2.8 },
  { year: 2021, gdp: 561.0, cpi: -0.2, unemp: 2.8 },
  { year: 2022, gdp: 567.5, cpi: 2.5, unemp: 2.6 },
  { year: 2023, gdp: 591.7, cpi: 3.2, unemp: 2.6 },
  { year: 2024, gdp: 609.3, cpi: 2.7, unemp: 2.5 },
];

export const vitalTrend = [
  { year: 1970, births: 1934239, deaths: 712962 },
  { year: 1980, births: 1576889, deaths: 722801 },
  { year: 1990, births: 1221585, deaths: 820305 },
  { year: 2000, births: 1190547, deaths: 961653 },
  { year: 2010, births: 1071304, deaths: 1197012 },
  { year: 2015, births: 1005677, deaths: 1290444 },
  { year: 2020, births: 840835, deaths: 1372755 },
  { year: 2022, births: 770759, deaths: 1569050 },
  { year: 2023, births: 727277, deaths: 1575858 },
  { year: 2024, births: 720988, deaths: 1605298 },
];

export const lifeFacts = [
  { title: "Households", body: "55.83 million private households were counted in the 2020 Census, with an average of 2.21 persons per household — down from 3.41 in 1970. One-person households are now the most common type, at 38.1% of the total." },
  { title: "Marriage and family", body: "There were 485,063 marriages in 2024 against 182,767 divorces. The mean age at first marriage is 31.1 years for grooms and 29.8 years for brides (2023), and the total fertility rate stood at 1.20 in 2023." },
  { title: "Land and climate", body: "Japan covers 377,975 km² across more than 14,000 islands. About 73% of the land is mountainous, the highest point is Mt Fuji at 3,776 m, and roughly 67% is forested — one of the highest forest shares among developed countries." },
  { title: "Education", body: "99% of children complete compulsory education through lower secondary school, 98.9% progress to upper secondary school, and 60.8% of the 2024 cohort advanced to a university or junior college (School Basic Survey)." },
];

export const sources = [
  "Statistics Bureau, Ministry of Internal Affairs and Communications — Population Census 2020; Population Estimates (October 2024); Labour Force Survey (2024 annual average); Consumer Price Index (2024).",
  "Cabinet Office, Government of Japan — Annual Report on National Accounts: nominal GDP, calendar 2024 (preliminary).",
  "Ministry of Health, Labour and Welfare — Vital Statistics of Japan (2024 preliminary births, deaths, marriages and divorces); Abridged Life Tables 2023; summary of demographic trends (total fertility rate 2023).",
  "Ministry of Education, Culture, Sports, Science and Technology — School Basic Survey 2024 (progression rates).",
  "Geospatial Information Authority of Japan — national land area survey (377,975 km²).",
];
