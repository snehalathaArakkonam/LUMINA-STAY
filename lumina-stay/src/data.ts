import { Hotel } from './types';

export const LUXURY_HOTELS: Hotel[] = [
  {
    id: "h1",
    name: "Aetheria Dome Sanctuary",
    tagline: "Suspended in the Aegean sky, an architectural testament to celestial dome romance.",
    description: "Perched on the absolute highest volcanic cliff of Oia, Aetheria is a masterfully carved cave sanctuary balancing Cycladic architectural heritage with futurist glass structures. Each infinity pool flows seamlessly into the deep blue caldera horizon, promising ultimate visual bliss & unrivaled sunset romance.",
    type: "Cliffside Cave Villa",
    location: "Oia, Santorini",
    country: "Greece",
    latitude: 36.4618,
    longitude: 25.3753,
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/282952722.jpg?k=bc25c1bcc4a41cc3f1869d0eb3924f3c1b4de5e4795646e3292054200a7ea607&o=",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.96,
    reviewsCount: 148,
    pricePerNight: 1450,
    amenities: ["Private Heliport", "Caldera-facing Cliff Gym", "Michelin Cave Bistro", "24/7 Sommelier Service", "Volcanic Heated Spa Pool", "Private Butler Service"],
    moods: ["romantic", "wellness", "solo"],
    safetyScore: 99,
    sustainabilityScore: 94,
    honestStayScore: 98,
    platformPrices: [
      { site: "Lumina Stay Premium", price: 1450, isLumina: true },
      { site: "Booking.com Elite", price: 1620, isLumina: false },
      { site: "Expedia Luxury Privilege", price: 1590, isLumina: false }
    ],
    nearbyAttractions: [
      { name: "Oia Sunset Castle Viewpoint", type: "temple", distance: "0.2 km", rating: 4.9 },
      { name: "Amoudi Seafood Bay", type: "restaurant", distance: "0.8 km", rating: 4.8 },
      { name: "Armeni Secret Cave Beach", type: "nature", distance: "1.5 km", rating: 4.7 }
    ],
    transit: [
      { type: "helipad", name: "Lumina Sovereign Air transfer", time: "12 mins", price: "Complimentary" },
      { type: "cab", name: "Premium Tesla Chauffeur Lift", time: "25 mins", price: "$120" }
    ],
    rooms: [
      {
        id: "h1-r1",
        name: "Aetheria Cave Pavilion",
        description: "Carved from raw caldera volcanic stone, featuring outdoor thermal plunge pool, custom-molded floating king bed, and glass ceiling looking into the Aegean cosmos.",
        pricePerNight: 1450,
        maxGuests: 2,
        size: "95 m²",
        bedType: "Emperor King Imperial",
        amenities: ["Volcanic Hot Tub", "Dyson Styling Studio", "B&O Beoplay soundscape", "Smart Glass Privacy walls"],
        images: ["https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/1a/8f/0f/aris-caves.jpg?w=900&h=500&s=1"]
      },
      {
        id: "h1-r2",
        name: "Celestial Infinity Suite",
        description: "The crown jewel of Santorini. Includes a suspended glass-bottom pool hanging over the ocean cliff, marble steam room, and bespoke caviar fridge.",
        pricePerNight: 2800,
        maxGuests: 4,
        size: "180 m²",
        bedType: "Double Emperor Floating",
        amenities: ["Suspended Canopy Pool", "Private Wine Cave", "Retractable Star Roof", "Personal Chef on Demand"],
        images: ["https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80"]
      }
    ],
    reviews: [
      {
        id: "h1-rv1",
        author: "Eleonora Vance",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        date: "May 15, 2026",
        comment: "An absolute ethereal dreams cape. Floating over the caldera in my private cave suite felt completely celestial. The complimentary helicopter service is incredibly seamless and saves you from the Santorini crowd.",
        category: "luxurious"
      },
      {
        id: "h1-rv2",
        author: "Marcus Aurel",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 4.9,
        date: "April 28, 2026",
        comment: "This is honest luxury. No hidden costs. Pricey, but Lumina Stay's exclusive club price saved us over $170/night compared to luxury travel agencies.",
        category: "honest"
      }
    ],
    aiSummary: "Guests are consistently spellbound by the absolute vertical privacy and dramatic hanging architecture. Lumina Stay users emphasize that the 24/7 personal sommelier and the private cliff-edge heliport make it an unmatched, ultra-exclusive oasis of romance. Recommended highly for high-end romantic occasions.",
    isBestValue: true
  },
  {
    id: "h2",
    name: "Aman Tokyo",
    tagline: "Zen minimalist luxury floating high above the Imperial Palace Gardens.",
    description: "Aman Tokyo occupies the top six floors of the Otemachi Tower, blending urban grandeur with traditional Japanese design. It features grand 30-meter high Washi paper lanterns, custom slide-open Shoji screens, and high-tech stone ofuro soaking baths. Elevate your presence above the bustling city-state with absolute acoustic silence and gorgeous panoramas of Mount Fuji at sunrise.",
    type: "Zen City Sanctuary",
    location: "Chiyoda-ku, Tokyo",
    country: "Japan",
    latitude: 35.6852,
    longitude: 139.7628,
    images: [
      "https://www.datocms-assets.com/101439/1702272528-kanda-myojin-shrine-in-chiyoda.webp?h=640&w=1280&fm=webp",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.99,
    reviewsCount: 195,
    pricePerNight: 1350,
    amenities: ["Private Forest Thermal Springs", "Michelin Traditional Kaiseki", "Zen Archery Dojoroom", "Bamboo Sound bath Studio", "Sandalwood Tea-Masters Salon", "Bespoke Silk Yukata Room Wardrobe"],
    moods: ["wellness", "solo", "romantic", "business"],
    safetyScore: 100,
    sustainabilityScore: 98,
    honestStayScore: 99,
    platformPrices: [
      { site: "Lumina Stay Premium", price: 1350, isLumina: true },
      { site: "Agoda Luxury", price: 1515, isLumina: false },
      { site: "Tablet Hotels Select", price: 1485, isLumina: false }
    ],
    nearbyAttractions: [
      { name: "Imperial Palace Gardens Walkaway", type: "park", distance: "0.2 km", rating: 4.9 },
      { name: "Saga-Toriimoto Heritage Street", type: "museum", distance: "1.2 km", rating: 4.7 }
    ],
    transit: [
      { type: "railway", name: "Otemachi Metro Subway Direct Connection", time: "1 min", price: "Complimentary" },
      { type: "cab", name: "Quiet Lexus LS Chauffeur", time: "30 mins", price: "$90" }
    ],
    rooms: [
      {
        id: "h2-r1",
        name: "Sandalwood Forest Suite",
        description: "A beautiful high-floor sanctuary elevated over Tokyo skyscrapers. Complete with its own hand-finished hot hot stone bath, custom shoji screens, and automated soundscapes.",
        pricePerNight: 1350,
        maxGuests: 2,
        size: "110 m²",
        bedType: "Custom Orthopedic Silk Futon",
        amenities: ["Outdoor Volcanic Onsen", "Natural Sandalwood Diffuser Lounge", "Hand-cracked Matcha Studio", "Premium Ambient Sound Therapy Panel"],
        images: ["https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80"]
      },
      {
        id: "h2-r2",
        name: "Aman Premium Tokyo Penthouse",
        description: "Breathtaking panoramic sky master suite with dual natural ofuro baths, traditional ancient bonsai art, a private sake fridge, and personal multi-course Kaiseki chef dining.",
        pricePerNight: 2600,
        maxGuests: 4,
        size: "245 m²",
        bedType: "Grand Royal Silk Emperor Beds",
        amenities: ["Double Sacred Onsens", "Private Zen Zen-Gardener", "Bespoke Silk Kimonos", "Retractable Wood Panels"],
        images: ["https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"]
      }
    ],
    reviews: [
      {
        id: "h2-rv1",
        author: "Kaito Sato",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        date: "May 20, 2026",
        comment: "This place is a high-altitude portal to peace. There are no city noises. Watching the sunset turn Mount Fuji into a sharp silhouette from our deep volcanic ofuro bath was completely transformative.",
        category: "luxurious"
      }
    ],
    aiSummary: "The jewel of the Tokyo sky. Fuses ancient minimalism with cutting edge sound silencing technology. Reviews highly praise the serene onsen baths, the sandalwood lobby aromas, and the 24/7 dedicated city concierge.",
    isHiddenGem: true
  },
  {
    id: "h3",
    name: "Four Seasons Bora Bora",
    tagline: "Live over pristine marine lagoons inside a breathtaking tropical luxury estate.",
    description: "Rising gently above crystal waters, the Four Seasons Bora Bora represents the absolute pinnacle of overwater French Polynesian prestige. Designed using pure coral stone, hand-woven palm thatch roofs, and clear reinforced glass viewing panels inside the floorboards. Slide directly from your deck into the turquoise lagoon.",
    type: "Overwater Lagoon Estate",
    location: "Motu Tehotu, Bora Bora",
    country: "French Polynesia",
    latitude: -16.4820,
    longitude: -151.7241,
    images: [
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.98,
    reviewsCount: 110,
    pricePerNight: 2100,
    amenities: ["Private Submersible Sea-Glider", "Underwater Tasting Cellar", "Ocean-View Suspended Gym", "Ultra-HD In-Water Cinema", "Full Yacht Marina Access", "Private Marine Ecologist Guide"],
    moods: ["romantic", "family", "wellness"],
    safetyScore: 98,
    sustainabilityScore: 97,
    honestStayScore: 96,
    platformPrices: [
      { site: "Lumina Stay Premium", price: 2100, isLumina: true },
      { site: "Luxury Retreats Direct", price: 2350, isLumina: false },
      { site: "Virtuoso Elite Travel", price: 2400, isLumina: false }
    ],
    nearbyAttractions: [
      { name: "Hanifaru Bay Manta Reserve", type: "nature", distance: "1.2 km", rating: 5.0 },
      { name: "Blue Planet Coral Garden Reef", type: "nature", distance: "0.2 km", rating: 4.9 }
    ],
    transit: [
      { type: "helipad", name: "Premium De Havilland Seaplane Air Taxi", time: "40 mins", price: "$450" },
      { type: "cab", name: "Luxury Speedboat Escort Lift", time: "60 mins", price: "Complimentary" }
    ],
    rooms: [
      {
        id: "h3-r1",
        name: "FS Overwater Coral Villa",
        description: "Elegant layout suspended above the lagoon reef with giant glass viewing salon, infinity salt water pool, custom teak sea stairs, and sunset overwater hammock nets.",
        pricePerNight: 2100,
        maxGuests: 2,
        size: "160 m²",
        bedType: "Emperor Plush Floating Silk",
        amenities: ["Horizon Salt Pool", "Built-In Glass Floor Panels", "Outdoor Lagoon Staircase", "Acoustics by McIntosh Laboratories"],
        images: ["https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80"]
      },
      {
        id: "h3-r2",
        name: "Lumina Sovereign Water Mansion",
        description: "Two master bedrooms, giant dynamic private spiral water slide descending into the turquoise ocean, panoramic health spa, and private speedboat captain.",
        pricePerNight: 4300,
        maxGuests: 6,
        size: "420 m²",
        bedType: "Triple Sovereign King Beds",
        amenities: ["30-meter Ocean Slide", "Submerged Glass Dining Room", "Full Pro Gym Pavilion", "Dedicated Private Captain"],
        images: ["https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80"]
      }
    ],
    reviews: [
      {
        id: "h3-rv1",
        author: "Sienna de Luca",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        date: "May 02, 2026",
        comment: "I've stayed in luxury overwaters globally, but Velaa stands in its own stratosphere. Waking up to sharks and rays swimming literally under our bed through the hand-polished crystal glass panels is unforgettable.",
        category: "luxurious"
      }
    ],
    aiSummary: "Fuses dreamscape coral preservation with unmatched private water sports. Highly recommended for couples seeking absolute ocean privacy. Beautiful water slide options are available in our customizable suites."
  },
  {
    id: "h4",
    name: "The Oberoi Udaivilas",
    tagline: "Live like modern royalty inside a sweeping, manicured luxury Indian lake-palace.",
    description: "Located on the banks of Rajasthan's Lake Pichola, The Oberoi Udaivilas is spread over fifty acres of lush, manicured gardens and wild reserve sanctuaries. Its architecture is an exquisite tribute to Mewar's historic palace pavilions, with hand-painted gold-leaf frescoes, grand arches, and reflecting pools wrapping around premium rooms.",
    type: "Palatial Heritage Resort",
    location: "Udaipur, Rajasthan",
    country: "India",
    latitude: 24.5772,
    longitude: 73.6738,
    images: [
      "https://r1imghtlak.ibcdn.com/99ca5ca4fadd11e88c1a0242ac110002.jpg",
      "https://media.cntraveller.com/photos/66e953ba24afbe862c67d683/16:9/w_2560%2Cc_limit/The-Oberoi-Udaivilas%2C-Udaipur__2018_Chandni----the-al-fresco-dining---The-Oberoi-Udaivilas%2C-Udaipur.jpg",
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/200701171221095738-c25ec52d-49f3-48df-b29d-cdfa065ce162.jpg"
    ],
    rating: 4.94,
    reviewsCount: 155,
    pricePerNight: 950,
    amenities: ["Private French Rose Gardens", "Equestrian Training Academy", "Vintage Bordeaux Reserve Cellar", "Royal Banquet Grand Salon", "Gold-Plated Heating Pool", "Antique Grand Piano Hall"],
    moods: ["romantic", "family", "business"],
    safetyScore: 97,
    sustainabilityScore: 89,
    honestStayScore: 95,
    platformPrices: [
      { site: "Lumina Stay Premium", price: 950, isLumina: true },
      { site: "Relais & Chateaux List", price: 1100, isLumina: false },
      { site: "LHW Leading Suite Club", price: 1080, isLumina: false }
    ],
    nearbyAttractions: [
      { name: "City Palace Mewar Historical Hall", type: "museum", distance: "2.3 km", rating: 4.9 },
      { name: "Lake Pichola Private Sunset cruise", type: "nature", distance: "1.0 km", rating: 4.8 }
    ],
    transit: [
      { type: "cab", name: "Vintage Rolls Royce Escort Lift", time: "45 mins", price: "$220" },
      { type: "railway", name: "High-Speed TGV Tours Station Chauffeur", time: "15 mins", price: "Complimentary" }
    ],
    rooms: [
      {
        id: "h4-r1",
        name: "Sovereign Royal Chamber",
        description: "Lavishly royal chamber decorated with original 18th-century gold leaf frames, hand-painted ceiling frescoes, real marble fireplaces, and custom modern state-of-the-art bedding.",
        pricePerNight: 950,
        maxGuests: 2,
        size: "115 m²",
        bedType: "Royal Sovereign Canopy Bed",
        amenities: ["Original Open Fireplace", "Private Herb Perfumery", "Baccarat Crystal Chandelier", "Bespoke Caviar & Truffle Tray"],
        images: ["https://images.unsplash.com/photo-1590053132130-d12513470fcf?auto=format&fit=crop&w=800&q=80"]
      },
      {
        id: "h4-r2",
        name: "Mewar Sovereign Palace Wing",
        description: "An incredibly expansive, multi-room state suite that replicates the classic Chateau style of Versailles, including a grand banquet room, private terrace, and a Steinway grand piano.",
        pricePerNight: 2400,
        maxGuests: 5,
        size: "340 m²",
        bedType: "Double King Tufted Sovereign",
        amenities: ["Steinway Grand Model S", "Bespoke Rose Butler", "Private Sommelier Vault", "Gold-Accented Spa Room"],
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"]
      }
    ],
    reviews: [
      {
        id: "h4-rv1",
        author: "Charlotte Dupond",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        date: "May 10, 2026",
        comment: "Stately, poetic, and absolutely unforgettable. Wandering the private rose gardens with morning tea made me feel like an ancient queen. The level of classic hospitality and modern intelligence is a rare, gorgeous blend.",
        category: "insightful"
      }
    ],
    aiSummary: "Deeply appreciated for its historical preservation and spectacular classic Indian gardens. Reviewers point to the palace boat ride and private courtyard dining list as must-try luxury activities."
  },
  {
    id: "h5",
    name: "Taj Lake Palace",
    tagline: "A floating marble palace on Udaipur's Lake Pichola, offering sublime royal living.",
    description: "Rising like a white marble mirage from the calm waters of Lake Pichola, Taj Lake Palace is an iconic floating sanctuary. Built in 1746 as a pleasure palace, this heritage estate boasts majestic domes, corridors, lily ponds, and grand courtyards. Royal butlers attend to every whim, carrying on centuries-old traditions of Rajasthani hospitality.",
    type: "Floating Marble Palace",
    location: "Udaipur, Rajasthan",
    country: "India",
    latitude: 24.5756,
    longitude: 73.6800,
    images: [
      "https://s7ap1.scene7.com/is/image/incredibleindia/lake-palace-udaipur-rajasthan-1-attr-hero?qlt=82&ts=1742197086437",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.97,
    reviewsCount: 139,
    pricePerNight: 1100,
    amenities: ["Historic Royal Butler Service", "Private Lake Pichola Boat Charter", "Aura Lily Pond Courtyard", "Jiva heritage Wellness Spa", "Royal Rajasthani Gastronomy Salon", "Mewar Palace Vintage Car Lift"],
    moods: ["romantic", "wellness", "solo"],
    safetyScore: 99,
    sustainabilityScore: 93,
    honestStayScore: 97,
    platformPrices: [
      { site: "Lumina Stay Premium", price: 1100, isLumina: true },
      { site: "Taj Royal Club", price: 1250, isLumina: false },
      { site: "Virtuoso Ultra Select", price: 1220, isLumina: false }
    ],
    nearbyAttractions: [
      { name: "City Palace Mewar Complex", type: "museum", distance: "0.5 km", rating: 4.9 },
      { name: "Jag Mandir Island Palace", type: "nature", distance: "1.0 km", rating: 4.8 }
    ],
    transit: [
      { type: "cab", name: "Royal Vintage Car Pickup", time: "40 mins", price: "Complimentary" },
      { type: "boat", name: "Private Udaipur Solar Boat Shuttle", time: "10 mins", price: "Complimentary" }
    ],
    rooms: [
      {
        id: "h5-r1",
        name: "Historic Royal Suite",
        description: "Regal suite offering panoramic vistas of the lake and City Palace. Silk drapes, ornate wooden furniture, original Mewar art, and royal butler call panel.",
        pricePerNight: 1100,
        maxGuests: 2,
        size: "95 m²",
        bedType: "Royal Maharaja Canopy King",
        amenities: ["Original Lake-View Balcony", "Direct Butler Service Line", "Baccarat Crystal Sconces", "Traditional Indian Aromatherapy Kits"],
        images: ["https://www.theleela.com/the-leela-palace-udaipur/accomodation/royal-suite"]
      },
      {
        id: "h5-r2",
        name: "Grand Royal Chandra Prakash Suite",
        description: "Unrivaled high-dome suite displaying golden-leaf carvings, antique swing, a hand-painted glass ceiling, and a giant private bath facing the reflection pool.",
        pricePerNight: 2700,
        maxGuests: 4,
        size: "220 m²",
        bedType: "Double Maharaja Velvet Kings",
        amenities: ["Private Lake Terrace", "Antique Gilded Wood Swing", "Vintage Mewar Tea Set", "Rosewater pool grotto access"],
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"]
      }
    ],
    reviews: [
      {
        id: "h5-rv1",
        author: "Lavanya Sharma",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        date: "May 10, 2026",
        comment: "An absolute fairytale. Floating in the middle of Lake Pichola with historic white marble all around. Waking up to the sunrise of Udaipur over the water is a memory I will cherish forever.",
        category: "luxurious"
      }
    ],
    aiSummary: "Celebrated globally as the ultimate floating marble fairytale palace. Best guest reviews highlight the majestic Mewari royal reception, traditional rose-petal showers upon arrival, and exceptional boat dinners over Pichola.",
    isBestValue: false
  },
  {
    id: "h6",
    name: "Six Senses Zighy Bay",
    tagline: "Unwind at a private rustic resort nestled against dramatic cliffs and pristine desert beaches.",
    description: "Nestled on a sandy beach below jagged canyon walls on Oman's Musandam Peninsula, Six Senses Zighy Bay is a private beachfront escape. Features spectacular private pool villas crafted from indigenous stone and rustic poles, sustainable marine harvests, and therapeutic Arabian sands.",
    type: "Rustic Luxury Cove Resort",
    location: "Musandam Peninsula, Dibba",
    country: "Oman",
    latitude: 26.2755,
    longitude: 56.2730,
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1491466424936-e304919aada7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1473116763269-255ea7604ad6?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.96,
    reviewsCount: 122,
    pricePerNight: 1150,
    amenities: ["Private Cove Lagoon", "Dramatic Cliffs Helicopter Landing", "Arabian Hammam & Detox", "Sunset Yacht Charters", "Organic Beach Farm Restaurant", "Personal Paraglider Arrival Support"],
    moods: ["wellness", "romantic", "solo"],
    safetyScore: 99,
    sustainabilityScore: 97,
    honestStayScore: 98,
    platformPrices: [
      { site: "Lumina Stay Premium", price: 1150, isLumina: true },
      { site: "Kiwi Collection VIP", price: 1290, isLumina: false },
      { site: "Mr & Mrs Smith Boutique", price: 1260, isLumina: false }
    ],
    nearbyAttractions: [
      { name: "Zighy Bay Paraglide Launching Peak", type: "nature", distance: "0.5 km", rating: 5.0 },
      { name: "Musandam Fjords Private Yacht Anchor", type: "nature", distance: "2.5 km", rating: 4.9 }
    ],
    transit: [
      { type: "cab", name: "Premium 4x4 Mountain Chauffeur Ascent", time: "45 mins", price: "Complimentary" },
      { type: "helipad", name: "Lumina Muscat Private Heli Transit", time: "25 mins", price: "$320" }
    ],
    rooms: [
      {
        id: "h6-r1",
        name: "Zighy Pool Villa",
        description: "Traditional sun-bleached sandstone design featuring massive private swimming pool, sand garden shower, and luxury linens made of natural fibers.",
        pricePerNight: 1150,
        maxGuests: 2,
        size: "125 m²",
        bedType: "Classic Arabian Emperor Slumber",
        amenities: ["Bespoke Private Pool", "Natural Herb Aromatherapy Shampoos", "Full organic minibar selection", "24/7 Barefoot Butler Service"],
        images: ["https://images.unsplash.com/photo-1491466424936-e304919aada7?auto=format&fit=crop&w=800&q=80"]
      },
      {
        id: "h6-r2",
        name: "Zighy Retreat Master Bed",
        description: "Expansive cliff facing retreat with giant infinity edge swimming pool, private gymnasium, steam room, and outdoor traditional dining pavilion.",
        pricePerNight: 2900,
        maxGuests: 4,
        size: "310 m²",
        bedType: "Dual Sandstone Arabian King Beds",
        amenities: ["Cliff Edge Infinity Pool", "Private Hammam chamber", "Retractable Star Gazing Deck", "Personal paragliding escort"],
        images: ["https://images.unsplash.com/photo-1473116763269-255ea7604ad6?auto=format&fit=crop&w=800&q=80"]
      }
    ],
    reviews: [
      {
        id: "h6-rv1",
        author: "Zayd Al-Mansoori",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        date: "April 18, 2026",
        comment: "Incredibly remote, pristine and peaceful. Paragliding into the bay to check in is hands down the most amazing luxury entrance in the world.",
        category: "luxurious"
      }
    ],
    aiSummary: "Flawless luxury village design in Oman. Offers active adrenaline-pumping arrivals (paragliding), extreme beach wellness, organic hand-made cuisine, and superb mental decompressive properties."
  }
];
