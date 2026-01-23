import sigiriyaImg from '../assets/sigiriya.png'
import teaImg from '../assets/tea.png'
import beachImg from '../assets/beach.png'
import whaleImg from '../assets/whale.png'
import elephantImg from '../assets/elephant.png' // Created newly

export const destinationsData = [
    // Beaches
    {
        id: 'mirissa',
        title: "Mirissa",
        category: "Beaches",
        img: whaleImg,
        desc: "Whales & Golden Sunsets",
        fullDesc: "Mirissa is a small town on the south coast of Sri Lanka, located in the Matara District of the Southern Province. It is approximately 150 kilometres south of Colombo and is situated at an elevation of 4 metres above sea level. Mirissa's beach and nightlife make it a popular tourist destination. It is also a noted place for whale watching and dolphin watching.",
        mapLink: "https://www.google.com/maps/search/mirissa+sri+lanka",
        hotels: [
            { name: "Sri Sharavi Beach Villas", link: "https://www.booking.com/hotel/lk/sri-sharavi-beach-villas-spa.html" },
            { name: "Mandara Resort", link: "https://www.booking.com/hotel/lk/mandara-resort.html" },
            { name: "Weligama Bay Marriott", link: "https://www.booking.com/hotel/lk/weligama-bay-marriott-resort-spa.html" },
            { name: "Paragon Beach Resort", link: "https://www.booking.com/hotel/lk/paragon-beach-resort.html" },
            { name: "Triple O Six", link: "https://www.booking.com/hotel/lk/triple-o-six.html" }
        ]
    },
    {
        id: 'unawatuna',
        title: "Unawatuna",
        category: "Beaches",
        img: beachImg,
        desc: "Coral Reefs & Turquoise Waters",
        fullDesc: "Unawatuna is a coastal town in Galle district of Sri Lanka. Unawatuna is a major tourist attraction in Sri Lanka and known for its beach and corals. It is a suburb of Galle, about 5 kilometres southeast to the city center and approximately 108 kilometres south of Colombo.",
        mapLink: "https://www.google.com/maps/search/unawatuna+beach",
        hotels: [
            { name: "Araliya Beach Resort", link: "https://www.booking.com/hotel/lk/araliya-beach-resort-and-spa.html" },
            { name: "Thaproban Pavilion", link: "https://www.booking.com/hotel/lk/thaproban-pavilion-resort-and-spa.html" },
            { name: "Calamander Unawatuna", link: "https://www.booking.com/hotel/lk/calamander-unawatuna-beach.html" },
            { name: "Coco Bay Unawatuna", link: "https://www.booking.com/hotel/lk/coco-bay-unawatuna.html" },
            { name: "CoCoango Boutique", link: "https://www.booking.com/hotel/lk/cocoango-boutique-resort.html" }
        ]
    },
    {
        id: 'bentota',
        title: "Bentota",
        category: "Beaches",
        img: beachImg,
        desc: "Luxury Resorts & Water Sports",
        fullDesc: "Bentota is a coastal town in Sri Lanka, located in the Galle District of the Southern Province. It is approximately 65 kilometres south of Colombo and 56 kilometres north of Galle. Bentota is situated on the southern bank of the Bentota River mouth, at an elevation of 3 metres above the sea level.",
        mapLink: "https://www.google.com/maps/search/bentota+sri+lanka",
        hotels: [
            { name: "Cinnamon Bentota Beach", link: "https://www.booking.com/hotel/lk/cinnamon-bentota-beach.html" },
            { name: "Taj Bentota Resort", link: "https://www.booking.com/hotel/lk/taj-exotica-bentota.html" },
            { name: "Avani Bentota Resort", link: "https://www.booking.com/hotel/lk/avani-bentota-resort-spa.html" },
            { name: "Centara Ceysands", link: "https://www.booking.com/hotel/lk/centara-ceysands-resort-spa-sri-lanka.html" },
            { name: "Ekho Surf", link: "https://www.booking.com/hotel/lk/surf-bentota.html" }
        ]
    },
    {
        id: 'arugam-bay',
        title: "Arugam Bay",
        category: "Beaches",
        img: beachImg,
        desc: "Surfing Paradise",
        fullDesc: "Arugam Bay is a bay situated on the Indian Ocean in the dry zone of Sri Lanka's southeast coast, and a historic settlement of the ancient Batticaloa Territory. The bay is located 117 kilometres south of Batticaloa, 320 kilometres due east of Colombo, and approximately 4 kilometres south of the market town of Pottuvil.",
        mapLink: "https://www.google.com/maps/search/arugam+bay",
        hotels: [
            { name: "Jetwing Surf", link: "https://www.booking.com/hotel/lk/jetwing-surf.html" },
            { name: "Arugambay Roccos", link: "https://www.booking.com/hotel/lk/arugambay-roccos.html" },
            { name: "The Blue Wave Hotel", link: "https://www.booking.com/hotel/lk/the-blue-wave.html" },
            { name: "Hideaway Resort", link: "https://www.booking.com/hotel/lk/hideaway-resort.html" },
            { name: "Pottuvil Point", link: "https://www.booking.com/hotel/lk/pottuvil-point.html" }
        ]
    },
    {
        id: 'nilaveli',
        title: "Nilaveli",
        category: "Beaches",
        img: beachImg,
        desc: "Pristine Sands & Pigeon Island",
        fullDesc: "Nilaveli is a coastal resort town and suburb of the Trincomalee District, Sri Lanka. It is located 16 km northwest of the city of Trincomalee. A historically popular tourist destination of the island alongside the nearby Uppuveli, the numbers of visitors declined following the 2004 Indian Ocean tsunami and Sri Lankan Civil War, but have risen again since 2010.",
        mapLink: "https://www.google.com/maps/search/nilaveli+beach",
        hotels: [
            { name: "Nilaveli Beach Hotel", link: "https://www.booking.com/hotel/lk/nilaveli-beach.html" },
            { name: "Anilana Nilaveli", link: "https://www.booking.com/hotel/lk/anilana-nilaveli.html" },
            { name: "Pigeon Island Beach Resort", link: "https://www.booking.com/hotel/lk/pigeon-island-beach-resort.html" },
            { name: "Jungle Beach by Uga", link: "https://www.booking.com/hotel/lk/jungle-beach-resort.html" },
            { name: "Trinco Blu by Cinnamon", link: "https://www.booking.com/hotel/lk/chaaya-blu-trincomalee.html" }
        ]
    },
    {
        id: 'pasikudah',
        title: "Pasikudah",
        category: "Beaches",
        img: beachImg,
        desc: "Calm Shallow Waters",
        fullDesc: "Pasikudah is a coastal resort town located 35 kilometers northwest of Batticaloa, Batticaloa District, Sri Lanka. Historically a small Tamil hamlet alongside nearby Kalkudah, it used to be a popular tourist destination, however due to the Sri Lankan Civil War and the 2004 Indian Ocean tsunami, the number of tourists has declined.",
        mapLink: "https://www.google.com/maps/search/pasikudah",
        hotels: [
            { name: "Maalu Maalu Resort", link: "https://www.booking.com/hotel/lk/maalu-maalu-resort-and-spa.html" },
            { name: "Amethyst Resort", link: "https://www.booking.com/hotel/lk/amethyst-resort-passikudah.html" },
            { name: "The Calm Resort & Spa", link: "https://www.booking.com/hotel/lk/the-calm-resort-amp-spa.html" },
            { name: "Uga Bay by Uga", link: "https://www.booking.com/hotel/lk/uga-bay.html" },
            { name: "Anantaya Resort", link: "https://www.booking.com/hotel/lk/anantaya-resort-and-spa-passikudah.html" }
        ]
    },
    {
        id: 'trincomalee',
        title: "Trincomalee",
        category: "Beaches",
        img: beachImg,
        desc: "Natural Harbor & Koneswaram",
        fullDesc: "Trincomalee is a major resort port city on the northeast coast of Sri Lanka. Set on a peninsula, Fort Frederick was built by the Portuguese in the 17th century. Within its grounds, the grand Koneswaram Temple stands on Swami Rock cliff, a popular vantage point for blue-whale watching.",
        mapLink: "https://www.google.com/maps/search/trincomalee",
        hotels: [
            { name: "Trinco Blu by Cinnamon", link: "https://www.booking.com/hotel/lk/chaaya-blu-trincomalee.html" },
            { name: "Amaranthe Bay", link: "https://www.booking.com/hotel/lk/amaranthe-bay.html" },
            { name: "Jungle Beach", link: "https://www.booking.com/hotel/lk/jungle-beach-resort.html" },
            { name: "Nilaveli Beach Hotel", link: "https://www.booking.com/hotel/lk/nilaveli-beach.html" },
            { name: "Anilana Nilaveli", link: "https://www.booking.com/hotel/lk/anilana-nilaveli.html" }
        ]
    },
    {
        id: 'hikkaduwa',
        title: "Hikkaduwa",
        category: "Beaches",
        img: beachImg,
        desc: "Coral Gardens & Surfing",
        fullDesc: "Hikkaduwa is a seaside resort town in southwestern Sri Lanka. It’s known for its strong surf and beaches, including Hikkaduwa Beach, dotted with palm trees and lined with restaurants and bars. The shallow waters opposite Hikkaduwa Beach shelter the Hikkaduwa National Park, which is a coral sanctuary and home to marine turtles and exotic fish.",
        mapLink: "https://www.google.com/maps/search/hikkaduwa",
        hotels: [
            { name: "Hikka Tranz by Cinnamon", link: "https://www.booking.com/hotel/lk/chaaya-tranz-hikkaduwa.html" },
            { name: "Citrus Hikkaduwa", link: "https://www.booking.com/hotel/lk/citrus-hikkaduwa.html" },
            { name: "Riff Hikkaduwa", link: "https://www.booking.com/hotel/lk/riff-hikkaduwa.html" },
            { name: "Coral Sands Hotel", link: "https://www.booking.com/hotel/lk/coral-sands.html" },
            { name: "Aditya Boutique Hotel", link: "https://www.booking.com/hotel/lk/aditya.html" }
        ]
    },
    {
        id: 'tangalle',
        title: "Tangalle",
        category: "Beaches",
        img: beachImg,
        desc: "Secluded Bays & Mangroves",
        fullDesc: "Tangalle is a big town in Hambantota District, Southern Province, Sri Lanka, governed by an Urban Council. It is one of the largest towns in southern province. It is located 195 km south of Colombo and 35 km east of Matara. It has a mild climate, in comparison to the rest of the district, and sandy beaches.",
        mapLink: "https://www.google.com/maps/search/tangalle",
        hotels: [
            { name: "Anantara Peace Haven", link: "https://www.booking.com/hotel/lk/anantara-peace-haven-tangalle-resort.html" },
            { name: "Amanwella", link: "https://www.booking.com/hotel/lk/amanwella.html" },
            { name: "Palm Paradise Cabanas", link: "https://www.booking.com/hotel/lk/palm-paradise-cabanas-amp-villas.html" },
            { name: "Soleil Beach Hotel", link: "https://www.booking.com/hotel/lk/soleil-beach-resort-amp-spa-tangalle-sri-lanka.html" },
            { name: "Lankavatara Ocean Retreat", link: "https://www.booking.com/hotel/lk/lankavatara-ocean-retreat-amp-spa.html" }
        ]
    },

    // Hills
    {
        id: 'ella',
        title: "Ella",
        category: "Hills",
        img: teaImg,
        desc: "Misty Mountains & Tea Estates",
        fullDesc: "Ella is a small town in the Badulla District of Uva Province, Sri Lanka governed by an Urban Council. It is approximately 200 kilometres east of Colombo and is situated at an elevation of 1,041 metres above sea level. The area has a rich bio-diversity, dense with numerous varieties of flora and fauna. Ella is surrounded by hills covered with cloud forests and tea plantations.",
        mapLink: "https://www.google.com/maps/search/ella+sri+lanka",
        hotels: [
            { name: "98 Acres Resort & Spa", link: "https://www.booking.com/hotel/lk/98-acres-resort-and-spa.html" },
            { name: "Ella Jungle Resort", link: "https://www.booking.com/hotel/lk/ella-jungle-resort.html" },
            { name: "Mountain Heavens", link: "https://www.booking.com/hotel/lk/mountain-heavens.html" },
            { name: "The Secret Ella", link: "https://www.booking.com/hotel/lk/the-secret-ella.html" },
            { name: "EKHO Ella", link: "https://www.booking.com/hotel/lk/ekho-ella.html" }
        ]
    },
    {
        id: 'nuwara-eliya',
        title: "Nuwara Eliya",
        category: "Hills",
        img: teaImg,
        desc: "Little England",
        fullDesc: "Nuwara Eliya is a city in the tea country hills of central Sri Lanka. The naturally landscaped Hakgala Botanical Gardens displays roses and tree ferns, and shelters monkeys and blue magpies. Nearby Seetha Amman Temple, a colorful Hindu shrine, is decorated with religious figures. Densely wooded Galway's Land National Park is a sanctuary for endemic and migratory bird species, including bulbuls and flycatchers.",
        mapLink: "https://www.google.com/maps/search/nuwara+eliya",
        hotels: [
            { name: "Grand Hotel", link: "https://www.booking.com/hotel/lk/grand-nuwara-eliya.html" },
            { name: "Heritance Tea Factory", link: "https://www.booking.com/hotel/lk/heritance-tea-factory.html" },
            { name: "Araliya Green Hills", link: "https://www.booking.com/hotel/lk/araliya-green-hills-hotel.html" },
            { name: "Jetwing St. Andrew's", link: "https://www.booking.com/hotel/lk/jetwing-st-andrews.html" },
            { name: "The Golden Ridge", link: "https://www.booking.com/hotel/lk/the-golden-ridge-hotel.html" }
        ]
    },
    {
        id: 'kandy',
        title: "Kandy",
        category: "Hills",
        img: sigiriyaImg, // Using Sigiriya as placeholder for Culture/Hills
        desc: "Temple of the Tooth Relic",
        fullDesc: "Kandy is a large city in central Sri Lanka. It's set on a plateau surrounded by mountains, which are home to tea plantations and biodiverse rainforest. The city's heart is scenic Kandy Lake (Bogambara Lake), which is popular for strolling. Kandy is famed for sacred Buddhist sites, including the Temple of the Tooth (Sri Dalada Maligawa) shrine, celebrated with the grand Esala Perahera festival.",
        mapLink: "https://www.google.com/maps/search/kandy",
        hotels: [
            { name: "Earl's Regency", link: "https://www.booking.com/hotel/lk/earls-regency.html" },
            { name: "The Kingsbury", link: "https://www.booking.com/hotel/lk/the-kingsbury.html" },
            { name: "Mahaweli Reach", link: "https://www.booking.com/hotel/lk/mahaweli-reach.html" },
            { name: "Cinnamon Citadel", link: "https://www.booking.com/hotel/lk/chaaya-citadel-kandy.html" },
            { name: "OZO Kandy", link: "https://www.booking.com/hotel/lk/ozo-kandy-sri-lanka.html" }
        ]
    },
    {
        id: 'horton-plains',
        title: "Horton Plains",
        category: "Hills",
        img: teaImg,
        desc: "World's End & Cloud Forests",
        fullDesc: "Horton Plains National Park is a protected area in the central highlands of Sri Lanka and is covered by montane grassland and cloud forest. This plateau at an altitude of 2,100–2,300 metres is rich in biodiversity and many species found here are endemic to the region.",
        mapLink: "https://www.google.com/maps/search/horton+plains",
        hotels: [
            { name: "Jetwing Warwick Gardens", link: "https://www.booking.com/hotel/lk/jetwing-warwick-gardens.html" },
            { name: "Hill Club", link: "https://www.booking.com/hotel/lk/hill-club-nuwara-eliya.html" },
            { name: "Araliya Green City", link: "https://www.booking.com/hotel/lk/araliya-green-city.html" },
            { name: "Westbury Palace", link: "https://www.booking.com/hotel/lk/the-westbury-palace.html" },
            { name: "Langdale by Amaya", link: "https://www.booking.com/hotel/lk/langdale-by-amaya.html" }
        ]
    },
    {
        id: 'knuckles',
        title: "Knuckles Range",
        category: "Hills",
        img: teaImg,
        desc: "Rugged Peaks & Trekking",
        fullDesc: "The Knuckles Mountain Range lies in central Sri Lanka, in the Districts of Matale and Kandy. The range takes its name from a series of recumbent folds and peaks in the west of the massif which resemble the knuckles of clenched fist when viewed from certain locations in the Kandy District.",
        mapLink: "https://www.google.com/maps/search/knuckles+mountain+range",
        hotels: [
            { name: "Madulkelle Tea and Eco Lodge", link: "https://www.booking.com/hotel/lk/madulkelle-tea-and-eco-lodge.html" },
            { name: "Sir John's Bungalow", link: "https://www.booking.com/hotel/lk/sir-johns-bungalow.html" },
            { name: "Rangala House", link: "https://www.booking.com/hotel/lk/rangala-house.html" },
            { name: "Knuckles Windy Retreat", link: "https://www.booking.com/hotel/lk/knuckles-windy-retreat.html" },
            { name: "Wild Glamping Knuckles", link: "https://www.booking.com/hotel/lk/wild-glamping-knuckles.html" }
        ]
    },
    {
        id: 'adams-peak',
        title: "Adam's Peak",
        category: "Hills",
        img: teaImg,
        desc: "Sacred Pilgrimage",
        fullDesc: "Adam's Peak is a 2,243 m tall conical mountain located in central Sri Lanka. It is well known for the Sri Pada, i.e., \"sacred footprint\", a 1.8 m rock formation near the summit, which in Buddhist tradition is held to be the footprint of the Buddha, in Hindu tradition that of Hanuman or Shiva, and in some Islamic and Christian traditions that of Adam.",
        mapLink: "https://www.google.com/maps/search/adams+peak",
        hotels: [
            { name: "Slightly Chilled Yellow House", link: "https://www.booking.com/hotel/lk/slightly-chilled-guest-house.html" },
            { name: "Grand Adams Peak", link: "https://www.booking.com/hotel/lk/grand-adams-peak.html" },
            { name: "Mountain Villa", link: "https://www.booking.com/hotel/lk/mountain-villa-adam-39-s-peak.html" },
            { name: "Punsisi Rest", link: "https://www.booking.com/hotel/lk/punsisi-guest-house.html" },
            { name: "White House", link: "https://www.booking.com/hotel/lk/white-house-adams-peak.html" }
        ]
    },
    {
        id: 'diyaluma',
        title: "Diyaluma Falls",
        category: "Hills",
        img: teaImg,
        desc: "Sri Lanka's 2nd Highest Waterfall",
        fullDesc: "Diyaluma Falls is 220 m high and the second highest waterfall in Sri Lanka and 361st highest waterfall in the world. It is situated 6 km away from Koslanda in Badulla District on Colombo-Badulla highway. The Falls are formed by Punagala Oya, a tributary of Kuda Oya which in turn, is a tributary of Kirindi Oya.",
        mapLink: "https://www.google.com/maps/search/diyaluma+falls",
        hotels: [
            { name: "Living Heritage Koslanda", link: "https://www.booking.com/hotel/lk/living-heritage-koslanda.html" },
            { name: "Melheim Resort", link: "https://www.booking.com/hotel/lk/melheim-resort.html" },
            { name: "Dream Cliff Mountain Resort", link: "https://www.booking.com/hotel/lk/dream-cliff-mountain-resort.html" },
            { name: "Olympus Plaza", link: "https://www.booking.com/hotel/lk/olympus-plaza-hotel.html" },
            { name: "Akway Resort", link: "https://www.booking.com/hotel/lk/akway-resort-haputale.html" }
        ]
    },

    // Wildlife
    {
        id: 'yala',
        title: "Yala National Park",
        category: "Wildlife",
        img: elephantImg,
        desc: "Leopards & Elephants",
        fullDesc: "Yala National Park is a huge area of forest, grassland and lagoons bordering the Indian Ocean, in southeast Sri Lanka. It’s home to wildlife such as leopards, elephants and crocodiles, as well as hundreds of bird species. Inland, Sithulpawwa is an ancient Buddhist monastery. Nearby caves contain centuries-old rock paintings.",
        mapLink: "https://www.google.com/maps/search/yala+national+park",
        hotels: [
            { name: "Cinnamon Wild Yala", link: "https://www.booking.com/hotel/lk/chaaya-wild-yala.html" },
            { name: "Jetwing Yala", link: "https://www.booking.com/hotel/lk/jetwing-yala.html" },
            { name: "Chenas Chalets", link: "https://www.booking.com/hotel/lk/chena-huts-by-uga-escapes.html" },
            { name: "Uga Chena Huts", link: "https://www.booking.com/hotel/lk/chena-huts-by-uga-escapes.html" },
            { name: "Leopard Trails Yala", link: "https://www.booking.com/hotel/lk/leopard-trails-yala.html" }
        ]
    },
    {
        id: 'udawalawe',
        title: "Udawalawe",
        category: "Wildlife",
        img: elephantImg,
        desc: "Elephant Transit Home",
        fullDesc: "Udawalawe National Park is a major eco tourism destination in Sri Lanka. The 30,821 hectares dry and wet zone park has an annual rainfall of 1,500 millimetres. It is most famous for the presence of elephants.",
        mapLink: "https://www.google.com/maps/search/udawalawe",
        hotels: [
            { name: "Grand Udawalawe Safari Resort", link: "https://www.booking.com/hotel/lk/grand-udawalawe-safari-resort.html" },
            { name: "Kalu's Hideaway", link: "https://www.booking.com/hotel/lk/kalu-39-s-hideaway-uda-walawe.html" },
            { name: "Centauria Wild", link: "https://www.booking.com/hotel/lk/centauria-wild.html" },
            { name: "Ele Camp Udawalawa", link: "https://www.booking.com/hotel/lk/ele-camp-udawalawa.html" },
            { name: "Max Safari Villa", link: "https://www.booking.com/hotel/lk/max-safari-villa.html" }
        ]
    },
    {
        id: 'wilpattu',
        title: "Wilpattu",
        category: "Wildlife",
        img: elephantImg,
        desc: "Lakes & Leopards",
        fullDesc: "Wilpattu National Park is a park located on the island of Sri Lanka. The unique feature of this park is the existence of \"Willus\" (Natural lakes) - Natural, sand-rimmed water basins or depressions that fill with rainwater. The park is located 30 km west Anuradhapura and located 26 km north of Puttalam.",
        mapLink: "https://www.google.com/maps/search/wilpattu",
        hotels: [
            { name: "Leopard Trails Wilpattu", link: "https://www.booking.com/hotel/lk/leopard-trails-wilpattu.html" },
            { name: "Wilpattu Safari Camp", link: "https://www.booking.com/hotel/lk/wilpattu-safari-camp.html" },
            { name: "Big Game Camp", link: "https://www.booking.com/hotel/lk/big-game-camp-wilpattu.html" },
            { name: "Thamaravila Wilpattu", link: "https://www.booking.com/hotel/lk/thamaravila-wilpattu.html" },
            { name: "The Ibis", link: "https://www.booking.com/hotel/lk/the-ibis-wilpattu.html" }
        ]
    },
    {
        id: 'minneriya',
        title: "Minneriya",
        category: "Wildlife",
        img: elephantImg,
        desc: "The Great Elephant Gathering",
        fullDesc: "Minneriya National Park is a national park in North Central Province of Sri Lanka. The area was designated as a national park on 12 August 1997, having been originally declared as a wildlife sanctuary in 1938. The reason for declaring the area as protected is to protect the catchment of Minneriya tank and the wildlife of the surrounding area.",
        mapLink: "https://www.google.com/maps/search/minneriya",
        hotels: [
            { name: "Cinnamon Lodge Habarana", link: "https://www.booking.com/hotel/lk/cinnamon-lodge-habarana.html" },
            { name: "Habarana Village by Cinnamon", link: "https://www.booking.com/hotel/lk/chaaya-village-habarana.html" },
            { name: "Aliya Resort and Spa", link: "https://www.booking.com/hotel/lk/aliya-resort-and-spa.html" },
            { name: "Jetwing Lake", link: "https://www.booking.com/hotel/lk/jetwing-lake.html" },
            { name: "Sorowwa Resort", link: "https://www.booking.com/hotel/lk/sorowwa-resort-amp-spa.html" }
        ]
    },
    {
        id: 'sinharaja',
        title: "Sinharaja Forest",
        category: "Wildlife",
        img: teaImg, // Forest - using tea/green img
        desc: "Tropical Rainforest",
        fullDesc: "Sinharaja Forest Reserve is a forest reserve and a biodiversity hotspot in Sri Lanka. It is of international significance and has been designated a Biosphere Reserve and World Heritage Site by UNESCO.",
        mapLink: "https://www.google.com/maps/search/sinharaja",
        hotels: [
            { name: "Rainforest Eco Lodge", link: "https://www.booking.com/hotel/lk/rainforest-eco-lodge.html" },
            { name: "Sinharaja Forest Gate", link: "https://www.booking.com/hotel/lk/sinharaja-forest-gate.html" },
            { name: "Blue Magpie Lodge", link: "https://www.booking.com/hotel/lk/blue-magpie-lodge.html" },
            { name: "Birds Paradise Hotel", link: "https://www.booking.com/hotel/lk/birds-paradise-hotel.html" },
            { name: "Deniyaya Guest House", link: "https://www.booking.com/hotel/lk/deniyaya-guest-house.html" }
        ]
    }
]
