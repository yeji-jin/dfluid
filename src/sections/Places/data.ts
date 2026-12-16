import type { Place, YearRange } from '@/src/sections/Places/type'
import ny from '@/assets/card-ny.jpg'
import paris from '@/assets/card-paris.jpg'
import gate from '@/assets/card-gate.jpg'
import sydney from '@/assets/card-sydney.jpg'
import taj from '@/assets/card-taj.jpg'
import pisa from '@/assets/card-pisa.png'
import sagrada from '@/assets/card-sagrada-familia.png'
import fallingwater from '@/assets/card-fallingwater.png'
import basil from '@/assets/card-saint-basils.png'

export const YEARS = [1000, 1300, 1700, 2000] as const

export const continents = ['All', 'Asia', 'Europe', 'America', 'Oceania'] as const
export const initialRange: YearRange = [YEARS[0], YEARS[1]]

export const places: Place[] = [
  {
    title: 'Italy, Pisa',
    continent: 'Europe',
    year: 1173,
    image: pisa,
    id: 'pisa',
    alt: 'The leaning white bell tower beside the cathedral and baptistery.',
    text: 'The Leaning Tower of Pisa, or simply the Tower of Pisa, is the freestanding bell tower of Pisa Cathedral. Its famous tilt is especially striking when seen beside the straight walls of the cathedral and the curved roof of the baptistery in the same square.',
  },
  {
    title: 'Spain, Sagrada Familia',
    continent: 'Europe',
    year: 1882,
    image: sagrada,
    id: 'sagrada',
    alt: 'Sculpted stone spires rising over the ornate Nativity façade.',
    text: 'The Basilica i Temple Expiatori de la Sagrada Família is a church in the Eixample district of Barcelona, Catalonia, Spain. Antoni Gaudí drew on forms found in nature for the branching columns of the nave and the intricate details of the façades.',
  },
  {
    title: 'US, Fallingwater',
    continent: 'America',
    year: 1935,
    image: fallingwater,
    id: 'fallingwater',
    alt: 'Stacked terraces extending over a waterfall among green trees.',
    text: 'Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Laurel Highlands of southwest Pennsylvania, the house extends over a waterfall on Bear Run. Broad terraces echo the rock ledges along the stream.',
  },
  {
    title: "Russia, Saint Basil's Cathedral",
    continent: 'Europe',
    year: 1555,
    image: basil,
    id: 'basil',
    alt: 'Striped onion domes and red brick towers against a blue sky.',
    text: "The Cathedral of Vasily the Blessed, known in English as Saint Basil's Cathedral, stands on Red Square in Moscow. Seen from the square, each dome has a distinct silhouette, with spirals, stripes and diamond patterns in vivid colors.",
  },
  {
    id: 'taj',
    title: 'India, Taj Mahal',
    continent: 'Asia',
    year: 1632,
    image: taj,
    alt: 'A white marble dome reflected in a long garden pool.',
    text: 'A long pool draws the eye from the garden gate to the marble mausoleum in Agra. Four minarets frame the central dome. As the light changes, the carved surfaces shift from soft pink to brilliant white.',
  },
  {
    id: 'sydney',
    title: 'Australia, Sydney Opera House',
    continent: 'Oceania',
    year: 1959,
    image: sydney,
    alt: 'White shell roofs beside boats crossing Sydney Harbour.',
    text: 'From the harbour, the overlapping roofs of the Opera House resemble sails. A broad flight of steps leads from the waterfront to the concert halls on Bennelong Point.',
  },
  {
    id: 'gate',
    title: 'US, Golden Gate Bridge',
    continent: 'America',
    year: 1933,
    image: gate,
    alt: 'Orange suspension towers spanning blue water by a rocky headland.',
    text: 'Two orange towers mark the entrance to San Francisco Bay. From the hills above the strait, the curve of each suspension cable stands out against the water and the fog rolling in from the Pacific.',
  },
  {
    id: 'paris',
    title: 'France, Eiffel Tower',
    continent: 'Europe',
    year: 1887,
    image: paris,
    alt: 'The iron tower silhouetted above the Seine at dusk.',
    text: 'Built for the 1889 Paris exhibition, the tower rises from four wide iron legs on the Champ de Mars. Across the Seine, the terraces of the Trocadéro offer a view of its entire lattice structure.',
  },
  {
    id: 'ny',
    title: 'US, Statue of Liberty',
    continent: 'America',
    year: 1886,
    image: ny,
    alt: 'A green copper figure lifting a torch against blue sky.',
    text: 'On Liberty Island in New York Harbor, a copper figure holds a torch above a seven-rayed crown. The green surface is a patina that developed as the copper weathered in the harbour air.',
  },
]
