import { useState, useEffect, useRef, useCallback } from "react";
const WORD_DB = {
  "NBA Players": {
    easy: [
      {word:"LeBron James",hint:"King"},{word:"Stephen Curry",hint:"Splash"},
      {word:"Michael Jordan",hint:"Bulls"},{word:"Kobe Bryant",hint:"Mamba"},
      {word:"Shaquille O'Neal",hint:"Diesel"},{word:"Magic Johnson",hint:"Showtime"},
      {word:"Larry Bird",hint:"Celtics"},{word:"Charles Barkley",hint:"Round"},
      {word:"Allen Iverson",hint:"Answer"},{word:"Tim Duncan",hint:"Fundamental"},
      {word:"Dwyane Wade",hint:"Flash"},{word:"Dirk Nowitzki",hint:"German"},
      {word:"Kevin Durant",hint:"Slim"},{word:"James Harden",hint:"Beard"},
      {word:"Russell Westbrook",hint:"Triple-double"},{word:"Giannis Antetokounmpo",hint:"Greek"},
      {word:"Luka Doncic",hint:"Slovenian"},{word:"Kyrie Irving",hint:"Handles"},
      {word:"Anthony Davis",hint:"Brow"},{word:"Ja Morant",hint:"Flashy"},
      {word:"Kawhi Leonard",hint:"Claw"},{word:"Nikola Jokic",hint:"Joker"},
      {word:"Joel Embiid",hint:"Process"},{word:"Damian Lillard",hint:"Dame"},
      {word:"Jayson Tatum",hint:"Celtics"},{word:"Devin Booker",hint:"Phoenix"},
      {word:"Trae Young",hint:"Atlanta"},{word:"Zion Williamson",hint:"Pelicans"},
      {word:"Jimmy Butler",hint:"Buckets"},{word:"Karl Malone",hint:"Mailman"},
      {word:"Hakeem Olajuwon",hint:"Dream"},{word:"Patrick Ewing",hint:"Knicks"},
      {word:"John Stockton",hint:"Utah"},{word:"Scottie Pippen",hint:"Robin"},
      {word:"Dennis Rodman",hint:"Worm"},{word:"Ray Allen",hint:"Shooter"},
      {word:"Vince Carter",hint:"Vinsanity"},{word:"Tracy McGrady",hint:"T-Mac"},
      {word:"Chris Paul",hint:"Point-God"},{word:"Paul Pierce",hint:"Truth"},
      {word:"Carmelo Anthony",hint:"Scoring"},{word:"Klay Thompson",hint:"Splash"},
      {word:"Draymond Green",hint:"Defense"},{word:"Anthony Edwards",hint:"Ant-Man"},
      {word:"Bam Adebayo",hint:"Heat"},{word:"Gary Payton",hint:"Glove"},
      {word:"Clyde Drexler",hint:"Glide"},{word:"Karl-Anthony Towns",hint:"Minnesota"},
      {word:"Bradley Beal",hint:"Wizard"},{word:"Paul George",hint:"PG-13"},
    ],
    medium: [
      {word:"Shai Gilgeous-Alexander",hint:"SGA"},{word:"Jalen Brunson",hint:"Knicks"},
      {word:"Tyrese Haliburton",hint:"Pacers"},{word:"Donovan Mitchell",hint:"Spida"},
      {word:"Jordan Poole",hint:"Warriors"},{word:"Tyler Herro",hint:"Miami"},
      {word:"Dejounte Murray",hint:"Atlanta"},{word:"Fred VanVleet",hint:"Undrafted"},
      {word:"Paul George",hint:"PG-13"},{word:"DeMar DeRozan",hint:"Toronto"},
      {word:"Rudy Gobert",hint:"Stifle"},{word:"Chris Middleton",hint:"Milwaukee"},
      {word:"Domantas Sabonis",hint:"Sacramento"},{word:"Franz Wagner",hint:"Orlando"},
      {word:"Alperen Sengun",hint:"Turkish"},{word:"Scotty Barnes",hint:"Toronto"},
      {word:"Keegan Murray",hint:"Sacramento"},{word:"Jalen Duren",hint:"Detroit"},
      {word:"Walker Kessler",hint:"Utah"},{word:"Jaden Ivey",hint:"Detroit"},
      {word:"Anfernee Simons",hint:"Portland"},{word:"Matisse Thybulle",hint:"Defensive"},
      {word:"Precious Achiuwa",hint:"Raptors"},{word:"Herbert Jones",hint:"Pelicans"},
      {word:"Nic Claxton",hint:"Brooklyn"},{word:"Jordan Clarkson",hint:"Utah"},
      {word:"P.J. Tucker",hint:"Corner"},{word:"Luguentz Dort",hint:"Lockdown"},
      {word:"Tari Eason",hint:"Houston"},{word:"Jeremy Sochan",hint:"Polish"},
      {word:"Malaki Branham",hint:"San Antonio"},{word:"Mark Williams",hint:"Charlotte"},
      {word:"Dyson Daniels",hint:"Australian"},{word:"Bennedict Mathurin",hint:"Indiana"},
      {word:"TyTy Washington",hint:"Houston"},{word:"Kennedy Chandler",hint:"Memphis"},
      {word:"Jake LaRavia",hint:"Memphis"},{word:"Ousmane Dieng",hint:"French"},
      {word:"Terence Davis",hint:"Canada"},{word:"Isaiah Joe",hint:"Oklahoma"},
      {word:"Evan Mobley",hint:"Cavaliers"},{word:"Davion Mitchell",hint:"Sacramento"},
      {word:"Josh Giddey",hint:"Oklahoma"},{word:"Ziaire Williams",hint:"Memphis"},
      {word:"Moses Moody",hint:"Warriors"},{word:"Jonathan Kuminga",hint:"Warriors"},
      {word:"Kai Jones",hint:"Charlotte"},{word:"Isaiah Stewart",hint:"Pistons"},
      {word:"Saddiq Bey",hint:"Detroit"},{word:"Jordan Nwora",hint:"Milwaukee"},
    ],
    hard: [
      {word:"Bismack Biyombo",hint:"Congo"},{word:"Boban Marjanovic",hint:"Tallest"},
      {word:"Thaddeus Young",hint:"Veteran"},{word:"Udonis Haslem",hint:"Miami"},
      {word:"Joe Ingles",hint:"Australian"},{word:"Patty Mills",hint:"Indigenous"},
      {word:"Luol Deng",hint:"Sudan"},{word:"Serge Ibaka",hint:"Congo"},
      {word:"Hamidou Diallo",hint:"Guinea"},{word:"Darius Bazley",hint:"Prep"},
      {word:"Mamadi Diakite",hint:"Guinea"},{word:"Killian Hayes",hint:"French"},
      {word:"Xavier Tillman",hint:"Memphis"},{word:"R.J. Hampton",hint:"Orlando"},
      {word:"Paul Reed",hint:"Philadelphia"},{word:"Elijah Hughes",hint:"Utah"},
      {word:"Jordan Bell",hint:"Houston"},{word:"Reggie Perry",hint:"Brooklyn"},
      {word:"Ignas Brazdeikis",hint:"Lithuanian"},{word:"Alen Smailagic",hint:"Serbian"},
      {word:"Grant Riller",hint:"Charleston"},{word:"Tyrell Terry",hint:"Stanford"},
      {word:"Leandro Bolmaro",hint:"Argentine"},{word:"Theo Maledon",hint:"French"},
      {word:"Saben Lee",hint:"Vanderbilt"},{word:"Nate Hinton",hint:"Houston"},
      {word:"Skylar Mays",hint:"LSU"},{word:"Jay Scrubb",hint:"Clippers"},
      {word:"Marko Simonovic",hint:"Serbian"},{word:"Cassius Winston",hint:"Michigan"},
      {word:"Facundo Campazzo",hint:"Argentine"},{word:"Jae'Sean Tate",hint:"Houston"},
      {word:"Kenyon Martin Jr.",hint:"Houston"},{word:"Josh Hall",hint:"Cleveland"},
      {word:"Isaiah Roby",hint:"Oklahoma"},{word:"Tre Jones",hint:"San Antonio"},
      {word:"Elijah Bryant",hint:"Utah"},{word:"Chris Silva",hint:"Miami"},
      {word:"Max Strus",hint:"Miami"},{word:"Goga Bitadze",hint:"Georgian"},
      {word:"Justin Jackson",hint:"Sacramento"},{word:"Yoeli Childs",hint:"Utah"},
      {word:"Cassius Stanley",hint:"Indiana"},{word:"Myles Powell",hint:"Seton Hall"},
      {word:"Jordan Schakel",hint:"San Diego"},{word:"Nah'Shon Hyland",hint:"Denver"},
      {word:"Trevelin Queen",hint:"Memphis"},{word:"Duop Reath",hint:"Portland"},
      {word:"Ike Anigbogu",hint:"Indiana"},{word:"Henry Ellenson",hint:"Detroit"},
    ],
  },
  "Food & Drink": {
    easy: [
      {word:"Pizza",hint:"Round"},{word:"Burger",hint:"Bun"},
      {word:"Ice Cream",hint:"Cold"},{word:"Sushi",hint:"Raw"},
      {word:"Tacos",hint:"Folded"},{word:"Pasta",hint:"Boiled"},
      {word:"Chocolate",hint:"Sweet"},{word:"Coffee",hint:"Hot"},
      {word:"Sandwich",hint:"Layered"},{word:"Pancakes",hint:"Flat"},
      {word:"French Fries",hint:"Fried"},{word:"Fried Chicken",hint:"Crispy"},
      {word:"Salad",hint:"Fresh"},{word:"Soup",hint:"Warm"},
      {word:"Steak",hint:"Grilled"},{word:"Hot Dog",hint:"Long"},
      {word:"Cake",hint:"Celebration"},{word:"Cookies",hint:"Crunchy"},
      {word:"Donut",hint:"Hole"},{word:"Popcorn",hint:"Popped"},
      {word:"Nachos",hint:"Crunchy"},{word:"Milkshake",hint:"Blended"},
      {word:"Waffles",hint:"Grid"},{word:"Omelette",hint:"Folded"},
      {word:"Toast",hint:"Sliced"},{word:"Banana",hint:"Curved"},
      {word:"Strawberry",hint:"Berry"},{word:"Orange Juice",hint:"Squeezed"},
      {word:"Lemonade",hint:"Yellow"},{word:"Fried Rice",hint:"Stirred"},
      {word:"Dumplings",hint:"Filled"},{word:"Ramen",hint:"Noodles"},
      {word:"Curry",hint:"Yellow"},{word:"Bread",hint:"Loaf"},
      {word:"Cheese",hint:"Aged"},{word:"Bacon",hint:"Sizzle"},
      {word:"Eggs",hint:"Shell"},{word:"Avocado",hint:"Green"},
      {word:"Watermelon",hint:"Seeds"},{word:"Apple",hint:"Core"},
      {word:"Spaghetti",hint:"Long"},{word:"Spring Rolls",hint:"Wrapped"},
      {word:"Cereal",hint:"Morning"},{word:"Butter",hint:"Spread"},
      {word:"Grilled Cheese",hint:"Melted"},{word:"Carrot",hint:"Crunchy"},
      {word:"Tomato",hint:"Juicy"},{word:"Chocolate Cake",hint:"Layered"},
      {word:"Peanut Butter",hint:"Spread"},{word:"Jam",hint:"Preserved"},
    ],
    medium: [
      {word:"Adobo",hint:"Vinegar"},{word:"Sinigang",hint:"Sour"},
      {word:"Lechon",hint:"Roasted"},{word:"Kare-Kare",hint:"Peanut"},
      {word:"Sisig",hint:"Sizzling"},{word:"Pancit",hint:"Noodles"},
      {word:"Halo-Halo",hint:"Mixed"},{word:"Arroz Caldo",hint:"Congee"},
      {word:"Tinola",hint:"Ginger"},{word:"Dinuguan",hint:"Dark"},
      {word:"Pares",hint:"Beef"},{word:"Pastil",hint:"Wrap"},
      {word:"Inasal",hint:"Grilled"},{word:"Bulalo",hint:"Bone"},
      {word:"Kwek-Kwek",hint:"Orange"},{word:"Fishball",hint:"Skewer"},
      {word:"Balut",hint:"Egg"},{word:"Taho",hint:"Soft"},
      {word:"Bibingka",hint:"Rice cake"},{word:"Puto",hint:"Steamed"},
      {word:"Champorado",hint:"Chocolate"},{word:"Longganisa",hint:"Sweet"},
      {word:"Tapsilog",hint:"Breakfast"},{word:"Hotsilog",hint:"Filipino"},
      {word:"Tiramisu",hint:"Italian"},{word:"Croissant",hint:"Flaky"},
      {word:"Guacamole",hint:"Green"},{word:"Pho",hint:"Vietnamese"},
      {word:"Baklava",hint:"Layered"},{word:"Churros",hint:"Fried"},
      {word:"Bibimbap",hint:"Korean"},{word:"Falafel",hint:"Round"},
      {word:"Kimchi",hint:"Spicy"},{word:"Poutine",hint:"Canadian"},
      {word:"Pad Thai",hint:"Stir-fried"},{word:"Shawarma",hint:"Wrapped"},
      {word:"Tempura",hint:"Battered"},{word:"Gyoza",hint:"Pan-fried"},
      {word:"Tikka Masala",hint:"Creamy"},{word:"Fish and Chips",hint:"British"},
      {word:"Crepes",hint:"Thin"},{word:"Bao Buns",hint:"Steamed"},
      {word:"Jerk Chicken",hint:"Smoky"},{word:"Goulash",hint:"Stew"},
      {word:"Pierogi",hint:"Stuffed"},{word:"Nasi Goreng",hint:"Indonesian"},
      {word:"Miso Soup",hint:"Japanese"},{word:"Tabbouleh",hint:"Herb"},
      {word:"Satay",hint:"Skewer"},{word:"Bratwurst",hint:"Sausage"},
    ],
    hard: [
      {word:"Nova",hint:"Triangle"},{word:"Piattos",hint:"Potato"},
      {word:"Chicharon Bulaklak",hint:"Crispy"},{word:"Turon",hint:"Banana roll"},
      {word:"Ukoy",hint:"Shrimp fritter"},{word:"Ginataan",hint:"Coconut milk"},
      {word:"Batchoy",hint:"Noodle soup"},{word:"Kansi",hint:"Sour soup"},
      {word:"Kinilaw",hint:"Raw fish"},{word:"Pinakbet",hint:"Veggies"},
      {word:"Laing",hint:"Taro"},{word:"Mechado",hint:"Tomato"},
      {word:"Caldereta",hint:"Tomato stew"},{word:"Pochero",hint:"Boiled"},
      {word:"Nilaga",hint:"Boiled soup"},{word:"Menudo",hint:"Liver"},
      {word:"Bouillabaisse",hint:"French stew"},{word:"Ceviche",hint:"Citrus"},
      {word:"Injera",hint:"Spongy"},{word:"Mole Negro",hint:"Dark sauce"},
      {word:"Rendang",hint:"Dry curry"},{word:"Borscht",hint:"Beet"},
      {word:"Cassoulet",hint:"Bean stew"},{word:"Haggis",hint:"Scottish"},
      {word:"Mapo Tofu",hint:"Numbing"},{word:"Pozole",hint:"Corn stew"},
      {word:"Tteokbokki",hint:"Chewy"},{word:"Ugali",hint:"Porridge"},
      {word:"Xiaolongbao",hint:"Soup dumpling"},{word:"Suya",hint:"Nigerian"},
      {word:"Yassa Poulet",hint:"Onion chicken"},{word:"Fufu",hint:"Pounded"},
      {word:"Egusi Soup",hint:"Melon seed"},{word:"Jollof Rice",hint:"West African"},
      {word:"Sancocho",hint:"Caribbean stew"},{word:"Paprikash",hint:"Paprika"},
      {word:"Stamppot",hint:"Dutch mash"},{word:"Lutefisk",hint:"Preserved fish"},
      {word:"Peking Duck",hint:"Crispy skin"},{word:"Gado-Gado",hint:"Peanut sauce"},
      {word:"Khachapuri",hint:"Cheese bread"},{word:"Varenyky",hint:"Ukrainian dumpling"},
      {word:"Bibingka",hint:"Rice flour"},{word:"Sobrasada",hint:"Spreadable"},
      {word:"Zarzuela",hint:"Seafood stew"},{word:"Stoemp",hint:"Belgian mash"},
      {word:"Tarhana",hint:"Fermented soup"},{word:"Yassa",hint:"Senegalese"},
      {word:"Mutton Curry",hint:"Slow cooked"},{word:"Daal",hint:"Lentil"},
    ],
  },
  "Animals": {
    easy: [
      {word:"Dog",hint:"Bark"},{word:"Cat",hint:"Meow"},
      {word:"Lion",hint:"Pride"},{word:"Elephant",hint:"Big"},
      {word:"Dolphin",hint:"Smart"},{word:"Eagle",hint:"Fly"},
      {word:"Shark",hint:"Fin"},{word:"Penguin",hint:"Waddle"},
      {word:"Tiger",hint:"Orange"},{word:"Giraffe",hint:"Tall"},
      {word:"Monkey",hint:"Climb"},{word:"Bear",hint:"Paw"},
      {word:"Horse",hint:"Ride"},{word:"Crocodile",hint:"Snap"},
      {word:"Rabbit",hint:"Hop"},{word:"Parrot",hint:"Talk"},
      {word:"Kangaroo",hint:"Jump"},{word:"Flamingo",hint:"Stand"},
      {word:"Cobra",hint:"Sway"},{word:"Gorilla",hint:"Strong"},
      {word:"Cheetah",hint:"Fast"},{word:"Panda",hint:"Black-white"},
      {word:"Polar Bear",hint:"White"},{word:"Whale",hint:"Blow"},
      {word:"Chimpanzee",hint:"Swing"},{word:"Hippopotamus",hint:"Wide"},
      {word:"Ostrich",hint:"Run"},{word:"Turtle",hint:"Slow"},
      {word:"Peacock",hint:"Colorful"},{word:"Wolf",hint:"Howl"},
      {word:"Frog",hint:"Leap"},{word:"Butterfly",hint:"Wings"},
      {word:"Bee",hint:"Sting"},{word:"Spider",hint:"Eight legs"},
      {word:"Snake",hint:"Slither"},{word:"Deer",hint:"Antlers"},
      {word:"Fox",hint:"Sly"},{word:"Owl",hint:"Night"},
      {word:"Fish",hint:"Swim"},{word:"Crab",hint:"Sideways"},
      {word:"Octopus",hint:"Eight"},{word:"Seal",hint:"Clap"},
      {word:"Camel",hint:"Desert"},{word:"Zebra",hint:"Striped"},
      {word:"Rhino",hint:"Charge"},{word:"Jellyfish",hint:"Sting"},
      {word:"Walrus",hint:"Tusk"},{word:"Lizard",hint:"Scales"},
      {word:"Ant",hint:"Tiny"},{word:"Buffalo",hint:"Herd"},
    ],
    medium: [
      {word:"Carabao",hint:"Filipino"},{word:"Tarsier",hint:"Eyes"},
      {word:"Philippine Eagle",hint:"Monkey eater"},{word:"Sea Turtle",hint:"Nest"},
      {word:"Dugong",hint:"Sea cow"},{word:"Pawikan",hint:"Marine"},
      {word:"Python",hint:"Squeeze"},{word:"Monitor Lizard",hint:"Bayawak"},
      {word:"Tamaraw",hint:"Mindoro"},{word:"Mouse Deer",hint:"Pilandok"},
      {word:"Axolotl",hint:"Regenerate"},{word:"Capybara",hint:"Giant rodent"},
      {word:"Pangolin",hint:"Scales"},{word:"Narwhal",hint:"Horn"},
      {word:"Platypus",hint:"Odd"},{word:"Komodo Dragon",hint:"Lizard"},
      {word:"Fennec Fox",hint:"Ears"},{word:"Meerkat",hint:"Lookout"},
      {word:"Quokka",hint:"Smile"},{word:"Wombat",hint:"Cube poop"},
      {word:"Sloth",hint:"Slow"},{word:"Armadillo",hint:"Armor"},
      {word:"Lemur",hint:"Madagascar"},{word:"Porcupine",hint:"Spiky"},
      {word:"Manatee",hint:"Gentle"},{word:"Wolverine",hint:"Fierce"},
      {word:"Manta Ray",hint:"Flat"},{word:"Cassowary",hint:"Dangerous bird"},
      {word:"Red Panda",hint:"Bamboo"},{word:"Snow Leopard",hint:"Mountain"},
      {word:"Ocelot",hint:"Spotted"},{word:"Tasmanian Devil",hint:"Screech"},
      {word:"Kookaburra",hint:"Laugh"},{word:"Echidna",hint:"Spiny"},
      {word:"Springbok",hint:"Bounce"},{word:"Wildebeest",hint:"Migrate"},
      {word:"Binturong",hint:"Bear cat"},{word:"Tapir",hint:"Long nose"},
      {word:"Serval",hint:"Spotted cat"},{word:"Sun Bear",hint:"Chest mark"},
      {word:"Impala",hint:"Leap"},{word:"Mandrill",hint:"Colorful face"},
      {word:"Clouded Leopard",hint:"Tree climber"},{word:"Okapi",hint:"Striped legs"},
      {word:"Fossa",hint:"Madagascar cat"},{word:"Caracal",hint:"Ear tuft"},
      {word:"Gerenuk",hint:"Long neck"},{word:"Eland",hint:"Largest antelope"},
      {word:"Hartebeest",hint:"Strange shaped"},{word:"Sable",hint:"Black antelope"},
    ],
    hard: [
      {word:"Shoebill",hint:"Stork-like"},{word:"Saiga Antelope",hint:"Bulbous nose"},
      {word:"Naked Mole Rat",hint:"Tunnel"},{word:"Aye-Aye",hint:"Long finger"},
      {word:"Blobfish",hint:"Deep water"},{word:"Babirusa",hint:"Pig deer"},
      {word:"Irrawaddy Dolphin",hint:"Rounded head"},{word:"Olm",hint:"Cave salamander"},
      {word:"Tardigrade",hint:"Water bear"},{word:"Goblin Shark",hint:"Pink jaw"},
      {word:"Hagfish",hint:"Slime"},{word:"Star-Nosed Mole",hint:"Star nose"},
      {word:"Matamata",hint:"Leaf turtle"},{word:"Kakapo",hint:"Flightless parrot"},
      {word:"Thorny Dragon",hint:"Desert lizard"},{word:"Lamprey",hint:"Jawless"},
      {word:"Glasswing Butterfly",hint:"See-through"},{word:"Pistol Shrimp",hint:"Snap"},
      {word:"Mimic Octopus",hint:"Shape shifter"},{word:"Solenodon",hint:"Venomous shrew"},
      {word:"Geoduck",hint:"Giant clam"},{word:"Hairy Frog",hint:"Bone claws"},
      {word:"Satanic Leaf-Tailed Gecko",hint:"Tree bark"},{word:"Yeti Crab",hint:"Furry arms"},
      {word:"Pyura Chilensis",hint:"Bleeding rock"},{word:"Panda Ant",hint:"Velvet wasp"},
      {word:"Blue Glaucus",hint:"Sea dragon"},{word:"Frill-Necked Lizard",hint:"Frill"},
      {word:"Proboscis Monkey",hint:"Big nose"},{word:"Gharial",hint:"Thin snout"},
      {word:"Bald Uakari",hint:"Red face"},{word:"Quetzal",hint:"Rainbow bird"},
      {word:"Hoatzin",hint:"Stink bird"},{word:"Potoo",hint:"Camouflage bird"},
      {word:"Oilbird",hint:"Cave bird"},{word:"Kakapo",hint:"Night parrot"},
      {word:"Huia",hint:"Extinct NZ"},{word:"Pacu Fish",hint:"Human teeth"},
      {word:"Ribbon Worm",hint:"Stretchy"},{word:"Sea Pig",hint:"Deep sea slug"},
      {word:"Immortal Jellyfish",hint:"Reversal"},{word:"Bobbit Worm",hint:"Ambush worm"},
      {word:"Mantis Shrimp",hint:"Smash"},{word:"Barreleye Fish",hint:"See-through head"},
      {word:"Anglerfish",hint:"Lure light"},{word:"Viperfish",hint:"Deep fang"},
      {word:"Firefly Squid",hint:"Glow"},{word:"Dumbo Octopus",hint:"Ear fins"},
      {word:"Frilled Shark",hint:"Living fossil"},{word:"Axolotl",hint:"Regrow limbs"},
    ],
  },
  "Movies & TV": {
    easy: [
      {word:"Titanic",hint:"Ship"},{word:"The Lion King",hint:"Africa"},
      {word:"Avengers",hint:"Heroes"},{word:"Friends",hint:"Six"},
      {word:"Breaking Bad",hint:"Chemistry"},{word:"Harry Potter",hint:"Magic"},
      {word:"Star Wars",hint:"Galaxy"},{word:"The Office",hint:"Workplace"},
      {word:"Game of Thrones",hint:"Throne"},{word:"Inception",hint:"Layers"},
      {word:"The Dark Knight",hint:"Vigilante"},{word:"Forrest Gump",hint:"Running"},
      {word:"Jurassic Park",hint:"Island"},{word:"The Godfather",hint:"Family"},
      {word:"Shrek",hint:"Swamp"},{word:"Home Alone",hint:"Traps"},
      {word:"Toy Story",hint:"Toys"},{word:"Finding Nemo",hint:"Ocean"},
      {word:"The Matrix",hint:"Simulation"},{word:"Stranger Things",hint:"Monster"},
      {word:"Avatar",hint:"Blue"},{word:"Iron Man",hint:"Armor"},
      {word:"Lord of the Rings",hint:"Ring"},{word:"The Hunger Games",hint:"Arena"},
      {word:"Deadpool",hint:"Mercenary"},{word:"Batman",hint:"Cave"},
      {word:"Superman",hint:"Cape"},{word:"Pirates of the Caribbean",hint:"Ship"},
      {word:"Fast and Furious",hint:"Cars"},{word:"Dragon Ball Z",hint:"Power"},
      {word:"Squid Game",hint:"Survival"},{word:"Money Heist",hint:"Robbery"},
      {word:"Peaky Blinders",hint:"Gang"},{word:"Ted Lasso",hint:"Coach"},
      {word:"The Mandalorian",hint:"Bounty"},{word:"Wednesday",hint:"Dark"},
      {word:"Bridgerton",hint:"Romance"},{word:"Emily in Paris",hint:"Fashion"},
      {word:"Naruto",hint:"Village"},{word:"The Simpsons",hint:"Yellow"},
      {word:"South Park",hint:"Kids"},{word:"Grey's Anatomy",hint:"Surgery"},
      {word:"The Walking Dead",hint:"Undead"},{word:"Black Panther",hint:"Africa"},
      {word:"Spider-Man",hint:"Climb"},{word:"Frozen",hint:"Ice"},
      {word:"Moana",hint:"Island"},{word:"Guardians of the Galaxy",hint:"Space"},
      {word:"WandaVision",hint:"Sitcom"},{word:"Loki",hint:"Trickster"},
    ],
    medium: [
      {word:"FPJ's Batang Quiapo",hint:"Filipino drama"},{word:"Ang Probinsyano",hint:"Filipino action"},
      {word:"Maalaala Mo Kaya",hint:"MMK"},{word:"It's Showtime",hint:"Noontime show"},
      {word:"ASAP",hint:"ABS-CBN"},{word:"Eat Bulaga",hint:"Noontime"},
      {word:"Parasite",hint:"Korean"},{word:"Succession",hint:"Inheritance"},
      {word:"Severance",hint:"Memory"},{word:"Euphoria",hint:"Teens"},
      {word:"Fleabag",hint:"Comedy"},{word:"The Bear",hint:"Restaurant"},
      {word:"Ozark",hint:"Lake"},{word:"Better Call Saul",hint:"Prequel"},
      {word:"The Crown",hint:"Royal"},{word:"Chernobyl",hint:"Disaster"},
      {word:"Dark",hint:"Time travel"},{word:"True Detective",hint:"Detective"},
      {word:"The Last of Us",hint:"Pandemic"},{word:"White Lotus",hint:"Hotel"},
      {word:"Invincible",hint:"Superhero"},{word:"Arcane",hint:"Game"},
      {word:"The Boys",hint:"Corrupt heroes"},{word:"Barry",hint:"Assassin"},
      {word:"Atlanta",hint:"Rap"},{word:"Mindhunter",hint:"Serial killer"},
      {word:"Narcos",hint:"Drug lord"},{word:"Killing Eve",hint:"Spy"},
      {word:"Schitt's Creek",hint:"Family"},{word:"Abbott Elementary",hint:"School"},
      {word:"Mr. Robot",hint:"Hacker"},{word:"Homeland",hint:"Spy"},
      {word:"What We Do in the Shadows",hint:"Vampire"},{word:"Bojack Horseman",hint:"Horse"},
      {word:"Rick and Morty",hint:"Scientist"},{word:"The Wire",hint:"Police"},
      {word:"The Sopranos",hint:"Mafia"},{word:"Yellowstone",hint:"Ranch"},
      {word:"Station Eleven",hint:"Epidemic"},{word:"Reservation Dogs",hint:"Native American"},
      {word:"Yellowjackets",hint:"Crash"},{word:"Andor",hint:"Rebel"},
      {word:"Watchmen",hint:"Superhero"},{word:"Westworld",hint:"Robot"},
      {word:"Pose",hint:"Ballroom"},{word:"Billions",hint:"Finance"},
      {word:"The Americans",hint:"Spies"},{word:"Six Feet Under",hint:"Funeral"},
      {word:"Arrested Development",hint:"Family business"},{word:"It's Always Sunny",hint:"Bar"},
    ],
    hard: [
      {word:"Solaris",hint:"Space grief"},{word:"Stalker",hint:"Forbidden zone"},
      {word:"Synecdoche New York",hint:"Life replica"},{word:"The Lighthouse",hint:"Isolated"},
      {word:"Holy Motors",hint:"Limousine"},{word:"The Turin Horse",hint:"Nietzsche"},
      {word:"Certified Copy",hint:"Art copy"},{word:"Caché",hint:"Tape"},
      {word:"Melancholia",hint:"Planet end"},{word:"Uncle Boonmee",hint:"Reincarnation"},
      {word:"Videodrome",hint:"TV flesh"},{word:"Antichrist",hint:"Forest cabin"},
      {word:"Mulholland Drive",hint:"Dream Hollywood"},{word:"Eraserhead",hint:"Industrial baby"},
      {word:"Last Year at Marienbad",hint:"Memory hotel"},{word:"Jeanne Dielman",hint:"Routine"},
      {word:"Salò",hint:"Fascist horror"},{word:"Amarcord",hint:"Nostalgic Italy"},
      {word:"Persona",hint:"Identity blend"},{word:"The Seventh Seal",hint:"Chess death"},
      {word:"Come and See",hint:"War Belarus"},{word:"Andrei Rublev",hint:"Icon painter"},
      {word:"8½",hint:"Director dream"},{word:"Cries and Whispers",hint:"Sisters dying"},
      {word:"Wild Strawberries",hint:"Professor journey"},{word:"Hour of the Wolf",hint:"Bergman island"},
      {word:"Au Revoir les Enfants",hint:"War school"},{word:"Sans Soleil",hint:"Travel essay"},
      {word:"F for Fake",hint:"Forgery"},{word:"Tree of Life",hint:"Cosmic family"},
      {word:"Boyhood",hint:"Filmed over years"},{word:"A Ghost Story",hint:"White sheet"},
      {word:"Beasts of the Southern Wild",hint:"Bayou girl"},{word:"Under the Skin",hint:"Alien harvest"},
      {word:"Annihilation",hint:"Shimmer zone"},{word:"Memoria",hint:"Loud bang"},
      {word:"Titane",hint:"Metal obsession"},{word:"Men",hint:"Green man"},
      {word:"Lamb",hint:"Half sheep"},{word:"Skinamarink",hint:"No parents"},
      {word:"Upstream Color",hint:"Worm cycle"},{word:"I'm Not There",hint:"Six Dylans"},
      {word:"The Act of Killing",hint:"Reenactment"},{word:"Inland Empire",hint:"Rabbit show"},
      {word:"Possessor",hint:"Body takeover"},{word:"Mandy",hint:"Acid revenge"},
      {word:"Memoria",hint:"Sound Colombia"},{word:"Framing Agnes",hint:"Archive trans"},
      {word:"Beastie",hint:"Filipino horror"},{word:"Liway",hint:"Filipino prison"},
    ],
  },
  "Famous People": {
    easy: [
      {word:"Elon Musk",hint:"Rockets"},{word:"Taylor Swift",hint:"Singer"},
      {word:"Barack Obama",hint:"Leader"},{word:"Oprah Winfrey",hint:"Talk show"},
      {word:"Albert Einstein",hint:"Genius"},{word:"Cristiano Ronaldo",hint:"Football"},
      {word:"Beyoncé",hint:"Pop star"},{word:"Steve Jobs",hint:"Tech"},
      {word:"Adele",hint:"British singer"},{word:"Bill Gates",hint:"Computer"},
      {word:"Michael Jackson",hint:"Pop"},{word:"Lionel Messi",hint:"Argentina"},
      {word:"Rihanna",hint:"Island"},{word:"Eminem",hint:"Rap"},
      {word:"Jeff Bezos",hint:"Shopping"},{word:"Mark Zuckerberg",hint:"Social media"},
      {word:"Lady Gaga",hint:"Outfits"},{word:"Drake",hint:"Rapper"},
      {word:"Dwayne Johnson",hint:"Actor wrestler"},{word:"Tom Hanks",hint:"Actor"},
      {word:"Leonardo DiCaprio",hint:"Actor"},{word:"Will Smith",hint:"Actor"},
      {word:"Serena Williams",hint:"Tennis"},{word:"Usain Bolt",hint:"Sprint"},
      {word:"Nelson Mandela",hint:"South Africa"},{word:"Stephen Hawking",hint:"Scientist"},
      {word:"Marie Curie",hint:"Scientist"},{word:"Abraham Lincoln",hint:"American leader"},
      {word:"Mahatma Gandhi",hint:"India"},{word:"Martin Luther King",hint:"Dream speech"},
      {word:"Elvis Presley",hint:"Rock"},{word:"Madonna",hint:"Pop queen"},
      {word:"Whitney Houston",hint:"Singer"},{word:"Bob Marley",hint:"Jamaica"},
      {word:"Michael Phelps",hint:"Swimmer"},{word:"Tiger Woods",hint:"Golf"},
      {word:"Muhammad Ali",hint:"Boxer"},{word:"Pelé",hint:"Football"},
      {word:"Roger Federer",hint:"Tennis"},{word:"Katy Perry",hint:"Pop"},
      {word:"Justin Bieber",hint:"Pop"},{word:"Ariana Grande",hint:"Singer"},
      {word:"Freddie Mercury",hint:"Rock"},{word:"David Bowie",hint:"Rock star"},
      {word:"Princess Diana",hint:"Royal"},{word:"Mother Teresa",hint:"Saint"},
      {word:"Winston Churchill",hint:"Leader"},{word:"Kanye West",hint:"Rapper"},
      {word:"Jennifer Lawrence",hint:"Actress"},{word:"Manny Pacquiao",hint:"Filipino champ"},
    ],
    medium: [
      {word:"Manny Pacquiao",hint:"Boxer"},{word:"Jose Rizal",hint:"Filipino hero"},
      {word:"Lea Salonga",hint:"Broadway Filipina"},{word:"Charice Pempengco",hint:"Filipino singer"},
      {word:"Regine Velasquez",hint:"Asia's songbird"},{word:"Vice Ganda",hint:"Filipino comedian"},
      {word:"Kathryn Bernardo",hint:"KathNiel"},{word:"Daniel Padilla",hint:"Star magic"},
      {word:"Alden Richards",hint:"AlDub"},{word:"Maine Mendoza",hint:"Yaya Dub"},
      {word:"Greta Thunberg",hint:"Climate activist"},{word:"Malala Yousafzai",hint:"Education rights"},
      {word:"Dua Lipa",hint:"Pop singer"},{word:"Timothée Chalamet",hint:"Young actor"},
      {word:"Sabrina Carpenter",hint:"Short n sweet"},{word:"Sam Altman",hint:"AI company"},
      {word:"Anya Taylor-Joy",hint:"Chess player"},{word:"Pedro Pascal",hint:"Chilean actor"},
      {word:"Zendaya",hint:"Actress singer"},{word:"Florence Pugh",hint:"British actress"},
      {word:"Billie Eilish",hint:"Pop singer"},{word:"Olivia Rodrigo",hint:"Pop songwriter"},
      {word:"Harry Styles",hint:"Boy band solo"},{word:"Bad Bunny",hint:"Latin trap"},
      {word:"Rosalía",hint:"Spanish singer"},{word:"Lil Nas X",hint:"Viral rapper"},
      {word:"Bo Burnham",hint:"Comedy special"},{word:"Bong Joon-ho",hint:"Korean director"},
      {word:"Cate Blanchett",hint:"Oscar actress"},{word:"Michelle Yeoh",hint:"Malaysian actress"},
      {word:"Lizzo",hint:"Body positive"},{word:"Cardi B",hint:"Rap queen"},
      {word:"SZA",hint:"R&B singer"},{word:"Doja Cat",hint:"Pop rapper"},
      {word:"The Weeknd",hint:"R&B singer"},{word:"Bruno Mars",hint:"Pop performer"},
      {word:"John Legend",hint:"R&B pianist"},{word:"H.E.R.",hint:"R&B guitarist"},
      {word:"Barry Jenkins",hint:"Moonlight director"},{word:"Ava DuVernay",hint:"Selma director"},
      {word:"Ke Huy Quan",hint:"Comeback Oscar"},{word:"Austin Butler",hint:"Elvis role"},
      {word:"Paul Mescal",hint:"Irish actor"},{word:"Jensen Huang",hint:"AI chips"},
      {word:"Andrew Garfield",hint:"Spiderman actor"},{word:"Colin Kaepernick",hint:"NFL protest"},
      {word:"Alexandria Ocasio-Cortez",hint:"US politician"},{word:"Jacinda Ardern",hint:"NZ leader"},
      {word:"Sundar Pichai",hint:"Search engine CEO"},{word:"Tim Cook",hint:"Phone company CEO"},
    ],
    hard: [
      {word:"Nick Joaquin",hint:"Filipino writer"},{word:"F. Sionil Jose",hint:"Filipino novelist"},
      {word:"Carlos P. Romulo",hint:"Filipino diplomat"},{word:"Claro M. Recto",hint:"Filipino senator"},
      {word:"Apolinario Mabini",hint:"Sublime Paralytic"},{word:"Antonio Luna",hint:"Filipino general"},
      {word:"Graciano Lopez Jaena",hint:"Filipino propagandist"},{word:"Marcelo H. del Pilar",hint:"La Solidaridad"},
      {word:"Yayoi Kusama",hint:"Polka dot artist"},{word:"Slavoj Žižek",hint:"Philosopher"},
      {word:"Terence Tao",hint:"Mathematician"},{word:"Arvo Pärt",hint:"Estonian composer"},
      {word:"Ha-Joon Chang",hint:"Economist"},{word:"Simone Weil",hint:"Mystic philosopher"},
      {word:"Claude Shannon",hint:"Info theory"},{word:"Agnes Martin",hint:"Grid painter"},
      {word:"Buckminster Fuller",hint:"Geodesic dome"},{word:"Ada Lovelace",hint:"First programmer"},
      {word:"Srinivasa Ramanujan",hint:"Math genius"},{word:"Wole Soyinka",hint:"African Nobel"},
      {word:"Chinua Achebe",hint:"Nigerian writer"},{word:"Ursula K. Le Guin",hint:"SciFi author"},
      {word:"Jorge Luis Borges",hint:"Labyrinth writer"},{word:"Paul Klee",hint:"Swiss painter"},
      {word:"Merce Cunningham",hint:"Choreographer"},{word:"Sun Ra",hint:"Space jazz"},
      {word:"Harry Partch",hint:"Microtonal music"},{word:"Yoko Ono",hint:"Instruction art"},
      {word:"Joseph Beuys",hint:"Felt and fat"},{word:"Hilma af Klint",hint:"First abstract"},
      {word:"Hannah Höch",hint:"Dada collage"},{word:"Carolee Schneemann",hint:"Body art"},
      {word:"Kara Walker",hint:"Silhouette art"},{word:"Chris Marker",hint:"Essay filmmaker"},
      {word:"Harun Farocki",hint:"Essay film"},{word:"Martha Rosler",hint:"Feminist artist"},
      {word:"Stuart Hall",hint:"Cultural theorist"},{word:"Paul Virilio",hint:"Speed theorist"},
      {word:"Hildegard von Bingen",hint:"Medieval mystic"},{word:"Moondog",hint:"Viking musician"},
      {word:"Julius Eastman",hint:"Gay genius"},{word:"Alvin Lucier",hint:"Room recording"},
      {word:"Alan Sekula",hint:"Maritime photographer"},{word:"Hito Steyerl",hint:"Video essayist"},
      {word:"Ryan Trecartin",hint:"Internet video"},{word:"Tino Sehgal",hint:"No objects"},
      {word:"Pilvi Takala",hint:"Social interventions"},{word:"Omer Fast",hint:"Narrative loops"},
      {word:"Metahaven",hint:"Design theory"},{word:"Forensic Architecture",hint:"Evidence building"},
    ],
  },
  "Countries": {
    easy: [
      {word:"United States",hint:"Big country"},{word:"France",hint:"Romance"},
      {word:"Japan",hint:"Cherry blossom"},{word:"Brazil",hint:"Football"},
      {word:"Australia",hint:"Down under"},{word:"Germany",hint:"Cars"},
      {word:"India",hint:"Spices"},{word:"Canada",hint:"Cold"},
      {word:"Italy",hint:"Pasta"},{word:"Mexico",hint:"Fiesta"},
      {word:"China",hint:"Ancient"},{word:"Russia",hint:"Cold bear"},
      {word:"Spain",hint:"Bull"},{word:"Egypt",hint:"Ancient"},
      {word:"United Kingdom",hint:"Crown"},{word:"South Africa",hint:"Rainbow nation"},
      {word:"Argentina",hint:"Football"},{word:"South Korea",hint:"K-Pop"},
      {word:"Greece",hint:"Ancient gods"},{word:"Portugal",hint:"Sailors"},
      {word:"Thailand",hint:"Temples"},{word:"Turkey",hint:"Bridge"},
      {word:"Nigeria",hint:"Africa"},{word:"Indonesia",hint:"Islands"},
      {word:"Netherlands",hint:"Windmill"},{word:"Switzerland",hint:"Alps"},
      {word:"Sweden",hint:"Scandinavia"},{word:"Norway",hint:"Fjord"},
      {word:"Iceland",hint:"Volcano"},{word:"New Zealand",hint:"Kiwi"},
      {word:"Ireland",hint:"Green"},{word:"Austria",hint:"Alps"},
      {word:"Belgium",hint:"Europe"},{word:"Denmark",hint:"Scandinavia"},
      {word:"Finland",hint:"Northern"},{word:"Poland",hint:"Eastern Europe"},
      {word:"Philippines",hint:"Archipelago"},{word:"Vietnam",hint:"Southeast Asia"},
      {word:"Peru",hint:"South America"},{word:"Morocco",hint:"North Africa"},
      {word:"Kenya",hint:"Safari"},{word:"Colombia",hint:"South America"},
      {word:"Cuba",hint:"Caribbean"},{word:"Jamaica",hint:"Caribbean"},
      {word:"Saudi Arabia",hint:"Desert"},{word:"Pakistan",hint:"South Asia"},
      {word:"Ukraine",hint:"Eastern Europe"},{word:"Romania",hint:"Eastern Europe"},
      {word:"Hungary",hint:"Eastern Europe"},{word:"Czech Republic",hint:"Beer"},
      {word:"Chile",hint:"Long country"},{word:"Uruguay",hint:"South America"},
    ],
    medium: [
      {word:"Bangladesh",hint:"South Asian delta"},{word:"Bolivia",hint:"South America landlocked"},
      {word:"Ecuador",hint:"Equator country"},{word:"Ghana",hint:"West African"},
      {word:"Ethiopia",hint:"African ancient"},{word:"Myanmar",hint:"Southeast Asian"},
      {word:"Sri Lanka",hint:"Island nation"},{word:"Haiti",hint:"Caribbean island"},
      {word:"Kazakhstan",hint:"Central Asian"},{word:"Uzbekistan",hint:"Silk Road"},
      {word:"Azerbaijan",hint:"Caucasus"},{word:"Georgia",hint:"Caucasus country"},
      {word:"Armenia",hint:"Mountain country"},{word:"Jordan",hint:"Middle East"},
      {word:"Lebanon",hint:"Mediterranean"},{word:"Tunisia",hint:"North African"},
      {word:"Algeria",hint:"North African"},{word:"Sudan",hint:"African"},
      {word:"Tanzania",hint:"East African"},{word:"Uganda",hint:"East African"},
      {word:"Rwanda",hint:"Central African"},{word:"Mozambique",hint:"Southern African"},
      {word:"Zambia",hint:"Southern African"},{word:"Zimbabwe",hint:"Southern African"},
      {word:"Botswana",hint:"Southern African"},{word:"Namibia",hint:"Desert African"},
      {word:"Senegal",hint:"West African"},{word:"Ivory Coast",hint:"West African"},
      {word:"Cameroon",hint:"Central African"},{word:"Angola",hint:"Southern African"},
      {word:"Malawi",hint:"East African"},{word:"Benin",hint:"West African"},
      {word:"Burkina Faso",hint:"West African"},{word:"Niger",hint:"West African"},
      {word:"Chad",hint:"Central African"},{word:"Mauritania",hint:"West African"},
      {word:"Sierra Leone",hint:"West African"},{word:"Liberia",hint:"West African"},
      {word:"Gabon",hint:"Central African"},{word:"Lesotho",hint:"Enclave"},
      {word:"Venezuela",hint:"South American"},{word:"Panama",hint:"Canal"},
      {word:"Costa Rica",hint:"Central American"},{word:"Guatemala",hint:"Central American"},
      {word:"Honduras",hint:"Central American"},{word:"Nicaragua",hint:"Central American"},
      {word:"El Salvador",hint:"Smallest Central Am"},{word:"Paraguay",hint:"South American landlocked"},
      {word:"Eritrea",hint:"Horn of Africa"},{word:"Djibouti",hint:"Tiny African"},
      {word:"North Korea",hint:"Isolated"},{word:"Bhutan",hint:"Himalayan"},
    ],
    hard: [
      {word:"Kyrgyzstan",hint:"Nomadic central"},{word:"Suriname",hint:"South American Dutch"},
      {word:"Eswatini",hint:"African kingdom"},{word:"Vanuatu",hint:"Pacific islands"},
      {word:"Timor-Leste",hint:"New Asian nation"},{word:"Nauru",hint:"Tiny Pacific"},
      {word:"Comoros",hint:"Island African"},{word:"São Tomé and Príncipe",hint:"Island African"},
      {word:"Tuvalu",hint:"Sinking Pacific"},{word:"Kiribati",hint:"Spread Pacific"},
      {word:"Palau",hint:"Pacific diver"},{word:"Marshall Islands",hint:"Pacific atoll"},
      {word:"Niue",hint:"Tiny Pacific"},{word:"Tonga",hint:"Pacific kingdom"},
      {word:"Samoa",hint:"Pacific island"},{word:"Maldives",hint:"Indian Ocean"},
      {word:"Seychelles",hint:"Indian Ocean islands"},{word:"Cabo Verde",hint:"Atlantic African"},
      {word:"Gambia",hint:"Tiny West African"},{word:"Guinea-Bissau",hint:"Small West African"},
      {word:"Central African Republic",hint:"Landlocked"},{word:"South Sudan",hint:"Newest country"},
      {word:"Burundi",hint:"Small Central African"},{word:"Madagascar",hint:"Big island"},
      {word:"Micronesia",hint:"Tiny Pacific"},{word:"Turkmenistan",hint:"Central Asian dictator"},
      {word:"Tajikistan",hint:"Central Asian mountain"},{word:"Laos",hint:"Southeast Asian landlocked"},
      {word:"Papua New Guinea",hint:"Pacific tribal"},{word:"Solomon Islands",hint:"Pacific island chain"},
      {word:"Fiji",hint:"Pacific tourist"},{word:"Equatorial Guinea",hint:"African oil"},
      {word:"Kosovo",hint:"New Balkan"},{word:"Palestine",hint:"Middle East disputed"},
      {word:"Taiwan",hint:"Island disputed"},{word:"Abkhazia",hint:"Unrecognized Caucasus"},
      {word:"Transnistria",hint:"Unrecognized strip"},{word:"Somaliland",hint:"Self-declared African"},
      {word:"Tibet",hint:"High plateau"},{word:"Catalonia",hint:"Spain region"},
      {word:"Kurdistan",hint:"Stateless nation"},{word:"Åland Islands",hint:"Finnish archipelago"},
      {word:"Faroe Islands",hint:"Danish Atlantic"},{word:"Tokelau",hint:"New Zealand atolls"},
      {word:"Pitcairn Islands",hint:"Mutiny island"},{word:"Western Sahara",hint:"Disputed desert"},
      {word:"Nagorno-Karabakh",hint:"Armenian disputed"},{word:"Northern Cyprus",hint:"Island divided"},
      {word:"Ambazonia",hint:"Cameroon disputed"},{word:"Republika Srpska",hint:"Bosnian entity"},
    ],
  },
  "Cities": {
    easy: [
      {word:"New York",hint:"Big city"},{word:"Paris",hint:"Romance"},
      {word:"Tokyo",hint:"Japan"},{word:"London",hint:"UK"},
      {word:"Sydney",hint:"Australia"},{word:"Dubai",hint:"Tall buildings"},
      {word:"Rome",hint:"Ancient"},{word:"Barcelona",hint:"Spain"},
      {word:"Los Angeles",hint:"Stars"},{word:"Toronto",hint:"Canada"},
      {word:"Chicago",hint:"Windy"},{word:"Miami",hint:"Sunshine"},
      {word:"Las Vegas",hint:"Gambling"},{word:"San Francisco",hint:"Bay"},
      {word:"Amsterdam",hint:"Canals"},{word:"Berlin",hint:"Germany"},
      {word:"Vienna",hint:"Austria"},{word:"Prague",hint:"Czech"},
      {word:"Istanbul",hint:"Bridge"},{word:"Cairo",hint:"Egypt"},
      {word:"Singapore",hint:"Clean"},{word:"Bangkok",hint:"Thailand"},
      {word:"Seoul",hint:"Korea"},{word:"Mumbai",hint:"India"},
      {word:"Beijing",hint:"China"},{word:"Moscow",hint:"Russia"},
      {word:"Rio de Janeiro",hint:"Carnival"},{word:"Buenos Aires",hint:"Argentina"},
      {word:"Cape Town",hint:"South Africa"},{word:"Mexico City",hint:"Mexico"},
      {word:"Madrid",hint:"Spain"},{word:"Athens",hint:"Greece"},
      {word:"Budapest",hint:"Hungary"},{word:"Copenhagen",hint:"Denmark"},
      {word:"Stockholm",hint:"Sweden"},{word:"Dublin",hint:"Ireland"},
      {word:"Edinburgh",hint:"Scotland"},{word:"Lisbon",hint:"Portugal"},
      {word:"Brussels",hint:"Belgium"},{word:"Zurich",hint:"Switzerland"},
      {word:"Milan",hint:"Fashion"},{word:"Florence",hint:"Art"},
      {word:"Venice",hint:"Water"},{word:"Naples",hint:"Italy"},
      {word:"Warsaw",hint:"Poland"},{word:"Oslo",hint:"Norway"},
      {word:"Manila",hint:"Philippines"},{word:"Cebu",hint:"Philippines"},
      {word:"Davao",hint:"Mindanao"},{word:"Quezon City",hint:"Metro Manila"},
    ],
    medium: [
      {word:"Makati",hint:"PH business district"},{word:"Taguig",hint:"BGC"},
      {word:"Pasig",hint:"River city PH"},{word:"Iloilo",hint:"Visayas city"},
      {word:"Cagayan de Oro",hint:"Northern Mindanao"},{word:"Zamboanga",hint:"Western Mindanao"},
      {word:"Bacolod",hint:"Sugar city PH"},{word:"Baguio",hint:"Summer capital PH"},
      {word:"Medellín",hint:"Colombia"},{word:"Reykjavik",hint:"Iceland"},
      {word:"Ho Chi Minh City",hint:"Vietnam"},{word:"Kraków",hint:"Poland"},
      {word:"Tbilisi",hint:"Georgia"},{word:"Guadalajara",hint:"Mexico"},
      {word:"Chiang Mai",hint:"Thailand"},{word:"Marrakech",hint:"Morocco"},
      {word:"Nairobi",hint:"Kenya"},{word:"Bogotá",hint:"Colombia"},
      {word:"Havana",hint:"Cuba"},{word:"Kyoto",hint:"Japan"},
      {word:"Salzburg",hint:"Austria"},{word:"Sarajevo",hint:"Bosnia"},
      {word:"Baku",hint:"Azerbaijan"},{word:"Lagos",hint:"Nigeria"},
      {word:"Lahore",hint:"Pakistan"},{word:"Kathmandu",hint:"Nepal"},
      {word:"Vientiane",hint:"Laos"},{word:"Phnom Penh",hint:"Cambodia"},
      {word:"Ulaanbaatar",hint:"Mongolia"},{word:"Tashkent",hint:"Uzbekistan"},
      {word:"Almaty",hint:"Kazakhstan"},{word:"Yerevan",hint:"Armenia"},
      {word:"Minsk",hint:"Belarus"},{word:"Zagreb",hint:"Croatia"},
      {word:"Ljubljana",hint:"Slovenia"},{word:"Tirana",hint:"Albania"},
      {word:"Pristina",hint:"Kosovo"},{word:"Chisinau",hint:"Moldova"},
      {word:"Valletta",hint:"Malta"},{word:"Nicosia",hint:"Cyprus"},
      {word:"Beirut",hint:"Lebanon"},{word:"Amman",hint:"Jordan"},
      {word:"Muscat",hint:"Oman"},{word:"Doha",hint:"Qatar"},
      {word:"Accra",hint:"Ghana"},{word:"Dakar",hint:"Senegal"},
      {word:"Colombo",hint:"Sri Lanka"},{word:"Karachi",hint:"Pakistan"},
      {word:"Bishkek",hint:"Kyrgyzstan"},{word:"Kabul",hint:"Afghanistan"},
    ],
    hard: [
      {word:"Ouagadougou",hint:"Burkina Faso capital"},{word:"Antananarivo",hint:"Madagascar capital"},
      {word:"N'Djamena",hint:"Chad capital"},{word:"Paramaribo",hint:"Suriname capital"},
      {word:"Asmara",hint:"Eritrea capital"},{word:"Yamoussoukro",hint:"Ivory Coast capital"},
      {word:"Niamey",hint:"Niger capital"},{word:"Bangui",hint:"CAR capital"},
      {word:"Libreville",hint:"Gabon capital"},{word:"Malabo",hint:"Equatorial Guinea"},
      {word:"Moroni",hint:"Comoros capital"},{word:"Gitega",hint:"Burundi capital"},
      {word:"Dodoma",hint:"Tanzania capital"},{word:"Lilongwe",hint:"Malawi capital"},
      {word:"Lusaka",hint:"Zambia capital"},{word:"Gaborone",hint:"Botswana capital"},
      {word:"Windhoek",hint:"Namibia capital"},{word:"Maseru",hint:"Lesotho capital"},
      {word:"Ngerulmud",hint:"Palau capital"},{word:"Palikir",hint:"Micronesia capital"},
      {word:"Majuro",hint:"Marshall Islands cap"},{word:"Funafuti",hint:"Tuvalu capital"},
      {word:"Tarawa",hint:"Kiribati capital"},{word:"Yaren",hint:"Nauru capital"},
      {word:"Nuku'alofa",hint:"Tonga capital"},{word:"Apia",hint:"Samoa capital"},
      {word:"Suva",hint:"Fiji capital"},{word:"Port Vila",hint:"Vanuatu capital"},
      {word:"Honiara",hint:"Solomon Islands cap"},{word:"Port Moresby",hint:"PNG capital"},
      {word:"Dili",hint:"Timor-Leste capital"},{word:"Naypyidaw",hint:"Myanmar capital"},
      {word:"Pyongyang",hint:"North Korea capital"},{word:"Thimphu",hint:"Bhutan capital"},
      {word:"Male",hint:"Maldives capital"},{word:"Victoria",hint:"Seychelles capital"},
      {word:"Port Louis",hint:"Mauritius capital"},{word:"Praia",hint:"Cabo Verde capital"},
      {word:"Banjul",hint:"Gambia capital"},{word:"Bissau",hint:"Guinea-Bissau capital"},
      {word:"Conakry",hint:"Guinea capital"},{word:"Freetown",hint:"Sierra Leone capital"},
      {word:"Monrovia",hint:"Liberia capital"},{word:"Porto-Novo",hint:"Benin capital"},
      {word:"Lomé",hint:"Togo capital"},{word:"Abuja",hint:"Nigeria capital"},
      {word:"Lobamba",hint:"Eswatini capital"},{word:"Mbabane",hint:"Swaziland capital"},
      {word:"Brazzaville",hint:"Congo capital"},{word:"São Tomé",hint:"Island capital"},
    ],
  },
  "Everyday Objects": {
    easy: [
      {word:"Umbrella",hint:"Weather"},{word:"Toothbrush",hint:"Morning"},
      {word:"Backpack",hint:"Carry"},{word:"Mirror",hint:"Look"},
      {word:"Wallet",hint:"Money"},{word:"Scissors",hint:"Cut"},
      {word:"Lamp",hint:"Light"},{word:"Keyboard",hint:"Type"},
      {word:"Bottle",hint:"Drink"},{word:"Clock",hint:"Time"},
      {word:"Pillow",hint:"Rest"},{word:"Blanket",hint:"Warm"},
      {word:"Chair",hint:"Furniture"},{word:"Pencil",hint:"Write"},
      {word:"Phone",hint:"Communication"},{word:"Glasses",hint:"See"},
      {word:"Key",hint:"Open"},{word:"Remote Control",hint:"Click"},
      {word:"Fork",hint:"Eat"},{word:"Knife",hint:"Cut"},
      {word:"Spoon",hint:"Scoop"},{word:"Plate",hint:"Food"},
      {word:"Cup",hint:"Drink"},{word:"Towel",hint:"Wipe"},
      {word:"Soap",hint:"Clean"},{word:"Toothpaste",hint:"Teeth"},
      {word:"Comb",hint:"Hair"},{word:"Belt",hint:"Hold"},
      {word:"Shoelace",hint:"Shoe"},{word:"Button",hint:"Fasten"},
      {word:"Pen",hint:"Write"},{word:"Notebook",hint:"Notes"},
      {word:"Hat",hint:"Head"},{word:"Shoe",hint:"Foot"},
      {word:"Sock",hint:"Foot"},{word:"Glove",hint:"Hand"},
      {word:"Scarf",hint:"Neck"},{word:"Watch",hint:"Time"},
      {word:"Candle",hint:"Light"},{word:"Vase",hint:"Flowers"},
      {word:"Ruler",hint:"Straight"},{word:"Eraser",hint:"Mistake"},
      {word:"Tape",hint:"Stick"},{word:"Jar",hint:"Store"},
      {word:"Basket",hint:"Weave"},{word:"Box",hint:"Store"},
      {word:"Ring",hint:"Wear"},{word:"Broom",hint:"Floor"},
      {word:"Bag",hint:"Carry"},{word:"Tin",hint:"Metal"},
    ],
    medium: [
      {word:"Colander",hint:"Drain pasta"},{word:"Whisk",hint:"Mix eggs"},
      {word:"Protractor",hint:"Measure degrees"},{word:"Staple Remover",hint:"Remove staples"},
      {word:"Lint Roller",hint:"Clean clothes"},{word:"Bubble Wrap",hint:"Pop when bored"},
      {word:"Binder Clip",hint:"Hold papers"},{word:"Doorstop",hint:"Hold door open"},
      {word:"Funnel",hint:"Pour liquid"},{word:"Oven Mitt",hint:"Hot oven"},
      {word:"Spatula",hint:"Flip pancake"},{word:"Corkscrew",hint:"Open wine"},
      {word:"Grater",hint:"Shred cheese"},{word:"Peeler",hint:"Remove skin"},
      {word:"Measuring Tape",hint:"Measure length"},{word:"Level",hint:"Straight wall"},
      {word:"Plunger",hint:"Unclog toilet"},{word:"Squeegee",hint:"Clean glass"},
      {word:"Dustpan",hint:"Collect sweep"},{word:"Laundry Basket",hint:"Dirty clothes"},
      {word:"Ironing Board",hint:"Flatten clothes"},{word:"Can Opener",hint:"Open cans"},
      {word:"Ice Tray",hint:"Make ice"},{word:"Salad Spinner",hint:"Dry lettuce"},
      {word:"Mortar and Pestle",hint:"Crush spices"},{word:"Garlic Press",hint:"Mince garlic"},
      {word:"Zester",hint:"Lemon peel"},{word:"Thermometer",hint:"Check temp"},
      {word:"Compass",hint:"Find north"},{word:"Stapler",hint:"Bind papers"},
      {word:"Hole Punch",hint:"Make holes"},{word:"Paper Clips",hint:"Hold papers"},
      {word:"Sticky Notes",hint:"Remind self"},{word:"Highlighter",hint:"Mark text"},
      {word:"White-Out",hint:"Cover mistake"},{word:"Sharpener",hint:"Sharpen pencil"},
      {word:"Magnifying Glass",hint:"See small"},{word:"Stopwatch",hint:"Count seconds"},
      {word:"Padlock",hint:"Secure lock"},{word:"Hinge",hint:"Door joint"},
      {word:"Pulley",hint:"Lift heavy"},{word:"Lever",hint:"Move heavy"},
      {word:"Wrench",hint:"Tighten bolt"},{word:"Pliers",hint:"Grip wire"},
      {word:"Screwdriver",hint:"Turn screw"},{word:"Hammer",hint:"Hit nail"},
      {word:"Sandpaper",hint:"Smooth surface"},{word:"Paint Brush",hint:"Apply paint"},
      {word:"Masking Tape",hint:"Paint edge"},{word:"Utility Knife",hint:"Box cutter"},
    ],
    hard: [
      {word:"Bradawl",hint:"Leather piercer"},{word:"Ferrule",hint:"Tip protector"},
      {word:"Grommets",hint:"Hole reinforcer"},{word:"Sprue",hint:"Mold channel"},
      {word:"Mandrel",hint:"Shaping rod"},{word:"Quoin",hint:"Printer wedge"},
      {word:"Swivel Caster",hint:"Rotating wheel"},{word:"Drawplate",hint:"Wire reducer"},
      {word:"Burnisher",hint:"Polishing tool"},{word:"Reamer",hint:"Hole enlarger"},
      {word:"Caliper",hint:"Precision measure"},{word:"Chamfer",hint:"Angled edge"},
      {word:"Tenon Saw",hint:"Precise wood cut"},{word:"Spokeshave",hint:"Wood shaper"},
      {word:"Rabbet Plane",hint:"Wood groove"},{word:"Biscuit Joiner",hint:"Wood connector"},
      {word:"Countersink",hint:"Screw flush"},{word:"Doweling Jig",hint:"Hole aligner"},
      {word:"Froe",hint:"Wood splitter"},{word:"Auger Bit",hint:"Long drill"},
      {word:"Mortise Chisel",hint:"Wood notch"},{word:"Marking Gauge",hint:"Wood scorer"},
      {word:"Try Square",hint:"Right angle"},{word:"Gimlet",hint:"Hand drill"},
      {word:"Hatchet",hint:"Small axe"},{word:"Adze",hint:"Wood hollow"},
      {word:"Ripsaw",hint:"Wood grain cut"},{word:"Coping Saw",hint:"Curve cut"},
      {word:"Forstner Bit",hint:"Flat bottom hole"},{word:"Card Scraper",hint:"Fine finish"},
      {word:"Shoulder Plane",hint:"Tenon trim"},{word:"Router Plane",hint:"Flat bottom"},
      {word:"Combination Plane",hint:"Multi wood shape"},{word:"Plow Plane",hint:"Wood groove"},
      {word:"Hollow Plane",hint:"Concave shape"},{word:"Round Plane",hint:"Convex shape"},
      {word:"Bead Plane",hint:"Decorative edge"},{word:"Ovolo Plane",hint:"Quarter round"},
      {word:"Snips",hint:"Metal cutter"},{word:"Thimble Rivet",hint:"Small fastener"},
      {word:"Swage Block",hint:"Metal shaping"},{word:"Hardy",hint:"Anvil tool"},
      {word:"Slick",hint:"Big chisel"},{word:"Drawknife",hint:"Pull shave"},
      {word:"Spud",hint:"Bark remover"},{word:"Scorper",hint:"Engrave tool"},
      {word:"Burin",hint:"Incise metal"},{word:"Bastard File",hint:"Medium cut file"},
      {word:"Jeweler's Loupe",hint:"Magnify small"},{word:"Bench Vise",hint:"Hold workpiece"},
    ],
  },
  "Celebrities": {
    easy: [
      {word:"Kim Kardashian",hint:"Reality star"},{word:"Paris Hilton",hint:"Socialite"},
      {word:"Britney Spears",hint:"Pop princess"},{word:"Selena Gomez",hint:"Pop actress"},
      {word:"Miley Cyrus",hint:"Disney grown"},{word:"Kylie Jenner",hint:"Youngest billionaire"},
      {word:"Kendall Jenner",hint:"Supermodel"},{word:"Cardi B",hint:"Rap queen"},
      {word:"Megan Thee Stallion",hint:"Rapper"},{word:"Nicki Minaj",hint:"Rap queen"},
      {word:"Doja Cat",hint:"Pop rapper"},{word:"Lizzo",hint:"Body positive"},
      {word:"Demi Lovato",hint:"Disney pop"},{word:"Camila Cabello",hint:"Pop singer"},
      {word:"Shawn Mendes",hint:"Pop singer"},{word:"Ed Sheeran",hint:"British pop"},
      {word:"Post Malone",hint:"Tattooed rapper"},{word:"Lil Wayne",hint:"Rapper"},
      {word:"Chris Brown",hint:"R&B dancer"},{word:"Usher",hint:"R&B performer"},
      {word:"Bruno Mars",hint:"Pop performer"},{word:"The Weeknd",hint:"R&B artist"},
      {word:"Justin Timberlake",hint:"Pop performer"},{word:"Halsey",hint:"Alt pop"},
      {word:"Ariana Grande",hint:"High notes"},{word:"Billie Eilish",hint:"Dark pop"},
      {word:"Harry Styles",hint:"British pop"},{word:"Olivia Rodrigo",hint:"Teen pop"},
      {word:"Sabrina Carpenter",hint:"Pop singer"},{word:"Dua Lipa",hint:"Pop singer"},
      {word:"Bad Bunny",hint:"Latin rapper"},{word:"Drake",hint:"Rapper"},
      {word:"Beyoncé",hint:"Queen Bey"},{word:"Rihanna",hint:"Pop icon"},
      {word:"Taylor Swift",hint:"Pop songwriter"},{word:"Lady Gaga",hint:"Pop art"},
      {word:"Katy Perry",hint:"Pop singer"},{word:"Alicia Keys",hint:"R&B pianist"},
      {word:"John Legend",hint:"R&B pianist"},{word:"Khalid",hint:"Chill R&B"},
      {word:"SZA",hint:"R&B singer"},{word:"Charlie Puth",hint:"Pop singer"},
      {word:"Hailey Bieber",hint:"Model influencer"},{word:"Daniel Caesar",hint:"R&B singer"},
      {word:"Ella Mai",hint:"R&B singer"},{word:"Summer Walker",hint:"R&B artist"},
      {word:"Anne Curtis",hint:"Filipino actress"},{word:"Kathryn Bernardo",hint:"Filipino actress"},
      {word:"Vice Ganda",hint:"Filipino host"},{word:"Donny Pangilinan",hint:"Filipino star"},
    ],
    medium: [
      {word:"Charli D'Amelio",hint:"TikTok dancer"},{word:"Addison Rae",hint:"TikTok star"},
      {word:"Emma Chamberlain",hint:"YouTube vlogger"},{word:"James Charles",hint:"Makeup YouTuber"},
      {word:"NikkieTutorials",hint:"Dutch makeup"},{word:"Jackie Aina",hint:"Beauty influencer"},
      {word:"Bretman Rock",hint:"Filipino influencer"},{word:"Patrick Starrr",hint:"Filipino MUA"},
      {word:"MannyMUA",hint:"Male MUA"},{word:"Tati Westbrook",hint:"Beauty YouTuber"},
      {word:"Trisha Paytas",hint:"Controversial YouTube"},{word:"David Dobrik",hint:"Vlog Squad"},
      {word:"Jake Paul",hint:"YouTube boxer"},{word:"Logan Paul",hint:"YouTube brother"},
      {word:"Shane Dawson",hint:"YouTube filmmaker"},{word:"Jeffree Star",hint:"Makeup mogul"},
      {word:"Pewdiepie",hint:"Swedish gamer"},{word:"MrBeast",hint:"Challenge YouTube"},
      {word:"Markiplier",hint:"Gaming YouTube"},{word:"Jacksepticeye",hint:"Irish gamer"},
      {word:"Pokimane",hint:"Twitch streamer"},{word:"Valkyrae",hint:"YouTube gamer"},
      {word:"Dream",hint:"Minecraft YouTuber"},{word:"Technoblade",hint:"Minecraft legend"},
      {word:"TommyInnit",hint:"British Minecraft"},{word:"Wilbur Soot",hint:"MC musician"},
      {word:"Tubbo",hint:"Minecraft streamer"},{word:"Sykkuno",hint:"Shy streamer"},
      {word:"Corpse Husband",hint:"Deep voice"},{word:"Lilly Singh",hint:"Canadian YouTuber"},
      {word:"CaptainSparklez",hint:"Minecraft music"},{word:"DanTDM",hint:"UK gaming"},
      {word:"SkyDoesMinecraft",hint:"Minecraft gamer"},{word:"Stampylonghead",hint:"UK Minecraft"},
      {word:"Aphmau",hint:"Minecraft roleplay"},{word:"Noen Eubanks",hint:"E-boy TikTok"},
      {word:"Chase Hudson",hint:"Lilhuddy"},{word:"Dixie D'Amelio",hint:"TikTok sister"},
      {word:"Bella Poarch",hint:"Filipino TikToker"},{word:"Zeinea Isabelle",hint:"Filipino content"},
      {word:"Mimiyuuuh",hint:"Filipino queen"},{word:"Cong TV",hint:"Filipino YouTuber"},
      {word:"Raffy Tulfo",hint:"Filipino journalist"},{word:"Erwan Heussaff",hint:"Filipino foodie"},
      {word:"Alex Gonzaga",hint:"Filipino vlogger"},{word:"Wil Dasovich",hint:"Filipino vlogger"},
      {word:"Lloyd Cafe Cadena",hint:"Filipino YouTube"},{word:"Ivana Alawi",hint:"Filipino influencer"},
      {word:"Ashley Ortega",hint:"Filipino content"},{word:"Kim Chiu",hint:"Filipina actress"},
    ],
    hard: [
      {word:"Avani Gregg",hint:"TikTok clown"},{word:"Bryce Hall",hint:"Sway House"},
      {word:"Josh Richards",hint:"Canadian TikToker"},{word:"Kio Cyr",hint:"Canadian TikToker"},
      {word:"Noah Beck",hint:"Soccer TikToker"},{word:"Griffin Johnson",hint:"Sway boy"},
      {word:"Jordan Matter",hint:"Viral photo dad"},{word:"Rebecca Zamolo",hint:"Game master"},
      {word:"Dude Perfect",hint:"Sports trick shots"},{word:"How Ridiculous",hint:"Australian tricks"},
      {word:"Good Mythical Morning",hint:"Morning YouTube show"},{word:"Smosh",hint:"OG YouTube"},
      {word:"Fine Brothers",hint:"React YouTube"},{word:"CollegeHumor",hint:"Comedy YouTube"},
      {word:"Corridor Crew",hint:"VFX YouTube"},{word:"Kurzgesagt",hint:"Animation education"},
      {word:"CGP Grey",hint:"Education YouTube"},{word:"Tom Scott",hint:"Place videos"},
      {word:"Wendover Productions",hint:"Geography education"},{word:"RealLifeLore",hint:"Geography YT"},
      {word:"Johnny Harris",hint:"Vox journalist"},{word:"Cleo Abram",hint:"Science YouTube"},
      {word:"Hasan Minhaj",hint:"Stand-up journalist"},{word:"Ronny Chieng",hint:"Asian comic"},
      {word:"xQc",hint:"French-Canadian streamer"},{word:"Asmongold",hint:"MMO streamer"},
      {word:"HasanAbi",hint:"Political streamer"},{word:"Ludwig",hint:"Subathon streamer"},
      {word:"Moistcr1tikal",hint:"Penguinz0"},{word:"Kurtis Conner",hint:"Commentary YouTube"},
      {word:"Danny Gonzalez",hint:"Commentary YouTube"},{word:"Drew Gooden",hint:"Commentary YouTube"},
      {word:"Jarvis Johnson",hint:"Tech commentary"},{word:"D'Angelo Wallace",hint:"Creator commentary"},
      {word:"Eddy Burback",hint:"Comedy essay"},{word:"Gus Johnson",hint:"Comedy YouTube"},
      {word:"Cody Ko",hint:"Commentary podcast"},{word:"Noel Miller",hint:"Commentary podcast"},
      {word:"Hafu",hint:"Hearthstone streamer"},{word:"Slimecicle",hint:"Bit YouTube"},
      {word:"GeorgeNotFound",hint:"Colorblind Minecraft"},{word:"Sapnap",hint:"DreamSMP"},
      {word:"Ranboo",hint:"Half Enderman MC"},{word:"Quackity",hint:"Spanish MC streamer"},
      {word:"Karl Jacobs",hint:"MrBeast friend"},{word:"Philza",hint:"Hardcore Minecraft"},
      {word:"BadBoyHalo",hint:"Mineman language"},{word:"Skeppy",hint:"Diamond Minecraft"},
      {word:"Ant Venom",hint:"Flat earth Minecraft"},{word:"PopularMMOs",hint:"Minecraft couple"},
    ],
  },
};

const CATEGORY_ICONS = {
  "NBA Players":"🏀","Food & Drink":"🍕","Animals":"🦁",
  "Movies & TV":"🎬","Famous People":"⭐","Countries":"🌍",
  "Cities":"🏙️","Everyday Objects":"🔑","Celebrities":"🌟",
};
const AVATAR_COLORS = [
  "#ef4444","#f97316","#eab308","#22c55e",
  "#06b6d4","#8b5cf6","#ec4899","#14b8a6",
  "#f59e0b","#64748b",
];
const DIFF_COLOR = { easy:"#4ade80", medium:"#facc15", hard:"#f87171" };
const DIFF_BG    = { easy:"rgba(74,222,128,.12)", medium:"rgba(250,204,21,.12)", hard:"rgba(248,113,113,.12)" };

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;600;700;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:#080810}
  ::-webkit-scrollbar{width:4px}
  ::-webkit-scrollbar-thumb{background:#222;border-radius:4px}
  input,textarea{font-family:'DM Sans',sans-serif}
  input::placeholder{color:#444}
  input:focus{outline:none}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes popIn{0%{transform:scale(0.85);opacity:0}100%{transform:scale(1);opacity:1}}
  @keyframes pulseGlow{0%,100%{box-shadow:0 0 18px rgba(239,68,68,.3)}50%{box-shadow:0 0 38px rgba(239,68,68,.65)}}
  @keyframes tickDown{from{stroke-dashoffset:0}to{stroke-dashoffset:282}}
  @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
  @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
  .fu{animation:fadeUp .4s ease both}
  .pi{animation:popIn .35s cubic-bezier(.34,1.56,.64,1) both}
  .btn:hover{filter:brightness(1.12);transform:translateY(-1px)}
  .btn:active{transform:scale(.97)}
`;

// ─────────────────────────────────────────────
// UTILS
// ─────────────────────────────────────────────
const getRandom = arr => arr[Math.floor(Math.random() * arr.length)];
const pickImposters = (n, total) => {
  const out = [];
  while(out.length < n){
    const r = Math.floor(Math.random() * total);
    if(!out.includes(r)) out.push(r);
  }
  return out;
};

// ─────────────────────────────────────────────
// SHARED STYLE ATOMS
// ─────────────────────────────────────────────
const card  = {background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.07)",borderRadius:16,padding:16,display:"flex",flexDirection:"column",gap:10};
const label = {fontSize:11,fontWeight:700,letterSpacing:2,color:"#555",textTransform:"uppercase"};
const bigBtn = {width:"100%",padding:"17px",borderRadius:16,background:"linear-gradient(135deg,#dc2626,#7c3aed)",border:"none",color:"#fff",fontFamily:"'Bebas Neue',sans-serif",fontSize:22,letterSpacing:3,cursor:"pointer",transition:"all .2s"};

// ─────────────────────────────────────────────
// Avatar
// ─────────────────────────────────────────────
function Avatar({name,color,size=44,font=18}){
  return(
    <div style={{width:size,height:size,borderRadius:"50%",background:`linear-gradient(135deg,${color},${color}99)`,
      display:"flex",alignItems:"center",justifyContent:"center",
      fontFamily:"'Bebas Neue',sans-serif",fontSize:font,color:"#fff",flexShrink:0,
      boxShadow:`0 2px 10px ${color}44`}}>
      {name?.[0]?.toUpperCase()||"?"}
    </div>
  );
}

// ─────────────────────────────────────────────
// Timer Ring (optional per-turn countdown)
// ─────────────────────────────────────────────
function TimerRing({seconds,running,onDone}){
  const [left,setLeft]=useState(seconds);
  const ref=useRef();
  useEffect(()=>{
    if(!running){setLeft(seconds);return;}
    ref.current=setInterval(()=>{
      setLeft(p=>{
        if(p<=1){clearInterval(ref.current);onDone();return 0;}
        return p-1;
      });
    },1000);
    return()=>clearInterval(ref.current);
  },[running,seconds]);
  const pct=(left/seconds)*100;
  const r=40, circ=2*Math.PI*r;
  const color=pct>60?"#4ade80":pct>30?"#facc15":"#f87171";
  return(
    <div style={{position:"relative",width:96,height:96,margin:"0 auto"}}>
      <svg width="96" height="96" style={{transform:"rotate(-90deg)"}}>
        <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="6"/>
        <circle cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)}
          style={{transition:"stroke-dashoffset .8s linear,stroke .4s"}}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
        fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color}}>
        {left}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SPLASH SCREEN
// ─────────────────────────────────────────────
function SplashScreen({onStart}){
  return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",
      position:"relative",overflow:"hidden",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{position:"absolute",top:"-15%",left:"-10%",width:"65vw",height:"65vw",borderRadius:"50%",
        background:"radial-gradient(circle,rgba(220,38,38,.2) 0%,transparent 70%)",filter:"blur(55px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"-15%",right:"-10%",width:"55vw",height:"55vw",borderRadius:"50%",
        background:"radial-gradient(circle,rgba(124,58,237,.15) 0%,transparent 70%)",filter:"blur(55px)",pointerEvents:"none"}}/>

      <div style={{textAlign:"center",padding:"0 24px",position:"relative",maxWidth:460}}>
        <div className="fu" style={{display:"inline-block",background:"rgba(220,38,38,.15)",
          border:"1px solid rgba(220,38,38,.4)",color:"#f87171",fontSize:11,fontWeight:700,
          letterSpacing:3,padding:"4px 14px",borderRadius:20,marginBottom:20}}>PARTY GAME</div>

        <h1 className="fu" style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(72px,18vw,108px)",
          lineHeight:.88,letterSpacing:2,marginBottom:18,animationDelay:".08s"}}>
          <span style={{color:"#ef4444",display:"block"}}>IMPOSTER</span>
          <span style={{color:"#fff",display:"block"}}>GAME</span>
        </h1>

        <p className="fu" style={{color:"#555",fontSize:13,letterSpacing:3,marginBottom:36,
          textTransform:"uppercase",animationDelay:".16s"}}>Bluff · Hint · Survive</p>

        <div className="fu" style={{display:"flex",flexDirection:"column",gap:10,marginBottom:40,animationDelay:".22s"}}>
          {[
            {i:"🕵️",t:"One or more imposters hide among you"},
            {i:"💬",t:"Give a one-word clue about the secret word"},
            {i:"🗳️",t:"Vote together — catch the fakes!"},
          ].map((x,k)=>(
            <div key={k} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.07)",
              borderRadius:14,padding:"13px 18px",display:"flex",alignItems:"center",gap:14,
              fontSize:14,color:"#bbb",textAlign:"left"}}>
              <span style={{fontSize:22}}>{x.i}</span>{x.t}
            </div>
          ))}
        </div>

        <button className="fu btn" onClick={onStart}
          style={{...bigBtn,animationDelay:".3s",animation:"pulseGlow 2.5s infinite"}}>
          START GAME ▶
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SETUP SCREEN  (persistent player names)
// ─────────────────────────────────────────────
function SetupScreen({savedPlayers,onPlay}){
  const [players,setPlayers]   = useState(savedPlayers.length>=3 ? savedPlayers : ["","",""]);
  const [numImp,setNumImp]     = useState(1);
  const [category,setCategory] = useState(null);
  const [difficulty,setDiff]   = useState(null);
  const [timer,setTimer]       = useState(false);
  const [timerSecs,setTimerSecs]= useState(30);
  const [error,setError]       = useState("");

  const filled   = players.filter(p=>p.trim());
  const maxImp   = Math.max(1,Math.floor(filled.length/2)-1)||1;

  const add    = ()=>players.length<10&&setPlayers([...players,""]);
  const remove = i=>players.length>3&&setPlayers(players.filter((_,j)=>j!==i));
  const update = (i,v)=>setPlayers(players.map((p,j)=>j===i?v:p));

  const go = ()=>{
    if(filled.length<3) return setError("Need at least 3 players!");
    if(!category)       return setError("Choose a category!");
    if(!difficulty)     return setError("Choose a difficulty!");
    setError("");
    onPlay(filled,Math.min(numImp,maxImp),category,difficulty,timer?timerSecs:null);
  };

  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",maxWidth:500,margin:"0 auto",padding:"24px 16px 100px",
      display:"flex",flexDirection:"column",gap:16}}>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,letterSpacing:2,color:"#fff",marginTop:6}}>
        ⚙️ SETUP GAME
      </h2>

      {/* Players */}
      <div style={card}>
        <div style={label}>PLAYERS <span style={{color:"#444",fontWeight:400}}>({players.length}/10)</span></div>
        {players.map((p,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
            <Avatar name={p||String(i+1)} color={AVATAR_COLORS[i%10]} size={36} font={15}/>
            <input value={p} onChange={e=>update(i,e.target.value)} placeholder={`Player ${i+1}…`}
              maxLength={20} style={{flex:1,background:"rgba(255,255,255,.05)",
                border:"1px solid rgba(255,255,255,.09)",borderRadius:10,padding:"10px 14px",
                color:"#fff",fontSize:14,transition:"border-color .2s"}}/>
            {players.length>3&&(
              <button onClick={()=>remove(i)}
                style={{background:"rgba(248,113,113,.1)",border:"1px solid rgba(248,113,113,.2)",
                  color:"#f87171",borderRadius:8,padding:"7px 10px",cursor:"pointer",fontSize:12}}>✕</button>
            )}
          </div>
        ))}
        {players.length<10&&(
          <button onClick={add} className="btn"
            style={{background:"transparent",border:"1px dashed rgba(255,255,255,.1)",
              color:"#555",borderRadius:10,padding:"10px",cursor:"pointer",fontSize:13,fontWeight:600}}>
            + Add Player
          </button>
        )}
      </div>

      {/* Imposters */}
      <div style={card}>
        <div style={label}>IMPOSTERS</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {Array.from({length:maxImp},(_,i)=>i+1).map(n=>(
            <button key={n} onClick={()=>setNumImp(n)} className="btn"
              style={{padding:"10px 20px",borderRadius:10,cursor:"pointer",fontWeight:700,
                fontSize:15,border:"1px solid",transition:"all .2s",
                borderColor:numImp===n?"#ef4444":"rgba(255,255,255,.1)",
                background:numImp===n?"rgba(239,68,68,.2)":"rgba(255,255,255,.04)",
                color:numImp===n?"#f87171":"#777"}}>
              {n} 🕵️
            </button>
          ))}
        </div>
        <p style={{color:"#444",fontSize:12}}>
          {filled.length>=3?`Up to ${maxImp} imposter${maxImp>1?"s":""} for ${filled.length} players`:"Add players first"}
        </p>
      </div>

      {/* Category */}
      <div style={card}>
        <div style={label}>CATEGORY</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {Object.keys(WORD_DB).map(cat=>(
            <button key={cat} onClick={()=>setCategory(cat)} className="btn"
              style={{background:category===cat?"rgba(239,68,68,.15)":"rgba(255,255,255,.04)",
                border:`1px solid ${category===cat?"rgba(239,68,68,.5)":"rgba(255,255,255,.07)"}`,
                borderRadius:12,padding:"12px 6px",cursor:"pointer",
                display:"flex",flexDirection:"column",alignItems:"center",gap:4,transition:"all .18s"}}>
              <span style={{fontSize:24}}>{CATEGORY_ICONS[cat]}</span>
              <span style={{fontSize:10,color:category===cat?"#fca5a5":"#777",
                fontWeight:600,textAlign:"center",lineHeight:1.3}}>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div style={card}>
        <div style={label}>DIFFICULTY</div>
        <div style={{display:"flex",gap:10}}>
          {["easy","medium","hard"].map(d=>(
            <button key={d} onClick={()=>setDiff(d)} className="btn"
              style={{flex:1,padding:"12px 0",borderRadius:12,cursor:"pointer",
                fontWeight:800,fontSize:13,letterSpacing:1,border:"1px solid",transition:"all .2s",
                borderColor:difficulty===d?DIFF_COLOR[d]:"transparent",
                background:difficulty===d?DIFF_BG[d]:"rgba(255,255,255,.04)",
                color:difficulty===d?DIFF_COLOR[d]:"#555"}}>
              {d.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Timer toggle */}
      <div style={card}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={label}>TURN TIMER</div>
            <p style={{color:"#444",fontSize:12,marginTop:2}}>Optional per-turn countdown</p>
          </div>
          <button onClick={()=>setTimer(t=>!t)} className="btn"
            style={{padding:"8px 18px",borderRadius:10,cursor:"pointer",fontWeight:700,
              fontSize:13,border:"1px solid",transition:"all .2s",
              borderColor:timer?"#22c55e":"rgba(255,255,255,.1)",
              background:timer?"rgba(34,197,94,.15)":"rgba(255,255,255,.04)",
              color:timer?"#4ade80":"#555"}}>
            {timer?"ON ✓":"OFF"}
          </button>
        </div>
        {timer&&(
          <div style={{display:"flex",gap:8}}>
            {[15,20,30,45,60].map(s=>(
              <button key={s} onClick={()=>setTimerSecs(s)} className="btn"
                style={{flex:1,padding:"8px 0",borderRadius:8,cursor:"pointer",fontWeight:700,
                  fontSize:12,border:"1px solid",transition:"all .2s",
                  borderColor:timerSecs===s?"#06b6d4":"rgba(255,255,255,.1)",
                  background:timerSecs===s?"rgba(6,182,212,.15)":"rgba(255,255,255,.04)",
                  color:timerSecs===s?"#06b6d4":"#555"}}>
                {s}s
              </button>
            ))}
          </div>
        )}
      </div>

      {error&&(
        <div style={{background:"rgba(248,113,113,.1)",border:"1px solid rgba(248,113,113,.3)",
          color:"#f87171",borderRadius:10,padding:"10px 14px",fontSize:13,textAlign:"center",
          animation:"shake .4s ease"}}>
          {error}
        </div>
      )}

      <button onClick={go} className="btn"
        style={{...bigBtn,opacity:(filled.length>=3&&category&&difficulty)?1:.4,
          cursor:(filled.length>=3&&category&&difficulty)?"pointer":"not-allowed"}}>
        DEAL CARDS 🃏
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// WORD REVEAL (pass-and-play)
// ─────────────────────────────────────────────
function WordRevealScreen({players,imposterIdxs,wordObj,timerSecs,onDone}){
  const [current,setCurrent]=useState(0);
  const [phase,setPhase]=useState("hand");  // hand | peek | pass
  const [timerKey,setTimerKey]=useState(0);
  const [allDone,setAllDone]=useState(false);

  const isImposter = imposterIdxs.includes(current);
  const color      = AVATAR_COLORS[current%10];

  const reveal = ()=>setPhase("peek");
  const next   = ()=>{
    setPhase("hand");
    setTimerKey(k=>k+1);
    if(current+1>=players.length){setAllDone(true);}
    else{setCurrent(c=>c+1);}
  };

  // progress dots
  const dots = players.map((_,i)=>({
    done: i<current,
    current: i===current,
    imp: imposterIdxs.includes(i),
  }));

  if(allDone) return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",
      fontFamily:"'DM Sans',sans-serif",padding:24}}>
      <div style={{textAlign:"center",maxWidth:400}} className="pi">
        <div style={{fontSize:80,marginBottom:16}}>🎭</div>
        <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:42,color:"#fff",
          letterSpacing:2,marginBottom:14}}>EVERYONE'S READY!</h2>
        <p style={{color:"#666",fontSize:16,lineHeight:1.8,marginBottom:32}}>
          The imposter{imposterIdxs.length>1?"s are":" is"} among you.<br/>
          Take turns giving your <strong style={{color:"#f9d84a"}}>one-word clue</strong>!
        </p>
        <button onClick={onDone} className="btn" style={bigBtn}>BEGIN ROUND ▶</button>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",
      justifyContent:"center",fontFamily:"'DM Sans',sans-serif",padding:24,gap:20}}>

      {/* Progress dots */}
      <div style={{display:"flex",gap:8,justifyContent:"center"}}>
        {dots.map((d,i)=>(
          <div key={i} style={{width:d.current?28:10,height:10,borderRadius:6,transition:"all .3s",
            background:d.done?"rgba(74,222,128,.5)":d.current?"#ef4444":"rgba(255,255,255,.12)"}}/>
        ))}
      </div>

      <div style={{width:"100%",maxWidth:400}}>
        {phase==="hand"&&(
          <div className="fu" style={{textAlign:"center"}}>
            <p style={{color:"#555",fontSize:13,letterSpacing:2,textTransform:"uppercase",marginBottom:14}}>
              Pass to
            </p>
            <div style={{display:"flex",justifyContent:"center",marginBottom:14}}>
              <Avatar name={players[current]} color={color} size={84} font={34}/>
            </div>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:42,color:"#f9d84a",
              letterSpacing:1,marginBottom:6}}>{players[current]}</h2>
            <p style={{color:"#444",fontSize:13,marginBottom:36}}>Make sure nobody else is watching</p>
            <button onClick={reveal} className="btn" style={bigBtn}>👁 TAP TO REVEAL</button>
          </div>
        )}

        {phase==="peek"&&(
          <div className="pi">
            <div style={{...card,alignItems:"center",textAlign:"center",padding:"28px 24px",
              marginBottom:16,borderColor:isImposter?"rgba(248,113,113,.25)":"rgba(74,222,128,.2)"}}>
              {isImposter?(
                <>
                  <div style={{fontSize:56,marginBottom:8}}>🕵️</div>
                  <div style={{display:"inline-block",background:"rgba(248,113,113,.15)",
                    border:"1px solid rgba(248,113,113,.35)",color:"#f87171",
                    fontSize:11,fontWeight:700,letterSpacing:3,padding:"5px 16px",borderRadius:20,marginBottom:16}}>
                    YOU ARE THE IMPOSTER
                  </div>
                  <p style={{color:"#888",fontSize:15,lineHeight:1.8,marginBottom:12}}>
                    You don't know the word.<br/>
                    Your hint: <strong style={{color:"#f9d84a",fontSize:22}}>{wordObj.hint}</strong>
                  </p>
                  <p style={{color:"#555",fontSize:12}}>Use this hint to blend in. Don't get caught!</p>
                </>
              ):(
                <>
                  <div style={{display:"inline-block",background:"rgba(74,222,128,.15)",
                    border:"1px solid rgba(74,222,128,.3)",color:"#4ade80",
                    fontSize:11,fontWeight:700,letterSpacing:3,padding:"5px 16px",borderRadius:20,marginBottom:20}}>
                    ✅ YOUR WORD IS
                  </div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:52,color:"#f9d84a",
                    letterSpacing:2,lineHeight:1,marginBottom:12}}>{wordObj.word}</div>
                  <p style={{color:"#555",fontSize:12,lineHeight:1.7}}>
                    Give a one-word clue.<br/>Don't say the word directly!
                  </p>
                </>
              )}
            </div>
            <button onClick={next} className="btn" style={bigBtn}>✓ DONE — PASS IT ON</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// DISCUSSION SCREEN (with optional timer)
// ─────────────────────────────────────────────
function DiscussionScreen({players,timerSecs,onVote}){
  const [currentSpeaker,setSpeaker]=useState(0);
  const [timerRunning,setTimerRunning]=useState(!!timerSecs);
  const [allSpoke,setAllSpoke]=useState(false);
  const color=AVATAR_COLORS[currentSpeaker%10];

  const advance=()=>{
    if(currentSpeaker+1>=players.length){setAllSpoke(true);}
    else{setSpeaker(s=>s+1);setTimerRunning(!!timerSecs);}
  };
  const timerDone=()=>{setTimerRunning(false);};

  if(!timerSecs){
    return(
      <div style={{fontFamily:"'DM Sans',sans-serif",maxWidth:500,margin:"0 auto",
        padding:"32px 16px 80px",display:"flex",flexDirection:"column",gap:20,alignItems:"center",textAlign:"center"}}>
        <div style={{fontSize:48}}>💬</div>
        <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,letterSpacing:2,color:"#fff"}}>
          DISCUSSION TIME
        </h2>
        <p style={{color:"#666",fontSize:15,lineHeight:1.8}}>
          Each player gives a <strong style={{color:"#f9d84a"}}>one-word clue</strong>.<br/>
          The imposter will try to blend in!
        </p>
        <div style={{...card,width:"100%",flexDirection:"row",flexWrap:"wrap",gap:10}}>
          {players.map((p,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,
              background:"rgba(255,255,255,.04)",borderRadius:10,padding:"8px 12px"}}>
              <Avatar name={p} color={AVATAR_COLORS[i%10]} size={30} font={13}/>
              <span style={{color:"#ccc",fontSize:13}}>{p}</span>
            </div>
          ))}
        </div>
        <button onClick={onVote} className="btn" style={bigBtn}>GO TO VOTING 🗳️</button>
      </div>
    );
  }

  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",maxWidth:500,margin:"0 auto",
      padding:"32px 16px 80px",display:"flex",flexDirection:"column",gap:16,alignItems:"center",textAlign:"center"}}>

      <p style={{color:"#555",fontSize:12,letterSpacing:2,textTransform:"uppercase"}}>
        Giving clue {currentSpeaker+1}/{players.length}
      </p>

      {allSpoke?(
        <>
          <div style={{fontSize:48}}>👏</div>
          <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,letterSpacing:2,color:"#fff"}}>
            ALL CLUES GIVEN!
          </h2>
          <p style={{color:"#666",fontSize:15,lineHeight:1.7,marginBottom:16}}>
            Now discuss and decide who the imposter is.
          </p>
          <button onClick={onVote} className="btn" style={bigBtn}>GO TO VOTING 🗳️</button>
        </>
      ):(
        <>
          <Avatar name={players[currentSpeaker]} color={color} size={72} font={30}/>
          <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:34,color:"#f9d84a",letterSpacing:1}}>
            {players[currentSpeaker]}
          </h3>
          <p style={{color:"#666",fontSize:14,marginBottom:8}}>Give your one-word clue!</p>
          <TimerRing key={currentSpeaker} seconds={timerSecs} running={timerRunning} onDone={timerDone}/>
          {!timerRunning&&(
            <p style={{color:"#f87171",fontSize:13,fontWeight:700,marginTop:4}}>⏰ TIME'S UP!</p>
          )}
          <button onClick={advance} className="btn" style={{...bigBtn,marginTop:8}}>
            NEXT PLAYER ▶
          </button>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// VOTING SCREEN
// ─────────────────────────────────────────────
function VotingScreen({players,imposterIdxs,wordObj,timerSecs,onDone}){
  const [selected,setSelected]=useState([]);
  const [phase,setPhase]=useState("vote");

  const needed=imposterIdxs.length;
  const caught=selected.filter(i=>imposterIdxs.includes(i));
  const allCaught=caught.length===imposterIdxs.length&&selected.length===needed;
  const noneCaught=caught.length===0;

  const toggle=i=>{
    if(selected.includes(i)) setSelected(selected.filter(s=>s!==i));
    else if(selected.length<needed) setSelected([...selected,i]);
  };

  if(phase==="result") return(
    <div style={{fontFamily:"'DM Sans',sans-serif",maxWidth:500,margin:"0 auto",
      padding:"32px 16px 80px",display:"flex",flexDirection:"column",gap:16,alignItems:"center"}}>
      <div style={{fontSize:80,animation:"popIn .5s ease"}}>{allCaught?"🎉":noneCaught?"😈":"🤔"}</div>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:38,letterSpacing:2,textAlign:"center",
        color:allCaught?"#4ade80":noneCaught?"#f87171":"#facc15"}}>
        {allCaught?"IMPOSTERS CAUGHT!":noneCaught?"IMPOSTERS WIN!":"PARTIAL CATCH!"}
      </h2>

      <div style={{...card,width:"100%",alignItems:"center",gap:8}}>
        <div style={{color:"#555",fontSize:12}}>THE WORD WAS</div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:38,color:"#f9d84a",letterSpacing:1}}>
          {wordObj.word}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <span style={{color:"#555",fontSize:12}}>HINT:</span>
          <span style={{background:"rgba(255,255,255,.07)",borderRadius:20,padding:"3px 12px",color:"#bbb",fontSize:12}}>
            {wordObj.hint}
          </span>
        </div>
      </div>

      <div style={{...card,width:"100%",gap:8}}>
        <div style={label}>IMPOSTERS</div>
        {imposterIdxs.map(i=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:12,
            background:"rgba(248,113,113,.1)",border:"1px solid rgba(248,113,113,.2)",
            borderRadius:10,padding:"10px 14px"}}>
            <Avatar name={players[i]} color={AVATAR_COLORS[i%10]} size={36} font={15}/>
            <span style={{color:"#fca5a5",fontWeight:700,flex:1}}>{players[i]}</span>
            <span style={{fontSize:13,color:selected.includes(i)?"#4ade80":"#f87171"}}>
              {selected.includes(i)?"✅ Caught":"❌ Escaped"}
            </span>
          </div>
        ))}
      </div>

      <div style={{...card,width:"100%",gap:8}}>
        <div style={label}>ALL VOTES</div>
        {players.map((p,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:12,
            background:imposterIdxs.includes(i)?"rgba(248,113,113,.08)":"rgba(255,255,255,.03)",
            borderLeft:`3px solid ${imposterIdxs.includes(i)?"#f87171":"#2a2a2a"}`,
            borderRadius:"0 10px 10px 0",padding:"8px 12px"}}>
            <Avatar name={p} color={AVATAR_COLORS[i%10]} size={30} font={13}/>
            <span style={{color:"#ccc",fontSize:13,flex:1}}>{p}</span>
            {imposterIdxs.includes(i)&&<span style={{fontSize:11,color:"#f87171"}}>🕵️</span>}
            {selected.includes(i)&&<span style={{fontSize:11,color:"#facc15"}}>VOTED</span>}
          </div>
        ))}
      </div>

      <button onClick={()=>onDone(caught.length,imposterIdxs.length)} className="btn"
        style={{...bigBtn,width:"100%"}}>
        SEE SCOREBOARD 🏆
      </button>
    </div>
  );

  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",maxWidth:500,margin:"0 auto",
      padding:"24px 16px 80px",display:"flex",flexDirection:"column",gap:16}}>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,letterSpacing:2,color:"#fff"}}>
        🗳️ VOTE FOR IMPOSTERS
      </h2>
      <p style={{color:"#555",fontSize:14}}>
        Pick {needed} player{needed>1?"s":""} you think {needed>1?"are":"is"} the imposter
        <span style={{color:"#f9d84a"}}> ({selected.length}/{needed})</span>
      </p>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {players.map((p,i)=>{
          const sel=selected.includes(i);
          const col=AVATAR_COLORS[i%10];
          return(
            <button key={i} onClick={()=>toggle(i)} className="btn"
              style={{background:sel?`${col}22`:"rgba(255,255,255,.04)",
                border:`1px solid ${sel?col:"rgba(255,255,255,.08)"}`,
                borderRadius:14,padding:"16px 12px",cursor:"pointer",
                display:"flex",flexDirection:"column",alignItems:"center",gap:10,
                position:"relative",transition:"all .2s",transform:sel?"scale(1.03)":"scale(1)"}}>
              <Avatar name={p} color={col} size={54} font={22}/>
              <span style={{color:sel?"#fff":"#aaa",fontSize:13,fontWeight:600}}>{p}</span>
              {sel&&<div style={{position:"absolute",top:8,right:10,color:"#4ade80",fontSize:18,fontWeight:900}}>✓</div>}
            </button>
          );
        })}
      </div>

      <button onClick={()=>setPhase("result")} className="btn"
        disabled={selected.length!==needed}
        style={{...bigBtn,opacity:selected.length===needed?1:.35,
          cursor:selected.length===needed?"pointer":"not-allowed"}}>
        REVEAL RESULTS 🔍
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCOREBOARD
// ─────────────────────────────────────────────
function ScoreboardScreen({players,scores,roundNum,onContinue,onChangeSettings}){
  const sorted=[...players].sort((a,b)=>(scores[b]||0)-(scores[a]||0));
  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",maxWidth:500,margin:"0 auto",
      padding:"24px 16px 100px",display:"flex",flexDirection:"column",gap:16}}>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,letterSpacing:2,color:"#fff"}}>
        🏆 SCOREBOARD
      </h2>
      <p style={{color:"#555",fontSize:13}}>After Round {roundNum}</p>

      <div style={card}>
        {sorted.map((p,rank)=>{
          const idx=players.indexOf(p);
          const col=AVATAR_COLORS[idx%10];
          const medal=rank===0?"👑":rank===1?"🥈":rank===2?"🥉":null;
          return(
            <div key={p} style={{display:"flex",alignItems:"center",gap:14,
              background:rank===0?"rgba(250,204,21,.08)":"rgba(255,255,255,.03)",
              borderRadius:12,padding:"12px 16px",
              borderLeft:`3px solid ${rank===0?"#facc15":rank===1?"#94a3b8":rank===2?"#cd7c2f":"#1f1f1f"}`}}>
              <span style={{width:28,textAlign:"center",fontFamily:"'Bebas Neue',sans-serif",
                fontSize:20,color:rank===0?"#facc15":"#444"}}>
                {medal||`#${rank+1}`}
              </span>
              <Avatar name={p} color={col} size={40} font={17}/>
              <span style={{flex:1,color:"#ccc",fontWeight:600}}>{p}</span>
              <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,
                color:rank===0?"#facc15":"#fff"}}>
                {scores[p]||0}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{...card,gap:8}}>
        <div style={label}>SCORING GUIDE</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {[
            {t:"All imposters caught",v:"+2 each civilian"},
            {t:"Imposter escapes",v:"+3 per imposter"},
            {t:"Partial catch",v:"+1 civilians / +2 escaped imp"},
          ].map((x,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,.04)",borderRadius:8,padding:"8px 12px",fontSize:12,color:"#666",flex:"1 1 auto"}}>
              <div style={{color:"#888",fontWeight:700,marginBottom:2}}>{x.t}</div>
              <div style={{color:"#facc15"}}>{x.v}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{display:"flex",gap:10}}>
        <button onClick={onChangeSettings} className="btn"
          style={{flex:1,padding:"14px",borderRadius:14,
            background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.09)",
            color:"#777",fontWeight:700,fontSize:13,cursor:"pointer",transition:"all .2s"}}>
          ⚙️ Change Settings
        </button>
        <button onClick={onContinue} className="btn" style={{flex:2,...bigBtn}}>
          NEXT ROUND ▶
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function ImposterGame(){
  const [screen,setScreen]   = useState("splash");
  const [gameData,setGame]   = useState(null);
  const [wordObj,setWordObj] = useState(null);
  const [impIdxs,setImpIdxs]= useState([]);
  const [scores,setScores]   = useState({});
  const [roundNum,setRound]  = useState(1);
  // Persistent player names
  const [savedPlayers,setSavedPlayers]=useState([]);

  // Inject CSS once
  useEffect(()=>{
    const el=document.createElement("style");
    el.textContent=CSS;
    document.head.appendChild(el);
    return()=>document.head.removeChild(el);
  },[]);

  const startGame=(players,numImp,cat,diff,timerSecs)=>{
    const word=getRandom(WORD_DB[cat][diff]);
    const idxs=pickImposters(numImp,players.length);
    setSavedPlayers(players);  // persist names
    setGame({players,numImp,cat,diff,timerSecs});
    setWordObj(word);
    setImpIdxs(idxs);
    const initScores=players.reduce((a,p)=>({...a,[p]:scores[p]||0}),{});
    setScores(initScores);
    setScreen("reveal");
  };

  const newRound=()=>{
    const {players,numImp,cat,diff,timerSecs}=gameData;
    const word=getRandom(WORD_DB[cat][diff]);
    const idxs=pickImposters(numImp,players.length);
    setWordObj(word);
    setImpIdxs(idxs);
    setRound(r=>r+1);
    setScreen("reveal");
  };

  const handleVoteDone=(caughtCount,totalImp)=>{
    setScores(prev=>{
      const u={...prev};
      if(caughtCount===totalImp){
        gameData.players.forEach((p,i)=>{if(!impIdxs.includes(i)) u[p]=(u[p]||0)+2;});
      } else if(caughtCount===0){
        impIdxs.forEach(i=>{u[gameData.players[i]]=(u[gameData.players[i]]||0)+3;});
      } else {
        gameData.players.forEach((p,i)=>{if(!impIdxs.includes(i)) u[p]=(u[p]||0)+1;});
        impIdxs.forEach((i,j)=>{if(j>=caughtCount) u[gameData.players[i]]=(u[gameData.players[i]]||0)+2;});
      }
      return u;
    });
    setScreen("scoreboard");
  };

  return(
    <div style={{background:"#080810",minHeight:"100vh",color:"#fff",
      fontFamily:"'DM Sans',sans-serif",position:"relative"}}>

      {/* Ambient BG */}
      <div style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",
        backgroundImage:"radial-gradient(ellipse at 15% 50%,rgba(220,38,38,.05) 0%,transparent 55%),radial-gradient(ellipse at 85% 20%,rgba(124,58,237,.05) 0%,transparent 55%)"}}/>

      {/* Sticky game header */}
      {gameData&&screen!=="splash"&&screen!=="setup"&&(
        <div style={{position:"sticky",top:0,zIndex:100,
          background:"rgba(8,8,16,.94)",backdropFilter:"blur(16px)",
          borderBottom:"1px solid rgba(255,255,255,.06)",
          display:"flex",alignItems:"center",justifyContent:"space-between",
          padding:"9px 16px",gap:8}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:"#ef4444",letterSpacing:1}}>
              R{roundNum}
            </span>
            <span style={{color:"#2a2a2a",fontSize:12}}>·</span>
            <span style={{fontSize:14}}>{CATEGORY_ICONS[gameData.cat]}</span>
            <span style={{color:"#444",fontSize:12,textTransform:"capitalize"}}>{gameData.diff}</span>
          </div>
          <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
            {gameData.players.map((p,i)=>(
              <div key={p} style={{display:"flex",alignItems:"center",gap:4,
                background:"rgba(255,255,255,.04)",borderRadius:20,padding:"3px 7px 3px 4px"}}>
                <Avatar name={p} color={AVATAR_COLORS[i%10]} size={18} font={8}/>
                <span style={{fontSize:11,color:"#666"}}>{scores[p]||0}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{position:"relative",zIndex:1}}>
        {screen==="splash"&&<SplashScreen onStart={()=>setScreen("setup")}/>}

        {screen==="setup"&&(
          <SetupScreen savedPlayers={savedPlayers} onPlay={(players,numImp,cat,diff,ts)=>{
            setRound(1);setScores({});
            startGame(players,numImp,cat,diff,ts);
          }}/>
        )}

        {screen==="reveal"&&gameData&&wordObj&&(
          <WordRevealScreen
            players={gameData.players}
            imposterIdxs={impIdxs}
            wordObj={wordObj}
            timerSecs={gameData.timerSecs}
            onDone={()=>setScreen(gameData.timerSecs?"discussion":"vote")}
          />
        )}

        {screen==="discussion"&&gameData&&(
          <DiscussionScreen
            players={gameData.players}
            timerSecs={gameData.timerSecs}
            onVote={()=>setScreen("vote")}
          />
        )}

        {screen==="vote"&&gameData&&wordObj&&(
          <VotingScreen
            players={gameData.players}
            imposterIdxs={impIdxs}
            wordObj={wordObj}
            timerSecs={gameData.timerSecs}
            onDone={handleVoteDone}
          />
        )}

        {screen==="scoreboard"&&gameData&&(
          <ScoreboardScreen
            players={gameData.players}
            scores={scores}
            roundNum={roundNum}
            onContinue={newRound}
            onChangeSettings={()=>{
              // preserve player names, go back to setup
              setScreen("setup");
            }}
          />
        )}
      </div>
    </div>
  );
}
