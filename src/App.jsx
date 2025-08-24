import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "./App.css";

function App() {
  const [results, setResults] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [activeType, setActiveType] = useState(null);

  const personalityMap = {
    adventurous: [
      {
        name: "Kenya",
        flag: "/public/flags/Kenya-Flag.png",
        slides: [
          { type: "video", url: "/videos/zebra.mp4" },
          {
            type: "list",
            url: "/public/images/ken1.jpg",
            title: "✅ THINGS TO CONSIDER BEFORE VISITING KENYA",
            content: [
              "Yellow fever vaccination may be required.",
              "Best time to visit: June to October (dry season).",
              "Local currency is Kenyan Shilling (KES); mobile money (M-Pesa) widely used.",
              "English and Swahili are widely spoken.",
              "Dress modestly, especially in rural and coastal areas.",
              "Be cautious at night; stick with registered guides.",
              "Coastal areas are hot and humid; highlands are cooler.",
              "Tap water is not safe to drink, get bottled water.",
              "Carry cash for rural areas; not all places accept cards.",
              "Respect local customs and wildlife regulations.",
            ],
          },

          {
            type: "list",
            url: "/images/ken1.jpg",
            title: "🌟 TOP ATTRACTIONS IN KENYA",
            content: [
              "🐘 Safari in Maasai Mara; See Big Five & Wildebeest Migration.",
              "🏞 Amboseli National Park; Elephants with Mt. Kilimanjaro views.",
              "🦒 Giraffe Centre; Hand-feed Rothschild giraffes in Nairobi.",
              "🦁 Sheldrick Wildlife Trust; Rescue center for baby elephants.",
              "🏖 Diani Beach; Snorkeling, kite surfing on white-sand beaches.",
              "🏙 Nairobi National Park; Safari minutes from city center.",
              "🧗‍♂️ Mount Kenya; Hike Africa’s second-highest mountain.",
              "🚤 Lake Naivasha; Boat safari with hippos & birds.",
              "🦓 Hell’s Gate; Biking, hiking, and dramatic landscapes.",
              "🛍 Maasai Market; Crafts, jewelry, local fabrics in Nairobi.",
            ],
          },
          {
            type: "list",
            url: "/public/images/ken1.jpg",
            title: "TOURIST VISA REQUIREMENTS",
            content: ["Visa on arrival for most"],
          },
        ],
      },
      {
        name: "New Zealand",
        flag: "/public/flags/New-Zealand-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/newzealand2.mp4" },
          {
            type: "list",
            url: "/public/images/newzealand1.jpeg",
            title: "✅ THINGS TO CONSIDER BEFORE YOU VISIT NEW ZEALAND",
            content: [
              "Best time to visit: December to February (summer) for hiking and beaches.",
              "English is the official language.",
              "Local currency is New Zealand Dollar (NZD); cards widely accepted.",
              "Tap water is safe to drink.",
              "Drive on the left; roads are well-maintained but rural areas can be winding.",
              "Mobile coverage is limited in some remote regions.",
              "Weather is unpredictable; pack layers and waterproofs.",
              "No dangerous wildlife, but biosecurity rules are strict (no food/plants).",
              "Medical care is high quality, but travel insurance is advised.",
              "Respect Māori culture; learn basic customs and greetings.",
              "Electricity uses 230V (Type I plugs).",
            ],
          },
          {
            type: "list",
            url: "/images/newzealand1.jpeg",
            title: "🌟 TOP ATTRACTIONS IN NEW ZEALAND",
            content: [
              "Milford Sound; Stunning fjord with waterfalls and cruises.",
              "Queenstown; Adventure capital for bungee, jet boating, and skiing.",
              "Rotorua; Geothermal geysers, mud pools, and Māori cultural villages.",
              "Tongariro National Park; Dramatic volcanic landscapes and hiking trails.",
              "Lake Tekapo; Scenic lake with Church of the Good Shepherd and stargazing.",
              "Franz Josef Glacier; Walk or heli-hike on this accessible glacier.",
              "Bay of Islands; Beautiful beaches, dolphin cruises, and sailing.",
              "Waiheke Island; Wine tours and coastal walks near Auckland.",
              "Abel Tasman National Park; Golden beaches and kayaking trails.",
              "Hobbiton; Film set from The Lord of the Rings and The Hobbit.",
            ],
          },
          {
            type: "list",
            url: "/images/newzealand1.jpeg",
            title: "🛂 TOURIST VISA REQUIREMENTS",
            content: [
              "NZeTA (New Zealand Electronic Travel Authority) is required for visa-waiver countries.",

              "Pay the IVL (International Visitor Conservation and Tourism Levy) during application.",
              "Passport must be valid for at least 3 months beyond your expected departure date.",
              "Proof of return/onward ticket is often required.",
              "Show evidence of sufficient funds to cover your stay (e.g. NZD 1,000/month).",
              "Visitors from non-waiver countries must apply for a Visitor Visa.",
              "Visitor Visa can be valid for up to 9 months.",
              "Travel insurance is advised, though not mandatory.",
              "You must be a genuine tourist — not seeking work or long-term stay.",
            ],
          },
        ],
      },
      {
        name: "Peru",
        flag: "/public/flags/Peru-Waved-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/peru.mp4" },
          {
            type: "list",
            url: "/public/images/peru.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT",
            content: [
              "Best time to visit: May to September (dry season and ideal for Machu Picchu);",
              "Local currency is Peruvian Sol (PEN); US dollars accepted in tourist zones;",
              "Spanish is the official language; English spoken in major tourist areas;",
              "Altitude sickness is common in Cusco and Andean regions; acclimatize and drink coca tea;",
              "Tap water is not safe to drink; bottled or boiled water recommended;",
              "Cash is needed in rural towns; ATMs are common in cities;",
              "Petty theft can happen in cities; use crossbody bags and avoid dark streets at night;",
              "Dress modestly in rural areas; layers are best due to altitude shifts;",
              "Follow local regulations and preserve historic sites like Machu Picchu.",
            ],
          },
          {
            type: "list",
            url: "/public/images/peru.jpeg",
            title: "TOP ATTRACTIONS IN PERU",
            content: [
              "Machu Picchu; iconic Incan ruins in the Andes;",
              "Cusco; charming city with rich Inca and colonial history;",
              "Sacred Valley; scenic villages and ancient ruins;",
              "Lake Titicaca; high-altitude lake with floating islands;",
              "Lima; coastal capital with top food and museums;",
            ],
          },
          {
            type: "list",
            url: "/public/images/peru.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Tourist visa required;",
              "Passport must be valid for at least 6 months;",
              "You’ll need hotel bookings, flight reservation, and proof of funds;",
              "Visa processing time may take 10–15 working days;",
              "No vaccination required for entry;",
            ],
          },
        ],
      },
      {
        name: "Nepal",
        flag: "/public/flags/Nepal-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/nepal.mp4" },
          {
            type: "list",
            url: "/public/images/nepal.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT",
            content: [
              "Trekking permits are required for popular routes;",
              "Altitude sickness is common in high areas; acclimatize slowly;",
              "Cash is king in rural areas; ATMs limited outside cities;",
              "Power cuts are common; bring a power bank;",
              "Tap water isn’t safe; always drink bottled or purified water;",
              "Nepal is culturally conservative; dress modestly;",
              "Avoid public displays of affection;",
              "Internet can be slow in remote areas;",
              "Weather changes fast in the mountains;",
              "English is spoken in tourist areas; Nepali is the official language;",
            ],
          },
          {
            type: "list",
            url: "/public/images/nepal.jpeg",
            title: "TOP ATTRACTIONS IN NEPAL",
            content: [
              "Everest Base Camp; for iconic trekking and Himalayan views;",
              "Pokhara; a relaxed lakeside town with mountain scenery;",
              "Kathmandu Valley; filled with ancient temples and culture;",
              "Chitwan National Park; for wildlife safaris and jungle tours;",
              "Lumbini; the birthplace of Buddha and a peaceful pilgrimage site;",
            ],
          },
          {
            type: "list",
            url: "/public/images/nepal.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Passport must be valid for at least 6 months;",
              "You’ll need return ticket and hotel reservation;",
              "Carry passport-size photos for application;",
              "No vaccination required unless traveling from yellow fever zones;",
            ],
          },
        ],
      },
      {
        name: "South Africa",
        flag: "/public/flags/South-Africa-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/southafrica.mp4" },
          {
            type: "list",
            url: "/public/images/southafrica.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT SOUTH AFRICA",
            content: [
              "Yellow fever card needed only if traveling from a risk country.",
              "Best time to visit: May to September (safari season).",
              "Currency is South African Rand (ZAR); cards widely accepted.",
              "Drive on the left side; use an international driving permit.",
              "Avoid walking alone at night; use Uber or trusted taxis.",
              "Load shedding happens often; bring power banks.",
              "Tap water is safe in cities; bottled water best in remote areas.",
              "English widely spoken; also Zulu, Xhosa, and Afrikaans.",
              "Respect wildlife and park rules during safaris.",
            ],
          },
          {
            type: "list",
            url: "/public/images/southafrica.jpeg",
            title: "TOP ATTRACTIONS IN SOUTH AFRICA",
            content: [
              "Cape Town; Table Mountain, beaches, and Robben Island.",
              "Kruger National Park; Big Five safari drives.",
              "Garden Route; scenic coastlines and forests.",
              "Johannesburg; Apartheid Museum, Soweto tours.",
              "Durban; warm beaches and Zulu culture.",
            ],
          },
          {
            type: "list",
            url: "/public/images/southafrica.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Tourist visa required before travel.",
              "Provide passport, flight details, hotel bookings.",
              "Bank statements and yellow fever card required.",
              "Takes 7–15 working days to process.",
            ],
          },
        ],
      },
    ],
    romantic: [
      {
        name: "Paris",
        flag: "/public/flags/France-Waved-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/paris.mp4" },
          {
            type: "list",
            url: "/public/images/paris.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT PARIS",
            content: [
              "Best time to visit: April to June or September to November.",
              "French is the main language; basic phrases are helpful.",
              "Public transport is efficient; get a metro pass.",
              "Taxis are expensive; prefer metro or buses.",
              "Carry a universal adapter (Type C or E sockets).",
              "Tap water is safe to drink.",
              "Keep an eye on belongings; pickpockets target tourists.",
              "Most museums are closed on Mondays or Tuesdays.",
              "Greet with 'Bonjour' before asking questions.",
              "Many shops and restaurants close midday or on Sundays.",
            ],
          },
          {
            type: "list",
            url: "/public/images/paris.jpeg",
            title: "TOP ATTRACTIONS IN PARIS",
            content: [
              "Eiffel Tower; iconic landmark and city views.",
              "Louvre Museum; home to the Mona Lisa.",
              "Notre-Dame Cathedral; gothic architecture and history.",
              "Montmartre; art district and Sacré-Cœur Basilica.",
              "Seine River cruise; scenic city tour by boat.",
              "Champs-Élysées and Arc de Triomphe; shopping and monuments.",
              "Versailles Palace; a day trip to royal opulence.",
            ],
          },
          {
            type: "list",
            url: "/public/images/paris.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Apply for a short-stay Schengen visa.",
              "Required: passport, visa form, bank statements, and invitation or hotel booking.",
              "Travel insurance covering at least €30,000 is mandatory.",
              "Book flight and accommodation in advance.",
              "Processing time is around 15 working days.",
              "Visa fee must be paid in naira at the VFS center.",
            ],
          },
        ],
      },
      {
        name: "Santorini",
        flag: "/public/flags/Greece-Waved-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/santorini.mp4" },
          {
            type: "list",
            url: "/public/images/santorini.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT SANTORINI",
            content: [
              "Peak tourist season is June to September; expect crowds and heat.",
              "Island has many stairs and uneven paths; wear comfy shoes.",
              "Tap water isn’t drinkable; always buy bottled.",
              "Public buses are affordable but can be irregular.",
              "Bring sunscreen and hats; shade is limited in open areas.",
              "Greek is the local language, but English is widely spoken.",
              "Card payments are accepted, but carry some cash for small purchases.",
              "Accommodations with caldera views are often pricier.",
              "Power sockets are Type C or F (220V).",
            ],
          },
          {
            type: "list",
            url: "/public/images/santorini.jpeg",
            title: "TOP ATTRACTIONS IN SANTORINI",
            content: [
              "Oia sunsets; iconic cliffside views.",
              "Fira town; lively cafes and nightlife.",
              "Red Beach and Perissa Beach; volcanic sand beauty.",
              "Ancient Akrotiri; well-preserved ruins.",
              "Wine tasting tours; local volcanic wines.",
              "Hiking from Fira to Oia; scenic cliff trail.",
              "Boat tours around the caldera and hot springs.",
            ],
          },
          {
            type: "list",
            url: "/public/images/santorini.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerians need a Schengen visa to visit Greece.",
              "You will need a valid passport, travel insurance, and bank statements.",
              "Include flight and hotel reservations with your application.",
              "Processing can take up to 15 days; apply early.",
              "Visa fees are paid in naira through the VFS center handling Greece.",
            ],
          },
        ],
      },
      {
        name: "Venice",
        flag: "/public/flags/Italy-Flag.png",
        slides: [
          { type: "video", url: "/videos/venice.mp4" },
          {
            type: "list",
            url: "/public/images/venice.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT VENICE",
            content: [
              "Venice is a car-free city; expect lots of walking and water taxis.",
              "Summer can be hot and crowded; spring and autumn are calmer.",
              "Pack comfortable shoes; narrow alleys and bridges everywhere.",
              "Flooding (acqua alta) can happen in winter; bring waterproof shoes.",
              "Tap water is clean and drinkable.",
              "Cash is useful; smaller shops and cafes may not accept cards.",
              "Basic Italian phrases help; locals appreciate the effort.",
              "Book popular attractions like Doge’s Palace and gondola rides early.",
              "Respect quiet zones; Venice is strict about noise in residential areas.",
              "Public transport is by vaporetto (water bus); day passes save money.",
            ],
          },
          {
            type: "list",
            url: "/public/images/venice.jpeg",
            title: "TOP ATTRACTIONS IN VENICE",
            content: [
              "St. Mark’s Basilica; iconic architecture and mosaics.",
              "Rialto Bridge; vibrant market and canal views.",
              "Grand Canal; explore by vaporetto or gondola.",
              "Doge’s Palace; Gothic palace and history museum.",
              "Murano and Burano; islands known for glass and colorful houses.",
              "Gondola ride; scenic and romantic experience.",
              "Bridge of Sighs; historic and photogenic landmark.",
            ],
          },
          {
            type: "list",
            url: "/public/images/venice.jpeg",
            title: "TOURIST VISA REQUIREMENT",
            content: [
              "Italy is in the Schengen zone; Nigerians need a Schengen visa.",

              "Prepare documents: passport, travel insurance, hotel bookings, and bank statements.",
              "Include flight itinerary and cover letter.",
              "Processing takes about 15 working days; plan ahead.",
              "Visa fees must be paid in local currency through the designated center.",
            ],
          },
        ],
      },
      {
        name: "Maldives",
        flag: "/public/flags/Maldives-Flag.png",
        slides: [
          { type: "video", url: "/videos/maldives.mp4" },
          {
            type: "list",
            url: "/public/images/maldvivespix.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT MALDIVES",
            content: [
              "Most resorts are on private islands; transfers are by boat or seaplane.",
              "Public beaches may have modest dress expectations; respect local culture.",
              "US dollars are widely accepted; Maldivian Rufiyaa is local currency.",
              "Wi-Fi is common in resorts but can be limited on smaller islands.",
              "Tap water is not safe to drink; bottled water is recommended.",
              "Alcohol is only available in resorts; not in public or local islands.",
              "No visa needed in advance; free 30-day visa on arrival.",
              "Weather is hot year-round; dry season is November to April.",
              "Reef-safe sunscreen is encouraged to protect marine life.",
              "Fridays are religious days; some services may be limited.",
            ],
          },
          {
            type: "list",
            url: "/public/images/maldvivespix.jpeg",
            title: "TOP ATTRACTIONS IN MALDIVES",
            content: [
              "Overwater villas; the ultimate luxury stay.",
              "Snorkeling and diving; vibrant coral reefs and marine life.",
              "Bioluminescent beaches; glowing shores on Vaadhoo Island.",
              "Malé city; visit the mosque, fish market, and local culture.",
              "Sandbanks and island hopping; peaceful and scenic.",
              "Sunset cruises and dolphin watching.",
              "Underwater restaurants and spas for a unique experience.",
            ],
          },
          {
            type: "list",
            url: "/public/images/maldvivespix.jpeg",
            title: "TOURIST VISA REQUIREMENTSisa Requirements",
            content: [
              "No pre-arrival visa needed; free 30-day visa on arrival.",
              "Must present a valid passport with at least 6 months validity.",
              "Proof of hotel booking or accommodation required.",
              "Return flight ticket may be requested at the border.",
              "Travel health insurance is recommended.",
              "Visitors must show funds or proof of support for the trip.",
            ],
          },
        ],
      },
      {
        name: "Prague",
        flag: "/public/flags/Czech-Republic-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/praguee.mp4" },
          {
            type: "list",
            url: "/public/images/prague.jpeg",
            title: "TOP ATTRACTIONS IN PRAGUE",
            content: [
              "Cash is useful for small cafes and shops; Czech Koruna is the local currency.",
              "Public transport is efficient; validate your ticket before boarding.",
              "English is widely spoken in tourist areas; learn a few Czech phrases.",
              "Wear comfortable shoes; lots of cobblestone streets.",
              "Tap water is safe to drink.",
              "Tipping is expected; 5–10% at restaurants is normal.",
              "Avoid exchanging money on the street; use official exchange offices.",
              "Some museums and sites close on Mondays.",
              "Best time to visit is spring (April–June) or autumn (September–October).",
              "Be alert in crowded areas; pickpocketing can occur.",
            ],
          },
          {
            type: "list",
            url: "/public/images/prague.jpeg",
            title: "TOP ATTRACTIONS IN PRAGUE",
            content: [
              "Charles Bridge; historic and scenic walkway with statues.",
              "Old Town Square; home to the Astronomical Clock.",
              "Prague Castle; explore cathedrals, gardens, and museums.",
              "Lennon Wall; colorful street art tribute to peace.",
              "Jewish Quarter (Josefov); synagogues and rich history.",
              "Vltava River cruises for romantic views of the city.",
              "Petrin Tower; mini Eiffel Tower with great views.",
            ],
          },
          {
            type: "list",
            url: "/public/images/prague.jpeg",
            title: "TOURISTS VISA REQUIRMENTS",
            content: [
              "Requires a Schengen tourist visa before arrival.",
              "Valid passport with at least 6 months left before expiry.",
              "Proof of accommodation in Prague required.",
              "Return flight reservation must be presented.",
              "Travel insurance covering at least €30,000 is mandatory.",
              "Proof of sufficient funds for your stay.",
            ],
          },
        ],
      },
    ],
    relaxed: [
      {
        name: "Bali",
        flag: "/public/flags/Indonesia-Flag.48.png",
        slides: [
          { type: "video", url: "/videos/bali8.mp4" },
          {
            type: "list",
            url: "/public/images/bali.jpg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT BALI",
            content: [
              "Respect temple dress codes; cover shoulders and knees.",
              "Bargaining is common in markets; do it politely.",
              "Tap water isn’t safe to drink; stick to bottled water.",
              "Traffic can be heavy; plan extra time for trips.",
              "Scooters are a popular way to get around; wear a helmet.",
              "Most places accept cards, but carry cash for small purchases.",
              "Mosquito repellent is essential, especially in the evenings.",
              "Avoid drug-related activities; penalties are severe.",
              "Tipping isn’t mandatory; appreciated for good service.",
              "Best time to visit: April to October (dry season).",
            ],
          },
          {
            type: "list",
            url: "/public/images/bali.jpg",
            title: "TOP ATTRACTIONS IN BALI",
            content: [
              "Ubud rice terraces; lush scenery and peaceful vibes.",
              "Seminyak and Kuta; beach resorts and vibrant nightlife.",
              "Uluwatu Temple; perched on cliffs with sunset views.",
              "Tegallalang; iconic rice paddies great for photos.",
              "Mount Batur; sunrise volcano treks.",
              "Waterfalls like Tegenungan and Gitgit for nature lovers.",
              "Nusa Penida; stunning island for a day trip.",
            ],
          },
          {
            type: "list",
            url: "/public/images/bali.jpg",
            title: "TOURISTS VISA REQUIRMENTS",
            content: [
              "Visa on Arrival (VoA) is *not* available for Nigerian passport holders.",

              "You’ll need a passport valid for at least 6 months.",
              "Flight reservation and accommodation proof required.",
              "Travel insurance is recommended.",
              "Submit visa application well in advance (at least 2–3 weeks before travel).",
            ],
          },
        ],
      },
      {
        name: "Zanzibar",
        flag: "/public/flags/ZanzibaFlag.png",
        slides: [
          { type: "video", url: "/videos/zanzibar.mp4" },
          {
            type: "list",
            url: "/public/images/tanzania.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT ZANZIBAR",
            content: [
              "Yellow fever vaccination may be required; bring your card.",
              "Best time to visit: June to October or December to February (dry seasons).",
              "Respect local customs; Zanzibar is predominantly Muslim.",
              "Dress modestly in towns and villages; beachwear is for beaches.",
              "Carry cash; ATMs are limited outside Stone Town.",
              "Tap water isn’t safe to drink; use bottled or filtered water.",
              "Swahili and English are widely spoken.",
              "Electricity can be inconsistent; bring a power bank.",
              "Internet is slower in remote areas; plan accordingly.",
              "Bargain respectfully in local markets and shops.",
            ],
          },
          {
            type: "list",
            url: "/public/images/tanzania.jpeg",
            title: "TOP ATTRACTIONS IN ZANZIBAR",
            content: [
              "Stone Town; rich in culture and history.",
              "Nungwi Beach; white sands and turquoise waters.",
              "Prison Island; see giant tortoises and snorkel.",
              "Jozani Forest; home to the red colobus monkey.",
              "Spice farms; take a guided tour to see local spices.",
              "The Rock Restaurant; iconic dining spot on a rock in the sea.",
              "Paje Beach; great for kite surfing and relaxation.",
            ],
          },
          {
            type: "list",
            url: "/public/images/tanzania.jpeg",
            title: "TOURISTS VISA REQUIREMENTS",
            content: [
              "Visa required",
              "Passport must be valid for at least 6 months.",
              "Return flight ticket and proof of accommodation required.",
              "Visa processing may take 7–10 working days.",
              "Travel insurance is recommended.",
              "E-visa is valid for both mainland Tanzania and Zanzibar.",
            ],
          },
        ],
      },
      {
        name: "Thailand",
        flag: "/public/flags/Thailand-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/thailand.mp4" },
          {
            type: "list",
            url: "/public/images/thailand.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT THAILAND",
            content: [
              "Best time to visit: November to February; cooler and dry season.",
              "Currency is Thai Baht (THB); cash is preferred in rural areas.",
              "Respect the monarchy; it's illegal to insult the royal family.",
              "Dress modestly when visiting temples; cover shoulders and knees.",
              "Tap water isn’t safe to drink; bottled water is widely available.",
              "Use mosquito repellent; dengue and malaria are risks in some areas.",
              "Taxis may not use meters; agree on a fare or use Grab app.",
              "Remove shoes before entering homes and some shops.",
              "Traffic is left-hand drive; be cautious as a pedestrian.",
              "Be polite; Thai culture values respect and calmness.",
            ],
          },
          {
            type: "list",
            url: "/public/images/thailand.jpeg",
            title: "TOP ATTRACTIONS IN THAILAND",
            content: [
              "Grand Palace in Bangkok; a must-see historic landmark.",
              "Phi Phi Islands; stunning beaches and snorkeling spots.",
              "Chiang Mai temples; rich culture and mountain scenery.",
              "Ayutthaya; ancient capital ruins and temples.",
              "Floating markets; local food and boat shopping experience.",
              "Railay Beach; famous for rock climbing and clear waters.",
              "Elephant Nature Park; ethical elephant sanctuary near Chiang Mai.",
            ],
          },
          {
            type: "list",
            url: "/public/images/thailand.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Valid passport with at least 6 months validity required.",
              "Visa application form and passport-sized photos needed.",
              "Proof of accommodation and return flight ticket required.",
              "Bank statement showing sufficient funds also required.",
              "Visa processing may take up to 10 working days.",
            ],
          },
        ],
      },
      {
        name: "Fiji",
        flag: "/public/flags/Fiji-Flag.png",
        slides: [
          { type: "video", url: "/videos/fiji.mp4" },
          {
            type: "list",
            url: "/public/images/fijii.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT FIJI",
            content: [
              "Best time to visit: May to October; dry and sunny season.",
              "Local currency is Fijian Dollar (FJD); cash preferred in remote islands.",
              "English is widely spoken; Fijian and Hindi are also official languages.",
              "Driving is on the left; international driving permit recommended.",
              "Tap water is safe in cities; bottled water preferred in rural areas.",
              "Mosquito repellent is advised; dengue fever risk in wet season.",
              "Fiji time is real; expect a relaxed pace and flexibility in schedules.",
              "Electricity is 240V; plug type I (same as Australia).",
              "Sundays are quiet; limited activities on outer islands.",
              "Tipping is not mandatory; but appreciated for good service.",
            ],
          },
          {
            type: "list",
            url: "/public/images/fijii.jpeg",
            title: "TOP ATTRACTIONS IN FIJI",
            content: [
              "Mamanuca and Yasawa Islands; turquoise waters and white-sand beaches.",
              "Denarau Island; luxury resorts and golf courses.",
              "Garden of the Sleeping Giant; lush orchids and rainforest.",
              "Sabeto Hot Springs and Mud Pool; relaxing natural spa.",
              "Bouma National Heritage Park; waterfalls and hiking trails in Taveuni.",
              "Fiji Museum in Suva; artifacts and colonial history.",
              "Scuba diving and snorkeling in coral reefs; excellent marine life.",
            ],
          },
          {
            type: "list",
            url: "/public/images/fijii.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Valid passport with at least 6 months validity required.",
              "Completed visa application form and passport-sized photos needed.",
              "Proof of accommodation and return flight ticket required.",
              "Bank statement or proof of sufficient funds also needed.",
              "Visa processing may take 2–3 weeks; plan ahead.",
            ],
          },
        ],
      },
      {
        name: "Costa Rica",
        flag: "/public/flags/Costa-Rica-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/Costa Rica.mp4" },
          {
            type: "list",
            url: "/public/images/costarica.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT COSTA RICA",
            content: [
              "Best time to visit: December to April; dry season with sunshine.",
              "Local currency is Costa Rican Colón (CRC); US dollars widely accepted.",
              "Spanish is the official language; English is spoken in tourist areas.",
              "Tap water is generally safe in cities; bottled water recommended in remote areas.",
              "Roads can be bumpy and narrow; consider renting a 4x4 vehicle.",
              "Wildlife is abundant; respect nature and stay on trails.",
              "Eco-tourism is big; bring reusable bottles and reduce plastic use.",
              "Weather can change quickly; pack for both rain and sun.",
              "Credit cards accepted in most areas; carry cash for local vendors.",
              "Safety is generally good; stay alert in crowded areas.",
            ],
          },
          {
            type: "list",
            url: "/public/images/costarica.jpeg",
            title: "TOP ATTRACTIONS IN COSTA RICA",
            content: [
              "Arenal Volcano National Park; hiking and hot springs.",
              "Monteverde Cloud Forest; zip-lining and wildlife viewing.",
              "Tamarindo Beach; surfing and vibrant nightlife.",
              "Tortuguero National Park; turtle nesting and jungle canals.",
              "La Fortuna Waterfall; scenic trek and swimming.",
              "Corcovado National Park; untouched rainforest and biodiversity.",
              "Manuel Antonio National Park; beaches and sloths.",
              "Osa Peninsula; off-the-beaten-path adventures.",
            ],
          },
          {
            type: "list",
            url: "/public/images/costarica.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Valid passport with at least 6 months remaining validity.",
              "Completed visa application form and recent passport-sized photos.",
              "Proof of travel itinerary, return ticket, and accommodation required.",
              "Evidence of sufficient funds; such as bank statements.",
              "Visa processing time varies; apply well in advance.",
              "Note: Having a valid US, Schengen, or Canadian visa may allow entry without a separate Costa Rican visa (check latest policy).",
            ],
          },
        ],
      },
    ],

    cultural: [
      {
        name: "Egypt",
        flag: "/public/flags/Egypt-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/egpyt.mp4" },
          {
            type: "list",
            url: "/public/images/egypt.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT EGYPT",
            content: [
              "Visa required; apply online (eVisa) or on arrival for eligible nationalities;",
              "Best time to visit: October to April (cooler months);",
              "Egyptian Pound (EGP) is the local currency; carry some cash for smaller vendors;",
              "Arabic is the official language; English is widely spoken in tourist areas;",
              "Dress modestly; especially when visiting religious sites;",
              "Tap water isn't safe to drink; opt for bottled water;",
              "Traffic in Cairo can be hectic; plan accordingly;",
              "Fridays are holy days; some businesses may close early or remain shut;",
              "Tipping (baksheesh) is expected for most services;",
              "Use registered tour guides for major historical sites;",
            ],
          },
          {
            type: "list",
            url: "/public/images/egypt.jpeg",
            title: "TOP ATTRACTIONS IN EGYPT",
            content: [
              "The Great Pyramids of Giza and the Sphinx;",
              "The Egyptian Museum in Cairo;",
              "Luxor’s Valley of the Kings and Karnak Temple;",
              "Nile River cruises between Luxor and Aswan;",
              "Red Sea resorts like Sharm El Sheikh and Hurghada;",
              "Abu Simbel Temples near the Sudanese border;",
              "White Desert for a unique desert landscape;",
            ],
          },
          {
            type: "list",
            url: "/public/images/egypt.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian passport holders need a visa to enter Egypt;",

              "You’ll need: a valid passport (minimum 6 months validity), completed visa form, passport photos, hotel reservation, return flight, and proof of funds;",
              "Visa processing time varies—apply early;",
              "Tourist visas typically allow stays up to 30 days;",
            ],
          },
        ],
      },
      {
        name: "Italy",
        flag: "/public/flags/Italy-Flag.png",
        slides: [
          { type: "video", url: "/videos/italy.mp4" },
          {
            type: "list",
            url: "/public/images/italy.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT ITALY",
            content: [
              "Visa required for Nigerian passport holders; apply at the Italian embassy;",
              "Best time to visit: April to June and September to October (pleasant weather, fewer crowds);",
              "Currency is the Euro (€); credit cards widely accepted;",
              "Italian is the official language; English is common in tourist areas;",
              "Public transport is reliable—trains, metros, and buses are well-connected;",
              "Many places observe afternoon breaks (riposo); plan around it;",
              "Cities are walkable; wear comfortable shoes;",
              "Restaurants may charge a 'coperto' (cover charge); not a tip;",
              "Tipping is appreciated but not compulsory;",
              "Tap water is safe to drink;",
            ],
          },
          {
            type: "list",
            url: "/public/images/italy.jpeg",
            title: "TOP ATTRACTIONS IN ITALY",
            content: [
              "The Colosseum and Roman Forum in Rome;",
              "Venice’s Grand Canal and St. Mark’s Basilica;",
              "Florence’s Duomo and Uffizi Gallery;",
              "The Leaning Tower of Pisa;",
              "Amalfi Coast for scenic drives and cliffside towns;",
              "Lake Como for luxury lakeside relaxation;",
              "Vatican City—home to the Pope and Sistine Chapel;",
              "Cinque Terre for colorful seaside villages;",
            ],
          },
          {
            type: "list",
            url: "/public/images/italy.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian citizens need a Schengen visa to visit Italy;",

              "Requirements: valid passport, completed application, passport photos, travel insurance, hotel reservation, flight itinerary, proof of income and employment;",
              "Schedule a biometric appointment and visa interview;",
              "Processing time is usually 15 working days;",
            ],
          },
        ],
      },
      {
        name: "Japan",
        flag: "/public/flags/Japan-Flag.png",
        slides: [
          { type: "video", url: "/videos/japan.mp4" },
          {
            type: "list",
            url: "/public/images/japan.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT JAPAN",
            content: [
              "Visa required for Nigerian passport holders; apply at the Japanese embassy;",
              "Best time to visit: March to May (cherry blossom season) or October to November (autumn colors);",
              "Currency is Japanese Yen (¥); cash is still widely used;",
              "Public transport is punctual and efficient—get a JR Pass if traveling across regions;",
              "Shoes must be removed before entering many homes and traditional accommodations;",
              "English is limited—learn basic Japanese phrases or use translation apps;",
              "Japan is very safe with low crime rates;",
              "Respect local etiquette: no loud phone calls on trains, queue politely, bow when greeting;",
              "Tipping is not practiced and can be seen as rude;",
              "Internet access is good—portable Wi-Fi is commonly rented;",
            ],
          },
          {
            type: "list",
            url: "/public/images/japan.jpeg",
            title: "TOP ATTRACTIONS IN JAPAN",
            content: [
              "Mount Fuji and the Fuji Five Lakes region;",
              "Tokyo’s Shibuya Crossing, Skytree, and ancient Asakusa;",
              "Kyoto’s temples, shrines, and traditional geisha districts;",
              "Osaka’s Dotonbori and Universal Studios Japan;",
              "Nara’s friendly deer and giant Buddha at Todai-ji;",
              "Hiroshima Peace Memorial Park and Museum;",
              "Hakone for hot springs and Mount Fuji views;",
              "Cherry blossoms in Ueno Park or Philosopher’s Path;",
            ],
          },
          {
            type: "list",
            url: "/public/images/japan.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian citizens need a tourist visa to visit Japan;",

              "Requirements include valid passport, completed visa form, passport photo, travel itinerary, hotel booking, proof of income, and bank statements;",
              "Letter of invitation may be required if visiting someone;",
              "Processing usually takes 5–10 business days;",
            ],
          },
        ],
      },
      {
        name: "Morocco",
        flag: "/public/flags/Morocco-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/morroco.mp4" },
          {
            type: "list",
            url: "/public/images/morrocco.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT MOROCCO",
            content: [
              "Visa required for Nigerian passport holders; apply through Moroccan embassy;",
              "Best time to visit: March to May and September to November (mild weather);",
              "Currency is Moroccan Dirham (MAD); cash is commonly used in markets;",
              "French and Arabic are widely spoken; English is less common;",
              "Dress modestly, especially in rural or religious areas;",
              "Tap water isn’t always safe—opt for bottled water;",
              "Friday is a holy day; many businesses close early or fully;",
              "Bargaining is expected in local markets (souks);",
              "Public transport is affordable but can be hectic; taxis often operate on shared basis;",
              "Avoid political discussions or photographing military buildings;",
            ],
          },
          {
            type: "list",
            url: "/public/images/morrocco.jpeg",
            title: "TOP ATTRACTIONS IN MORROCCO",
            content: [
              "Marrakech’s vibrant medina and Jardin Majorelle;",
              "Sahara Desert camel rides and overnight camps in Merzouga;",
              "Blue city of Chefchaouen nestled in the Rif Mountains;",
              "Fes el Bali—one of the oldest medieval cities in the world;",
              "Atlas Mountains for hiking and Berber villages;",
              "Essaouira’s coastal charm and seafood markets;",
              "Casablanca’s Hassan II Mosque by the ocean;",
              "Aït Benhaddou—UNESCO site featured in many movies;",
            ],
          },
          {
            type: "list",
            url: "/public/images/morrocco.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Tourist visa is required for Nigerians to visit Morocco;",

              "Documents include valid passport, completed application form, passport-sized photos, flight itinerary, hotel booking, and proof of funds;",
              "Visa processing takes approximately 5–10 working days;",
              "Visa is typically valid for a stay of up to 90 days;",
            ],
          },
        ],
      },
      {
        name: "India",
        flag: "/public/flags/India-Flag.png",
        slides: [
          { type: "video", url: "/videos/india.mp4" },
          {
            type: "list",
            url: "/public/images/india.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT INDIA",
            content: [
              "Best time to visit: October to March (cooler, drier months);",
              "Currency is Indian Rupee (INR); card payments are widely accepted in cities;",
              "English is widely spoken, especially in urban areas;",
              "India is culturally diverse—respect local customs and dress codes;",
              "Tap water is not safe to drink; always use bottled water;",
              "Traffic can be chaotic; consider private transport or taxis with apps like Uber;",
              "Food is flavorful but can be spicy—ease into local cuisine;",
              "Beware of scams in tourist areas—book through reputable providers;",
              "Carry mosquito repellent, especially in warmer and rural regions;",
            ],
          },
          {
            type: "list",
            url: "/public/images/india.jpeg",
            title: "TOP ATTRACTIONS IN INDIA",
            content: [
              "Taj Mahal in Agra—one of the New Seven Wonders of the World;",
              "Jaipur’s Amber Fort and City Palace in Rajasthan;",
              "Kerala backwaters and houseboat stays;",
              "Spiritual city of Varanasi along the Ganges River;",
              "Goa’s stunning beaches and Portuguese architecture;",
              "Mumbai’s Gateway of India and vibrant street food scene;",
              "Himalayan towns like Manali and Dharamshala;",
              "Khajuraho’s ancient temples with intricate carvings;",
            ],
          },
          {
            type: "list",
            url: "/public/images/india.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Tourist visa is required for Nigerian citizens;",

              "Documents include passport, passport-sized photo, return ticket, and hotel booking;",
              "Visa processing usually takes 3–5 working days for e-visas;",
              "Tourist visas typically allow a stay of up to 60 days with double entry;",
            ],
          },
        ],
      },
    ],
    luxury: [
      {
        name: "Monaco",
        flag: "/public/flags/Monaco-Flag.png",
        slides: [
          { type: "video", url: "/videos/monaco.mp4" },
          {
            type: "list",
            url: "/public/images/monaco.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT MONACO",
            content: [
              "Monaco is a small but luxurious destination on the French Riviera;",
              "Best time to visit: April to June and September for pleasant weather;",
              "Euro (EUR) is the official currency—cards are widely accepted;",
              "French is the official language; English is also spoken in tourist areas;",
              "Public transport is efficient—buses and elevators connect the hilly terrain;",
              "Monaco is very safe, with strict laws and strong security presence;",
              "Dress stylishly, especially if visiting casinos or upscale restaurants;",
              "Accommodation can be expensive—book early or stay in nearby Nice;",
              "Tap water is safe to drink;",
              "Monaco is walkable—wear comfortable shoes for exploring;",
            ],
          },
          {
            type: "list",
            url: "/public/images/monaco.jpeg",
            title: "TOP ATTRACTIONS IN MONACO",
            content: [
              "Monte Carlo Casino and its lavish interiors;",
              "Prince’s Palace and daily changing of the guard;",
              "Oceanographic Museum overlooking the sea;",
              "Larvotto Beach—Monaco’s public beach;",
              "Monaco Grand Prix—legendary Formula 1 race (May);",
              "Exotic Garden with panoramic views and rare plants;",
              "Monaco-Ville (Old Town) with charming alleys and cafes;",
            ],
          },
          {
            type: "list",
            url: "/public/images/monaco.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Monaco does not issue its own visas—Schengen visa covers Monaco;",
              "Nigerian citizens require a Schengen visa to enter Monaco;",

              "Required documents: valid passport, travel insurance, return flight, hotel booking, proof of funds;",
              "Short-stay Schengen visa usually permits up to 90 days of travel;",
            ],
          },
        ],
      },
      {
        name: "Qatar",
        flag: "/public/flags/Qatar-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/qatar.MOV" },
          {
            type: "list",
            url: "/public/images/qar1.JPG",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT QATAR",
            content: [
              "Best time to visit: November to March; cooler temperatures and pleasant weather;",
              "Currency: Qatari Riyal (QAR); credit/debit cards are widely accepted;",
              "Arabic is the official language; English is commonly spoken;",
              "Dress modestly in public areas, especially for women;",
              "Alcohol is restricted; available in licensed hotels and bars only;",
              "Public displays of affection are discouraged;",
              "Tap water is safe but bottled water is preferred by many visitors;",
              "Public transport includes metro and taxis; Uber and Karwa app are widely used;",
              "Friday is a holy day; expect limited morning activity until the afternoon;",
              "Observe local laws and customs—Qatar is conservative but welcoming;",
            ],
          },
          {
            type: "list",
            url: "/public/images/qar1.JPG",
            title: "TOP ATTRACTIONS IN QATAR",
            content: [
              "Museum of Islamic Art with stunning architecture and collections;",
              "Souq Waqif—traditional market for spices, fabrics, and local food;",
              "The Pearl-Qatar—luxury shopping, dining, and marina views;",
              "Katara Cultural Village for art, music, and performances;",
              "Desert Safari—dune bashing and camel rides near Khor Al Adaid;",
              "National Museum of Qatar shaped like a desert rose;",
              "Corniche Waterfront—perfect for walks and skyline views;",
            ],
          },
          {
            type: "list",
            url: "/public/images/qar1.JPG",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian passport holders require a visa to enter Qatar;",

              "Documents needed: valid passport, hotel booking, return flight, and proof of funds;",
              "Processing time is typically 7–10 working days;",
              "Visa on arrival is not available for Nigerian citizens;",
            ],
          },
        ],
      },
      {
        name: "Dubai",
        flag: "/public/flags/Dubai-Flag..png",
        slides: [
          { type: "video", url: "/videos/dubai.mp4" },
          {
            type: "list",
            url: "/public/images/dubai1.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT DUBAI",
            content: [
              "Best time to visit: November to April; pleasant weather for sightseeing;",
              "Currency: UAE Dirham (AED); cards are widely accepted;",
              "Arabic is the official language; English is widely spoken;",
              "Dress modestly in public places, especially in malls and religious sites;",
              "Public transport includes metro, taxis, and buses—easy to use;",
              "Avoid public displays of affection; it is considered inappropriate;",
              "No alcohol consumption in public; only in licensed venues;",
              "Tap water is generally safe but bottled water is recommended;",
              "Friday is a holy day—many places open late;",
              "Follow local customs and laws strictly; Dubai has zero tolerance for violations;",
            ],
          },
          {
            type: "list",
            url: "/public/images/dubai1.jpeg",
            title: "TOP ATTRACTIONS IN DUBAI",
            content: [
              "Burj Khalifa—the tallest building in the world with panoramic views;",
              "Dubai Mall—massive shopping complex with aquarium and ice rink;",
              "Desert Safari—dune bashing, camel rides, and BBQ dinners;",
              "Palm Jumeirah—iconic palm-shaped island with luxury resorts;",
              "Dubai Marina—scenic waterfront with restaurants and cruises;",
              "Dubai Fountain—musical water show near Burj Khalifa;",
              "Old Dubai—explore Al Fahidi, souks, and the Dubai Creek;",
            ],
          },
          {
            type: "list",
            url: "/public/images/dubai1.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian passport holders require a visa to enter Dubai/UAE;",

              "Documents needed: passport, photo, hotel booking, return flight, and bank statement;",
              "Visa processing usually takes 3–5 working days;",
              "There is no visa on arrival for Nigerians;",
            ],
          },
        ],
      },
      {
        name: "Seychelles",
        flag: "/public/flags/Seychelles-flag.png",
        slides: [
          { type: "video", url: "/videos/seychelles.mp4" },
          {
            type: "list",
            url: "/public/images/seychelles.jpg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT SEYCHELLES",
            content: [
              "Best time to visit: April to May or October to November; calm seas and pleasant weather;",
              "Currency: Seychellois Rupee (SCR); credit cards widely accepted in hotels;",
              "Official languages: Creole, English, and French;",
              "Left-hand driving; taxis and car rentals are common;",
              "Respect the laid-back island culture; things move at a relaxed pace;",
              "Tap water is generally safe in hotels; bottled water recommended elsewhere;",
              "Electricity uses British-style plugs (Type G); consider carrying an adapter;",
              "Many beaches are secluded—ensure safety when swimming alone;",
              "Plastic bag use is banned; bring reusable bags;",
              "Internet access can be slow or limited on some islands;",
            ],
          },
          {
            type: "list",
            url: "/public/images/seychelles.jpg",
            title: "TOP ATTRACTIONS IN SEYCHELLES",
            content: [
              "Anse Lazio—one of the world’s most beautiful beaches;",
              "Vallée de Mai—UNESCO site with rare Coco de Mer palms;",
              "La Digue Island—bikes, granite boulders, and stunning beaches;",
              "Curieuse Island—home to giant tortoises and mangroves;",
              "Morne Seychellois National Park—great for hiking and views;",
              "Beau Vallon—vibrant beach with water sports and dining;",
            ],
          },
          {
            type: "list",
            url: "/public/images/seychelles.jpg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "No visa is required for Nigerians to enter Seychelles;",
              "Entry permit is issued on arrival—valid for up to 30 days;",
              "Documents needed: passport, proof of accommodation, return flight, and sufficient funds;",
              "Yellow fever vaccination required if coming from a risk country;",
            ],
          },
        ],
      },
      {
        name: "Malta",
        flag: "/public/flags/Flags-Malta-.png",
        slides: [
          { type: "video", url: "/videos/malta.mp4" },
          {
            type: "list",
            url: "/public/images/malta.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT MALTA",
            content: [
              "Best time to visit: April to June or September to October; warm and less crowded;",
              "Currency: Euro (EUR); cards widely accepted;",
              "English is an official language alongside Maltese;",
              "Left-hand driving; public transport and taxis are available;",
              "Tap water is safe but bottled water is preferred for taste;",
              "Plenty of steep hills and stone roads—wear comfortable shoes;",
              "Malta is part of the Schengen Area;",
              "Cultural norms are conservative—modest dress for religious sites is recommended;",
              "Summer can be very hot; stay hydrated and use sunscreen;",
              "Wi-Fi is common in urban areas and hotels;",
            ],
          },
          {
            type: "list",
            url: "/public/images/malta.jpeg",
            title: "TOP ATTRACTIONS IN MALTA",
            content: [
              "Valletta—UNESCO-listed capital filled with history;",
              "Blue Lagoon—crystal-clear waters on Comino Island;",
              "Mdina—the silent walled city with medieval charm;",
              "Gozo Island—home to temples, beaches, and countryside;",
              "St. John’s Co-Cathedral—baroque interior and Caravaggio art;",
              "Marsaxlokk—colorful fishing village with a Sunday market;",
            ],
          },
          {
            type: "list",
            url: "/public/images/malta.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian passport holders require a Schengen visa to enter Malta;",

              "Required documents: valid passport, passport photos, travel insurance, proof of accommodation, return flight, and financial means;",
              "Processing time: typically 15 calendar days; apply early;",
            ],
          },
        ],
      },
    ],
    foodie: [
      {
        name: "Mexico",
        flag: "/public/flags/Flags-Mexico.png",
        slides: [
          { type: "video", url: "/videos/mexico.mp4" },
          {
            type: "list",
            url: "/public/images/mexico.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT MEXICO",
            content: [
              "Best time to visit: November to April (dry season);",
              "Currency: Mexican Peso (MXN); credit cards accepted in cities;",
              "Spanish is the official language; English is widely spoken in tourist areas;",
              "Tap water isn’t safe to drink—stick to bottled water;",
              "Use authorized taxis or rideshare apps for safety;",
              "Local SIM cards and Wi-Fi are easily available;",
              "Tipping is customary—generally 10–15% at restaurants;",
              "Be cautious in certain regions—check travel advisories;",
              "Cultural norms: respect religious sites and traditional customs;",
              "Traffic and road signs may be different; consider using a GPS;",
            ],
          },
          {
            type: "list",
            url: "/public/images/mexico.jpeg",
            title: "TOP ATTRACTIONS IN MEXICO",
            content: [
              "Chichen Itza—iconic Mayan pyramid and UNESCO World Heritage Site;",
              "Tulum—ancient ruins overlooking turquoise beaches;",
              "Cancun—famous for resorts, nightlife, and beaches;",
              "Mexico City—rich in museums, food, and historic neighborhoods;",
              "Cenotes in Yucatán—natural swimming holes unique to the region;",
              "Teotihuacan—massive ancient pyramids just outside Mexico City;",
            ],
          },
          {
            type: "list",
            url: "/public/images/mexico.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian passport holders need a visa to enter Mexico;",

              "Required documents: valid passport, filled visa form, travel itinerary, proof of funds, hotel bookings, and return flight;",
              "Processing time: allow up to 10–15 business days;",
              "If you have a valid US, UK, Canada, Schengen, or Japan visa, you may enter Mexico visa-free for tourism;",
            ],
          },
        ],
      },
      {
        name: "Vietnam",
        flag: "/public/flags/Flags-Vietnam.png",
        slides: [
          { type: "video", url: "/videos/vietnam.mp4" },
          {
            type: "list",
            url: "/public/images/vietnam.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT VIETNAM",
            content: [
              "Best time to visit: March to April or September to November;",
              "Currency: Vietnamese Dong (VND); cash is preferred in local markets;",
              "English is spoken in tourist areas; Vietnamese is the official language;",
              "Tap water is not safe to drink; stick to bottled or filtered water;",
              "Dress modestly when visiting temples or rural villages;",
              "Traffic can be chaotic—be cautious when crossing roads;",
              "Use metered taxis or ride-hailing apps like Grab;",
              "Tipping is appreciated but not mandatory;",
              "ATMs are widely available in cities;",
              "Wi-Fi is available in most hotels, cafés, and public areas;",
            ],
          },
          {
            type: "list",
            url: "/public/images/vietnam.jpeg",
            title: "TOP ATTRACTIONS IN VIETNAM",
            content: [
              "Ha Long Bay—famous for limestone islands and cruises;",
              "Hoi An Ancient Town—UNESCO World Heritage Site with lantern-lit streets;",
              "Hanoi Old Quarter—rich in culture, food, and history;",
              "Ho Chi Minh City—bustling southern metropolis with colonial architecture;",
              "Phong Nha Caves—stunning underground cave systems;",
              "Mekong Delta—floating markets and river life experiences;",
            ],
          },
          {
            type: "list",
            url: "/public/images/vietnam.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian citizens require a visa before arrival;",

              "Documents: passport, visa application form, passport photos, travel itinerary, and proof of accommodation;",
              "Processing time: allow 5–10 business days;",
              "Some travelers may be eligible for e-visa—check official portal;",
            ],
          },
        ],
      },
      {
        name: "Spain",
        flag: "/public/flags/Flags-Spain.png",
        slides: [
          { type: "video", url: "/videos/spain.mp4" },
          {
            type: "list",
            url: "/public/images/spain.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT SPAIN",
            content: [
              "Best time to visit: April to June and September to November;",
              "Currency: Euro (EUR); credit cards widely accepted;",
              "Official language is Spanish; English is spoken in major cities and tourist areas;",
              "Tap water is safe to drink in most regions;",
              "Public transport is efficient—metros, buses, and trains are reliable;",
              "Siesta culture means some shops close mid-afternoon;",
              "Pickpocketing can occur in crowded areas—stay alert;",
              "Dress appropriately when visiting churches and cathedrals;",
              "Shops may close on Sundays, especially outside tourist zones;",
            ],
          },
          {
            type: "list",
            url: "/public/images/spain.jpeg",
            title: "TOP ATTRACTIONS IN SPAIN",
            content: [
              "Sagrada Familia in Barcelona—iconic basilica by Gaudí;",
              "Alhambra in Granada—stunning Moorish palace and fortress;",
              "Park Güell—vibrant mosaic park in Barcelona;",
              "Plaza Mayor and Royal Palace in Madrid;",
              "Seville Cathedral and the Giralda Tower;",
              "Beaches of Costa del Sol and Balearic Islands;",
            ],
          },
          {
            type: "list",
            url: "/public/images/spain.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian citizens require a Schengen visa before traveling to Spain;",

              "Required documents: valid passport, visa application form, travel insurance, proof of accommodation, financial means, and flight reservation;",
              "Processing time: usually 15 working days; apply early;",
              "Visa allows access to other Schengen countries during its validity;",
            ],
          },
        ],
      },
      {
        name: "Thailand",
        flag: "/public/flags/Thailand-Flag.png",
        slides: [
          { type: "video", url: "/public/videos/thailand.mp4" },
          {
            type: "list",
            url: "/public/images/thailand.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT THAILAND",
            content: [
              "Best time to visit: November to February; cooler and dry season.",
              "Currency is Thai Baht (THB); cash is preferred in rural areas.",
              "Respect the monarchy; it's illegal to insult the royal family.",
              "Dress modestly when visiting temples; cover shoulders and knees.",
              "Tap water isn’t safe to drink; bottled water is widely available.",
              "Use mosquito repellent; dengue and malaria are risks in some areas.",
              "Taxis may not use meters; agree on a fare or use Grab app.",
              "Remove shoes before entering homes and some shops.",
              "Traffic is left-hand drive; be cautious as a pedestrian.",
              "Be polite; Thai culture values respect and calmness.",
            ],
          },
          {
            type: "list",
            url: "/public/images/thailand.jpeg",
            title: "TOP ATTRACTIONS IN THAILAND",
            content: [
              "Grand Palace in Bangkok; a must-see historic landmark.",
              "Phi Phi Islands; stunning beaches and snorkeling spots.",
              "Chiang Mai temples; rich culture and mountain scenery.",
              "Ayutthaya; ancient capital ruins and temples.",
              "Floating markets; local food and boat shopping experience.",
              "Railay Beach; famous for rock climbing and clear waters.",
              "Elephant Nature Park; ethical elephant sanctuary near Chiang Mai.",
            ],
          },
          {
            type: "list",
            url: "/public/images/thailand.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Valid passport with at least 6 months validity required.",
              "Visa application form and passport-sized photos needed.",
              "Proof of accommodation and return flight ticket required.",
              "Bank statement showing sufficient funds also required.",
              "Visa processing may take up to 10 working days.",
            ],
          },
        ],
      },
      {
        name: "Turkey",
        flag: "/public/flags/Flags-Turkey-Waved.png",
        slides: [
          { type: "video", url: "/videos/turkey.mp4" },
          {
            type: "list",
            url: "/public/images/turkey.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT TURKEY",
            content: [
              "Best time to visit: April to June and September to November;",
              "Currency: Turkish Lira (TRY); credit cards are widely accepted in cities;",
              "Language: Turkish is the official language; English is commonly spoken in tourist areas;",
              "Tap water is safe in major cities, but bottled water is recommended for visitors;",
              "Dress modestly, especially when visiting mosques and rural areas;",
              "Public transportation is affordable and reliable—metros, buses, ferries;",
              "Taxis are available but agree on the fare or ensure the meter is used;",
              "Avoid political demonstrations and large crowds;",
              "Cultural etiquette: remove shoes when entering homes and mosques;",
            ],
          },
          {
            type: "list",
            url: "/public/images/turkey.jpeg",
            title: "TOP ATTRACTIONS IN TURKEY",
            content: [
              "Hagia Sophia and Blue Mosque in Istanbul;",
              "Cappadocia—hot air balloon rides and cave hotels;",
              "Pamukkale’s natural hot springs and travertine terraces;",
              "Ephesus—ancient Roman ruins;",
              "Bosphorus cruise between Europe and Asia;",
              "Grand Bazaar and Spice Market in Istanbul;",
            ],
          },
          {
            type: "list",
            url: "/public/images/turkey.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian citizens need a visa to visit Turkey;",

              "Requirements: valid passport, completed visa application form, travel insurance, hotel bookings, bank statements, and flight reservation;",
              "Processing time: typically 10–15 working days;",
              "Ensure your passport is valid for at least 6 months beyond your travel dates;",
            ],
          },
        ],
      },
    ],
    beach: [
      {
        name: "Bahamas",
        flag: "/public/flags/-Bahamas-Waved-Flag.48.png",
        slides: [
          { type: "video", url: "/videos/bahamas.mp4" },
          {
            type: "list",
            url: "/public/images/bahamas.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT BAHAMAS",
            content: [
              "Best time to visit: December to April (dry season);",
              "Currency: Bahamian Dollar (BSD); US dollars are widely accepted;",
              "Language: English is the official language;",
              "Tropical climate; hurricane season runs from June to November;",
              "Tap water is generally safe to drink in major islands;",
              "Driving is on the left side of the road;",
              "Most activities are outdoors—bring sunscreen and insect repellent;",
              "Resort fees and VAT may apply to hotel stays;",
              "Island hopping is common; ferries and domestic flights available;",
            ],
          },
          {
            type: "list",
            url: "/public/images/bahamas.jpeg",
            title: "TOP ATTRACTIONS IN BAHAMAS",
            content: [
              "Nassau’s Paradise Island and Atlantis Resort;",
              "Pig Beach in Exuma—swim with the pigs;",
              "Blue Hole diving in Andros Island;",
              "Lucayan National Park and Gold Rock Beach;",
              "Snorkeling and scuba diving in the Andros Barrier Reef;",
              "Queen’s Staircase and historic forts in Nassau;",
            ],
          },
          {
            type: "list",
            url: "/public/images/bahamas.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Nigerian citizens require a visa to enter Bahamas;",

              "Documents needed: valid passport, completed visa form, passport photographs, proof of funds, accommodation and return ticket;",
              "Travel insurance may be required;",
              "Passport must be valid for at least 6 months beyond the travel date;",
            ],
          },
        ],
      },
      {
        name: "Hawaii",
        flag: "/public/flags/flag-hawaii48.png",
        slides: [
          { type: "video", url: "/public/videos/hawaii.mp4" },
          {
            type: "list",
            url: "/public/images/hawaii.jpg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT HAWAII",
            content: [
              "Hawaii is a U.S. state; standard U.S. travel rules apply;",
              "Best time to visit: April to October for dry weather;",
              "Currency: U.S. Dollar (USD);",
              "English is widely spoken; Hawaiian is also an official language;",
              "Hawaii has strict agricultural rules—declare all food and plants;",
              "Be respectful of local traditions and sacred sites;",
              "High cost of living, especially in tourist areas;",
              "Public transport is limited outside Honolulu—consider renting a car;",
              "Pack for tropical climate—light clothing, sunscreen, and swimwear;",
            ],
          },
          {
            type: "list",
            url: "/public/images/hawaii.jpg",
            title: "TOP ATTRACTIONS",
            content: [
              "Waikiki Beach and Diamond Head in Oahu;",
              "Road to Hana and Haleakalā National Park in Maui;",
              "Volcanoes National Park on the Big Island;",
              "Na Pali Coast and Waimea Canyon in Kauai;",
              "Snorkeling at Hanauma Bay;",
              "Traditional luau experiences and hula performances;",
            ],
          },
          {
            type: "list",
            url: "/public/images/hawaii.jpg",
            title: "VISA REQUIREMENTS",
            content: [
              "Hawaii follows U.S. visa policy;",
              "Nigerian citizens require a U.S. tourist visa (B-2);",

              "Requirements include DS-160 form, valid passport, visa fee receipt, and interview appointment;",
              "Supporting documents: travel itinerary, accommodation proof, and financial evidence;",
              "Passport must be valid for at least 6 months beyond stay;",
            ],
          },
        ],
      },
      {
        name: "Maldives",
        flag: "/public/flags/Maldives-Flag.png",
        slides: [
          { type: "video", url: "/videos/maldives.mp4" },
          {
            type: "list",
            url: "/public/images/maldvivespix.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT MALDIVES",
            content: [
              "Most resorts are on private islands; transfers are by boat or seaplane.",
              "Public beaches may have modest dress expectations; respect local culture.",
              "US dollars are widely accepted; Maldivian Rufiyaa is local currency.",
              "Wi-Fi is common in resorts but can be limited on smaller islands.",
              "Tap water is not safe to drink; bottled water is recommended.",
              "Alcohol is only available in resorts; not in public or local islands.",
              "No visa needed in advance; free 30-day visa on arrival.",
              "Weather is hot year-round; dry season is November to April.",
              "Reef-safe sunscreen is encouraged to protect marine life.",
              "Fridays are religious days; some services may be limited.",
            ],
          },
          {
            type: "list",
            url: "/public/images/maldvivespix.jpeg",
            title: "TOP ATTRACTIONS IN MALDIVES",
            content: [
              "Overwater villas; the ultimate luxury stay.",
              "Snorkeling and diving; vibrant coral reefs and marine life.",
              "Bioluminescent beaches; glowing shores on Vaadhoo Island.",
              "Malé city; visit the mosque, fish market, and local culture.",
              "Sandbanks and island hopping; peaceful and scenic.",
              "Sunset cruises and dolphin watching.",
              "Underwater restaurants and spas for a unique experience.",
            ],
          },
          {
            type: "list",
            url: "/public/images/maldvivespix.jpeg",
            title: "TOURIST VISA REQUIREMENTSisa Requirements",
            content: [
              "No pre-arrival visa needed; free 30-day visa on arrival.",
              "Must present a valid passport with at least 6 months validity.",
              "Proof of hotel booking or accommodation required.",
              "Return flight ticket may be requested at the border.",
              "Travel health insurance is recommended.",
              "Visitors must show funds or proof of support for the trip.",
            ],
          },
        ],
      },
      {
        name: "Fiji",
        flag: "/public/flags/Fiji-Flag.png",
        slides: [
          { type: "video", url: "/videos/fiji.mp4" },
          {
            type: "list",
            url: "/public/images/fijii.jpeg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT FIJI",
            content: [
              "Best time to visit: May to October; dry and sunny season.",
              "Local currency is Fijian Dollar (FJD); cash preferred in remote islands.",
              "English is widely spoken; Fijian and Hindi are also official languages.",
              "Driving is on the left; international driving permit recommended.",
              "Tap water is safe in cities; bottled water preferred in rural areas.",
              "Mosquito repellent is advised; dengue fever risk in wet season.",
              "Fiji time is real; expect a relaxed pace and flexibility in schedules.",
              "Electricity is 240V; plug type I (same as Australia).",
              "Sundays are quiet; limited activities on outer islands.",
              "Tipping is not mandatory; but appreciated for good service.",
            ],
          },
          {
            type: "list",
            url: "/public/images/fijii.jpeg",
            title: "TOP ATTRACTIONS IN FIJI",
            content: [
              "Mamanuca and Yasawa Islands; turquoise waters and white-sand beaches.",
              "Denarau Island; luxury resorts and golf courses.",
              "Garden of the Sleeping Giant; lush orchids and rainforest.",
              "Sabeto Hot Springs and Mud Pool; relaxing natural spa.",
              "Bouma National Heritage Park; waterfalls and hiking trails in Taveuni.",
              "Fiji Museum in Suva; artifacts and colonial history.",
              "Scuba diving and snorkeling in coral reefs; excellent marine life.",
            ],
          },
          {
            type: "list",
            url: "/public/images/fijii.jpeg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Valid passport with at least 6 months validity required.",
              "Completed visa application form and passport-sized photos needed.",
              "Proof of accommodation and return flight ticket required.",
              "Bank statement or proof of sufficient funds also needed.",
              "Visa processing may take 2–3 weeks; plan ahead.",
            ],
          },
        ],
      },
      {
        name: "Zanzibar",
        flag: "/public/flags/ZanzibaFlag.png",
        slides: [
          { type: "video", url: "/videos/zanzibar.mp4" },
          {
            type: "list",
            url: "/public/images/zanzi.jpg",
            title: "THINGS TO CONSIDER BEFORE YOU VISIT ZANZIBAR",
            content: [
              "Zanzibar is a semi-autonomous region of Tanzania;",
              "Best time to visit: June to October (dry season);",
              "Currency: Tanzanian Shilling (TZS); USD is also widely accepted;",
              "Swahili is the main language; English is widely spoken in tourist areas;",
              "Dress modestly, especially in Stone Town and rural areas;",
              "Tap water isn’t safe—stick to bottled or filtered water;",
              "Respect Islamic customs—Zanzibar is predominantly Muslim;",
              "Power outages can occur—some accommodations have backup generators;",
              "Local SIM cards are affordable for data and calls;",
              "Roads can be rough—consider hiring a local guide or driver;",
            ],
          },
          {
            type: "list",
            url: "/public/images/zanzi.jpg",
            title: "TOP ATTRACTIONS IN ZANZIBAR",
            content: [
              "Stone Town—a UNESCO World Heritage Site;",
              "Nungwi and Kendwa Beaches for white sand and turquoise water;",
              "Prison Island for giant tortoises and snorkeling;",
              "Jozani Forest for red colobus monkeys;",
              "Spice Farm tours—learn about Zanzibar's spice heritage;",
              "The Rock Restaurant—famous ocean-view dining spot;",
              "Mnemba Atoll for diving and dolphin watching;",
            ],
          },
          {
            type: "list",
            url: "/public/images/zanzi.jpg",
            title: "TOURIST VISA REQUIREMENTS",
            content: [
              "Zanzibar follows Tanzania’s visa policy;",
              "Tourist visa required for most nationalities, including Nigerians;",
              "Visa on arrival is available at the airport or seaport;",

              "Passport must be valid for at least 6 months from entry;",
              "Visa fee applies (usually around $50 USD);",
              "Bring proof of accommodation and return ticket;",
            ],
          },
        ],
      },
    ],
  };

  

  const showCountries = (type) => {
    if (activeType === type) {
      setResults([]);
      setActiveType(null);
    } else {
      setResults(personalityMap[type] || []);
      setActiveType(type);
    }
  };

  const toggleWishlist = (name) => {
    setWishlist((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <div className="App">
      <video autoPlay muted loop id="bgVideo">
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div className="overlay"></div>
      <img
        src="/public/logo/tripoint.png"
        alt="Tripoint Logo"
        className="tripoint-logo"
      />

      <div className="container">
        <h1>Find Your Travel Match</h1>
        <p>Select what best describes you:</p>
        <div className="buttons">
          <button onClick={() => showCountries("adventurous")}>
            I'm Adventurous
          </button>
          <button onClick={() => showCountries("romantic")}>
            I'm Romantic
          </button>
          <button onClick={() => showCountries("relaxed")}>
            I Need Relaxation
          </button>
          <button onClick={() => showCountries("cultural")}>
            I Love Culture
          </button>
          <button onClick={() => showCountries("luxury")}>I Want Luxury</button>
          <button onClick={() => showCountries("foodie")}>I'm a Foodie</button>
          <button onClick={() => showCountries("beach")}>
            Beach Please 🌴
          </button>
        </div>

        {results.map((country, idx) => (
          <div className="country show" key={idx}>
            <h3>
              <img
                src={country.flag}
                alt={`${country.name} flag`}
                style={{
                  width: "28px",
                  margin: "10px",
                  marginTop: "0px",
                  verticalAlign: "middle",
                }}
              />
              {country.name}
            </h3>
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              autoplay={{ delay: 10000, disableOnInteraction: false }}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              pagination={{ clickable: true }}
              className="custom-swiper"
            >
              {country.slides.map((slide, i) => (
                <SwiperSlide key={`slide-${i}`}>
                  {slide.type === "video" && slide.url ? (
                    <video
                      src={slide.url}
                      autoPlay
                      muted
                      loop
                      className="slide-img"
                    />
                  ) : slide.type === "list" && Array.isArray(slide.content) ? (
                    <div
                      className="slide-text-overlay"
                      style={{ backgroundImage: `url(${slide.url})` }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "20px",
                            marginBottom: "12px",
                            color: "#fff",
                          }}
                        >
                          <strong>{slide.title}</strong>
                        </h3>
                        <ul
                          style={{
                            textAlign: "left",
                            padding: "0 20px",
                            fontSize: "14px",
                            lineHeight: "1.7",
                          }}
                        >
                          {slide.content.map((item, index) => (
                            <li key={index} style={{ marginBottom: "6px" }}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="slide-text-overlay"
                      style={{ backgroundImage: `url(${slide.url})` }}
                    >
                      {slide.content}
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
            <div
              className={`wishlist ${
                wishlist.includes(country.name) ? "active" : ""
              }`}
              onClick={() => toggleWishlist(country.name)}
            >
              {wishlist.includes(country.name)
                ? "❤️ In wishlist"
                : "♡ Add to wishlist"}
            </div>
          </div>
        ))}

        {wishlist.length > 0 && (
          <div id="quoteSection">
            <h2>Your Wishlist</h2>
            <p>{wishlist.join(", ")}</p>
            <a
              className="whatsapp-link pulse"
              href={`https://wa.me/2347063342417?text=${encodeURIComponent(
                "Hi Tripoint Travels! I'm interested in these: " +
                  wishlist.join(", ")
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Get a custom quote on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
