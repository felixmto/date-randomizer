// Live date ideas are loaded dynamically from your Google Apps Script Web App.
// No personal spreadsheet rows or API keys are stored in this public repository.

export const SHEET_CONFIG = {
  defaultWebhookUrl:
    'https://script.google.com/macros/s/AKfycbw4QmNCYFiMR2kkOf8Wl_BU9WXeOHkeGD8Wy7ljfJvxWXPHf9Ug93nb2jbMyjdo7gcb_Q/exec',
};

export const SHEET_DATE_IDEAS = [];

// Curated fresh SF & Bay Area ideas for "Surprise Me w/ a New Idea"
// Tailored to match the bakery, local eats, scenic walks, and cozy evening energy of the sheet.
export const SURPRISE_DATE_IDEAS = [
  // --- SAN FRANCISCO · DAYTIME ---
  {
    id: 'surprise-sf-day-1',
    title: 'Arsicault Kouign-Amann + Clement St Farmers Market + Green Apple Books',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Pastries & Books',
    location: 'Inner Richmond (397 Arguello Blvd & Clement St)',
    notes:
      'Start early for warm flaky kouign-amann at Arsicault, stroll the Sunday Clement St Farmers Market, then pick out a surprise book for each other at Green Apple Books.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-2',
    title: 'Lands End Coastal Trail + Snowy Plovers at Andytown',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Scenic Walk',
    location: 'Outer Richmond / Sutro Baths & Outer Sunset',
    notes:
      'Walk the cypress-lined cliffs overlooking the Golden Gate and explore the Sutro Baths ruins, then reward yourselves with Snowy Plovers and Irish soda bread at Andytown.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-3',
    title: 'Japanese Tea Garden & Conservatory of Flowers + San Tung Wings',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Ghibli Energy',
    location: 'Golden Gate Park & Inner Sunset (1031 Irving St)',
    notes:
      'Sip sencha beside koi ponds and wooden bridges at the Japanese Tea Garden (free for SF residents!), wander the glasshouse conservatory, then share dry-fried chicken wings at San Tung.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-4',
    title: 'Presidio Tunnel Tops Picnic + Crissy Field Waterfront Stroll',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Picnic & Views',
    location: 'Presidio Tunnel Tops (210 Lincoln Blvd)',
    notes:
      'Grab lunch from the rotating food trucks at Tunnel Tops, lounge on the meadow facing the Golden Gate Bridge, and walk down to Warming Hut for hot cocoa by the water.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-5',
    title: 'Dogpatch Pastry Crawl + Minnesota Street Project Galleries',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Art & Coffee',
    location: 'Dogpatch (Neighbor Bakehouse & 1275 Minnesota St)',
    notes:
      'Split a cardamom bun and pistachio croissant at Neighbor Bakehouse, browse free contemporary art galleries at Minnesota Street Project, and relax by the water at Crane Cove Park.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-6',
    title: 'Tartine Morning Buns + Blanket Picnic at Dolores Park',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Classic SF Sun',
    location: 'Mission District (600 Guerrero St & Dolores Park)',
    notes:
      'Grab fresh country bread, morning buns, or sandwiches from Tartine (or Bi-Rite Market), bring a picnic blanket and cards, and soak in the skyline view from the grassy hill.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-7',
    title: 'Bernal Heights Summit Walk + Pinhole Coffee & Black Jet Baking Co.',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Neighborhood Gem',
    location: 'Bernal Heights (Cortland Ave & Bernal Hill)',
    notes:
      'Do a breezy morning loop up Bernal Hill for 360-degree views of the city and bay, then head down to Cortland Ave for playful lattes at Pinhole and pop-tarts at Black Jet.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-8',
    title: 'Outer Sunset Morning: Devil’s Teeth Baking Co. + Ocean Beach Walk',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Coastal Cozy',
    location: 'Outer Sunset (3876 Noriega St & Ocean Beach)',
    notes:
      'Order the famous warm buttermilk biscuit breakfast sandwich, wander along the sand at Ocean Beach, and peek into General Store on Judah St for ceramics and plants.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-9',
    title: 'Hayes Valley Window Shopping + Souvla & Salt & Straw',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Stroll & Treat',
    location: 'Hayes Valley (Hayes St & Octavia St)',
    notes:
      'Browse indie design shops and paper stores along Hayes St, grab Greek frozen yogurt or wraps at Souvla, and people-watch in Patricia’s Green with coffee from Ritual.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-10',
    title: 'de Young Museum + Free Hamon Observation Tower + Botanical Stroll',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Culture & Views',
    location: 'Golden Gate Park (50 Hagiwara Tea Garden Dr)',
    notes:
      'Ride up to the free Hamon Observation Tower for a treetop panorama of Golden Gate Park, explore the galleries, and wander the quiet pathways of the Botanical Garden afterward.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-11',
    title: 'Stonemill Matcha + Valencia Street Stationery & Thrift Crawl',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Matcha & Shops',
    location: 'Mission District (561 Valencia St)',
    notes:
      'Start with a ceremonial matcha latte and yuzu pie at Stonemill Matcha, then pop into Dog Eared Books, vintage boutiques, and local gift shops along Valencia St.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-day-12',
    title: 'Alamo Square Painted Ladies + Divisadero Brunch & Coffee',
    where: 'San Francisco',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Postcard SF',
    location: 'Alamo Square / NoPa (Divisadero St)',
    notes:
      'Pick up pastries from The Mill or b. patisserie nearby, sit on the hillside facing the Painted Ladies, and browse Rare Device and local shops along Divisadero.',
    source: 'surprise',
  },

  // --- SAN FRANCISCO · NIGHTTIME / EVENING ---
  {
    id: 'surprise-sf-night-1',
    title: 'Thursday NightLife at California Academy of Sciences + Inner Sunset Ramen',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'After-Hours Magic',
    location: 'Golden Gate Park (55 Music Concourse Dr) & Irving St',
    notes:
      'Thursdays 6–10 PM (21+): wander the glowing aquarium, rainforest dome, and planetarium with music & cocktails, then grab steaming bowls of ramen in the Inner Sunset.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-2',
    title: 'Live Jazz at Mr. Tipple’s + Late-Night Bites in Hayes Valley',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Lantern-Lit Cozy',
    location: 'Civic Center / Hayes Valley (39 Fell St)',
    notes:
      'Tuck into a dimly lit velvet booth for live jazz sets and craft cocktails (reserve a table ahead!), then take a breezy walk through string-lit Hayes Valley.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-3',
    title: 'Alamo Drafthouse Movie Night + Late-Night Mission Tacos & Churros',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Cozy Cinema',
    location: 'Mission District (2550 Mission St)',
    notes:
      'Catch a repertory film or new release in the gorgeous restored New Mission Theater with food delivered to your seats, then grab warm churros nearby afterward.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-4',
    title: 'Exploratorium After Dark + Embarcadero Waterfront Lights Stroll',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Playful Evening',
    location: 'Pier 15, Embarcadero',
    notes:
      'Thursday nights (6–10 PM, 18+): play with 600+ glowing interactive science and light exhibits without the crowds, then stroll the pier looking out at the illuminated Bay Bridge.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-5',
    title: 'Sunset from Tank Hill + Izakaya Dinner at Rintaro or Marufuku',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Twilight & Izakaya',
    location: 'Cole Valley / Mission or Japantown',
    notes:
      'Watch the city lights flicker on at twilight from hidden Tank Hill (way quieter than Twin Peaks!), then warm up over yakitori, hand-rolled udon, or rich hakata ramen.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-6',
    title: 'Board Game Cafe Evening at The Game Parlour + Mochi Waffles',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Cozy Games',
    location: 'Inner Sunset (1342 Irving St)',
    notes:
      'Pick two-player games from a wall of hundreds of board games while sharing crispy mochi waffles, boba, and savory snacks.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-7',
    title: 'Candlelit Dinner at Dumpling Home + Bi-Rite Creamery Ice Cream Walk',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Foodie Evening',
    location: 'Hayes Valley (298 Gough St) or Mission',
    notes:
      'Share juicy xiao long bao and crispy pan-fried bao (join the waitlist early!), then stroll over for roasted banana or salted caramel scoops.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-8',
    title: 'Ocean Beach Sunset Bonfire + Thermos Cocoa & Warm Hand-Pulled Noodles',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Starry Coast',
    location: 'Ocean Beach Fire Pits (between Stairwells 15–20)',
    notes:
      'Bring firewood, blankets, and marshmallows before dusk to claim a beach fire pit (check Spare the Air status first!), then head into the Sunset for late dinner.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-9',
    title: 'Pinball & Arcade Night at Free Gold Watch + Outer Sunset Pizza',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Retro Fun',
    location: 'Upper Haight (1767 Waller St) / Outer Sunset',
    notes:
      'Play friendly head-to-head pinball in a tucked-away screen-printing shop packed with glowing machines, then grab wood-fired sourdough pizza at Damnfine.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-night-10',
    title: 'North Beach Comedy Night at Cobb’s + Late-Night Cannoli & Espresso',
    where: 'San Francisco',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Laughs & Sweets',
    location: 'North Beach (915 Columbus Ave)',
    notes:
      'Catch a touring stand-up show at Cobb’s Comedy Club, then wander Columbus Ave for freshly filled pistachio cannoli or a slice at Golden Boy Pizza.',
    source: 'surprise',
  },

  // --- SAN FRANCISCO · EITHER ---
  {
    id: 'surprise-sf-either-1',
    title: 'Japantown Treasure Hunt (Kinokuniya & Gachapon) + Matcha Cafe Maiko',
    where: 'San Francisco',
    timeOfDay: 'Either',
    seasonal: 'No',
    vibe: 'Whimsical Stroll',
    location: 'Japantown Peace Plaza (1581 Webster St)',
    notes:
      'Browse Studio Ghibli art books & stationery at Kinokuniya, pick a mystery gachapon capsule for each other, and share matcha soft serve or taiyaki.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-either-2',
    title: 'At-Home Ghibli Movie Night + Homemade Onigiri & Yuzu Soda Bar',
    where: 'San Francisco',
    timeOfDay: 'Either',
    seasonal: 'No',
    vibe: 'Ultra Cozy',
    location: 'Home (Ingredients from Nijiya Market in Japantown)',
    notes:
      'Stop by Nijiya Market for sashimi, furikake, Japanese snacks, and yuzu drinks, then make fresh onigiri together and cozy up for a Miyazaki double feature.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-either-3',
    title: 'Musée Mécanique Vintage Penny Arcade + Aquatic Park Pier Walk',
    where: 'San Francisco',
    timeOfDay: 'Either',
    seasonal: 'No',
    vibe: 'Nostalgic Charm',
    location: 'Pier 45 & Aquatic Park Cove',
    notes:
      'Bring $10 in quarters to play antique mechanical music boxes and fortune tellers at Musée Mécanique, then watch the boats and swimmers along Aquatic Park Pier.',
    source: 'surprise',
  },
  {
    id: 'surprise-sf-either-4',
    title: 'Amoeba Music Vinyl Challenge + Haight-Ashbury Thrift Walk',
    where: 'San Francisco',
    timeOfDay: 'Either',
    seasonal: 'No',
    vibe: 'Creative Date',
    location: 'Haight-Ashbury (1855 Haight St)',
    notes:
      'Give each other a $15 budget to pick out a surprise record or CD at Amoeba, try on funky jackets in nearby vintage shops, and grab warm dumplings or tea.',
    source: 'surprise',
  },

  // --- GENERAL BAY AREA · DAYTIME ---
  {
    id: 'surprise-ba-day-1',
    title: 'Ferry to Sausalito + Waterfront Lunch at Fish. + Floating Homes Walk',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Bay Breeze',
    location: 'Sausalito (Ferry from SF Ferry Building)',
    notes:
      'Ride the ferry across the bay with wind in your hair, grab Dungeness crab rolls or fish tacos on the dock at Fish., and wander the whimsical artistic houseboat docks.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-2',
    title: 'Filoli Historic House & Gardens Stroll + Redwood City Coffee',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Storybook Garden',
    location: 'Woodside (86 Cañada Rd)',
    notes:
      'Pure Studio Ghibli garden energy—16 acres of blooming orchards, brick paths, and reflection pools. Reserve timed tickets ahead and stop for coffee or dim sum on the way back.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-3',
    title: 'Half Moon Bay Coastal Trail + Dad’s Luncheonette Train-Car Lunch',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Coast Road Trip',
    location: 'Half Moon Bay (225 Cabrillo Hwy S)',
    notes:
      'Eat gourmet burgers and mac & cheese from a vintage red caboose at Dad’s Luncheonette, walk the ocean bluff trail, and stop by a farmstand for fresh berries or artichokes.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-4',
    title: 'Berkeley Gourmet Ghetto: Cheese Board Pizza + Rose Garden Views',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'East Bay Classic',
    location: 'North Berkeley (1512 Shattuck Ave & Euclid Ave)',
    notes:
      'Grab the single daily sourdough pizza flavor + green salsa at Cheese Board Collective while live jazz plays, then picnic up at the terraced Berkeley Rose Garden overlooking the Golden Gate.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-5',
    title: 'Point Reyes Day Trip: Bovine Bakery + Cypress Tree Tunnel + Oyster Picnic',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Pastoral Escape',
    location: 'Point Reyes Station & Marin Coast',
    notes:
      'Start with morning buns at Bovine Bakery, pick up local cheese at Cowgirl Creamery, walk under the fairy-tale Cypress Tree Tunnel, and shuck oysters at Hog Island.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-6',
    title: 'Hakone Estate Japanese Gardens in Saratoga + Cupertino Matcha & Boba',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Tranquil Gardens',
    location: 'Saratoga (21000 Big Basin Way) & Cupertino',
    notes:
      'One of the oldest Japanese hillside gardens in the US—bamboo groves, moon bridge, and koi pond. Pair afterward with Taiwanese snacks and tea along Main Street Cupertino.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-7',
    title: 'Muir Woods Redwood Walk + Cozy Pub Lunch at The Pelican Inn',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Forest Magic',
    location: 'Mill Valley / Muir Beach',
    notes:
      'Reserve a morning Muir Woods parking pass in advance to stroll among towering sun-dappled redwoods, then warm up by the fireplace at storybook Tudor cottage Pelican Inn.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-8',
    title: 'Pacifica Mori Point Bluff Hike + Beachfront Coffee & Treats',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Ocean Air',
    location: 'Pacifica (Mori Point & Linda Mar Beach)',
    notes:
      'An easy coastal ridge trail with dramatic crashing waves and wildflowers, followed by warm drinks at Soul Grind Coffee Roasters or watching surfers at Linda Mar.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-9',
    title: 'Oakland Lake Merritt Walk + Grand Lake Farmers Market + Arizmendi',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Sunny Market',
    location: 'Oakland (Grand Lake / Lakeshore Ave)',
    notes:
      'Saturday mornings: wander the lively Grand Lake Farmers Market, grab focaccia & pastries from Arizmendi Bakery, and walk the lakeside bonsai garden at Lake Merritt.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-day-10',
    title: 'Stanford Cantor Arts Center & Rodin Garden + Palo Alto Pastry Stop',
    where: 'Bay Area',
    timeOfDay: 'Daytime',
    seasonal: 'No',
    vibe: 'Art & Campus Stroll',
    location: 'Stanford / Downtown Palo Alto',
    notes:
      'Free admission to the museum and outdoor Rodin Sculpture Garden, followed by an afternoon stroll down University Ave for pastries at Mademoiselle Colette or matcha.',
    source: 'surprise',
  },

  // --- GENERAL BAY AREA · NIGHTTIME / EVENING ---
  {
    id: 'surprise-ba-night-1',
    title: 'Chabot Space & Science Center Evening Telescope Viewing + Montclair Dinner',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Stargazing',
    location: 'Oakland Hills (10000 Skyline Blvd)',
    notes:
      'Fridays & Saturdays (7:30–10:30 PM, weather permitting): look through historic observatory telescopes for free on the observation deck! Grab cozy dinner in Montclair Village beforehand.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-night-2',
    title: 'Grizzly Peak Sunset Overlook + Rockridge Dinner on College Ave',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Golden Twilight',
    location: 'Berkeley Hills / Rockridge (Oakland)',
    notes:
      'Bring warm jackets and watch the whole Bay Area glow amber from Grizzly Peak pullouts at dusk, then head down to College Ave for pasta at Belotti or ramen at Marufuku.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-night-3',
    title: 'Castro Street Night Food Crawl + Late-Night Taiwanese Dessert',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Night Market Vibe',
    location: 'Downtown Mountain View (Castro St)',
    notes:
      'Stroll the car-free string-lit pedestrian blocks of Castro St, split dumplings or skewers, and finish with warm taiyaki or taro shaved snow.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-night-4',
    title: 'Twilight Ferry to Jack London Square + Waterfront Dinner & Jazz',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Harbor Lights',
    location: 'Jack London Square, Oakland',
    notes:
      'Watch the SF skyline sparkle from the ferry deck at dusk, catch a show at Yoshi’s Jazz Club or grab cozy dinner along the marina, and ride the last ferry or BART back.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-night-5',
    title: 'Downtown Los Gatos String-Light Stroll + Cozy Dinner & Gelato',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Charming Town',
    location: 'Downtown Los Gatos (N Santa Cruz Ave)',
    notes:
      'Feels like a tiny storybook European village after dark with glowing tree lights, cute bookstores, cozy Italian or Thai dinner spots, and late gelato.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-night-6',
    title: 'Santana Row Evening Walk + Ramen & Outdoor Patio Dessert',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Lively Evening',
    location: 'San Jose (Santana Row & Valley Fair)',
    notes:
      'Enjoy live acoustic music on the plaza, grab dinner at Ramen Nagi or Din Tai Fung nearby, and linger under the warm fairy lights with gelato or crepes.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-night-7',
    title: 'Pescadero / Half Moon Bay Coast Stargazing + Hot Cocoa Thermos',
    where: 'Bay Area',
    timeOfDay: 'Evening',
    seasonal: 'No',
    vibe: 'Starry Sky',
    location: 'Pescadero State Beach / San Gregorio Coast',
    notes:
      'On a clear moonless night, drive down Hwy 1 with cozy blankets, a stargazing app, and hot cocoa in a thermos—far enough from city lights to see dense stars above the Pacific.',
    source: 'surprise',
  },

  // --- GENERAL BAY AREA · EITHER ---
  {
    id: 'surprise-ba-either-1',
    title: 'San Jose Mitsuwa Marketplace Food Court + BookOff Treasure Hunt',
    where: 'Bay Area',
    timeOfDay: 'Either',
    seasonal: 'No',
    vibe: 'Japan Mini-Trip',
    location: 'West San Jose (675 Saratoga Ave)',
    notes:
      'Eat Hokkaido ramen at Santouka and pastries from Clover Bakery inside Mitsuwa, browse Japanese books & manga, then hunt for retro games/books nearby.',
    source: 'surprise',
  },
  {
    id: 'surprise-ba-either-2',
    title: 'Alameda Antiques & Pinball Museum + Burmese Dinner on Park St',
    where: 'Bay Area',
    timeOfDay: 'Either',
    seasonal: 'No',
    vibe: 'Quirky Island',
    location: 'Alameda (Pacific Pinball Museum, 1510 Webster St)',
    notes:
      'Unlimited play on 90+ historic pinball machines for one flat entry fee, then cross over to Park St for tea leaf salad at Burma Superstar or handcrafted ice cream at Tucker’s.',
    source: 'surprise',
  },
];
