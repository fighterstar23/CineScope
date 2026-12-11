// Sample catalogue. Every title, rating, synopsis and cast name is fictional demo data.
// Optional: add a poster image URL as `p: 'https://...'` to any movie. If it fails to load, a generated poster is shown instead.
window.MOVIES = [
  { id: 1, t: 'The Last Lighthouse', y: 2024, g: ['Drama', 'Mystery'], r: 8.4, m: 128, s: 'A retired keeper returns to a storm-battered island to find the lamp still burning, and a logbook written in his own handwriting.' },
  { id: 2, t: 'Neon Meridian', y: 2023, g: ['Sci-Fi', 'Thriller'], r: 8.1, m: 119, s: 'In a city that never sees daylight, a night-shift courier discovers a package that predicts tomorrow.' },
  { id: 3, t: 'Paper Moons', y: 2022, g: ['Romance', 'Drama'], r: 7.6, m: 104, s: 'Two set designers fall for each other across a decade of cancelled productions and borrowed apartments.' },
  { id: 4, t: 'Iron Tide', y: 2024, g: ['Action', 'Adventure'], r: 7.4, m: 132, s: 'A salvage crew races a rising ocean to recover a sunken vault before a rival fleet does.' },
  { id: 5, t: 'Hollow Orchard', y: 2021, g: ['Horror', 'Mystery'], r: 7.2, m: 98, s: 'A family inherits an apple farm where every tree bears fruit in the shape of a missing neighbor.' },
  { id: 6, t: 'Midnight Express Lane', y: 2023, g: ['Comedy', 'Crime'], r: 7.0, m: 101, s: 'Three grocery cashiers plan the most polite heist the suburbs have ever seen.' },
  { id: 7, t: 'Solstice Run', y: 2025, g: ['Adventure', 'Family'], r: 7.8, m: 110, s: 'Twin siblings cross a mountain range in one day to deliver a letter before the longest sunset of the year.' },
  { id: 8, t: "The Cartographer's Daughter", y: 2020, g: ['Drama', 'Adventure'], r: 8.0, m: 138, s: 'After her father vanishes, a young mapmaker follows his unfinished charts into uncharted desert.' },
  { id: 9, t: 'Static Bloom', y: 2022, g: ['Sci-Fi', 'Drama'], r: 7.9, m: 112, s: 'A radio astronomer receives a signal that sounds exactly like her late mother humming.' },
  { id: 10, t: 'Glass Harbor', y: 2019, g: ['Crime', 'Thriller'], r: 8.2, m: 125, s: 'A dock inspector uncovers a smuggling ring hidden inside a famous aquarium.' },
  { id: 11, t: 'Velvet Thunder', y: 2024, g: ['Action', 'Comedy'], r: 6.8, m: 106, s: 'A washed-up stunt double is mistaken for a secret agent at a film festival.' },
  { id: 12, t: 'Ember & Ash', y: 2021, g: ['Fantasy', 'Adventure'], r: 7.5, m: 144, s: 'A blacksmith and a fallen knight carry the last ember of a dying kingdom across the frozen north.' },
  { id: 13, t: 'Quiet Frequencies', y: 2025, g: ['Thriller', 'Sci-Fi'], r: 8.3, m: 116, s: 'A sound engineer realizes the hum in a new hit song is a countdown.' },
  { id: 14, t: 'The Understudy', y: 2018, g: ['Comedy', 'Drama'], r: 7.3, m: 99, s: 'On opening night, the lead disappears and the one actor who knows every line finally gets his cue.' },
  { id: 15, t: 'Cold Harvest', y: 2020, g: ['Horror', 'Thriller'], r: 6.9, m: 102, s: 'A snowed-in farming town begins to notice who is missing from the winter feast.' },
  { id: 16, t: 'Saffron Skies', y: 2023, g: ['Romance', 'Comedy'], r: 7.1, m: 108, s: 'Rival food truck owners are forced to share one festival pitch and one very small kitchen.' },
  { id: 17, t: 'Outpost Nine', y: 2022, g: ['Sci-Fi', 'Action'], r: 7.7, m: 121, s: 'A skeleton crew on a remote station must hold the line when the supply ship never arrives.' },
  { id: 18, t: 'Lanternfish', y: 2024, g: ['Animation', 'Family'], r: 8.5, m: 94, s: 'A small glowing fish leads a lost submarine through the darkest trench in the ocean.' },
  { id: 19, t: 'The Longest August', y: 2019, g: ['Drama'], r: 8.6, m: 147, s: 'One sweltering month, three generations, and a house that has to be sold by September.' },
  { id: 20, t: 'Rust Kingdom', y: 2021, g: ['Fantasy', 'Action'], r: 7.0, m: 135, s: 'In a land of clockwork giants, a mechanic rebuilds the one machine that can stop a war.' }
];
window.TRENDING = [18, 13, 2, 19, 7, 1, 10, 17];
window.CAST_POOL = ['Mara Ellison', 'Tobias Reyes', 'Ines Calloway', 'Dario Voss', 'Priya Anand', 'Jonas Okafor', 'Lena Whitford', 'Mateo Brandt', 'Sora Tanabe', 'Elise Marchetti', 'Caleb Strand', 'Noor Haddad', 'Felix Ardent', 'Yara Lindqvist', 'Oscar Beaumont', 'Tessa Nakamura', 'Ravi Castellan', 'Hana Petrov', 'Leo Marlowe', 'Imani Duquette', 'Aurelio Finch', 'Greta Solheim', 'Kofi Merriweather', 'Vera Lindholm'];
