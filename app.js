const APP_VERSION = 25;
/* ================= PARTS DATABASE (Takara Tomy Beyblade X) =================
   Sets, blades and parts checked against the Beyblade Wiki product lists (Takara Tomy and Hasbro), Dec 2026. */
const BLADES = [
 // [name, type A/D/S/B/'' , line]
 ["Dran Sword", "A", "BX"],["Hells Scythe", "B", "BX"],["Wizard Arrow", "S", "BX"],["Knight Shield", "D", "BX"],["Knight Lance", "D", "BX"],["Shark Edge", "A", "BX"],
 ["Leon Claw", "B", "BX"],["Viper Tail", "S", "BX"],["Rhino Horn", "D", "BX"],["Dran Dagger", "A", "BX"],["Hells Chain", "B", "BX"],["Phoenix Wing", "A", "BX"],
 ["Wyvern Gale", "S", "BX"],["Unicorn Sting", "B", "BX"],["Sphinx Cowl", "D", "BX"],["Tyranno Beat", "A", "BX"],["Weiss Tiger", "B", "BX"],["Cobalt Dragoon", "A", "BX"],
 ["Black Shell", "D", "BX"],["Whale Wave", "A", "BX"],["Crimson Garuda", "B", "BX"],["Shelter Drake", "B", "BX"],["Tricera Press", "D", "BX"],["Samurai Calibur", "A", "BX"],
 ["Dran Strike", "A", "BX"],["Mammoth Tusk", "D", "BX"],["Samurai Steel", "A", "BX"],["Cobalt Drake", "A", "BX"],["Phoenix Feather", "A", "BX"],["Croc Crunch", "", "BX"],
 ["Dran Buster", "A", "UX"],["Hells Hammer", "B", "UX"],["Wizard Rod", "S", "UX"],["Shinobi Shadow", "D", "UX"],["Leon Crest", "D", "UX"],["Phoenix Rudder", "S", "UX"],
 ["Silver Wolf", "S", "UX"],["Samurai Saber", "A", "UX"],["Knight Mail", "D", "UX"],["Impact Drake", "A", "UX"],["Ghost Circle", "D", "UX"],["Golem Rock", "D", "UX"],
 ["Scorpio Spear", "B", "UX"],["Shark Scale", "A", "UX"],["Clock Mirage", "S", "UX"],["Meteor Dragoon", "A", "UX"],["Mummy Curse", "D", "UX"],["Bullet Griffon", "", "UX"],
 ["Glory Valkyrie", "", "UX"],["Wyvern Hover", "S", "UX"],["Orochi Cluster", "A", "UX"],["Dran Brave", "A", "CX"],["Wizard Arc", "S", "CX"],["Perseus Dark", "", "CX"],
 ["Hells Reaper", "B", "CX"],["Fox Brush", "", "CX"],["Pegasus Blast", "A", "CX"],["Cerberus Flame", "", "CX"],["Sol Eclipse", "", "CX"],["Wolf Hunt", "", "CX"],
 ["Emperor Might", "", "CX"],["Knight Fortress", "D", "CX"],["Ragna Rage", "", "CX"],["Unicorn Delta", "", "CX"],["Brachio Whip", "", "CX"],["Bear Scratch", "A", "BX"],
 ["Heaven's Ring", "B", "BX"],["Luster Dragoon", "", "BX"],["Siegsuperion", "", "BX"],["Ptera Swing", "", "BX"],["Tricera Spiky", "", "BX"],["Aero Pegasus", "A", "UX"],
 ["Hells Nether", "", "UX"],["Bison Burrow", "", "UX"],["Dranzer Spiral", "A", "BXG"],["Driger Slash", "B", "BXG"],["Draciel Shield", "D", "BXG"],["Lightning L-Drago (Upper)", "", "BXG"],
 ["Lightning L-Drago (Rapid)", "", "BXG"],["Xeno Xcalibur", "A", "BXG"],["Rock Leone", "D", "BXG"],["Storm Spriggan", "B", "BXG"],["Dragoon Storm", "A", "BXG"],["Storm Pegasis", "A", "BXG"],
 ["Victory Valkyrie", "A", "BXG"],["Captain America", "", "Collab"],["Red Hulk", "", "Collab"],["Miles Morales", "", "Collab"],["Green Goblin", "", "Collab"],["Iron Man", "S", "Collab"],
 ["Thanos", "B", "Collab"],["Spider-Man", "A", "Collab"],["Venom", "D", "Collab"],["Obi-Wan Kenobi", "B", "Collab"],["General Grievous", "D", "Collab"],["Chewbacca", "", "Collab"],
 ["Stormtrooper", "", "Collab"],["Luke Skywalker", "S", "Collab"],["Darth Vader", "B", "Collab"],["The Mandalorian", "A", "Collab"],["Moff Gideon", "D", "Collab"],["Grogu", "", "Collab"],
 ["Optimus Prime", "B", "Collab"],["Megatron", "S", "Collab"],["Optimus Primal", "A", "Collab"],["Starscream", "D", "Collab"],["Bumblebee", "", "Collab"],["Shockwave", "", "Collab"],
 ["T-Rex", "S", "Collab"],["Mosasaurus", "B", "Collab"],["Spinosaurus", "A", "Collab"],["Quetzalcoatlus", "D", "Collab"],["Gill Shark", "", "BX"],["Tackle Goat", "", "BX"],
 ["Yell Kong", "", "Hasbro"],["Knife Shinobi", "", "BX"],["Talon Ptera", "", "Hasbro"],["Savage Bear", "", "BX"],["Hack Viking", "", "Hasbro"],["Clamp Crab", "", "Hasbro"],
 ["Ridge Triceratops", "", "Hasbro"],["Nether Incendio", "", "UX"],["Valor Bison", "", "UX"],["Roar Tyranno", "", "BX"],["Croco Tread", "D", "CX"],["Bahamut Blitz", "A", "CX"],
 ["Wolf Flame", "A", "CX"],["Cerberus Reaper", "S", "CX"],["Horus Shatter", "S", "BX"],["Leon Fang", "B", "CX"],["Fox Blast", "A", "CX"],["Hells Brave", "A", "CX"],
 ["Pegasus Brush", "D", "CX"],["Sol Brave", "B", "CX"],["Vanish Lucifer", "D", "UX"],["Rhino Reaper", "D", "CX"],["Hells Arc", "S", "CX"],["Whale Flame", "B", "CX"],
 ["Cerberus Dark", "A", "CX"],["Phoenix Flare", "D", "CX"],["Phoenix Force", "B", "CX"],["Valkyrie Volt", "A", "CX"],["Dran Arc", "B", "CX"],["Bucks Antlers", "D", "CX"],
 ["Hornet Fort", "B", "CX"],["Kraken Wriggle", "S", "CX"],["Drake Brave", "A", "CX"],["Eva Arc", "B", "CX"],["Eva Brave", "A", "CX"],["Eva Brush", "A", "CX"],
 ["Tiga Rage", "B", "CX"],["Cyclops Eye", "S", "BX"],["Stun Medusa", "S", "UX"],["Antler Stag", "D", "CX"],["Hurricane Enlil", "B", "CX"],["Seize Jaguar", "D", "UX"],
 ["Tread Hedgehog", "A", "CX"],["Gust Bat", "B", "Hasbro"],["AFC", "B", "Collab"],["NFC", "S", "Collab"],["Snowtrooper", "S", "Collab"],["Mister Fantastic", "A", "Collab"],
 ["Doctor Doom", "S", "Collab"],["Hulk", "D", "Collab"],["Cutter Shinobi", "A", "UX"],["Rampart Aegis", "S", "UX"],
];
// Hasbro names for the same blades (Takara Tomy name → Hasbro name)
const HASBRO = {
 "Dran Sword":"Sword Dran","Hells Scythe":"Scythe Incendio","Wizard Arrow":"Arrow Wizard","Knight Lance":"Lance Knight","Viper Tail":"Tail Viper",
 "Shark Edge":"Keel Shark","Rhino Horn":"Horn Rhino","Dran Dagger":"Dagger Dran","Hells Chain":"Chain Incendio","Phoenix Wing":"Soar Phoenix",
 "Wyvern Gale":"Gale Wyvern","Unicorn Sting":"Sting Unicorn","Sphinx Cowl":"Cowl Sphinx","Tyranno Beat":"Beat Tyranno","Weiss Tiger":"Pearl Tiger",
 "Black Shell":"Obsidian Shell","Whale Wave":"Tide Whale","Tricera Press":"Brace Triceratops","Samurai Calibur":"Calibur Samurai","Mammoth Tusk":"Tusk Mammoth",
 "Samurai Steel":"Steel Samurai","Phoenix Feather":"Feather Phoenix","Croc Crunch":"Bite Croc","Dran Buster":"Buster Dran","Hells Hammer":"Hammer Incendio",
 "Wizard Rod":"Wand Wizard","Leon Crest":"Crest Leon","Phoenix Rudder":"Rudder Phoenix","Samurai Saber":"Saber Samurai","Knight Mail":"Mail Knight",
 "Ghost Circle":"Circle Ghost","Golem Rock":"Rock Golem","Scorpio Spear":"Spear Scorpio","Shark Scale":"Scale Shark","Clock Mirage":"Mirage Clock",
 "Meteor Dragoon":"Meteoroid Dragoon","Bullet Griffon":"Rocket Griffon","Orochi Cluster":"Coil Orochi","Pegasus Blast":"Blast Pegasus","Knight Fortress":"Armor Knight",
 "Ragna Rage":"Rage Ragna","Brachio Whip":"Whip Brachio","Emperor Might":"Might Emperor","Knight Shield":"Helm Knight","Heaven's Ring":"Ring Aether",
 "Siegsuperion":"Suppress Superion","Croco Tread":"Tread Croc","Bahamut Blitz":"Blitz Bahamut","Leon Claw":"Claw Leon","Crimson Garuda":"Scarlet Garuda",
 "Dran Strike":"Strike Dran","Horus Shatter":"Shatter Horus","Shinobi Shadow":"Shadow Shinobi","Silver Wolf":"Sterling Wolf","Mummy Curse":"Curse Mummy",
 "Glory Valkyrie":"Glory Valkerion","Vanish Lucifer":"Vanish Lucius","Dran Brave":"Courage Dran","Wizard Arc":"Arc Wizard","Perseus Dark":"Dark Perseus",
 "Hells Reaper":"Reaper Incendio","Rhino Reaper":"Reaper Rhino","Fox Brush":"Brush Fox","Cerberus Flame":"Flame Cerberus","Wolf Hunt":"Hunt Wolf",
 "Unicorn Delta":"Delta Unicorn","Cyclops Eye":"Glare Cyclops","Kraken Wriggle":"Wriggle Kraken","Leon Fang":"Fang Leon","Wyvern Hover":"Hover Wyvern",
};
const FROM_HASBRO = Object.fromEntries(Object.entries(HASBRO).map(([t, h]) => [h, t]));
// Assist blades (CX). Over blades sit above the assist on Expand blades: "TQ5-50GN" is over T + assist Q.
const ASSISTS = [["S", "Slash"], ["R", "Round"], ["B", "Bumper"], ["T", "Turn"], ["J", "Jaggy"], ["W", "Wheel"], ["A", "Assault"], ["D", "Dual"], ["F", "Free"], ["C", "Charge"], ["M", "Massive"], ["H", "Heavy"], ["Z", "Zillion"], ["K", "Knuckle"], ["V", "Vertical"], ["E", "Erase"], ["O", "Odd"], ["Q", "Quell"], ["G", "Gravity"]];
const OVERS = [["B", "Break"], ["G", "Guard"], ["F", "Flow"], ["P", "Peak"], ["O", "Outer"], ["T", "Tough"], ["W", "Weight"], ["N", ""], ["I", ""]];
const RATCHETS = ["5-50", "0-60", "0-70", "0-80", "1-50", "1-60", "1-70", "1-80", "2-60", "2-70", "2-80", "3-60", "3-70", "3-80", "3-85", "4-50", "4-55", "4-60", "4-70", "4-80", "5-60", "5-70", "5-80", "6-60", "6-70", "6-80", "7-55", "7-60", "7-70", "7-80", "8-70", "8-80", "9-60", "9-65", "9-70", "9-80", "M-65", "M-85"];
const BITS = [
 ["F", "Flat", "A"],["T", "Taper", "B"],["B", "Ball", "S"],["N", "Needle", "D"],["HN", "High Needle", "D"],["LF", "Low Flat", "A"],["P", "Point", "B"],["O", "Orb", "S"],
 ["S", "Spike", "D"],["R", "Rush", "A"],["HT", "High Taper", "B"],["GF", "Gear Flat", "A"],["GB", "Gear Ball", "S"],["GP", "Gear Point", "B"],["GN", "Gear Needle", "D"],["U", "Unite", "B"],
 ["H", "Hexa", ""],["D", "Dot", "D"],["A", "Accel", "A"],["Q", "Quake", "A"],["E", "Elevate", ""],["BS", "Bound Spike", "D"],["DB", "Disk Ball", "S"],["FB", "Free Ball", "S"],
 ["G", "Glide", "S"],["L", "Level", ""],["LR", "Low Rush", "A"],["M", "Merge", ""],["MN", "Metal Needle", "D"],["RA", "Rubber Accel", "A"],["TP", "Trans Point", "B"],["UN", "Under Needle", "D"],
 ["UF", "Under Flat", "A"],["C", "Cyclone", ""],["J", "Jolt", ""],["K", "Kick", ""],["V", "Vortex", ""],["W", "Wedge", ""],["LO", "Low Orb", "S"],["WB", "Wall Ball", "S"],
 ["TK", "Trans Kick", ""],["Z", "Zap", ""],["GR", "Gear Rush", "A"],["Tr", "Turbo", ""],["FF", "Free Flat", ""],["DS", "Disk Spike", ""],["LP", "Low Point", ""],["I", "Ignition", ""],
 ["Y", "Yielding", ""],["GU", "Gear Unite", ""],["Nr", "Narrow", ""],["LC", "Low Cyclone", ""],["MT", "Metal Taper", ""],["Op", "Operate", ""],["WW", "Wall Wedge", ""],["MO", "Metal Orb", ""],
];
// Stadiums, from the Beyblade Wiki's "Beyblade X Stadiums" category (Dec 2026): [id, name, brand, product code, note]
const STADIUMS = [
 ['xtreme', 'Xtreme Stadium', 'takara', 'BX-10', 'The standard tournament stadium. Also comes in Start Dash and Battle Entry sets.'],
 ['wide', 'Wide Xtreme Stadium', 'takara', 'BX-32', 'Larger version of the Xtreme Stadium.'],
 ['double', 'Double Xtreme Stadium', 'takara', 'BX-37', 'Two Xtreme Lines, from the Double Xtreme Stadium Set.'],
 ['infinity', 'Infinity Stadium', 'takara', 'BX-46', 'From the Battle Entry Set Infinity.'],
 ['h-tournament', 'Tournament Beystadium', 'hasbro', 'G0318', 'Hasbro\'s release of the Xtreme Stadium.'],
 ['h-xtreme', 'Xtreme Beystadium', 'hasbro', 'F9588', 'From the Xtreme Battle Set.'],
 ['h-2024', 'Beystadium (2024)', 'hasbro', 'F9578', 'The basic Hasbro stadium.'],
 ['h-2026', 'Beystadium (2026)', 'hasbro', 'G1546', 'The 2026 basic Hasbro stadium.'],
 ['h-wide', 'Wide Beystadium', 'hasbro', 'G1863', 'Hasbro\'s release of the Wide Xtreme Stadium.'],
 ['h-double', 'Double Xtreme Motorized Beystadium', 'hasbro', 'G1864', 'Hasbro\'s release of the Double Xtreme Stadium.'],
 ['h-clash', 'Clash & Carry Beystadium', 'hasbro', 'G0841', 'Foldable, portable square stadium.'],
 ['h-drop', 'Drop Attack Beystadium', 'hasbro', 'G0842', 'From the Drop Attack Battle Set.'],
 ['h-sneak', 'Sneak Attack Beystadium', 'hasbro', 'G1940', 'From the Sneak Attack Battle Set.'],
 ['h-infinity', 'Infinity Rail Battle Set Beystadium', 'hasbro', 'G3745', 'Hasbro\'s version of the Infinity Stadium.'],
 ['h-chaos', 'Chaos Clash Beystadium', 'hasbro', 'G4701', ''],
 ['other', 'Other / custom stadium', 'any', '', ''],
];
// Bits with the ratchet built in, and blades with the ratchet built in
const RB_BITS = ['bit:Tr', 'bit:Op'];
const FIXED_RATCHET_BLADES = ["Bison Burrow", "Bullet Griffon", "Cutter Shinobi", "Glory Valkyrie", "Hells Nether", "Rampart Aegis", "Seize Jaguar", "Vanish Lucifer"];
// Sets: [code, name, kind, line, [combos "Blade|Assist|Ratchet|Bit|Over"], note]. Random boosters list one entry per possible pull.
const SETS = [
 ["BX-01", "Dran Sword 3-60F", "Starter", "BX", ["Dran Sword||3-60|F"]],
 ["BX-02", "Hells Scythe 4-60T", "Starter", "BX", ["Hells Scythe||4-60|T"]],
 ["BX-03", "Wizard Arrow 4-80B", "Starter", "BX", ["Wizard Arrow||4-80|B"]],
 ["BX-04", "Knight Shield 3-80N", "Starter", "BX", ["Knight Shield||3-80|N"]],
 ["BX-05", "Wizard Arrow 4-80B", "Booster", "BX", ["Wizard Arrow||4-80|B"]],
 ["BX-06", "Knight Shield 3-80N", "Booster", "BX", ["Knight Shield||3-80|N"]],
 ["BX-07", "Start Dash Set", "Set", "BX", ["Dran Sword||3-60|F"]],
 ["BX-08", "3on3 Deck Set", "Deck Set", "BX", ["Hells Scythe||3-80|B", "Wizard Arrow||4-60|N", "Knight Shield||4-80|T"]],
 ["BX-13", "Knight Lance 4-80HN", "Booster", "BX", ["Knight Lance||4-80|HN"]],
 ["BX-14", "Random Booster Vol. 1: Shark Edge 3-60LF", "Random Booster", "BX", ["Shark Edge||3-60|LF"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["BX-14", "Random Booster Vol. 1: Shark Edge 4-80N", "Random Booster", "BX", ["Shark Edge||4-80|N"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-14", "Random Booster Vol. 1: Dran Sword 3-80B", "Random Booster", "BX", ["Dran Sword||3-80|B"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-14", "Random Booster Vol. 1: Hells Scythe 4-80LF", "Random Booster", "BX", ["Hells Scythe||4-80|LF"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-14", "Random Booster Vol. 1: Knight Shield 4-60LF", "Random Booster", "BX", ["Knight Shield||4-60|LF"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-14", "Random Booster Vol. 1: Wizard Arrow 3-60T", "Random Booster", "BX", ["Wizard Arrow||3-60|T"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-15", "Leon Claw 5-60P", "Starter", "BX", ["Leon Claw||5-60|P"]],
 ["BX-16", "Random Booster Viper Tail Select: Viper Tail 5-80O", "Random Booster", "BX", ["Viper Tail||5-80|O"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-16", "Random Booster Viper Tail Select: Viper Tail 4-60F", "Random Booster", "BX", ["Viper Tail||4-60|F"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-16", "Random Booster Viper Tail Select: Viper Tail 3-80HN", "Random Booster", "BX", ["Viper Tail||3-80|HN"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-17", "Battle Entry Set", "Set", "BX", ["Dran Sword||3-60|F", "Wizard Arrow||4-80|B"]],
 ["BX-19", "Rhino Horn 3-80S", "Booster", "BX", ["Rhino Horn||3-80|S"]],
 ["BX-20", "Dran Dagger Deck Set", "Deck Set", "BX", ["Dran Dagger||4-60|R", "Knight Shield||5-80|T", "Shark Edge||3-80|F"]],
 ["BX-21", "Hells Chain Deck Set", "Deck Set", "BX", ["Hells Chain||5-60|HT", "Knight Lance||3-60|LF", "Wizard Arrow||4-80|N"]],
 ["BX-22", "Dran Sword 3-60F Entry Package", "Set", "BX", ["Dran Sword||3-60|F"]],
 ["BX-23", "Phoenix Wing 9-60GF", "Starter", "BX", ["Phoenix Wing||9-60|GF"]],
 ["BX-24", "Random Booster Vol. 2: Wyvern Gale 5-80GB", "Random Booster", "BX", ["Wyvern Gale||5-80|GB"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["BX-24", "Random Booster Vol. 2: Wyvern Gale 3-60T", "Random Booster", "BX", ["Wyvern Gale||3-60|T"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-24", "Random Booster Vol. 2: Knight Lance 4-60GB", "Random Booster", "BX", ["Knight Lance||4-60|GB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-24", "Random Booster Vol. 2: Viper Tail 5-60F", "Random Booster", "BX", ["Viper Tail||5-60|F"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-24", "Random Booster Vol. 2: Leon Claw 3-80HN", "Random Booster", "BX", ["Leon Claw||3-80|HN"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-24", "Random Booster Vol. 2: Wizard Arrow 4-80GB", "Random Booster", "BX", ["Wizard Arrow||4-80|GB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-26", "Unicorn Sting 5-60GP", "Booster", "BX", ["Unicorn Sting||5-60|GP"]],
 ["BX-27", "Random Booster Sphinx Cowl Select: Sphinx Cowl 9-80GN", "Random Booster", "BX", ["Sphinx Cowl||9-80|GN"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-27", "Random Booster Sphinx Cowl Select: Sphinx Cowl 4-80HT", "Random Booster", "BX", ["Sphinx Cowl||4-80|HT"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-27", "Random Booster Sphinx Cowl Select: Sphinx Cowl 5-60O", "Random Booster", "BX", ["Sphinx Cowl||5-60|O"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-31", "Random Booster Vol. 3: Tyranno Beat 4-70Q", "Random Booster", "BX", ["Tyranno Beat||4-70|Q"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["BX-31", "Random Booster Vol. 3: Tyranno Beat 3-60S", "Random Booster", "BX", ["Tyranno Beat||3-60|S"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-31", "Random Booster Vol. 3: Hells Chain 9-80O", "Random Booster", "BX", ["Hells Chain||9-80|O"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-31", "Random Booster Vol. 3: Dran Dagger 4-70P", "Random Booster", "BX", ["Dran Dagger||4-70|P"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-31", "Random Booster Vol. 3: Shark Edge 1-60Q", "Random Booster", "BX", ["Shark Edge||1-60|Q"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-31", "Random Booster Vol. 3: Rhino Horn 5-80Q", "Random Booster", "BX", ["Rhino Horn||5-80|Q"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-33", "Weiss Tiger 3-60U", "Booster", "BX", ["Weiss Tiger||3-60|U"]],
 ["BX-34", "Cobalt Dragoon 2-60C", "Starter", "BX", ["Cobalt Dragoon||2-60|C"]],
 ["BX-35", "Random Booster Vol. 4: Black Shell 4-60D", "Random Booster", "BX", ["Black Shell||4-60|D"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-35", "Random Booster Vol. 4: Black Shell 9-80B", "Random Booster", "BX", ["Black Shell||9-80|B"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-35", "Random Booster Vol. 4: Unicorn Sting 3-70D", "Random Booster", "BX", ["Unicorn Sting||3-70|D"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-35", "Random Booster Vol. 4: Wizard Rod 1-60R", "Random Booster", "BX", ["Wizard Rod||1-60|R"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-35", "Random Booster Vol. 4: Phoenix Wing 5-80H", "Random Booster", "BX", ["Phoenix Wing||5-80|H"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-35", "Random Booster Vol. 4: Viper Tail 5-70D", "Random Booster", "BX", ["Viper Tail||5-70|D"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-36", "Random Booster Whale Wave Select: Whale Wave 5-80E", "Random Booster", "BX", ["Whale Wave||5-80|E"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["BX-36", "Random Booster Whale Wave Select: Whale Wave 4-70HN", "Random Booster", "BX", ["Whale Wave||4-70|HN"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-36", "Random Booster Whale Wave Select: Whale Wave 3-80GB", "Random Booster", "BX", ["Whale Wave||3-80|GB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-37", "Double Xtreme Stadium Set", "Set", "BX", ["Bear Scratch||5-60|F"]],
 ["BX-38", "Crimson Garuda 4-70TP", "Booster", "BX", ["Crimson Garuda||4-70|TP"]],
 ["BX-39", "Random Booster Shelter Drake Select: Shelter Drake 7-80GP", "Random Booster", "BX", ["Shelter Drake||7-80|GP"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["BX-39", "Random Booster Shelter Drake Select: Shelter Drake 5-70O", "Random Booster", "BX", ["Shelter Drake||5-70|O"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-39", "Random Booster Shelter Drake Select: Shelter Drake 3-60D", "Random Booster", "BX", ["Shelter Drake||3-60|D"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-44", "Tricera Press M-85BS", "Booster", "BX", ["Tricera Press||M-85|BS"]],
 ["BX-45", "Samurai Calibur 6-70M", "Booster", "BX", ["Samurai Calibur||6-70|M"]],
 ["BX-46", "Battle Entry Set Infinity", "Set", "BX", ["Cobalt Drake||9-60|R", "Goat Tackle||7-70|T"]],
 ["BX-48", "Random Booster Vol. 9: Cobalt Dragoon 9-80F", "Random Booster", "BX", ["Cobalt Dragoon||9-80|F"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-48", "Random Booster Vol. 9: Shark Edge 4-70E", "Random Booster", "BX", ["Shark Edge||4-70|E"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-48", "Random Booster Vol. 9: Mammoth Tusk 7-60S", "Random Booster", "BX", ["Mammoth Tusk||7-60|S"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-48", "Random Booster Vol. 9: Hells Scythe 3-85GB", "Random Booster", "BX", ["Hells Scythe||3-85|GB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-48", "Random Booster Vol. 9: Dran Buster 2-80Q", "Random Booster", "BX", ["Dran Buster||2-80|Q"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-49", "Dran Strike 4-50FF", "Starter", "BX", ["Dran Strike||4-50|FF"]],
 ["BX-50", "Random Booster Vol. 11: Heaven's Ring 0-80DS", "Random Booster", "BX", ["Heaven's Ring||0-80|DS"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-50", "Random Booster Vol. 11: Heaven's Ring 6-60TP", "Random Booster", "BX", ["Heaven's Ring||6-60|TP"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-50", "Random Booster Vol. 11: Impact Drake 7-55FB", "Random Booster", "BX", ["Impact Drake||7-55|FB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-50", "Random Booster Vol. 11: Ghost Circle M-85DS", "Random Booster", "BX", ["Ghost Circle||M-85|DS"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-50", "Random Booster Vol. 11: Wolf Flame D9-65L", "Random Booster", "BX", ["Wolf Flame|D|9-65|L"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-50", "Random Booster Vol. 11: Cerberus Reaper B0-80WB", "Random Booster", "BX", ["Cerberus Reaper|B|0-80|WB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-52", "Luster Dragoon 6-60LC", "Starter", "BX", ["Luster Dragoon||6-60|LC"]],
 ["BX-53", "All In One Set", "Set", "BX", ["Aero Pegasus||3-70|A", "Wizard Arrow||4-80|B", "Knight Shield||3-80|N"]],
 ["BX-54", "Siegsuperion 0-70LP", "Booster", "BX", ["Siegsuperion||0-70|LP"]],
 ["BX-55", "Random Booster Vol. 12: Horus Shatter 3-85MO", "Random Booster", "BX", ["Horus Shatter||3-85|MO"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-55", "Random Booster Vol. 12: Horus Shatter 1-60BS", "Random Booster", "BX", ["Horus Shatter||1-60|BS"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-55", "Random Booster Vol. 12: Leon Fang T9-65HT", "Random Booster", "BX", ["Leon Fang|T|9-65|HT"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-55", "Random Booster Vol. 12: Fox Blast R6-70A", "Random Booster", "BX", ["Fox Blast|R|6-70|A"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-55", "Random Booster Vol. 12: Tricera Press 4-60DS", "Random Booster", "BX", ["Tricera Press||4-60|DS"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["BX-55", "Random Booster Vol. 12: Clock Mirage 4-55MO", "Random Booster", "BX", ["Clock Mirage||4-55|MO"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-01", "Dran Buster 1-60A", "Starter", "UX", ["Dran Buster||1-60|A"]],
 ["UX-02", "Hells Hammer 3-70H", "Starter", "UX", ["Hells Hammer||3-70|H"]],
 ["UX-03", "Wizard Rod 5-70DB", "Booster", "UX", ["Wizard Rod||5-70|DB"]],
 ["UX-04", "Battle Entry Set U", "Set", "UX", ["Dran Buster||1-60|A", "Wizard Rod||5-70|DB"]],
 ["UX-05", "Random Booster Shinobi Shadow Select: Shinobi Shadow 1-80MN", "Random Booster", "UX", ["Shinobi Shadow||1-80|MN"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["UX-05", "Random Booster Shinobi Shadow Select: Shinobi Shadow 9-60LF", "Random Booster", "UX", ["Shinobi Shadow||9-60|LF"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-05", "Random Booster Shinobi Shadow Select: Shinobi Shadow 3-70GP", "Random Booster", "UX", ["Shinobi Shadow||3-70|GP"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-06", "Leon Crest 7-60GN", "Booster", "UX", ["Leon Crest||7-60|GN"]],
 ["UX-07", "Phoenix Rudder Deck Set", "Deck Set", "UX", ["Phoenix Rudder||9-70|G", "Sphinx Cowl||1-80|GF", "Wyvern Gale||2-60|S"]],
 ["UX-08", "Silver Wolf 3-80FB", "Starter", "UX", ["Silver Wolf||3-80|FB"]],
 ["UX-09", "Samurai Saber 2-70L", "Starter", "UX", ["Samurai Saber||2-70|L"]],
 ["UX-10", "Customize Set U", "Set", "UX", ["Knight Mail||3-85|BS", "Ptera Swing|||", "Hells Hammer|||", "Tyranno Beat|||", "||1-60|", "||7-70|", "|||B", "|||MN", "|||P", "|||RA", "|||R"]],
 ["UX-11", "Impact Drake 9-60LR", "Starter", "UX", ["Impact Drake||9-60|LR"]],
 ["UX-12", "Random Booster Vol. 5: Ghost Circle 0-80GB", "Random Booster", "UX", ["Ghost Circle||0-80|GB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-12", "Random Booster Vol. 5: Ghost Circle 4-60H", "Random Booster", "UX", ["Ghost Circle||4-60|H"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-12", "Random Booster Vol. 5: Shinobi Shadow 3-80F", "Random Booster", "UX", ["Shinobi Shadow||3-80|F"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-12", "Random Booster Vol. 5: Leon Claw 0-80E", "Random Booster", "UX", ["Leon Claw||0-80|E"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-12", "Random Booster Vol. 5: Phoenix Feather 2-60N", "Random Booster", "UX", ["Phoenix Feather||2-60|N"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-12", "Random Booster Vol. 5: Wyvern Gale 0-80C", "Random Booster", "UX", ["Wyvern Gale||0-80|C"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-13", "Golem Rock 1-60UN", "Booster", "UX", ["Golem Rock||1-60|UN"]],
 ["UX-14", "Scorpio Spear 0-70Z", "Starter", "UX", ["Scorpio Spear||0-70|Z"]],
 ["UX-15", "Shark Scale Deck Set", "Deck Set", "UX", ["Shark Scale||4-50|UF", "Tyranno Roar||1-70|L", "Hells Brave|J|3-60|GF"]],
 ["UX-16", "Random Booster Clock Mirage Select: Clock Mirage 9-65B", "Random Booster", "UX", ["Clock Mirage||9-65|B"], "Random booster: each box has one of these. Add the ones you pulled. Comes in 3 colours."],
 ["UX-17", "Meteor Dragoon 3-70J", "Starter", "UX", ["Meteor Dragoon||3-70|J"]],
 ["UX-18", "Random Booster Vol. 8: Mummy Curse 7-55W", "Random Booster", "UX", ["Mummy Curse||7-55|W"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["UX-18", "Random Booster Vol. 8: Mummy Curse 4-60C", "Random Booster", "UX", ["Mummy Curse||4-60|C"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-18", "Random Booster Vol. 8: Pegasus Brush M3-85W", "Random Booster", "UX", ["Pegasus Brush|M|3-85|W"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-18", "Random Booster Vol. 8: Sol Brave C9-70TP", "Random Booster", "UX", ["Sol Brave|C|9-70|TP"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-18", "Random Booster Vol. 8: Dran Dagger 7-55G", "Random Booster", "UX", ["Dran Dagger||7-55|G"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-18", "Random Booster Vol. 8: Weiss Tiger 4-80LR", "Random Booster", "UX", ["Weiss Tiger||4-80|LR"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["UX-19", "Bullet Griffon H", "Starter", "UX", ["Bullet Griffon|||H"]],
 ["UX-20", "Glory Valkyrie LF", "Starter", "UX", ["Glory Valkyrie|||LF"]],
 ["UX-21", "Hells Nether Deck Set", "Deck Set", "UX", ["Hells Nether|||Z", "Silver Wolf||9-70|R", "Wyvern Hover||8-80|B"]],
 ["UX-22", "Vanish Lucifer WW", "Starter", "UX", ["Vanish Lucifer|||WW"]],
 ["CX-01", "Dran Brave S6-60V", "Starter", "CX", ["Dran Brave|S|6-60|V"]],
 ["CX-02", "Wizard Arc R4-55LO", "Starter", "CX", ["Wizard Arc|R|4-55|LO"]],
 ["CX-03", "Perseus Dark B6-80W", "Booster", "CX", ["Perseus Dark|B|6-80|W"]],
 ["CX-04", "Battle Entry Set C", "Set", "CX", ["Dran Brave|S|6-60|V", "Perseus Dark|B|6-80|W"]],
 ["CX-05", "Random Booster Vol. 6: Hells Reaper T4-70K", "Random Booster", "CX", ["Hells Reaper|T|4-70|K"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["CX-05", "Random Booster Vol. 6: Rhino Reaper C4-55D", "Random Booster", "CX", ["Rhino Reaper|C|4-55|D"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["CX-05", "Random Booster Vol. 6: Hells Arc T3-85O", "Random Booster", "CX", ["Hells Arc|T|3-85|O"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-05", "Random Booster Vol. 6: Leon Crest 9-80K", "Random Booster", "CX", ["Leon Crest||9-80|K"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-05", "Random Booster Vol. 6: Phoenix Rudder 4-70LF", "Random Booster", "CX", ["Phoenix Rudder||4-70|LF"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-05", "Random Booster Vol. 6: Whale Wave 7-60K", "Random Booster", "CX", ["Whale Wave||7-60|K"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-06", "Random Booster Fox Brush Select: Fox Brush J9-70GR", "Random Booster", "CX", ["Fox Brush|J|9-70|GR"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["CX-06", "Random Booster Fox Brush Select: Fox Brush J0-80DB", "Random Booster", "CX", ["Fox Brush|J|0-80|DB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-06", "Random Booster Fox Brush Select: Fox Brush J2-60U", "Random Booster", "CX", ["Fox Brush|J|2-60|U"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-07", "Pegasus Blast ATr", "Starter", "CX", ["Pegasus Blast|A||Tr"]],
 ["CX-08", "Random Booster Vol. 7: Cerberus Flame W5-80WB", "Random Booster", "CX", ["Cerberus Flame|W|5-80|WB"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["CX-08", "Random Booster Vol. 7: Whale Flame M3-85HT", "Random Booster", "CX", ["Whale Flame|M|3-85|HT"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["CX-08", "Random Booster Vol. 7: Cerberus Dark W1-60F", "Random Booster", "CX", ["Cerberus Dark|W|1-60|F"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-08", "Random Booster Vol. 7: Dran Buster 5-80MN", "Random Booster", "CX", ["Dran Buster||5-80|MN"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-08", "Random Booster Vol. 7: Black Shell 7-70WB", "Random Booster", "CX", ["Black Shell||7-70|WB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-08", "Random Booster Vol. 7: Cobalt Dragoon 4-55WB", "Random Booster", "CX", ["Cobalt Dragoon||4-55|WB"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-09", "Sol Eclipse D5-70TK", "Starter", "CX", ["Sol Eclipse|D|5-70|TK"]],
 ["CX-10", "Wolf Hunt F0-60DB", "Booster", "CX", ["Wolf Hunt|F|0-60|DB"]],
 ["CX-11", "Emperor Might Deck Set", "Deck Set", "CX", ["Emperor Might|H||Op", "Golem Rock||M-85|HN", "Shark Gill||5-60|FB"]],
 ["CX-12", "Phoenix Flare Z9-80WW", "Booster", "CX", ["Phoenix Flare|Z|9-80|WW"]],
 ["CX-13", "Bahamut Blitz BK1-50I", "Starter", "CX", ["Bahamut Blitz|K|1-50|I|B"]],
 ["CX-14", "Knight Fortress GV8-70UN", "Starter", "CX", ["Knight Fortress|V|8-70|UN|G"]],
 ["CX-15", "Ragna Rage FE4-55Y", "Booster", "CX", ["Ragna Rage|E|4-55|Y|F"]],
 ["CX-16", "Start Dash Set C", "Set", "CX", ["Bahamut Blitz|K|1-50|I|B"]],
 ["CX-17", "Random Booster Vol. 10: Unicorn Delta PO3-60GU", "Random Booster", "CX", ["Unicorn Delta|O|3-60|GU|P"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["CX-17", "Random Booster Vol. 10: Unicorn Delta PO1-80GR", "Random Booster", "CX", ["Unicorn Delta|O|1-80|GR|P"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-17", "Random Booster Vol. 10: Samurai Saber 9-65LO", "Random Booster", "CX", ["Samurai Saber||9-65|LO"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-17", "Random Booster Vol. 10: Hells Hammer 3-85GU", "Random Booster", "CX", ["Hells Hammer||3-85|GU"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-17", "Random Booster Vol. 10: Tyranno Beat 3-60N", "Random Booster", "CX", ["Tyranno Beat||3-60|N"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-17", "Random Booster Vol. 10: Crimson Garuda 7-80GU", "Random Booster", "CX", ["Crimson Garuda||7-80|GU"], "Random booster: each box has one of these. Add the ones you pulled."],
 ["CX-18", "Random Booster Brachio Whip Select: Brachio Whip OW5-70Nr", "Random Booster", "CX", ["Brachio Whip|W|5-70|Nr|O"], "Random booster: each box has one of these. Add the ones you pulled. Comes in 3 colours."],
 ["CX-19", "Random Booster Croco Tread Select: Croco Tread TQ5-50GN", "Random Booster", "CX", ["Croco Tread|Q|5-50|GN|T"], "Random booster: each box has one of these. Add the ones you pulled. Comes in 3 colours."],
 ["CX-20", "Customize Set C", "Set", "CX", ["Phoenix Force|H|M-65|MT|W", "Hells Scythe|||", "Wizard Rod|||", "Shark Scale|||", "||1-70|", "||8-80|", "|||K", "|||LR", "|||HN", "|||LO", "|||UF"]],
 // ---- Limited, event and collab releases ----
 ["Limited", "Dran Sword 3-60F", "Limited", "Other", ["Dran Sword||3-60|F"]],
 ["Limited", "Hells Scythe 4-60T", "Limited", "Other", ["Hells Scythe||4-60|T"]],
 ["Limited", "Dranzer Spiral 3-80T", "Limited", "Other", ["Dranzer Spiral||3-80|T"]],
 ["Limited", "Cobalt Drake 4-60F (Metal Coat: Blue)", "Limited", "Other", ["Cobalt Drake||4-60|F"]],
 ["Limited", "Hells Scythe 4-60T (Metal Coat: Gold)", "Limited", "Other", ["Hells Scythe||4-60|T"]],
 ["Limited", "Dran Sword 3-60F (Metal Coat: Bronze)", "Limited", "Other", ["Dran Sword||3-60|F"]],
 ["Limited", "Dran Sword 3-60F (Metal Coat: Silver)", "Limited", "Other", ["Dran Sword||3-60|F"]],
 ["Limited", "Dran Sword 3-60F (Metal Coat: Gold)", "Limited", "Other", ["Dran Sword||3-60|F"]],
 ["Limited", "Phoenix Wing 9-60GF", "Limited", "Other", ["Phoenix Wing||9-60|GF"]],
 ["Limited", "Hells Scythe 3-80F (SP X Bey)", "Limited", "Other", ["Hells Scythe||3-80|F"]],
 ["Limited", "Dran Sword 3-60F (Sushiro Ver.)", "Limited", "Other", ["Dran Sword||3-60|F"]],
 ["Limited", "Leon Claw 5-60P (Metal Coat: Gold)", "Limited", "Other", ["Leon Claw||5-60|P"]],
 ["Limited", "Shark Edge 5-60GF (Metal Coat: Blue)", "Limited", "Other", ["Shark Edge||5-60|GF"]],
 ["Limited", "Driger Slash 4-80P", "Limited", "Other", ["Driger Slash||4-80|P"]],
 ["Limited", "Hells Chain 5-60HT (Metal Coat: Black)", "Limited", "Other", ["Hells Chain||5-60|HT"]],
 ["Limited", "Dran Buster 1-60A (Metal Coat: Red)", "Limited", "Other", ["Dran Buster||1-60|A"]],
 ["Limited", "Aero Pegasus 3-70A", "Limited", "Other", ["Aero Pegasus||3-70|A"]],
 ["Limited", "Dran Dagger 2-80GP (Metal Coat: Black Giants)", "Limited", "Other", ["Dran Dagger||2-80|GP"]],
 ["Limited", "Dranzer Spiral 3-80T (Black Version)", "Limited", "Other", ["Dranzer Spiral||3-80|T"]],
 ["Limited", "Cobalt Dragoon 2-60C (Metal Coat: Black)", "Limited", "Other", ["Cobalt Dragoon||2-60|C"]],
 ["Limited", "Random Booster Lightning L-Drago 1-60F: Lightning L-Drago 1-60F (Upper Type)", "Random Booster", "Other", ["Lightning L-Drago (Upper)||1-60|F"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["Limited", "Random Booster Lightning L-Drago 1-60F: Lightning L-Drago 1-60F (Rapid-Hit Type)", "Random Booster", "Other", ["Lightning L-Drago (Rapid)||1-60|F"], "Random booster: each box has one of these. Add the ones you pulled. Prize (rarer) pull."],
 ["Limited", "Dran Deck Starter", "Limited", "Other", ["Dran Sword||4-80|DB", "Dran Dagger||9-60|LF", "Dran Buster||3-70|N"]],
 ["Limited", "Shinobi Knife 4-60LF (Metal Coat: Blue)", "Limited", "Other", ["Shinobi Knife||4-60|LF"]],
 ["Limited", "Phoenix Wing 9-80DB (Bladers Select Bey)", "Limited", "Other", ["Phoenix Wing||9-80|DB"]],
 ["Limited", "Cobalt Drake 4-60F (Clear Ver.)", "Limited", "Other", ["Cobalt Drake||4-60|F"]],
 ["Limited", "Dran Buster 1-60A (Color Choice Booster)", "Limited", "Other", ["Dran Buster||1-60|A"]],
 ["Limited", "Draciel Shield 7-60D", "Limited", "Other", ["Draciel Shield||7-60|D"]],
 ["Limited", "Dran Buster 1-60A (Metal Coat: Blue FC Barcelona Version)", "Limited", "Other", ["Dran Buster||1-60|A"]],
 ["Limited", "Bey Kick Off Set (FC Barcelona Version)", "Limited", "Other", ["Hells Hammer||3-70|H"]],
 ["Limited", "Croco Crunch 2-60Q", "Limited", "Other", ["Croc Crunch||2-60|Q"]],
 ["Limited", "Phoenix Wing 9-60GF (Metal Coat: Black Tatsuya Kitani Version)", "Limited", "Other", ["Phoenix Wing||9-60|GF"]],
 ["Limited", "Beyblade 25th Anniversary Set", "Limited", "Other", ["Dragoon Storm||4-60|RA", "Storm Pegasis||3-70|RA", "Victory Valkyrie||2-60|RA", "Dran Sword||3-60|F"]],
 ["Limited", "Mammoth Tusk 2-80E (Metal Coat: Black)", "Limited", "Other", ["Mammoth Tusk||2-80|E"]],
 ["Limited", "Xeno Xcalibur 3-60GF", "Limited", "Other", ["Xeno Xcalibur||3-60|GF"]],
 ["Limited", "Iron Man and Thanos Multipack Set", "Limited", "Other", ["Iron Man||4-80|B", "Thanos||4-60|P"]],
 ["Limited", "Spider-Man and Venom Multipack Set", "Limited", "Other", ["Spider-Man||3-60|F", "Venom||3-80|N"]],
 ["Limited", "Luke Skywalker and Darth Vader Multipack Set", "Limited", "Other", ["Luke Skywalker||4-80|B", "Darth Vader||4-60|P"]],
 ["Limited", "The Mandalorian and Moff Gideon Multipack Set", "Limited", "Other", ["The Mandalorian||3-60|F", "Moff Gideon||3-80|N"]],
 ["Limited", "Optimus Primal and Starscream Multipack Set", "Limited", "Other", ["Optimus Primal||3-60|F", "Starscream||3-80|N"]],
 ["Limited", "Optimus Prime and Megatron Multipack Set", "Limited", "Other", ["Optimus Prime||4-60|P", "Megatron||4-80|B"]],
 ["Limited", "Samurai Steel 5-70GF", "Limited", "Other", ["Samurai Steel||5-70|GF"]],
 ["Limited", "Valkyrie Volt S4-70V (Metal Coat: Gold)", "Limited", "Other", ["Valkyrie Volt|S|4-70|V"]],
 ["Limited", "Knight Mail 3-85BS (Metal Coat: Navy)", "Limited", "Other", ["Knight Mail||3-85|BS"]],
 ["Limited", "Rock Leone 6-80GN", "Limited", "Other", ["Rock Leone||6-80|GN"]],
 ["Limited", "Spinosaurus and Quetzalcoatlus Multipack Set", "Limited", "Other", ["Spinosaurus||3-85|A", "Quetzalcoatlus||4-55|D"]],
 ["Limited", "T. Rex and Mosasaurus Multipack Set", "Limited", "Other", ["T-Rex||1-80|GB", "Mosasaurus||9-60|U"]],
 ["Limited", "Pegasus Blast ATr (Metal Coat: Red)", "Limited", "Other", ["Pegasus Blast|A||Tr"]],
 ["Limited", "Wizard Arc R4-55LO (Metal Coat: Black)", "Limited", "Other", ["Wizard Arc|R|4-55|LO"]],
 ["Limited", "Wyvern Hover 2-80GN", "Limited", "Other", ["Wyvern Hover||2-80|GN"]],
 ["Limited", "Wyvern Hover 2-80GN (Metal Coat: Violet)", "Limited", "Other", ["Wyvern Hover||2-80|GN"]],
 ["Limited", "Leon Fang T4-60A (Red Ver.)", "Limited", "Other", ["Leon Fang|T|4-60|A"]],
 ["Limited", "Dragoon Storm 4-60RA", "Limited", "Other", ["Dragoon Storm||4-60|RA"]],
 ["Limited", "Orochi Cluster 6-60LF", "Limited", "Other", ["Orochi Cluster||6-60|LF"]],
 ["Limited", "Samurai Saber 2-70L (Metal Coat: Orange)", "Limited", "Other", ["Samurai Saber||2-70|L"]],
 ["Limited", "Shark Edge 2-60GP (Metal Coat: Black Fishing Spirits Wonder Version)", "Limited", "Other", ["Shark Edge||2-60|GP"]],
 ["Limited", "Aero Pegasus 3-70A (Red Ver.)", "Limited", "Other", ["Aero Pegasus||3-70|A"]],
 ["Limited", "Whale Wave 1-80GF (Metal Coat: Blue Fishing Spirits Wonder Version)", "Limited", "Other", ["Whale Wave||1-80|GF"]],
 ["Limited", "Dran Sword 1-60V (Metal Coat: Black J.League Ver.)", "Limited", "Other", ["Dran Sword||1-60|V"]],
 ["Limited", "Cobalt Dragoon 9-60F (Metal Coat: White J.League Ver.)", "Limited", "Other", ["Cobalt Dragoon||9-60|F"]],
 ["Limited", "Storm Spriggan 2-70M", "Limited", "Other", ["Storm Spriggan||2-70|M"]],
 ["Limited", "Scorpio Spear 0-70Z (Metal Coat: Magenta)", "Limited", "Other", ["Scorpio Spear||0-70|Z"]],
 ["Limited", "Dran Brave S6-60V (Metal Coat: Black)", "Limited", "Other", ["Dran Brave|S|6-60|V"]],
 ["Limited", "Dran Arc S2-70K (Metal Coat: Blue)", "Limited", "Other", ["Dran Arc|S|2-70|K"]],
 ["Limited", "Samurai Saber 5-60K (Metal Coat: Samurai Blue Japan National Football Team Ver.)", "Limited", "Other", ["Samurai Saber||5-60|K"]],
 ["Limited", "Bucks Antlers B2-60D (Metal Coat: Orange)", "Limited", "Other", ["Bucks Antlers|B|2-60|D"]],
 ["Limited", "Hornet Fort R7-60T (Metal Coat: Yellow)", "Limited", "Other", ["Hornet Fort|R|7-60|T"]],
 ["Limited", "Kraken Wriggle S3-70O (Metal Coat: Blue)", "Limited", "Other", ["Kraken Wriggle|S|3-70|O"]],
 ["Limited", "Drake Brave G4-70I (Metal Coat: Blue)", "Limited", "Other", ["Drake Brave|G|4-70|I"]],
 ["Limited", "Storm Pegasis 3-70RA", "Limited", "Other", ["Storm Pegasis||3-70|RA"]],
 ["Limited", "Dran Sword 3-60F (Version 2.0)", "Limited", "Other", ["Dran Sword||3-60|F"]],
 ["Limited", "Glory Valkyrie LF (Metal Coat: Blue)", "Limited", "Other", ["Glory Valkyrie|||LF"]],
 ["Limited", "Evangelion Deck Set", "Limited", "Other", ["Eva Arc|B|0-70|E", "Eva Brave|A|1-70|V", "Eva Brush|T|2-70|A"]],
 ["Limited", "Tiga Rage FT3-60T", "Limited", "Other", ["Tiga Rage|T|3-60|T|F"]],
 ["Limited", "Cyclops Eye 7-55FB (Metal Coat: Green)", "Limited", "Other", ["Cyclops Eye||7-55|FB"]],
 ["Limited", "Meteor Dragoon 3-70J (Metal Coat: Orange)", "Limited", "Other", ["Meteor Dragoon||3-70|J"]],
 ["Limited", "Bahamut Blitz BK1-50I (Metal Coat: Black)", "Limited", "Other", ["Bahamut Blitz|K|1-50|I|B"]],
 // ---- Hasbro (AU/US/UK shelves) ----
 ["Hasbro", "Sword Dran 3-60F", "Single", "Hasbro", ["Dran Sword||3-60|F"]],
 ["Hasbro", "Helm Knight 3-80N", "Single", "Hasbro", ["Knight Shield||3-80|N"]],
 ["Hasbro", "Arrow Wizard 4-80B", "Single", "Hasbro", ["Wizard Arrow||4-80|B"]],
 ["Hasbro", "Scythe Incendio 4-60T", "Single", "Hasbro", ["Hells Scythe||4-60|T"]],
 ["Hasbro", "Lance Knight 4-80HN", "Single", "Hasbro", ["Knight Lance||4-80|HN"]],
 ["Hasbro", "Claw Leon 5-60P", "Single", "Hasbro", ["Leon Claw||5-60|P"]],
 ["Hasbro", "Buster Dran 1-60A", "Single", "Hasbro", ["Dran Buster||1-60|A"]],
 ["Hasbro", "Wand Wizard 5-70DB", "Single", "Hasbro", ["Wizard Rod||5-70|DB"]],
 ["Hasbro", "Wand Wizard 1-60R", "Single", "Hasbro", ["Wizard Rod||1-60|R"]],
 ["Hasbro", "Shadow Shinobi 1-80MN", "Single", "Hasbro", ["Shinobi Shadow||1-80|MN"]],
 ["Hasbro", "Scarlet Garuda 4-70TP", "Single", "Hasbro", ["Crimson Garuda||4-70|TP"]],
 ["Hasbro", "Sterling Wolf 3-80FB", "Single", "Hasbro", ["Silver Wolf||3-80|FB"]],
 ["Hasbro", "Shelter Drake 7-80GP", "Single", "Hasbro", ["Shelter Drake||7-80|GP"]],
 ["Hasbro", "Rock Golem 1-60UN", "Single", "Hasbro", ["Golem Rock||1-60|UN"]],
 ["Hasbro", "Buster Dran 5-70DB", "Single", "Hasbro", ["Dran Buster||5-70|DB"]],
 ["Hasbro", "Hammer Incendio 3-70H", "Single", "Hasbro", ["Hells Hammer||3-70|H"]],
 ["Hasbro", "Stun Medusa 9-60GB", "Single", "Hasbro", ["Stun Medusa||9-60|GB"]],
 ["Hasbro", "Rudder Phoenix 4-70LF", "Single", "Hasbro", ["Phoenix Rudder||4-70|LF"]],
 ["Hasbro", "Feather Phoenix 2-60N", "Single", "Hasbro", ["Phoenix Feather||2-60|N"]],
 ["Hasbro", "Courage Dran S 6-60V", "Single", "Hasbro", ["Dran Brave|S|6-60|V"]],
 ["Hasbro", "Reaper Incendio T 4-70K", "Single", "Hasbro", ["Hells Reaper|T|4-70|K"]],
 ["Hasbro", "Arc Wizard R 4-55LO", "Single", "Hasbro", ["Wizard Arc|R|4-55|LO"]],
 ["Hasbro", "Dark Perseus B 6-80W", "Single", "Hasbro", ["Perseus Dark|B|6-80|W"]],
 ["Hasbro", "Brush Fox J 9-70GR", "Single", "Hasbro", ["Fox Brush|J|9-70|GR"]],
 ["Hasbro", "Fort Hornet R 7-60T", "Single", "Hasbro", ["Hornet Fort|R|7-60|T"]],
 ["Hasbro", "Wriggle Kraken S 3-85O", "Single", "Hasbro", ["Kraken Wriggle|S|3-85|O"]],
 ["Hasbro", "Antler Stag B 2-60HN", "Single", "Hasbro", ["Antler Stag|B|2-60|HN"]],
 ["Hasbro", "Reaper Rhino C 4-55D", "Single", "Hasbro", ["Rhino Reaper|C|4-55|D"]],
 ["Hasbro", "Flame Cerberus W 5-80WB", "Single", "Hasbro", ["Cerberus Flame|W|5-80|WB"]],
 ["Hasbro", "Fang Leon T 4-60U", "Single", "Hasbro", ["Leon Fang|T|4-60|U"]],
 ["Hasbro", "Strike Dran 4-50FF", "Single", "Hasbro", ["Dran Strike||4-50|FF"]],
 ["Hasbro", "Suppress Superion 0-70LP", "Single", "Hasbro", ["Siegsuperion||0-70|LP"]],
 ["Hasbro", "Hurricane Enlil IS 7-55T", "Single", "Hasbro", ["Hurricane Enlil|S|7-55|T|I"]],
 ["Hasbro", "Delta Unicorn PO 3-60GU", "Single", "Hasbro", ["Unicorn Delta|O|3-60|GU|P"]],
 ["Hasbro", "Valor Bison FB", "Single", "Hasbro", ["Bison Burrow|||FB"]],
 ["Hasbro", "Rocket Griffon H", "Single", "Hasbro", ["Bullet Griffon|||H"]],
 ["Hasbro", "Rage Ragna FE 4-55Y", "Single", "Hasbro", ["Ragna Rage|E|4-55|Y|F"]],
 ["Hasbro", "Armor Knight GV 8-70UN", "Single", "Hasbro", ["Knight Fortress|V|8-70|UN|G"]],
 ["Hasbro", "Nether Incendio Z", "Single", "Hasbro", ["Hells Nether|||Z"]],
 ["Hasbro", "Tread Croc TQ 5-50GN", "Single", "Hasbro", ["Croco Tread|Q|5-50|GN|T"]],
 ["Hasbro", "Whip Brachio OW 5-70Nr", "Single", "Hasbro", ["Brachio Whip|W|5-70|Nr|O"]],
 ["Hasbro", "Shatter Horus 9-65GB", "Single", "Hasbro", ["Horus Shatter||9-65|GB"]],
 ["Hasbro", "Glory Valkerion LF", "Single", "Hasbro", ["Glory Valkyrie|||LF"]],
 ["Hasbro", "Glare Cyclops 7-55FB", "Single", "Hasbro", ["Cyclops Eye||7-55|FB"]],
 ["Hasbro", "Seize Jaguar HN", "Single", "Hasbro", ["Seize Jaguar|||HN"]],
 ["Hasbro", "Ring Aether 0-80DS", "Single", "Hasbro", ["Heaven's Ring||0-80|DS"]],
 ["Hasbro", "Blitz Bahamut BK 1-50I", "Single", "Hasbro", ["Bahamut Blitz|K|1-50|I|B"]],
 ["Hasbro", "Shatter Horus 3-85MO", "Single", "Hasbro", ["Horus Shatter||3-85|MO"]],
 ["Hasbro", "Vanish Lucius WW", "Single", "Hasbro", ["Vanish Lucifer|||WW"]],
 ["Hasbro", "Tread Hedgehog NJ 4-55LF", "Single", "Hasbro", ["Tread Hedgehog|J|4-55|LF|N"]],
 ["Hasbro", "Steel Samurai 4-80T", "Single", "Hasbro", ["Samurai Steel||4-80|T"]],
 ["Hasbro", "Horn Rhino 3-80S", "Single", "Hasbro", ["Rhino Horn||3-80|S"]],
 ["Hasbro", "Keel Shark 3-60LF", "Single", "Hasbro", ["Shark Edge||3-60|LF"]],
 ["Hasbro", "Talon Ptera 3-80B", "Single", "Hasbro", ["Talon Ptera||3-80|B"]],
 ["Hasbro", "Sting Unicorn 5-60GP", "Single", "Hasbro", ["Unicorn Sting||5-60|GP"]],
 ["Hasbro", "Roar Tyranno 9-60GF", "Single", "Hasbro", ["Tyranno Roar||9-60|GF"]],
 ["Hasbro", "Scythe Incendio 3-80B", "Single", "Hasbro", ["Hells Scythe||3-80|B"]],
 ["Hasbro", "Savage Bear 3-60S", "Single", "Hasbro", ["Bear Scratch||3-60|S"]],
 ["Hasbro", "Cowl Sphinx 9-80GN", "Single", "Hasbro", ["Sphinx Cowl||9-80|GN"]],
 ["Hasbro", "Arrow Wizard 4-80GB", "Single", "Hasbro", ["Wizard Arrow||4-80|GB"]],
 ["Hasbro", "Obsidian Shell 4-60D", "Single", "Hasbro", ["Black Shell||4-60|D"]],
 ["Hasbro", "Keel Shark 1-60Q", "Single", "Hasbro", ["Shark Edge||1-60|Q"]],
 ["Hasbro", "Tide Whale 5-80E", "Single", "Hasbro", ["Whale Wave||5-80|E"]],
 ["Hasbro", "Dagger Dran 4-70Q", "Single", "Hasbro", ["Dran Dagger||4-70|Q"]],
 ["Hasbro", "Lance Knight 3-60LF", "Single", "Hasbro", ["Knight Lance||3-60|LF"]],
 ["Hasbro", "Yell Kong 3-60GB", "Single", "Hasbro", ["Yell Kong||3-60|GB"]],
 ["Hasbro", "Arrow Wizard 4-80O", "Single", "Hasbro", ["Wizard Arrow||4-80|O"]],
 ["Hasbro", "Soar Phoenix 5-80H", "Single", "Hasbro", ["Phoenix Wing||5-80|H"]],
 ["Hasbro", "Scale Shark 4-50UF", "Single", "Hasbro", ["Shark Scale||4-50|UF"]],
 ["Hasbro", "Shelter Drake 5-70O", "Single", "Hasbro", ["Shelter Drake||5-70|O"]],
 ["Hasbro", "Gust Bat 3-85GP", "Single", "Hasbro", ["Gust Bat||3-85|GP"]],
 ["Hasbro", "Curse Mummy 7-55W", "Single", "Hasbro", ["Mummy Curse||7-55|W"]],
 ["Hasbro", "Savage Bear 5-60F", "Single", "Hasbro", ["Bear Scratch||5-60|F"]],
 ["Hasbro", "Cobalt Drake 4-60F", "Single", "Hasbro", ["Cobalt Drake||4-60|F"]],
 ["Hasbro", "Mirage Clock 9-65B", "Single", "Hasbro", ["Clock Mirage||9-65|B"]],
 ["Hasbro", "Ridge Triceratops 9-80GN", "Single", "Hasbro", ["Ridge Triceratops||9-80|GN"]],
 ["Dual", "Knife Shinobi 4-80HN & Keel Shark 3-80F", "Dual Pack", "Hasbro", ["Shinobi Knife||4-80|HN", "Shark Edge||3-80|F"]],
 ["Dual", "Chain Incendio 5-60HT & Arrow Wizard 4-60N", "Dual Pack", "Hasbro", ["Hells Chain||5-60|HT", "Wizard Arrow||4-60|N"]],
 ["Dual", "Tail Viper 5-80O & Sword Dran 3-60F", "Dual Pack", "Hasbro", ["Viper Tail||5-80|O", "Dran Sword||3-60|F"]],
 ["Dual", "Yell Kong 3-60GB & Helm Knight 5-80T", "Dual Pack", "Hasbro", ["Yell Kong||3-60|GB", "Knight Shield||5-80|T"]],
 ["Dual", "Bite Croc 3-60LF & Sting Unicorn 4-60P", "Dual Pack", "Hasbro", ["Croc Crunch||3-60|LF", "Unicorn Sting||4-60|P"]],
 ["Dual", "Gale Wyvern 5-80GB & Tail Viper 3-80HN", "Dual Pack", "Hasbro", ["Wyvern Gale||5-80|GB", "Viper Tail||3-80|HN"]],
 ["Dual", "Beat Tyranno 4-70Q & Knife Shinobi 4-80HN", "Dual Pack", "Hasbro", ["Tyranno Beat||4-70|Q", "Shinobi Knife||4-80|HN"]],
 ["Dual", "Gale Wyvern 3-60T & Sword Dran 3-80B", "Dual Pack", "Hasbro", ["Wyvern Gale||3-60|T", "Dran Sword||3-80|B"]],
 ["Dual", "Cowl Sphinx 1-80GF & Crest Leon 7-60GN", "Dual Pack", "Hasbro", ["Sphinx Cowl||1-80|GF", "Leon Crest||7-60|GN"]],
 ["Dual", "Pearl Tiger 3-60U & Gill Shark 4-70O", "Dual Pack", "Hasbro", ["Weiss Tiger||3-60|U", "Shark Gill||4-70|O"]],
 ["Dual", "Circle Ghost 0-80GB & Chain Incendio 5-60HT", "Dual Pack", "Hasbro", ["Ghost Circle||0-80|GB", "Hells Chain||5-60|HT"]],
 ["Dual", "Tackle Goat 2-70N & Sword Dran 3-60F", "Dual Pack", "Hasbro", ["Goat Tackle||2-70|N", "Dran Sword||3-60|F"]],
 ["Dual", "Calibur Samurai 6-70M & Obsidian Shell 3-85S", "Dual Pack", "Hasbro", ["Samurai Calibur||6-70|M", "Black Shell||3-85|S"]],
 ["Dual", "Circle Ghost 4-60LR & Hack Viking 4-55O", "Dual Pack", "Hasbro", ["Ghost Circle||4-60|LR", "Hack Viking||4-55|O"]],
 ["Dual", "Spear Scorpio 0-70Z & Tail Viper 3-85LO", "Dual Pack", "Hasbro", ["Scorpio Spear||0-70|Z", "Viper Tail||3-85|LO"]],
 ["Dual", "Clamp Crab 9-65S & Crest Leon 4-55A", "Dual Pack", "Hasbro", ["Clamp Crab||9-65|S", "Leon Crest||4-55|A"]],
 ["Dual", "Coil Orochi 6-60LF & Pearl Tiger 3-85WB", "Dual Pack", "Hasbro", ["Orochi Cluster||6-60|LF", "Weiss Tiger||3-85|WB"]],
 ["Dual", "Brace Triceratops M-85BS & Dagger Dran 7-55K", "Dual Pack", "Hasbro", ["Tricera Press||M-85|BS", "Dran Dagger||7-55|K"]],
 ["Hasbro", "Beyblade 25th Anniversary Set", "Set", "Hasbro", ["Dragoon Storm||4-60|RA", "Storm Pegasis||3-70|RA", "Victory Valkyrie||2-60|RA", "Dran Sword||3-60|F"]],
 ["Hasbro", "X-treme Battlers Pack", "Set", "Hasbro", ["Emperor Might|H||Op", "Golem Rock||M-85|HN", "Shark Gill||5-60|FB"]],
 ["Hasbro", "Rival Rumble Pack", "Set", "Hasbro", ["Weiss Tiger||3-60|U", "Shark Gill||4-70|O", "Leon Crest||7-60|GN", "Silver Wolf||3-80|FB", "Hornet Fort|R|7-60|T", "Kraken Wriggle|S|3-85|O"]],
 ["Hasbro", "X-treme Expansion Pack", "Set", "Hasbro", ["Knight Mail||3-85|BS", "Hells Hammer|||", "Ghost Circle|||", "||4-55|", "||7-70|", "||9-65|", "|||B", "|||MN", "|||P", "|||RA"]],
 ["Hasbro", "Yggdrasil Team Pack", "Set", "Hasbro", ["Phoenix Rudder||9-70|G", "Unicorn Sting||5-60|GP", "Sphinx Cowl||9-80|GN"]],
 ["Hasbro", "NFL CX Top Pack", "Set", "Hasbro", ["AFC|S|6-70|H", "NFC|R|9-60|LO"]],
 ["Hasbro", "Lightning Hunters Multipack", "Multipack", "Hasbro", ["Wolf Hunt|F|0-60|DB", "Shelter Drake||7-80|GP", "Weiss Tiger||3-60|U"]],
 ["Hasbro", "The Mandalorian and Moff Gideon Multipack Set", "Multipack", "Hasbro", ["The Mandalorian||3-60|F", "Moff Gideon||3-80|N"]],
 ["Hasbro", "Iron Man and Thanos Multipack Set", "Multipack", "Hasbro", ["Iron Man||4-80|B", "Thanos||4-60|P"]],
 ["Hasbro", "Spider-Man and Venom Multipack Set", "Multipack", "Hasbro", ["Spider-Man||3-60|F", "Venom||3-80|N"]],
 ["Hasbro", "Luke Skywalker and Darth Vader Multipack Set", "Multipack", "Hasbro", ["Luke Skywalker||4-80|B", "Darth Vader||4-60|P"]],
 ["Hasbro", "Optimus Primal and Starscream Multipack Set", "Multipack", "Hasbro", ["Optimus Primal||3-60|F", "Starscream||3-80|N"]],
 ["Hasbro", "Optimus Prime and Megatron Multipack Set", "Multipack", "Hasbro", ["Optimus Prime||4-60|P", "Megatron||4-80|B"]],
 ["Hasbro", "Captain America and Red Hulk Multipack Set", "Multipack", "Hasbro", ["Captain America||4-70|GB", "Red Hulk||1-80|R"]],
 ["Hasbro", "Miles Morales and Green Goblin Multipack Set", "Multipack", "Hasbro", ["Miles Morales||1-60|GN", "Green Goblin||9-80|HT"]],
 ["Hasbro", "Bumblebee and Shockwave Multipack Set", "Multipack", "Hasbro", ["Bumblebee||3-60|GP", "Shockwave||5-80|O"]],
 ["Hasbro", "Obi-Wan Kenobi and General Grievous Multipack Set", "Multipack", "Hasbro", ["Obi-Wan Kenobi||4-60|P", "General Grievous||3-80|HN"]],
 ["Hasbro", "Chewbacca and Stormtrooper Multipack Set", "Multipack", "Hasbro", ["Chewbacca||4-80|LF", "Stormtrooper||5-70|B"]],
 ["Hasbro", "T. Rex and Mosasaurus Multipack Set", "Multipack", "Hasbro", ["T-Rex||1-80|GB", "Mosasaurus||9-60|U"]],
 ["Hasbro", "Spinosaurus and Quetzalcoatlus Multipack Set", "Multipack", "Hasbro", ["Spinosaurus||3-85|A", "Quetzalcoatlus||4-55|D"]],
 ["Hasbro", "Grogu and Snowtrooper Multipack Set", "Multipack", "Hasbro", ["Grogu||3-85|E", "Snowtrooper||7-60|O"]],
 ["Hasbro", "Mister Fantastic and Doctor Doom Multipack Set", "Multipack", "Hasbro", ["Mister Fantastic||9-65|A", "Doctor Doom||0-80|LO"]],
 ["Hasbro", "Spider-Man and Hulk Multipack Set", "Multipack", "Hasbro", ["Spider-Man||6-60|R", "Hulk||3-85|N"]],
 ["Hasbro", "Optimus Prime and Bumblebee Multipack Set", "Multipack", "Hasbro", ["Optimus Prime||7-70|L", "Bumblebee||1-60|W"]],
 ["Hasbro", "Dranzer Spiral 3-80T (Red)", "Single", "Hasbro", ["Dranzer Spiral||3-80|T"]],
 ["Hasbro", "Dranzer Spiral 3-80T (Green)", "Single", "Hasbro", ["Dranzer Spiral||3-80|T"]],
 ["Hasbro", "Dranzer Spiral 3-80T", "Single", "Hasbro", ["Dranzer Spiral||3-80|T"]],
 ["Hasbro", "Driger Slash 4-80P", "Single", "Hasbro", ["Driger Slash||4-80|P"]],
 ["Hasbro", "Draciel Shield 7-60D", "Single", "Hasbro", ["Draciel Shield||7-60|D"]],
 ["Hasbro", "Storm Pegasus 3-70RA", "Single", "Hasbro", ["Storm Pegasis||3-70|RA"]],
 ["Hasbro", "Xtreme Battle Set", "Battle Set", "Hasbro", ["Dran Dagger||4-60|R", "Mammoth Tusk||3-60|T"]],
 ["Hasbro", "Drop Attack Battle Set", "Battle Set", "Hasbro", ["Wyvern Hover||3-85|N", "Impact Drake||9-60|LR"]],
 ["Hasbro", "Sneak Attack Battle Set", "Battle Set", "Hasbro", ["Cutter Shinobi|||LF", "Rampart Aegis|||GB"]],
 ["Hasbro", "Infinity Rail Battle Set", "Battle Set", "Hasbro", ["Cutter Shinobi|||GF", "Rampart Aegis|||B"]],
 ["Hasbro", "Soar Phoenix Deluxe String Launcher Set", "Set", "Hasbro", ["Phoenix Wing||9-60|GF"]],
 ["Hasbro", "Cobalt Dragoon Deluxe Left-Spin String Launcher Set", "Set", "Hasbro", ["Cobalt Dragoon||2-60|C"]],
 ["Hasbro", "Victory Grip Launcher Set", "Set", "Hasbro", ["Samurai Saber||2-70|L"]],
 ["Hasbro", "Clip & Rip Launcher Set", "Set", "Hasbro", ["Pegasus Blast|A||Tr"]],
 ["Hasbro", "Deluxe String Launcher 2-Pack", "Set", "Hasbro", ["Cobalt Dragoon||2-60|C", "Phoenix Wing||9-60|GF"]],
 ["Hasbro", "Bite Croc Deluxe String Launcher & Custom Grip Set", "Set", "Hasbro", ["Croc Crunch||2-60|Q"]],
 ["Hasbro", "Meteoroid Dragoon Deluxe Left-Spin String Launcher Set", "Set", "Hasbro", ["Meteor Dragoon||3-70|J"]],
 ["Event", "Phoenix Feather 3-60F", "Event", "Other", ["Phoenix Feather||3-60|F"]],
];
// Sets renamed when the catalogue was rebuilt: old key → new key, so owned counts carry over
const SET_ALIAS = {"BX-14~random-booster-vol-1": "BX-14~random-booster-vol-1-shark-edge-3-60lf", "BX-16~random-booster-viper-tail-select": "BX-16~random-booster-viper-tail-select-viper-tail-5-80o", "BX-22~dran-sword-entry-package": "BX-22~dran-sword-3-60f-entry-package", "BX-24~random-booster-vol-2": "BX-24~random-booster-vol-2-wyvern-gale-5-80gb", "BX-27~random-booster-sphinx-cowl-select": "BX-27~random-booster-sphinx-cowl-select-sphinx-cowl-9-80gn", "BX-31~random-booster-vol-3": "BX-31~random-booster-vol-3-tyranno-beat-4-70q", "BX-35~random-booster-vol-4": "BX-35~random-booster-vol-4-black-shell-4-60d", "BX-36~random-booster-whale-wave-select": "BX-36~random-booster-whale-wave-select-whale-wave-5-80e", "BX-39~random-booster-shelter-drake-select": "BX-39~random-booster-shelter-drake-select-shelter-drake-7-80gp", "UX-05~random-booster-shinobi-shadow-select": "UX-05~random-booster-shinobi-shadow-select-shinobi-shadow-1-80mn", "UX-12~random-booster-vol-5": "UX-12~random-booster-vol-5-ghost-circle-0-80gb", "UX-16~random-booster-clock-mirage-select": "UX-16~random-booster-clock-mirage-select-clock-mirage-9-65b", "UX-18~random-booster-vol-8": "UX-18~random-booster-vol-8-mummy-curse-7-55w", "UX-19~bullet-griffon": "UX-19~bullet-griffon-h", "UX-20~glory-valkyrie": "UX-20~glory-valkyrie-lf", "CX-05~random-booster-vol-6": "CX-05~random-booster-vol-6-hells-reaper-t4-70k", "CX-06~random-booster-fox-brush-select": "CX-06~random-booster-fox-brush-select-fox-brush-j9-70gr", "CX-08~random-booster-vol-7": "CX-08~random-booster-vol-7-cerberus-flame-w5-80wb", "CX-13~bahamut-bliz-bk1-50i": "CX-13~bahamut-blitz-bk1-50i", "CX-17~random-booster-vol-10": "CX-17~random-booster-vol-10-unicorn-delta-po3-60gu", "CX-18~brachio-whip-ow5-70nr": "CX-18~random-booster-brachio-whip-select-brachio-whip-ow5-70nr", "BXG-01~dranzer-spiral-3-80t": "Limited~dranzer-spiral-3-80t", "Event~cobalt-drake-4-60f": "Limited~cobalt-drake-4-60f-metal-coat-blue", "Event~croc-crunch-2-60q": "Limited~croco-crunch-2-60q", "Event~mammoth-tusk-2-80e": "Limited~mammoth-tusk-2-80e-metal-coat-black", "Event~samurai-steel-5-70gf": "Limited~samurai-steel-5-70gf", "Event~shark-edge-5-60gf-metal-coat": "Limited~shark-edge-5-60gf-metal-coat-blue", "Event~leon-claw-5-60p-metal-coat": "Limited~leon-claw-5-60p-metal-coat-gold", "Event~hells-scythe-3-80f": "Limited~hells-scythe-3-80f-sp-x-bey", "Event~wyvern-hover-2-80gn": "Limited~wyvern-hover-2-80gn", "Event~orochi-cluster-6-60lf": "Limited~orochi-cluster-6-60lf", "Dual~gill-shark-4-70o-pearl-tiger-3-60u": "Dual~pearl-tiger-3-60u-gill-shark-4-70o", "Dual~hack-viking-4-55o-circle-ghost-4-60lr": "Dual~circle-ghost-4-60lr-hack-viking-4-55o", "Dual~pearl-tiger-3-85wb-coil-orochi-6-60lf": "Dual~coil-orochi-6-60lf-pearl-tiger-3-85wb", "Dual~tail-viper-3-85lo-spear-scorpio-0-70z": "Dual~spear-scorpio-0-70z-tail-viper-3-85lo", "Hasbro~soar-phoenix-9-60gf": "Hasbro~soar-phoenix-deluxe-string-launcher-set", "Hasbro~bite-croc-2-60q-deluxe-launcher-set": "Hasbro~bite-croc-deluxe-string-launcher-custom-grip-set", "Hasbro~cobalt-drake-4-60f-clear": "Hasbro~cobalt-drake-4-60f", "Hasbro~saber-samurai-2-70l": "Hasbro~victory-grip-launcher-set", "Hasbro~meteoroid-dragoon-3-70j": "Hasbro~meteoroid-dragoon-deluxe-left-spin-string-launcher-set", "Hasbro~rocket-griffon": "Hasbro~rocket-griffon-h", "Hasbro~valor-bison": "Hasbro~valor-bison-fb", "Hasbro~tread-croc": "Hasbro~tread-croc-tq-5-50gn", "Hasbro~nether-incendio": "Hasbro~nether-incendio-z", "Hasbro~blast-pegasus-atr-with-launcher": "Hasbro~clip-rip-launcher-set", "Hasbro~blitz-bahamut-bk1-50i": "Hasbro~blitz-bahamut-bk-1-50i", "Hasbro~armor-knight-gv8-70un": "Hasbro~armor-knight-gv-8-70un", "Hasbro~rage-ragna-fe4-55y": "Hasbro~rage-ragna-fe-4-55y", "Hasbro~whip-brachio-ow5-70nr": "Hasbro~whip-brachio-ow-5-70nr", "Hasbro~might-emperor-x-treme-battlers-pack": "Hasbro~x-treme-battlers-pack"};
// Parts merged or split: old id → new id(s). Two-letter CX "assists" were really an over blade plus an assist.
const PART_ALIAS = {"blade:bahamut-bliz": "blade:bahamut-blitz", "blade:helm-knight": "blade:knight-shield", "blade:ring-aether": "blade:heaven-s-ring", "blade:suppress-superion": "blade:siegsuperion", "blade:tread-croc": "blade:croco-tread", "assist:BK": ["over:B", "assist:K"], "assist:GV": ["over:G", "assist:V"], "assist:FE": ["over:F", "assist:E"], "assist:PO": ["over:P", "assist:O"], "assist:OW": ["over:O", "assist:W"]};

const stadiumName = id => STADIUMS.find(x => x[0] === id)?.[1] || '';
// Colourways: parts that come in a different colour in a particular set. setKey → {partId: colour}.
// Names from the Beyblade Wiki part pages where it has one (e.g. "Metal Coat: Blue"); the rest found by comparing
// each set's photo with the standard release's photo (BEYBLADE X database images, Jan 2027).
// Parts not listed come in their standard colour.
const PART_COLOURS = {"UX-21~hells-nether-deck-set":{"blade:wyvern-hover":"Green","blade:silver-wolf":"Metal Coat: Violet","bit:B":"Green","bit:Z":"Orange","ratchet:8-80":"Lime green","ratchet:9-70":"Blue"},"Limited~wyvern-hover-2-80gn-metal-coat-violet":{"blade:wyvern-hover":"Metal Coat: Violet"},"Hasbro~drop-attack-battle-set":{"blade:wyvern-hover":"Green","bit:LR":"Navy blue","bit:N":"Yellow","ratchet:3-85":"Grey","ratchet:9-60":"Blue"},"Limited~dran-dagger-2-80gp-metal-coat-black-giants":{"ratchet:2-80":"Giants","bit:GP":"Giants","blade:dran-dagger":"Metal Coat: Black, Giants"},"BX-07~start-dash-set":{"ratchet:3-60":"Special","bit:F":"Special","blade:dran-sword":"Special"},"BX-17~battle-entry-set":{"ratchet:3-60":"Red","ratchet:4-80":"Blue","bit:B":"Blue","bit:F":"Red","blade:wizard-arrow":"Blue","blade:dran-sword":"Red"},"Limited~dran-sword-3-60f-metal-coat-bronze":{"ratchet:3-60":"Bronze","bit:F":"Bronze","blade:dran-sword":"Metal Coat: Bronze"},"Limited~dran-sword-3-60f-metal-coat-silver":{"ratchet:3-60":"Silver","bit:F":"Silver","blade:dran-sword":"Metal Coat: Silver"},"Limited~dran-sword-3-60f-metal-coat-gold":{"ratchet:3-60":"Gold","bit:F":"Gold","blade:dran-sword":"Metal Coat: Gold"},"Limited~dran-sword-3-60f-sushiro-ver":{"ratchet:3-60":"Sushiro","bit:F":"Sushiro","blade:dran-sword":"Sushiro"},"Dual~tail-viper-5-80o-sword-dran-3-60f":{"ratchet:3-60":"Red","bit:F":"Red","blade:dran-sword":"Red"},"Dual~tackle-goat-2-70n-sword-dran-3-60f":{"ratchet:3-60":"Red","bit:F":"Red","blade:dran-sword":"Red","bit:N":"Grey","ratchet:2-70":"Red"},"BX-23~phoenix-wing-9-60gf":{"bit:GF":"Dark purple","blade:phoenix-wing":"Metal Coat: Red · Red and yellow"},"Limited~phoenix-wing-9-60gf":{"bit:GF":"Dark purple","blade:phoenix-wing":"Metal Coat: Red · Red and yellow"},"Limited~shark-edge-5-60gf-metal-coat-blue":{"bit:GF":"Red","blade:shark-edge":"Metal Coat: Blue · Opaque blue"},"Limited~phoenix-wing-9-60gf-metal-coat-black-tatsuya-kitani-version":{"bit:GF":"Tatsuya Kitani","ratchet:9-60":"Tatsuya Kitani","blade:phoenix-wing":"Metal Coat: Black · Tatsuya Kitani Version · Black and red"},"Limited~whale-wave-1-80gf-metal-coat-blue-fishing-spirits-wonder-version":{"bit:GF":"Fishing Spirits Wonder Version · Blue and orange","blade:whale-wave":"Metal Coat: Blue Fishing Spirits Wonder Ver. · Blue and orange","ratchet:1-80":"Fishing Spirits Wonder"},"UX-07~phoenix-rudder-deck-set":{"bit:GF":"Blue","blade:phoenix-rudder":"Metal Coat: Red","bit:S":"Black","blade:sphinx-cowl":"Blue","blade:wyvern-gale":"Grey","ratchet:1-80":"Blue","ratchet:2-60":"Grey","ratchet:9-70":"Pink"},"Hasbro~deluxe-string-launcher-2-pack":{"bit:GF":"Dark purple","ratchet:9-60":"Red","blade:phoenix-wing":"Metal Coat: Red · Red and yellow"},"Limited~valkyrie-volt-s4-70v-metal-coat-gold":{"ratchet:4-70":"Gunmetal","assist:S":"Gunmetal","blade:valkyrie-volt":"Gunmetal","bit:V":"Gunmetal"},"BX-04~knight-shield-3-80n":{"blade:knight-shield":"Green","ratchet:3-80":"Cyan"},"BX-06~knight-shield-3-80n":{"blade:knight-shield":"Blue","bit:N":"Cyan","ratchet:3-80":"Blue"},"BX-08~3on3-deck-set":{"blade:knight-shield":"Red","blade:wizard-arrow":"Green","blade:hells-scythe":"Yellow","bit:B":"Orange","ratchet:3-80":"Orange","ratchet:4-60":"Lime green","ratchet:4-80":"Red"},"BX-14~random-booster-vol-1-shark-edge-3-60lf":{"blade:shark-edge":"Opaque yellow","ratchet:3-60":"Purple"},"BX-14~random-booster-vol-1-shark-edge-4-80n":{"blade:shark-edge":"Opaque yellow","bit:N":"Yellow","ratchet:4-80":"Orange"},"BX-14~random-booster-vol-1-hells-scythe-4-80lf":{"blade:hells-scythe":"Green","bit:LF":"Cyan","ratchet:4-80":"Cyan"},"BX-14~random-booster-vol-1-knight-shield-4-60lf":{"blade:knight-shield":"Cyan","ratchet:4-60":"Blue"},"BX-14~random-booster-vol-1-wizard-arrow-3-60t":{"blade:wizard-arrow":"Brown","ratchet:3-60":"Orange"},"BX-20~dran-dagger-deck-set":{"blade:knight-shield":"Purple","blade:shark-edge":"Green","bit:R":"Blue","bit:F":"Lime green","bit:T":"Pink","ratchet:3-80":"Cyan","ratchet:4-60":"Blue","ratchet:5-80":"Grey"},"BX-53~all-in-one-set":{"blade:knight-shield":"Version 2.0","blade:wizard-arrow":"Version 2.0","blade:aero-pegasus":"Double Metal Coat: Blue×Cyan","bit:A":"Cyan","ratchet:3-70":"Blue","ratchet:3-80":"Cyan","ratchet:4-80":"Yellow"},"Dual~yell-kong-3-60gb-helm-knight-5-80t":{"blade:knight-shield":"Purple","bit:GB":"Green","bit:T":"Pink","blade:yell-kong":"Grey","ratchet:3-60":"Orange","ratchet:5-80":"Grey"},"Limited~dranzer-spiral-3-80t-black-version":{"bit:T":"Black","ratchet:3-80":"Black","blade:dranzer-spiral":"Black"},"Limited~hells-scythe-4-60t-metal-coat-gold":{"bit:T":"Gold","ratchet:4-60":"Gold","blade:hells-scythe":"Metal Coat: Gold · Gold"},"Limited~scorpio-spear-0-70z-metal-coat-magenta":{"blade:scorpio-spear":"Metal Coat: Magenta"},"Limited~evangelion-deck-set":{"ratchet:0-70":"Unit-00","ratchet:2-70":"Unit-02","assist:B":"Unit-00","assist:T":"Unit-02","bit:E":"Unit-00","blade:eva-brave":"Unit-01","blade:eva-brush":"Unit-02","ratchet:1-70":"Unit-01","blade:eva-arc":"Unit-00 Version Metal Coat: Orange","bit:A":"Unit-02","bit:V":"Unit-01","assist:A":"Unit-01"},"Limited~samurai-steel-5-70gf":{"blade:samurai-steel":"Metal Coat: White"},"UX-05~random-booster-shinobi-shadow-select-shinobi-shadow-1-80mn":{"blade:shinobi-shadow":"Yellow","bit:MN":"Light green","ratchet:1-80":"Purple"},"UX-05~random-booster-shinobi-shadow-select-shinobi-shadow-9-60lf":{"blade:shinobi-shadow":"Yellow","bit:LF":"Black","ratchet:9-60":"Grey"},"UX-05~random-booster-shinobi-shadow-select-shinobi-shadow-3-70gp":{"blade:shinobi-shadow":"Yellow","bit:GP":"Yellow","ratchet:3-70":"Yellow"},"UX-12~random-booster-vol-5-shinobi-shadow-3-80f":{"blade:shinobi-shadow":"Blue","bit:F":"White","ratchet:3-80":"Blue"},"UX-10~customize-set-u":{"bit:MN":"Dark green","bit:R":"Red","blade:tyranno-beat":"Metal Coat: Red","blade:hells-hammer":"Metal Coat: Blue","bit:B":"Grey","bit:BS":"Cyan","bit:P":"Blue","ratchet:1-60":"Orange","ratchet:3-85":"Yellow","ratchet:7-70":"Red"},"Hasbro~x-treme-expansion-pack":{"bit:MN":"Dark green","blade:hells-hammer":"Metal Coat: Blue","bit:BS":"Cyan","ratchet:3-85":"Yellow"},"Limited~samurai-saber-2-70l-metal-coat-orange":{"blade:samurai-saber":"Metal Coat: Orange","ratchet:2-70":"Dark green","bit:L":"Orange"},"Limited~samurai-saber-5-60k-metal-coat-samurai-blue-japan-national-football-team-ver":{"blade:samurai-saber":"Metal Coat: Samurai Blue Japan National Football Team","ratchet:5-60":"Japan National Football Team","bit:K":"Japan National Football Team Version · Clear blue and navy blue"},"UX-09~samurai-saber-2-70l":{"ratchet:2-70":"Light green","bit:L":"Purple"},"Limited~bucks-antlers-b2-60d-metal-coat-orange":{"blade:bucks-antlers":"Metal Coat: Orange"},"CX-04~battle-entry-set-c":{"assist:B":"Special","bit:W":"Special","blade:perseus-dark":"Special","bit:V":"Special","ratchet:6-80":"Special","assist:S":"Orange","blade:dran-brave":"Red"},"Limited~cobalt-dragoon-2-60c-metal-coat-black":{"ratchet:2-60":"Black","blade:cobalt-dragoon":"Metal Coat: Black","bit:C":"Black"},"Limited~shark-edge-2-60gp-metal-coat-black-fishing-spirits-wonder-version":{"ratchet:2-60":"Fishing Spirits Wonder","bit:GP":"Fishing Spirits Wonder","blade:shark-edge":"Metal Coat: Black Fishing Spirits Wonder Ver. · Black and orange"},"UX-04~battle-entry-set-u":{"bit:DB":"Special","ratchet:5-70":"Special","ratchet:1-60":"Special","bit:A":"Special","blade:dran-buster":"Special","blade:wizard-rod":"Special"},"Limited~leon-claw-5-60p-metal-coat-gold":{"ratchet:5-60":"Gold","blade:leon-claw":"Metal Coat: Gold","bit:P":"Gold"},"Limited~leon-fang-t4-60a-red-ver":{"assist:T":"Red","ratchet:4-60":"Red","bit:A":"Red","blade:leon-fang":"Red"},"Hasbro~fang-leon-t-4-60u":{"assist:T":"Red","bit:U":"Red","blade:leon-fang":"Orange","ratchet:4-60":"Yellow"},"Dual~knife-shinobi-4-80hn-keel-shark-3-80f":{"blade:shark-edge":"Green","bit:F":"Lime green","bit:HN":"Blue","ratchet:3-80":"Cyan","ratchet:4-80":"Pink"},"Limited~dran-brave-s6-60v-metal-coat-black":{"blade:dran-brave":"Metal Coat: Black","assist:S":"Gold","bit:V":"Gold","ratchet:6-60":"Gold"},"Limited~cobalt-drake-4-60f-clear-ver":{"bit:F":"Clear","ratchet:4-60":"Clear","blade:cobalt-drake":"Clear"},"Limited~cobalt-dragoon-9-60f-metal-coat-white-j-league-ver":{"bit:F":"J.League","ratchet:9-60":"J.League","blade:cobalt-dragoon":"Metal Coat: White J.League"},"UX-08~silver-wolf-3-80fb":{"blade:silver-wolf":"Silver"},"Hasbro~rival-rumble-pack":{"blade:silver-wolf":"Silver","blade:leon-crest":"Black","blade:weiss-tiger":"White","assist:R":"Blue","blade:hornet-fort":"Yellow","blade:gill-shark":"Orange","assist:S":"Pink","bit:O":"Cyan","bit:T":"Grey","bit:U":"Red","ratchet:3-60":"Grey","ratchet:3-85":"Grey","ratchet:4-70":"Pink","ratchet:7-60":"Orange"},"CX-18~random-booster-brachio-whip-select-brachio-whip-ow5-70nr":{"over:O":"Black","assist:W":"Blue","bit:Nr":"Yellow","blade:brachio-whip":"Orange","ratchet:5-70":"Grey"},"Hasbro~t-rex-and-mosasaurus-multipack-set":{"blade:mosasaurus":"Jurassic World","blade:t-rex":"Jurassic World","bit:GB":"Grey","ratchet:1-80":"Yellow","ratchet:9-60":"Blue"},"Limited~t-rex-and-mosasaurus-multipack-set":{"blade:mosasaurus":"Jurassic World","blade:t-rex":"Jurassic World"},"BX-35~random-booster-vol-4-wizard-rod-1-60r":{"bit:R":"Green","blade:wizard-rod":"Green","ratchet:1-60":"Green"},"BX-35~random-booster-vol-4-phoenix-wing-5-80h":{"blade:phoenix-wing":"Blue","bit:H":"Blue","ratchet:5-80":"Blue"},"BX-46~battle-entry-set-infinity":{"bit:R":"White","blade:cobalt-drake":"Metal Coat: Red","bit:T":"Cyan"},"Hasbro~xtreme-battle-set":{"bit:R":"Blue"},"Hasbro~captain-america-and-red-hulk-multipack-set":{"bit:R":"Red","bit:GB":"Blue","ratchet:1-80":"Red","ratchet:4-70":"Grey"},"Hasbro~spider-man-and-hulk-multipack-set":{"bit:R":"Clear blue and red","bit:N":"Lime green","blade:spider-man":"Red","ratchet:3-85":"Lime green"},"BX-03~wizard-arrow-4-80b":{"blade:wizard-arrow":"Yellow","ratchet:4-80":"Yellow"},"BX-05~wizard-arrow-4-80b":{"blade:wizard-arrow":"Red","bit:B":"Orange","ratchet:4-80":"Orange"},"BX-21~hells-chain-deck-set":{"blade:wizard-arrow":"Orange","bit:LF":"Yellow","bit:N":"Orange","blade:knight-lance":"Yellow","ratchet:3-60":"Yellow","ratchet:4-80":"Orange","ratchet:5-60":"Red"},"BX-24~random-booster-vol-2-wizard-arrow-4-80gb":{"blade:wizard-arrow":"Purple","bit:GB":"Blue","ratchet:4-80":"Purple"},"Limited~kraken-wriggle-s3-70o-metal-coat-blue":{"blade:kraken-wriggle":"Metal Coat: Blue"},"Limited~bey-kick-off-set-fc-barcelona-version":{"ratchet:3-70":"FC Barcelona","bit:H":"FC Barcelona","blade:hells-hammer":"Metal Coat: Red FC Barcelona"},"Limited~aero-pegasus-3-70a-red-ver":{"ratchet:3-70":"Red","bit:A":"Red","blade:aero-pegasus":"Red"},"Limited~phoenix-wing-9-80db-bladers-select-bey":{"blade:phoenix-wing":"Metal Coat: Navy · Navy blue and green"},"Limited~dran-sword-1-60v-metal-coat-black-j-league-ver":{"ratchet:1-60":"J.League","bit:V":"J.League","blade:dran-sword":"Metal Coat: Black J.League"},"Limited~dran-buster-1-60a-metal-coat-red":{"ratchet:1-60":"Red","bit:A":"Red","blade:dran-buster":"Metal Coat: Violet"},"Limited~dran-buster-1-60a-color-choice-booster":{"ratchet:1-60":"Color Choice Booster","blade:dran-buster":"Metal Coat: Violet"},"Limited~dran-buster-1-60a-metal-coat-blue-fc-barcelona-version":{"ratchet:1-60":"FC Barcelona","bit:A":"FC Barcelona","blade:dran-buster":"Metal Coat: Violet"},"CX-20~customize-set-c":{"bit:LR":"Yellow","bit:K":"Blue","blade:hells-scythe":"Version 2.0","blade:wizard-rod":"Metal Coat: Blue","assist:H":"Blue","bit:HN":"Pink","bit:LO":"Cyan"},"UX-11~impact-drake-9-60lr":{"bit:LR":"Navy blue","ratchet:9-60":"Blue"},"UX-18~random-booster-vol-8-weiss-tiger-4-80lr":{"bit:LR":"Red","blade:weiss-tiger":"Red","ratchet:4-80":"Red"},"Dual~circle-ghost-4-60lr-hack-viking-4-55o":{"bit:LR":"Green","bit:O":"Blue","blade:ghost-circle":"Green","ratchet:4-55":"Blue","ratchet:4-60":"Lime green"},"CX-05~random-booster-vol-6-hells-reaper-t4-70k":{"bit:K":"Yellow","assist:T":"Red"},"CX-05~random-booster-vol-6-leon-crest-9-80k":{"blade:leon-crest":"White","bit:K":"Yellow"},"CX-05~random-booster-vol-6-whale-wave-7-60k":{"bit:K":"Yellow","blade:whale-wave":"Yellow","ratchet:7-60":"Lime green"},"UX-06~leon-crest-7-60gn":{"blade:leon-crest":"Black"},"Dual~cowl-sphinx-1-80gf-crest-leon-7-60gn":{"blade:leon-crest":"Black","bit:GF":"Blue","blade:sphinx-cowl":"Blue","ratchet:1-80":"Blue"},"Dual~clamp-crab-9-65s-crest-leon-4-55a":{"blade:leon-crest":"White","bit:A":"Grey","bit:S":"Cyan","ratchet:4-55":"Red","ratchet:9-65":"Cyan"},"Limited~spinosaurus-and-quetzalcoatlus-multipack-set":{"blade:spinosaurus":"Jurassic World","blade:quetzalcoatlus":"Jurassic World"},"Hasbro~spinosaurus-and-quetzalcoatlus-multipack-set":{"blade:spinosaurus":"Jurassic World","blade:quetzalcoatlus":"Jurassic World","bit:A":"Pink","bit:D":"Orange","ratchet:3-85":"Grey","ratchet:4-55":"Grey"},"Limited~wizard-arc-r4-55lo-metal-coat-black":{"blade:wizard-arc":"Metal Coat: Black","assist:R":"Pink"},"Limited~dran-arc-s2-70k-metal-coat-blue":{"blade:dran-arc":"Metal Coat: Blue","bit:K":"Blue"},"BX-33~weiss-tiger-3-60u":{"blade:weiss-tiger":"White","bit:U":"Red","ratchet:3-60":"Grey"},"Dual~pearl-tiger-3-60u-gill-shark-4-70o":{"blade:weiss-tiger":"White","blade:gill-shark":"Orange","bit:O":"Cyan","bit:U":"Red","ratchet:3-60":"Grey","ratchet:4-70":"Pink"},"Dual~coil-orochi-6-60lf-pearl-tiger-3-85wb":{"blade:weiss-tiger":"Red","bit:LF":"Purple","bit:WB":"Red","ratchet:3-85":"Orange","ratchet:6-60":"Yellow"},"Hasbro~lightning-hunters-multipack":{"blade:weiss-tiger":"White","assist:F":"Green","bit:GP":"Red","bit:U":"Red","blade:wolf-hunt":"Green","ratchet:3-60":"Grey"},"Limited~cobalt-drake-4-60f-metal-coat-blue":{"blade:cobalt-drake":"Metal Coat: Blue","ratchet:4-60":"Blue"},"UX-17~meteor-dragoon-3-70j":{"blade:meteor-dragoon":"Metal Coat: White","ratchet:3-70":"Blue"},"Limited~meteor-dragoon-3-70j-metal-coat-orange":{"blade:meteor-dragoon":"Metal Coat: Orange"},"Hasbro~meteoroid-dragoon-deluxe-left-spin-string-launcher-set":{"blade:meteor-dragoon":"Metal Coat: White","ratchet:3-70":"Blue"},"Hasbro~yggdrasil-team-pack":{"blade:phoenix-rudder":"Metal Coat: Red","bit:GN":"Blue","ratchet:5-60":"Cyan","ratchet:9-70":"Pink","ratchet:9-80":"Cyan"},"Limited~dran-deck-starter":{"blade:dran-dagger":"Metal Coat: White","blade:dran-sword":"Metal Coat: White","blade:dran-buster":"Metal Coat: White"},"CX-11~emperor-might-deck-set":{"blade:golem-rock":"Metal Coat: Green","blade:emperor-might":"Metal Coat: Black","blade:gill-shark":"Purple","bit:FB":"Cyan","bit:HN":"White","ratchet:M-85":"Purple"},"BX-01~dran-sword-3-60f":{"blade:dran-sword":"Katsushika City"},"Limited~dran-sword-3-60f":{"blade:dran-sword":"Katsushika City"},"Limited~beyblade-25th-anniversary-set":{"blade:dran-sword":"Holo Sticker"},"Limited~dran-sword-3-60f-version-2-0":{"blade:dran-sword":"Holo Sticker"},"Hasbro~beyblade-25th-anniversary-set":{"blade:dran-sword":"Holo Sticker","bit:RA":"Grey","ratchet:2-60":"Blue","ratchet:3-70":"Blue","ratchet:4-60":"White"},"Limited~croco-crunch-2-60q":{"blade:croc-crunch":"Metal Coat: Green"},"Hasbro~bite-croc-deluxe-string-launcher-custom-grip-set":{"blade:croc-crunch":"Metal Coat: Green","bit:Q":"Red","ratchet:2-60":"Yellow"},"Dual~brace-triceratops-m-85bs-dagger-dran-7-55k":{"bit:K":"Pink","blade:dran-dagger":"Purple","ratchet:7-55":"Purple"},"CX-02~wizard-arc-r4-55lo":{"assist:R":"Yellow"},"Hasbro~fort-hornet-r-7-60t":{"assist:R":"Blue","blade:hornet-fort":"Yellow","bit:T":"Grey","ratchet:7-60":"Orange"},"BX-02~hells-scythe-4-60t":{"blade:hells-scythe":"Red","ratchet:4-60":"Red"},"Limited~hells-scythe-4-60t":{"blade:hells-scythe":"Red"},"BX-48~random-booster-vol-9-hells-scythe-3-85gb":{"blade:hells-scythe":"Gold","bit:GB":"Red"},"Limited~hells-scythe-3-80f-sp-x-bey":{"blade:hells-scythe":"SP X Bey · Blue"},"Limited~mammoth-tusk-2-80e-metal-coat-black":{"blade:mammoth-tusk":"Metal Coat: Black"},"CX-07~pegasus-blast-atr":{"blade:pegasus-blast":"Metal Coat: Green"},"Limited~pegasus-blast-atr-metal-coat-red":{"blade:pegasus-blast":"Metal Coat: Red"},"Limited~shinobi-knife-4-60lf-metal-coat-blue":{"blade:knife-shinobi":"Metal Coat: Blue"},"Limited~hells-chain-5-60ht-metal-coat-black":{"blade:hells-chain":"Metal Coat: Black"},"UX-20~glory-valkyrie-lf":{"blade:glory-valkyrie":"Metal Coat: White"},"Limited~glory-valkyrie-lf-metal-coat-blue":{"blade:glory-valkyrie":"Metal Coat: Blue"},"Limited~knight-mail-3-85bs-metal-coat-navy":{"blade:knight-mail":"Metal Coat: Navy"},"CX-13~bahamut-blitz-bk1-50i":{"bit:I":"Blue","over:B":"Black","assist:K":"Black","ratchet:1-50":"Pink"},"CX-16~start-dash-set-c":{"bit:I":"White","over:B":"Blue","assist:K":"White","ratchet:1-50":"Blue","blade:bahamut-blitz":"Blue"},"Limited~drake-brave-g4-70i-metal-coat-blue":{"bit:I":"Purple"},"Limited~bahamut-blitz-bk1-50i-metal-coat-black":{"bit:I":"Gold","blade:bahamut-blitz":"Metal Coat: Black","over:B":"White","assist:K":"Gold","ratchet:1-50":"White"},"Limited~aero-pegasus-3-70a":{"blade:aero-pegasus":"Double Metal Coat: Blue×Green"},"BX-50~random-booster-vol-11-cerberus-reaper-b0-80wb":{"assist:B":"Pink","ratchet:0-80":"Grey"},"Hasbro~antler-stag-b-2-60hn":{"assist:B":"Purple","bit:HN":"Blue","ratchet:2-60":"Purple"},"UX-18~random-booster-vol-8-sol-brave-c9-70tp":{"assist:C":"Grey","bit:TP":"Grey","ratchet:9-70":"Pink"},"BX-50~random-booster-vol-11-wolf-flame-d9-65l":{"assist:D":"Yellow"},"CX-06~random-booster-fox-brush-select-fox-brush-j0-80db":{"assist:J":"Grey","ratchet:0-80":"Black"},"CX-06~random-booster-fox-brush-select-fox-brush-j2-60u":{"assist:J":"Yellow","bit:U":"Yellow","blade:fox-brush":"Orange","ratchet:2-60":"Yellow"},"Hasbro~tread-hedgehog-nj-4-55lf":{"assist:J":"Red","bit:LF":"Grey","blade:tread-hedgehog":"Grey","ratchet:4-55":"Yellow"},"UX-15~shark-scale-deck-set":{"assist:J":"Yellow","bit:L":"Black","bit:UF":"Blue","blade:shark-scale":"Blue","blade:hells-brave":"Grey","ratchet:1-70":"Red","ratchet:3-60":"Green","ratchet:4-50":"Pink"},"UX-18~random-booster-vol-8-pegasus-brush-m3-85w":{"assist:M":"Grey","bit:W":"Blue","blade:pegasus-brush":"Cyan","ratchet:3-85":"Grey"},"CX-17~random-booster-vol-10-unicorn-delta-po1-80gr":{"assist:O":"White","bit:GR":"White","blade:unicorn-delta":"Pink","over:P":"Pink"},"CX-19~random-booster-croco-tread-select-croco-tread-tq5-50gn":{"assist:Q":"Blue","bit:GN":"Yellow","blade:croco-tread":"Red","over:T":"Red","ratchet:5-50":"Red"},"Hasbro~arc-wizard-r-4-55lo":{"assist:R":"Yellow"},"Hasbro~nfl-cx-top-pack":{"assist:R":"Purple","assist:S":"Red","bit:LO":"Black","ratchet:6-70":"Grey","ratchet:9-60":"Grey"},"Hasbro~wriggle-kraken-s-3-85o":{"assist:S":"Pink","ratchet:3-85":"Grey"},"Hasbro~hurricane-enlil-is-7-55t":{"assist:S":"Cyan","bit:T":"Cyan","blade:hurricane-enlil":"Blue","ratchet:7-55":"Grey"},"CX-05~random-booster-vol-6-hells-arc-t3-85o":{"assist:T":"Blue","bit:O":"Cyan","ratchet:3-85":"Blue"},"Hasbro~reaper-incendio-t-4-70k":{"assist:T":"Red"},"CX-08~random-booster-vol-7-cerberus-dark-w1-60f":{"assist:W":"Purple","bit:F":"Green","ratchet:1-60":"Green"},"Hasbro~whip-brachio-ow-5-70nr":{"assist:W":"Blue","blade:brachio-whip":"Grey"},"BX-55~random-booster-vol-12-fox-blast-r6-70a":{"bit:A":"Purple","ratchet:6-70":"Blue"},"BX-14~random-booster-vol-1-dran-sword-3-80b":{"bit:B":"Black","blade:dran-sword":"Grey"},"BX-35~random-booster-vol-4-black-shell-9-80b":{"bit:B":"Red","blade:black-shell":"Orange","ratchet:9-80":"Orange"},"Hasbro~talon-ptera-3-80b":{"bit:B":"Red","ratchet:3-80":"Yellow"},"Hasbro~scythe-incendio-3-80b":{"bit:B":"Orange","ratchet:3-80":"Orange"},"Hasbro~luke-skywalker-and-darth-vader-multipack-set":{"bit:B":"Black","bit:P":"Grey","ratchet:4-60":"Red"},"Hasbro~optimus-prime-and-megatron-multipack-set":{"bit:B":"Grey","bit:P":"Blue","ratchet:4-60":"Red","ratchet:4-80":"Pink"},"Dual~gale-wyvern-3-60t-sword-dran-3-80b":{"bit:B":"Black","bit:T":"Yellow","blade:wyvern-gale":"Yellow","blade:dran-sword":"Grey","ratchet:3-60":"Orange"},"Hasbro~chewbacca-and-stormtrooper-multipack-set":{"bit:B":"Black","bit:LF":"Orange","ratchet:4-80":"Red","ratchet:5-70":"Grey"},"Hasbro~infinity-rail-battle-set":{"bit:B":"Purple","bit:GF":"Red","blade:cutter-shinobi":"Orange","blade:rampart-aegis":"Grey"},"UX-16~random-booster-clock-mirage-select-clock-mirage-9-65b":{"bit:B":"Grey","blade:clock-mirage":"Cyan","ratchet:9-65":"Red"},"BX-55~random-booster-vol-12-horus-shatter-1-60bs":{"bit:BS":"Grey","blade:horus-shatter":"Grey","ratchet:1-60":"Green"},"UX-12~random-booster-vol-5-wyvern-gale-0-80c":{"bit:C":"Red","blade:wyvern-gale":"Red","ratchet:0-80":"Red"},"UX-18~random-booster-vol-8-mummy-curse-4-60c":{"bit:C":"Green","blade:mummy-curse":"Lime green","ratchet:4-60":"Cyan"},"BX-35~random-booster-vol-4-unicorn-sting-3-70d":{"bit:D":"Red","blade:unicorn-sting":"Red","ratchet:3-70":"Red"},"BX-35~random-booster-vol-4-viper-tail-5-70d":{"bit:D":"Pink","blade:viper-tail":"Grey","ratchet:5-70":"Pink"},"BX-39~random-booster-shelter-drake-select-shelter-drake-3-60d":{"bit:D":"Green","ratchet:3-60":"Green"},"CX-05~random-booster-vol-6-rhino-reaper-c4-55d":{"bit:D":"Lime green","ratchet:4-55":"Grey"},"Hasbro~draciel-shield-7-60d":{"bit:D":"Cyan","ratchet:7-60":"Green"},"Hasbro~reaper-rhino-c-4-55d":{"bit:D":"Lime green","ratchet:4-55":"Grey"},"Hasbro~wand-wizard-5-70db":{"bit:DB":"Yellow","ratchet:5-70":"Yellow"},"Hasbro~buster-dran-5-70db":{"bit:DB":"Orange","ratchet:5-70":"Yellow"},"UX-03~wizard-rod-5-70db":{"bit:DB":"Yellow","ratchet:5-70":"Yellow"},"BX-50~random-booster-vol-11-ghost-circle-m-85ds":{"bit:DS":"Grey","ratchet:M-85":"Red"},"BX-55~random-booster-vol-12-tricera-press-4-60ds":{"bit:DS":"Red","blade:tricera-press":"Red","ratchet:4-60":"Grey"},"BX-48~random-booster-vol-9-shark-edge-4-70e":{"bit:E":"Cyan","blade:shark-edge":"Blue","ratchet:4-70":"Cyan"},"Hasbro~grogu-and-snowtrooper-multipack-set":{"bit:E":"Red","bit:O":"Grey","ratchet:3-85":"Grey"},"UX-12~random-booster-vol-5-leon-claw-0-80e":{"bit:E":"Yellow","blade:leon-claw":"Yellow","ratchet:0-80":"Cyan"},"BX-37~double-xtreme-stadium-set":{"bit:F":"Orange","ratchet:5-60":"Red"},"BX-48~random-booster-vol-9-cobalt-dragoon-9-80f":{"bit:F":"Yellow","blade:cobalt-dragoon":"Red"},"Hasbro~optimus-primal-and-starscream-multipack-set":{"bit:F":"Red","bit:N":"Yellow","ratchet:3-80":"Red"},"Hasbro~savage-bear-5-60f":{"bit:F":"Orange","ratchet:5-60":"Red"},"Hasbro~cobalt-drake-4-60f":{"bit:F":"Grey","ratchet:4-60":"Grey"},"BX-50~random-booster-vol-11-impact-drake-7-55fb":{"bit:FB":"Lime green","blade:impact-drake":"Green"},"Hasbro~x-treme-battlers-pack":{"bit:FB":"Cyan","bit:HN":"White","blade:golem-rock":"Green","ratchet:M-85":"Purple","bit:Op":"Yellow"},"Hasbro~valor-bison-fb":{"bit:FB":"Red"},"Hasbro~glare-cyclops-7-55fb":{"bit:FB":"Cyan","ratchet:7-55":"Grey"},"UX-18~random-booster-vol-8-dran-dagger-7-55g":{"bit:G":"Pink","blade:dran-dagger":"Purple","ratchet:7-55":"Purple"},"BX-24~random-booster-vol-2-wyvern-gale-5-80gb":{"bit:GB":"Yellow","ratchet:5-80":"Green"},"BX-24~random-booster-vol-2-knight-lance-4-60gb":{"bit:GB":"Black","blade:knight-lance":"Grey","ratchet:4-60":"Grey"},"BX-36~random-booster-whale-wave-select-whale-wave-3-80gb":{"bit:GB":"Grey","blade:whale-wave":"Grey"},"Dual~gale-wyvern-5-80gb-tail-viper-3-80hn":{"bit:GB":"Yellow","bit:HN":"Orange","blade:viper-tail":"Orange","ratchet:3-80":"Orange","ratchet:5-80":"Green"},"Hasbro~arrow-wizard-4-80gb":{"bit:GB":"Blue","ratchet:4-80":"Purple"},"Hasbro~yell-kong-3-60gb":{"bit:GB":"Green","ratchet:3-60":"Orange"},"Hasbro~sneak-attack-battle-set":{"bit:GB":"Green","bit:LF":"Cyan"},"Hasbro~stun-medusa-9-60gb":{"bit:GB":"Grey","ratchet:9-60":"Yellow"},"Hasbro~roar-tyranno-9-60gf":{"bit:GF":"Blue","blade:roar-tyranno":"Blue","ratchet:9-60":"Blue"},"BX-27~random-booster-sphinx-cowl-select-sphinx-cowl-9-80gn":{"bit:GN":"Blue","ratchet:9-80":"Cyan"},"Hasbro~cowl-sphinx-9-80gn":{"bit:GN":"Blue","ratchet:9-80":"Cyan"},"Hasbro~miles-morales-and-green-goblin-multipack-set":{"bit:GN":"Red"},"Hasbro~ridge-triceratops-9-80gn":{"bit:GN":"Green","ratchet:9-80":"Green"},"Hasbro~tread-croc-tq-5-50gn":{"bit:GN":"Yellow","blade:croco-tread":"Grey"},"BX-39~random-booster-shelter-drake-select-shelter-drake-7-80gp":{"bit:GP":"Red"},"Hasbro~shelter-drake-7-80gp":{"bit:GP":"Red"},"Hasbro~bumblebee-and-shockwave-multipack-set":{"bit:GP":"Black","bit:O":"Grey","ratchet:3-60":"Cyan"},"Hasbro~gust-bat-3-85gp":{"bit:GP":"Grey","ratchet:3-85":"Grey"},"CX-17~random-booster-vol-10-hells-hammer-3-85gu":{"bit:GU":"Yellow","blade:hells-hammer":"Yellow","ratchet:3-85":"Yellow"},"CX-17~random-booster-vol-10-crimson-garuda-7-80gu":{"bit:GU":"Blue","blade:crimson-garuda":"Green","ratchet:7-80":"Green"},"Hasbro~soar-phoenix-5-80h":{"bit:H":"Blue","ratchet:5-80":"Blue"},"UX-12~random-booster-vol-5-ghost-circle-4-60h":{"bit:H":"Green","blade:ghost-circle":"Green","ratchet:4-60":"Yellow"},"BX-16~random-booster-viper-tail-select-viper-tail-3-80hn":{"bit:HN":"Orange","blade:viper-tail":"Orange","ratchet:3-80":"Orange"},"BX-24~random-booster-vol-2-leon-claw-3-80hn":{"bit:HN":"Red","blade:leon-claw":"Red","ratchet:3-80":"Pink"},"BX-36~random-booster-whale-wave-select-whale-wave-4-70hn":{"bit:HN":"Black","blade:whale-wave":"Grey","ratchet:4-70":"Grey"},"Dual~beat-tyranno-4-70q-knife-shinobi-4-80hn":{"bit:HN":"Blue","bit:Q":"Cyan","ratchet:4-80":"Pink"},"Hasbro~obi-wan-kenobi-and-general-grievous-multipack-set":{"bit:HN":"Red","ratchet:3-80":"Red","ratchet:4-60":"Orange"},"Hasbro~seize-jaguar-hn":{"bit:HN":"Blue"},"BX-27~random-booster-sphinx-cowl-select-sphinx-cowl-4-80ht":{"bit:HT":"Black","blade:sphinx-cowl":"Grey"},"BX-55~random-booster-vol-12-leon-fang-t9-65ht":{"bit:HT":"Yellow","blade:leon-fang":"Orange","ratchet:9-65":"Grey"},"CX-08~random-booster-vol-7-whale-flame-m3-85ht":{"bit:HT":"Blue","ratchet:3-85":"Cyan"},"Hasbro~victory-grip-launcher-set":{"bit:L":"Purple"},"Hasbro~optimus-prime-and-bumblebee-multipack-set":{"bit:L":"Blue","bit:W":"Yellow","ratchet:1-60":"Yellow","ratchet:7-70":"Red"},"CX-05~random-booster-vol-6-phoenix-rudder-4-70lf":{"bit:LF":"Grey","ratchet:4-70":"Grey"},"Hasbro~lance-knight-3-60lf":{"bit:LF":"Yellow","blade:knight-lance":"Yellow","ratchet:3-60":"Yellow"},"Hasbro~rudder-phoenix-4-70lf":{"bit:LF":"Grey","ratchet:4-70":"Grey"},"CX-17~random-booster-vol-10-samurai-saber-9-65lo":{"bit:LO":"Red","blade:samurai-saber":"Red","ratchet:9-65":"Red"},"Dual~spear-scorpio-0-70z-tail-viper-3-85lo":{"bit:LO":"Pink","blade:viper-tail":"Pink","ratchet:0-70":"Blue"},"Hasbro~mister-fantastic-and-doctor-doom-multipack-set":{"bit:LO":"Grey","ratchet:0-80":"Green","ratchet:9-65":"Grey"},"Hasbro~shadow-shinobi-1-80mn":{"bit:MN":"Lime green","ratchet:1-80":"Purple"},"BX-55~random-booster-vol-12-clock-mirage-4-55mo":{"bit:MO":"White","ratchet:4-55":"Purple"},"CX-17~random-booster-vol-10-tyranno-beat-3-60n":{"bit:N":"Blue","ratchet:3-60":"Red"},"Hasbro~spider-man-and-venom-multipack-set":{"bit:N":"Grey","ratchet:3-60":"Red","ratchet:3-80":"Black"},"Hasbro~feather-phoenix-2-60n":{"bit:N":"Grey","ratchet:2-60":"Grey"},"UX-12~random-booster-vol-5-phoenix-feather-2-60n":{"bit:N":"Grey","ratchet:2-60":"Grey"},"BX-27~random-booster-sphinx-cowl-select-sphinx-cowl-5-60o":{"bit:O":"White","blade:sphinx-cowl":"Grey"},"BX-31~random-booster-vol-3-hells-chain-9-80o":{"bit:O":"Blue","blade:hells-chain":"Blue","ratchet:9-80":"Cyan"},"BX-39~random-booster-shelter-drake-select-shelter-drake-5-70o":{"bit:O":"Yellow","ratchet:5-70":"Yellow"},"Hasbro~arrow-wizard-4-80o":{"bit:O":"Orange","blade:wizard-arrow":"Red","ratchet:4-80":"Red"},"Hasbro~shelter-drake-5-70o":{"bit:O":"Yellow","ratchet:5-70":"Yellow"},"BX-31~random-booster-vol-3-dran-dagger-4-70p":{"bit:P":"Orange","blade:dran-dagger":"Orange","ratchet:4-70":"Yellow"},"Dual~bite-croc-3-60lf-sting-unicorn-4-60p":{"bit:P":"Grey","blade:unicorn-sting":"Grey","ratchet:3-60":"Grey","ratchet:4-60":"Grey"},"Hasbro~iron-man-and-thanos-multipack-set":{"bit:P":"Orange","ratchet:4-60":"Orange","ratchet:4-80":"Red"},"Hasbro~driger-slash-4-80p":{"bit:P":"Grey"},"BX-31~random-booster-vol-3-tyranno-beat-4-70q":{"bit:Q":"Cyan"},"BX-31~random-booster-vol-3-shark-edge-1-60q":{"bit:Q":"Grey","ratchet:1-60":"Grey"},"BX-31~random-booster-vol-3-rhino-horn-5-80q":{"bit:Q":"Purple","ratchet:5-80":"Purple"},"BX-48~random-booster-vol-9-dran-buster-2-80q":{"bit:Q":"Black","blade:dran-buster":"Red"},"Hasbro~keel-shark-1-60q":{"bit:Q":"Grey","ratchet:1-60":"Grey"},"Hasbro~wand-wizard-1-60r":{"bit:R":"Green","blade:wizard-rod":"Green","ratchet:1-60":"Green"},"Hasbro~storm-pegasus-3-70ra":{"bit:RA":"Blue","ratchet:3-70":"Blue"},"BX-31~random-booster-vol-3-tyranno-beat-3-60s":{"bit:S":"Green","blade:tyranno-beat":"Cyan","ratchet:3-60":"Yellow"},"BX-48~random-booster-vol-9-mammoth-tusk-7-60s":{"bit:S":"White","ratchet:7-60":"Pink"},"Dual~calibur-samurai-6-70m-obsidian-shell-3-85s":{"bit:S":"Red","blade:black-shell":"Orange","ratchet:3-85":"Yellow"},"BX-24~random-booster-vol-2-wyvern-gale-3-60t":{"bit:T":"Yellow","blade:wyvern-gale":"Yellow","ratchet:3-60":"Orange"},"Hasbro~steel-samurai-4-80t":{"bit:T":"Grey","ratchet:4-80":"Cyan"},"Hasbro~dranzer-spiral-3-80t":{"bit:T":"Blue","ratchet:3-80":"Blue"},"BX-50~random-booster-vol-11-heaven-s-ring-6-60tp":{"bit:TP":"Purple","blade:heaven-s-ring":"Grey","ratchet:6-60":"Purple"},"Hasbro~scale-shark-4-50uf":{"bit:UF":"Blue","blade:shark-scale":"Blue","ratchet:4-50":"Pink"},"Hasbro~rock-golem-1-60un":{"bit:UN":"Lime green","ratchet:1-60":"Orange"},"UX-13~golem-rock-1-60un":{"bit:UN":"Lime green","ratchet:1-60":"Orange"},"Hasbro~curse-mummy-7-55w":{"bit:W":"Blue","ratchet:7-55":"Orange"},"UX-18~random-booster-vol-8-mummy-curse-7-55w":{"bit:W":"Blue","ratchet:7-55":"Orange"},"CX-08~random-booster-vol-7-cerberus-flame-w5-80wb":{"bit:WB":"Orange"},"CX-08~random-booster-vol-7-black-shell-7-70wb":{"bit:WB":"Purple","blade:black-shell":"Red","ratchet:7-70":"Red"},"CX-08~random-booster-vol-7-cobalt-dragoon-4-55wb":{"bit:WB":"White","blade:cobalt-dragoon":"Yellow","ratchet:4-55":"Grey"},"Hasbro~flame-cerberus-w-5-80wb":{"bit:WB":"Orange"},"Hasbro~vanish-lucius-ww":{"bit:WW":"Cyan","blade:vanish-lucifer":"Purple"},"UX-22~vanish-lucifer-ww":{"bit:WW":"Cyan"},"Hasbro~nether-incendio-z":{"bit:Z":"Orange","blade:nether-incendio":"Blue"},"Dual~circle-ghost-0-80gb-chain-incendio-5-60ht":{"blade:ghost-circle":"Pink","ratchet:0-80":"Purple","ratchet:5-60":"Red"},"UX-12~random-booster-vol-5-ghost-circle-0-80gb":{"blade:ghost-circle":"Pink","ratchet:0-80":"Purple"},"Hasbro~dagger-dran-4-70q":{"blade:dran-dagger":"Red","ratchet:4-70":"Yellow"},"Hasbro~keel-shark-3-60lf":{"blade:shark-edge":"Purple","ratchet:3-60":"Purple"},"Hasbro~mirage-clock-9-65b":{"blade:clock-mirage":"Cyan","ratchet:9-65":"Red"},"Hasbro~savage-bear-3-60s":{"blade:savage-bear":"Grey","ratchet:3-60":"Yellow"},"Hasbro~shatter-horus-9-65gb":{"blade:horus-shatter":"Red","ratchet:9-65":"Cyan"},"BX-16~random-booster-viper-tail-select-viper-tail-4-60f":{"blade:viper-tail":"Grey","ratchet:4-60":"Grey"},"BX-24~random-booster-vol-2-viper-tail-5-60f":{"blade:viper-tail":"Blue","ratchet:5-60":"Blue"},"CX-15~ragna-rage-fe4-55y":{"blade:ragna-rage":"Grey","ratchet:4-55":"Orange"},"Hasbro~rage-ragna-fe-4-55y":{"blade:ragna-rage":"Grey","ratchet:4-55":"Orange"},"CX-10~wolf-hunt-f0-60db":{"blade:wolf-hunt":"Grey"},"CX-14~knight-fortress-gv8-70un":{"blade:knight-fortress":"Yellow"},"Hasbro~armor-knight-gv-8-70un":{"blade:knight-fortress":"Yellow"},"CX-17~random-booster-vol-10-unicorn-delta-po3-60gu":{"blade:unicorn-delta":"Grey","ratchet:3-60":"Cyan"},"Hasbro~delta-unicorn-po-3-60gu":{"blade:unicorn-delta":"Grey","ratchet:3-60":"Cyan"},"UX-14~scorpio-spear-0-70z":{"ratchet:0-70":"Blue"},"BX-55~random-booster-vol-12-horus-shatter-3-85mo":{"ratchet:3-85":"White"},"Hasbro~shatter-horus-3-85mo":{"ratchet:3-85":"White"},"BX-35~random-booster-vol-4-black-shell-4-60d":{"ratchet:4-60":"Grey"},"Dual~chain-incendio-5-60ht-arrow-wizard-4-60n":{"ratchet:4-60":"Lime green","ratchet:5-60":"Red"},"Hasbro~obsidian-shell-4-60d":{"ratchet:4-60":"Grey"},"BX-13~knight-lance-4-80hn":{"ratchet:4-80":"Blue"},"Hasbro~lance-knight-4-80hn":{"ratchet:4-80":"Blue"},"BX-26~unicorn-sting-5-60gp":{"ratchet:5-60":"Cyan"},"Hasbro~sting-unicorn-5-60gp":{"ratchet:5-60":"Cyan"},"BX-36~random-booster-whale-wave-select-whale-wave-5-80e":{"ratchet:5-80":"Blue"},"CX-08~random-booster-vol-7-dran-buster-5-80mn":{"ratchet:5-80":"Purple"},"Hasbro~tide-whale-5-80e":{"ratchet:5-80":"Blue"},"CX-01~dran-brave-s6-60v":{"ratchet:6-60":"Cyan"},"Hasbro~courage-dran-s-6-60v":{"ratchet:6-60":"Cyan"},"Hasbro~clip-rip-launcher-set":{"bit:Tr":"Yellow"},"Hasbro~rocket-griffon-h":{"blade:bullet-griffon":"Cyan"},"Hasbro~glory-valkerion-lf":{"blade:glory-valkyrie":"Yellow"}};
const STD = 'Standard';
// The colour of each part's standard release, read from its photo (BEYBLADE X database images, Jan 2027)
const STD_COLOURS = {"bit:GB":"Orange","bit:Q":"Orange","bit:U":"Blue","bit:F":"Blue","bit:T":"Red","bit:B":"Yellow","bit:N":"Green","bit:HN":"Cyan","blade:knight-lance":"Cyan","bit:P":"Red","blade:leon-claw":"Grey","bit:S":"Yellow","blade:rhino-horn":"Grey","blade:dran-sword":"Blue","bit:GP":"Pink","blade:unicorn-sting":"Cyan","bit:C":"Blue","blade:cobalt-dragoon":"Blue","blade:savage-bear":"Red","bit:TP":"Red","blade:crimson-garuda":"Red","bit:BS":"Lime green","blade:tricera-press":"Grey","bit:M":"Purple","blade:samurai-calibur":"Purple","bit:FF":"Blue","blade:dran-strike":"Blue","bit:LC":"Blue","blade:luster-dragoon":"Grey","bit:LP":"Red","blade:siegsuperion":"Yellow","assist:S":"Blue","bit:V":"Blue","blade:dran-brave":"Blue","bit:LO":"Yellow","blade:wizard-arc":"Yellow","assist:B":"Grey","bit:W":"Black","blade:perseus-dark":"Grey","assist:A":"Lime green","bit:Tr":"Blue","assist:D":"Grey","bit:TK":"Red","blade:sol-eclipse":"Red","assist:F":"Cyan","bit:DB":"Grey","blade:wolf-hunt":"Cyan","assist:Z":"Red","bit:WW":"Black","blade:phoenix-flare":"Red","blade:bahamut-blitz":"Pink","assist:V":"White","bit:UN":"Grey","blade:knight-fortress":"Cyan","over:G":"Cyan","assist:E":"Orange","bit:Y":"Orange","blade:ragna-rage":"Red","over:F":"Grey","bit:A":"Blue","blade:dran-buster":"Blue","bit:H":"Red","blade:hells-hammer":"Red","blade:wizard-rod":"Yellow","bit:GN":"Grey","bit:FB":"Yellow","blade:samurai-saber":"Grey","blade:impact-drake":"Red","blade:golem-rock":"Orange","bit:Z":"Red","blade:scorpio-spear":"Orange","bit:J":"Purple","blade:bullet-griffon":"Red","bit:LF":"Blue","blade:vanish-lucifer":"Grey","ratchet:3-80":"Grey","ratchet:4-60":"Black","ratchet:4-80":"Grey","ratchet:3-60":"Blue","ratchet:5-60":"Grey","ratchet:9-60":"Red","ratchet:2-60":"Red","ratchet:4-70":"Red","ratchet:M-85":"Cyan","ratchet:6-70":"Cyan","ratchet:4-50":"Blue","ratchet:6-60":"Red","ratchet:0-70":"Yellow","ratchet:4-55":"Green","ratchet:6-80":"Purple","ratchet:5-70":"Blue","ratchet:0-60":"Grey","ratchet:9-80":"Red","ratchet:8-70":"Lime green","ratchet:1-60":"Blue","ratchet:3-70":"Orange","ratchet:7-60":"Grey","bit:O":"Red","blade:viper-tail":"Red","blade:dran-dagger":"Blue","bit:HT":"Red","blade:hells-chain":"Pink","blade:wyvern-gale":"Lime green","blade:sphinx-cowl":"Orange","blade:tyranno-beat":"Red","blade:shark-edge":"Grey","bit:D":"Grey","blade:black-shell":"Grey","bit:E":"Purple","blade:whale-wave":"Cyan","blade:shelter-drake":"Grey","blade:tackle-goat":"Blue","blade:mammoth-tusk":"Red","bit:DS":"Lime green","blade:heaven-s-ring":"Lime green","blade:ghost-circle":"Red","bit:L":"Yellow","blade:wolf-flame":"Yellow","bit:WB":"Pink","blade:cerberus-reaper":"Pink","bit:MO":"Orange","blade:horus-shatter":"Cyan","assist:T":"Black","blade:leon-fang":"Grey","assist:R":"Cyan","blade:fox-blast":"Blue","blade:clock-mirage":"Lime green","blade:hells-reaper":"Red","assist:C":"Purple","blade:rhino-reaper":"Cyan","blade:hells-arc":"Blue","blade:phoenix-rudder":"Grey","assist:J":"White","bit:GR":"Purple","blade:fox-brush":"Grey","assist:W":"Black","blade:cerberus-flame":"Red","assist:M":"Blue","blade:whale-flame":"Blue","blade:cerberus-dark":"Green","bit:MN":"Grey","assist:H":"Orange","bit:Op":"Red","assist:O":"Pink","bit:GU":"Pink","blade:unicorn-delta":"Cyan","over:P":"Cyan","bit:Nr":"Lime green","blade:brachio-whip":"Blue","assist:Q":"Green","blade:croco-tread":"Orange","over:T":"Orange","bit:MT":"Red","blade:phoenix-force":"Red","over:W":"Grey","blade:shark-scale":"Orange","bit:UF":"Grey","bit:G":"Orange","blade:knight-mail":"Green","bit:RA":"Purple","blade:phoenix-feather":"Grey","blade:roar-tyranno":"Orange","bit:GF":"Yellow","blade:hells-brave":"Yellow","blade:mummy-curse":"Orange","blade:pegasus-brush":"Blue","blade:sol-brave":"Grey","blade:nether-incendio":"Red","bit:R":"Black","ratchet:5-80":"Red","ratchet:7-80":"Red","ratchet:7-70":"Blue","ratchet:3-85":"Red","ratchet:2-80":"Grey","ratchet:0-80":"Lime green","ratchet:7-55":"Cyan","ratchet:9-65":"Yellow","ratchet:9-70":"Red","ratchet:1-80":"Grey","ratchet:5-50":"Orange","ratchet:M-65":"Red","ratchet:1-70":"Yellow","ratchet:8-80":"Blue","blade:samurai-steel":"Red","blade:talon-ptera":"Orange","blade:hells-scythe":"Orange","blade:wizard-arrow":"Grey","blade:shinobi-shadow":"Grey","blade:silver-wolf":"Grey","bit:K":"Red","blade:kraken-wriggle":"Blue","blade:antler-stag":"Pink","blade:yell-kong":"Green","blade:phoenix-wing":"Blue","blade:dranzer-spiral":"Blue","blade:driger-slash":"Grey","blade:draciel-shield":"Green","blade:pegasus-blast":"Cyan","blade:gust-bat":"Purple","blade:cobalt-drake":"Grey","blade:stun-medusa":"Green","blade:hurricane-enlil":"Cyan","over:I":"Cyan","blade:ridge-triceratops":"Grey","blade:valor-bison":"Orange","over:O":"Grey","blade:glory-valkyrie":"Grey","blade:cyclops-eye":"Red","blade:seize-jaguar":"Yellow","assist:K":"Grey","bit:I":"Blue","over:B":"Grey","blade:storm-pegasis":"Blue","blade:tread-hedgehog":"Red","over:N":"Red","ratchet:2-70":"Lime green","ratchet:1-50":"Red","blade:knife-shinobi":"Grey","blade:croc-crunch":"Blue","blade:iron-man":"Red","blade:thanos":"Grey","blade:spider-man":"Grey","blade:venom":"Grey","blade:luke-skywalker":"Green","blade:darth-vader":"Red","blade:optimus-primal":"Grey","blade:starscream":"Grey","blade:optimus-prime":"Red","blade:megatron":"Grey","blade:captain-america":"Blue","blade:red-hulk":"Red","blade:miles-morales":"Grey","blade:green-goblin":"Grey","blade:bumblebee":"Yellow","blade:shockwave":"Pink","blade:obi-wan-kenobi":"Blue","blade:general-grievous":"Green","blade:chewbacca":"Orange","blade:stormtrooper":"Grey","blade:dragoon-storm":"Grey","blade:victory-valkyrie":"Blue","blade:cutter-shinobi":"Cyan","blade:rampart-aegis":"Yellow","blade:hack-viking":"Blue","blade:clamp-crab":"Red","blade:orochi-cluster":"Yellow","blade:gill-shark":"Blue","blade:emperor-might":"Yellow","blade:grogu":"Green","blade:snowtrooper":"Grey","blade:mister-fantastic":"Blue","blade:doctor-doom":"Lime green","blade:hulk":"Grey","blade:afc":"Red","blade:nfc":"Blue","blade:dran-arc":"Blue","blade:valkyrie-volt":"Red","blade:tiga-rage":"Blue","blade:hornet-fort":"Yellow","blade:eva-arc":"Orange","blade:eva-brave":"Purple","blade:eva-brush":"Red","blade:drake-brave":"Blue"};
const cwName = (pid, c) => c === STD && STD_COLOURS[pid] ? `${STD} · ${STD_COLOURS[pid]}` : c;
const colourOf = (setKey, pid) => PART_COLOURS[setKey]?.[pid] || STD;
const cslug = c => slug(c);
// A swatch for a colourway name, used to tint the drawn icon (null when the name isn't a colour, e.g. "Jurassic World")
const COLOUR_WORDS = [['gunmetal', '#5b6470'], ['navy', '#24356b'], ['magenta', '#c2188b'], ['violet', '#7c4dd6'], ['purple', '#7c4dd6'], ['pink', '#e85d9a'], ['red', '#d93a2b'],
  ['orange', '#ee7a1f'], ['gold', '#c9a227'], ['yellow', '#e8c21a'], ['lime', '#8bc43c'], ['green', '#1f9d55'], ['cyan', '#1fb5c8'], ['teal', '#1b9aa0'], ['blue', '#2f62e0'],
  ['brown', '#8a5a33'], ['bronze', '#a8703a'], ['silver', '#a9b1bb'], ['white', '#e9edf2'], ['black', '#2a2d33'], ['clear', '#bcd3e6']];
function colourHex(label) {
  if (!label || label === STD) return null;
  const l = label.toLowerCase().replace(/metal coat:?/, '');
  let hit = null, at = 1e9;
  for (const [w, hex] of COLOUR_WORDS) { const k = l.indexOf(w); if (k >= 0 && k < at) { at = k; hit = hex; } }
  if (!hit) return null;
  return /dark/.test(l) ? `color-mix(in srgb,${hit} 70%,#000)` : /light/.test(l) ? `color-mix(in srgb,${hit} 60%,#fff)` : hit;
}
// Every colourway a part comes in, with the sets it comes from
function colourways(pid) {
  const out = {[STD]: {label: STD, sets: []}};
  for (const s of SETS_X) { if (!s.combos.some(c => comboParts(c).includes(pid))) continue; const c = colourOf(s.key, pid); (out[c] = out[c] || {label: c, sets: []}).sets.push(s); }
  if (!out[STD].sets.length && Object.keys(out).length > 1) delete out[STD];
  return Object.values(out);
}
// How many of a part you own in each colourway (sets you own; loose parts count as standard)
function ownedColourways(pid) {
  const out = {};
  for (const [k, q] of Object.entries(S.coll?.sets || {})) { const s = SET_BY_KEY[k]; if (!s || !q) continue; const n = s.combos.reduce((a, c) => a + comboParts(c).filter(x => x === pid).length, 0); if (!n) continue; const c = colourOf(k, pid); out[c] = (out[c] || 0) + n * q; }
  const loose = S.coll?.extra?.[pid] || 0; if (loose > 0) out[STD] = (out[STD] || 0) + loose;
  return out;
}
// The colourway to show for a part in your collection: the one you own most of, preferring a special one when tied
function featuredColour(pid) {
  const pick = S.thumbs?.[pid]; if (pick && (pick === STD || Object.values(PART_COLOURS).some(o => o[pid] === pick))) return pick;
  const o = ownedColourways(pid); const e = Object.entries(o).sort((a, b) => b[1] - a[1] || (a[0] === STD ? 1 : -1));
  return e.length ? e[0][0] : STD;
}
/* ================= UTIL ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const fmtDate = t => new Date(t).toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'});
const fmtTime = t => new Date(t).toLocaleTimeString(undefined, {hour:'numeric', minute:'2-digit'});
const fmtBytes = b => { if (!b && b !== 0) return '—'; const u = ['B','KB','MB','GB','TB']; let i = 0; while (b >= 1024 && i < 4) { b /= 1024; i++; } return (i ? b.toFixed(b < 10 ? 1 : 0) : b) + ' ' + u[i]; };
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const LS = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const DEVICE = LS.get('bxt-device') || (() => { const d = uid(); LS.set('bxt-device', d); return d; })();

/* ================= PART REGISTRY ================= */
const P = {};
const CAT_LABEL = {blade:'Blade', over:'Over Blade', assist:'Assist Blade', ratchet:'Ratchet', bit:'Bit'};
function reg(cat, key, name, type, extra = {}) { const id = cat + ':' + key; P[id] = {id, cat, key, name, type: type || '', type0: type || '', ...extra}; return id; }
const TYPE_LABEL = {A: 'Attack', D: 'Defence', S: 'Stamina', B: 'Balance'};
function tags(p) {
  const line = p.cat === 'blade' || p.cat === 'assist' || p.cat === 'over' ? (p.line || (p.cat !== 'blade' ? 'CX' : '')) : '';
  const code = p.cat !== 'blade' && p.cat !== 'ratchet' ? p.code : '';
  return `<span class="tags">${p.cat === 'blade' && fixedR(p.id) ? '<span class="tag">Fixed ratchet</span>' : ''}${p.base ? '<span class="tag">Replica</span>' : ''}${line && !p.base ? `<span class="tag">${esc(line)}</span>` : ''}${code ? `<span class="tag">${esc(code)}</span>` : ''}${p.type ? `<span class="tag ty t-${p.type}">${TYPE_LABEL[p.type]}</span>` : ''}</span>`;
}
// Blades first added under their Hasbro name: same id, Takara name kept for the name toggle
const HB_FIRST = {'Gill Shark':'Shark Gill','Tackle Goat':'Goat Tackle','Knife Shinobi':'Shinobi Knife','Savage Bear':'Bear Scratch','Nether Incendio':'Hells Nether','Valor Bison':'Bison Burrow','Roar Tyranno':'Tyranno Roar'};
const TK_DUP = new Set(Object.values(HB_FIRST));
BLADES.forEach(([n, t, l]) => {
  if (TK_DUP.has(n)) return;
  if (HB_FIRST[n]) reg('blade', slug(n), HB_FIRST[n], t, {line: l, alt: n});
  else reg('blade', slug(n), n, t, {line: l, ...(HASBRO[n] ? {alt: HASBRO[n]} : {})});
});
ASSISTS.forEach(([c, n]) => reg('assist', c, n ? `${n} (${c})` : `Assist ${c}`, '', {code: c}));
OVERS.forEach(([c, n]) => reg('over', c, n ? `${n} (${c})` : `Over ${c}`, '', {code: c}));
RATCHETS.forEach(r => reg('ratchet', r, r, '', {code: r}));
BITS.forEach(([c, n, t]) => reg('bit', c, n ? `${n}` : `Bit ${c}`, t, {code: c}));
function bladeId(n) { const hf = Object.keys(HB_FIRST).find(k => HB_FIRST[k] === n); if (hf) n = hf; n = FROM_HASBRO[n] || n; const id = 'blade:' + slug(n); if (!P[id]) reg('blade', slug(n), n, ''); return id; }
const dn = p => (p.alt && S.settings?.naming !== 'takara') ? p.alt : p.name;
const pn = id => P[id] ? dn(P[id]) : id;
const SETS_X = SETS.map(([code, name, kind, line, combos, note]) => {
  const cs = combos.map(s => { const [b, a, r, t, o] = s.split('|'); return {blade: b ? bladeId(b) : '', over: o ? 'over:' + o : '', assist: a ? 'assist:' + a : '', ratchet: r ? 'ratchet:' + r : '', bit: t ? 'bit:' + t : ''}; });
  // Hasbro products sit under the series their blades belong to
  let ln = line, brand = '';
  if (line === 'Hasbro') { brand = 'Hasbro'; const bl = P[cs[0]?.blade]?.line; ln = ['BX', 'UX', 'CX'].includes(bl) ? bl : 'Other'; }
  return {key: code + '~' + slug(name), code: brand && code === 'Hasbro' ? 'Hasbro' : code, name, kind, line: ln, brand, note: note || '', combos: cs};
});
const SET_BY_KEY = Object.fromEntries(SETS_X.map(s => [s.key, s]));
const FIXED_R = new Set(FIXED_RATCHET_BLADES.map(bladeId));
// Map a saved part id onto the current catalogue (merged blades, old two-letter assists). Returns an array.
const canonPids = pid => { const a = PART_ALIAS[pid]; return !a ? [pid] : Array.isArray(a) ? a : [a]; };
const canonPid = pid => canonPids(pid)[0];
function comboParts(c) { return [c.blade, c.over, c.assist, c.ratchet, c.bit].filter(Boolean); }
function comboLabel(c) {
  const b = P[c.blade] ? pn(c.blade) : 'Blade?';
  const a = (c.over ? (P[c.over]?.code || '') : '') + (c.assist ? (P[c.assist]?.code || '') : '');
  const r = c.ratchet ? (P[c.ratchet]?.code || '') : '';
  const t = c.bit ? (P[c.bit]?.code || '') : '';
  return `${b} ${a}${r}${t}`.trim();
}

/* ================= PART ICONS (original generated art) ================= */
function partSVG(p) {
  if (!p) return '';
  const tc = `var(--vc, var(--tc))`;
  if (p.cat === 'blade') {
    const h = hash(p.name), n = 3 + (h % 4), rot = h % 60;
    let lobes = '';
    for (let k = 0; k < n; k++) {
      const a = rot + k * 360 / n;
      lobes += `<path transform="rotate(${a} 32 32)" d="M32 32 L30 5 Q44 4 54 15 Q49 22 40 26 Z" fill="${tc}" opacity="${k % 2 ? .78 : 1}"/>`;
    }
    const ini = dn(p).split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="${tc}" opacity=".14"/>${lobes}<circle cx="32" cy="32" r="12" fill="var(--surface)" stroke="${tc}" stroke-width="2"/><text x="32" y="36.5" text-anchor="middle" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="11" fill="var(--ink)">${esc(ini)}</text></svg>`;
  }
  if (p.cat === 'assist' || p.cat === 'over') {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="var(--line)" stroke-width="6"/><path d="M12 32 A20 20 0 0 1 32 12" stroke="var(--vc, var(--accent))" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M52 32 A20 20 0 0 1 32 52" stroke="var(--vc, var(--accent))" stroke-width="7" fill="none" stroke-linecap="round"/><text x="32" y="37" text-anchor="middle" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="13" fill="var(--ink)">${esc(p.code)}</text></svg>`;
  }
  if (p.cat === 'ratchet') {
    const [pr, ht] = p.code.split('-'); const n = /^\d$/.test(pr) ? (+pr || 10) : 8;
    let teeth = '';
    for (let k = 0; k < n; k++) teeth += `<rect x="30" y="7" width="4" height="8" rx="1" fill="var(--vc, var(--muted))" transform="rotate(${k * 360 / n} 32 32)"/>`;
    return `<svg viewBox="0 0 64 64" aria-hidden="true">${teeth}<circle cx="32" cy="32" r="18" fill="var(--surface)" stroke="var(--vc, var(--muted))" stroke-width="3"/><text x="32" y="35" text-anchor="middle" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="10" fill="var(--ink)">${esc(p.code)}</text><rect x="22" y="40" width="${Math.min(20, (+ht || 60) / 4.25)}" height="3" rx="1.5" fill="var(--accent)"/></svg>`;
  }
  if (p.cat === 'bit') {
    const nm = (p.name + ' ' + p.code).toLowerCase();
    let tip;
    if (/needle|spike/.test(nm)) tip = 'M22 36 L42 36 L32 58 Z';
    else if (/ball|orb|dot/.test(nm)) tip = 'M20 36 L44 36 Q44 58 32 58 Q20 58 20 36 Z';
    else if (/low flat|under flat|free flat/.test(nm)) tip = 'M16 36 L48 36 L46 48 L18 48 Z';
    else if (/flat|rush|accel|quake|cyclone|jolt|zap|level|turbo/.test(nm)) tip = 'M18 36 L46 36 L42 52 L22 52 Z';
    else tip = 'M20 36 L44 36 L38 54 L26 54 Z';
    const gear = /gear/.test(nm) ? `<path d="M16 30 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 v-4 h4 v4" stroke="var(--muted)" stroke-width="2" fill="none"/>` : '';
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="16" y="10" width="32" height="26" rx="6" fill="var(--surface)" stroke="var(--vc, var(--muted))" stroke-width="2.5"/>${gear}<path d="${tip}" fill="${tc}"/><text x="32" y="27" text-anchor="middle" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="${p.code.length > 2 ? 9 : 11}" fill="var(--ink)">${esc(p.code)}</text></svg>`;
  }
  return '';
}
// Part photos published with the app (part-photos.json next to index.html), seen by everyone.
// A player's own photos (S.photos) take priority over these.
let APP_PHOTOS = {}, APP_PHOTO_CREDIT = '';
// part-photos.json (standard photos) loads first; part-photos-colours.json (colourway photos) straight after
function loadAppPhotos(file, first) {
  return fetch(file, {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(j => {
    if (!j || typeof j.photos !== 'object') return;
    for (const [pid, src] of Object.entries(j.photos)) if (typeof src === 'string' && /^data:image\/(webp|png|jpeg);base64,/.test(src)) APP_PHOTOS[pid.includes('@') ? canonPid(pid.split('@')[0]) + '@' + pid.split('@')[1] : canonPid(pid)] = src;
    if (first) APP_PHOTO_CREDIT = typeof j.credit === 'string' && /^https:\/\//.test(j.credit) ? j.credit : '';
    if (typeof render === 'function' && S.settings) render(true);
  }).catch(() => {});
}
loadAppPhotos('part-photos.json', true).then(() => loadAppPhotos('part-photos-colours.json'));
// colour: a colourway name (see PART_COLOURS). Its own photo is used if there is one; otherwise the standard
// photo with a colour dot, or the drawn icon tinted to that colour.
function icon(pid, sz, colour) {
  const p = P[pid]; if (!p) return `<div class="pi"${sz ? ` style="--sz:${sz}px"` : ''}></div>`;
  if (colour === undefined && S.thumbs?.[pid]) colour = S.thumbs[pid];
  const bp = p.base ? P[p.base] : null;
  const vk = colour && colour !== STD ? pid + '@' + cslug(colour) : '';
  const vph = vk && (S.photos[vk] || APP_PHOTOS[vk]);
  const ph = vph || S.photos[pid] || (bp && S.photos[bp.id]) || APP_PHOTOS[pid] || (bp && APP_PHOTOS[bp.id]);
  const hex = vk ? colourHex(colour) : null;
  const st = [sz ? `--sz:${sz}px` : '', hex && !vph ? `--vc:${hex}` : ''].filter(Boolean).join(';');
  const dot = vk && !vph ? `<i class="pidot" style="background:${hex || 'var(--accent)'}" title="${esc(colour)}"></i>` : '';
  return `<div class="pi t-${p.type || 'U'}${vk ? ' var' : ''}"${st ? ` style="${st}"` : ''}${vk ? ` title="${esc(colour)}"` : ''}>${ph ? `<img src="${esc(ph)}" alt="">` : partSVG(bp || p)}${ph ? dot : ''}</div>`;
}

/* ================= STATE + SYNC ================= */
const DEFAULT_SETTINGS = {pointsToWin: 4, faultLimit: 2, sound: true, mode: 'casual', lastP: ['', ''], naming: 'hasbro', brand: 'hasbro', stadium: '', stadiumBrand: '', beyOrder: 'cycle', hideOrders: true, allowCombo: false, camFps: 60, recOn321: false, me: '', swapSides: false, rival: ['', ''], personalOnly: false, showRandom: true, randomAny: false, colors: ['blue', 'red'], setsOn: false, setsToWin: 2, fixedRatchet: []};
let S = {};
const CFG = window.BEYX_CONFIG || {};
// Sync works like the X-Wing dashboard: Netlify functions sign in with Discord and keep each saved item
// as its own blob (netlify/functions). It's all automatic: changes are pushed straight away, and other devices'
// changes are pulled on open, when the app comes back into view, and every 20 seconds while it's open.
// Everything also lives in localStorage, so it works offline and catches up when back online.
const SYNC_EVERY = 20000; // ms between checks for changes from other devices while the app is open
const Store = {
  mode: 'local', user: null, token: LS.get('bxt-auth', ''), docs: LS.get('bxt-docs', {}), status: 'Saved on this device only',
  etags: LS.get('bxt-etags', {}),     // id → server version last seen, so a sync only fetches what changed
  pending: LS.get('bxt-pending', {}), // id → 1 (save) or 0 (delete), not yet on the server
  busy: null, pushTimer: 0,
  get configured() { return CFG.cloudSync !== false && location.protocol !== 'file:'; },
  async init() {
    derive(); render();
    const h = location.hash;
    if (/[#&]autherr=/.test(h)) toast('Discord sign-in didn\'t work. Try again.');
    const m = /[#&]auth=([^&]+)/.exec(h);
    if (m) this.token = decodeURIComponent(m[1]);
    const bl = /[#&]blader=([A-Za-z0-9-]+)/.exec(h);
    if (m || bl || /autherr/.test(h)) history.replaceState(null, '', location.pathname + location.search);
    if (bl && !m) setTimeout(() => Blader.login(bl[1]), 0);
    this.user = this.readToken(this.token);
    if (!this.user) { this.token = ''; LS.set('bxt-auth', ''); }
    else LS.set('bxt-auth', this.token);
    if (!this.configured) { render(true); return; }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && this.user) this.connect(true); });
    window.addEventListener('online', () => this.user && this.connect(true));
    window.addEventListener('focus', () => this.user && this.connect(true));
    // last chance to send changes when the app is closed or put in the background
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && this.user && Object.keys(this.pending).length) this.push(true).catch(() => {}); });
    setInterval(() => { if (document.visibilityState === 'visible' && this.user) this.connect(true); }, SYNC_EVERY);
    await this.connect();
  },
  // The token is "payload.signature"; the server checks the signature, we only read the payload
  readToken(t) {
    try { const o = JSON.parse(atob(String(t).split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))); return o.exp > Date.now() && o.uid ? o : null; } catch { return null; }
  },
  async api(method, body, keepalive) {
    const text = body ? JSON.stringify(body) : undefined;
    const r = await fetch('/api/sync', {method, keepalive: !!keepalive && text.length < 60000, headers: {Authorization: 'Bearer ' + this.token, ...(body ? {'Content-Type': 'application/json'} : {})}, body: text});
    if (r.status === 401) { const e = new Error('signed-out'); e.auth = true; throw e; }
    if (!r.ok) throw new Error(await r.text() || 'HTTP ' + r.status);
    return r.json();
  },
  saveMeta() { LS.set('bxt-etags', this.etags); LS.set('bxt-pending', this.pending); },
  // Pull what changed on the server, then push local changes. Safe to call often; overlapping calls share one run.
  connect(quiet) {
    if (!this.user) { this.mode = 'local'; this.status = this.configured ? 'Signed out. Saved on this device only' : 'Saved on this device only'; render(true); return Promise.resolve(); }
    if (this.busy) return this.busy;
    if (!quiet || this.mode !== 'cloud') { this.status = 'Syncing…'; render(true); }
    this.busy = this.sync().then(() => { this.mode = 'cloud'; this.status = 'Synced to your account'; },
      e => {
        if (e.auth) { toast('Your sign-in has expired. Sign in with Discord again.'); return this.signOut(true); }
        this.status = navigator.onLine === false || e instanceof TypeError ? 'Can\'t reach the sync server. Changes are saved here and will sync later' : 'Sync error: ' + e.message;
      }).finally(() => { this.busy = null; render(true); });
    return this.busy;
  },
  async sync() {
    const uid = this.user.uid;
    // first sign-in on this device: everything made while signed out goes up to the account
    const {items} = await this.api('GET');
    const server = Object.fromEntries(items.map(x => [x.id, x.etag]));
    // (items the account already has keep the account's copy)
    const flag = 'bxt-migrated-' + uid;
    if (!LS.get(flag, false)) { Object.keys(this.docs).forEach(id => { if (!(id in server) && !(id in this.etags)) this.pending[id] = 1; }); LS.set(flag, true); this.saveMeta(); }
    let changed = false;
    // gone from the server (deleted on another device) and not changed here since
    for (const id of Object.keys(this.etags)) if (!(id in server) && !(id in this.pending)) { delete this.etags[id]; if (id in this.docs) { delete this.docs[id]; changed = true; } }
    // new or changed on the server
    let want = items.filter(x => this.etags[x.id] !== x.etag && !(x.id in this.pending)).map(x => x.id);
    while (want.length) {
      const r = await this.api('POST', {get: want.slice(0, 400)});
      for (const [id, v] of Object.entries(r.docs)) if (!(id in this.pending)) { this.docs[id] = v; this.etags[id] = r.etags[id]; changed = true; }
      want = [...r.more, ...want.slice(400)];
      if (!Object.keys(r.docs).length && r.more.length === want.length) break;
    }
    if (changed) { LS.set('bxt-docs', this.docs); derive(); }
    this.saveMeta();
    await this.push();
  },
  // Send queued saves and deletes, in batches that stay well under Netlify's request size limit
  async push(keepalive) {
    while (Object.keys(this.pending).length) {
      const put = [], del = []; let size = 0;
      for (const [id, op] of Object.entries(this.pending)) {
        if (op && id in this.docs) { const n = JSON.stringify(this.docs[id]).length; if (put.length && size + n > 3.5e6) continue; put.push({id, data: this.docs[id]}); size += n; }
        else del.push(id);
        if (put.length + del.length >= 200) break;
      }
      const snap = Object.fromEntries([...put.map(x => [x.id, JSON.stringify(x.data)]), ...del.map(id => [id, null])]);
      const r = await this.api('PUT', {put, del}, keepalive);
      for (const [id, v] of Object.entries(snap)) {
        // leave it queued if it changed again while the request was in flight
        if (v === null ? !(id in this.docs) : JSON.stringify(this.docs[id]) === v) delete this.pending[id];
        if (v === null) delete this.etags[id]; else if (r.etags[id]) this.etags[id] = r.etags[id];
      }
      this.saveMeta();
    }
  },
  queue(id, op) {
    if (!this.user) return;
    this.pending[id] = op; this.saveMeta();
    clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.connect(true), 400);
  },
  put(id, data) { this.docs[id] = data; LS.set('bxt-docs', this.docs); derive(); this.queue(id, 1); },
  del(id) { delete this.docs[id]; LS.set('bxt-docs', this.docs); derive(); this.queue(id, 0); },
  signIn() {
    if (!this.configured) return toast('Signing in only works on the hosted app (Netlify).');
    signInSheet();
  },
  discord() { location.href = '/api/discord-login'; },
  // sign in with a token from Discord or a Blader code
  useToken(t) {
    const u = this.readToken(t); if (!u) return false;
    this.token = t; this.user = u; LS.set('bxt-auth', t); this.connect(); render(true); return true;
  },
  async signOut(expired) {
    if (!expired && Object.keys(this.pending).length) { try { await this.push(); } catch {} }
    // don't leave this account's data behind for the next person who signs in here
    this.token = ''; this.user = null; this.docs = {}; this.etags = {}; this.pending = {};
    ['bxt-auth', 'bxt-docs', 'bxt-etags', 'bxt-pending'].forEach(k => LS.set(k, k === 'bxt-auth' ? '' : {}));
    this.mode = 'local'; this.status = 'Signed out. Saved on this device only'; derive(); render(true);
  },
  get profile() { return {name: this.user?.name || 'Discord user', avatar: this.user?.avatar || ''}; }
};
// Saved data from older catalogues: renamed sets, merged blades and split CX assists are mapped on read.
// The new ids are written back the next time that item is saved.
function canonColl(c) {
  const out = {sets: {}, extra: {}};
  for (const [k, q] of Object.entries(c?.sets || {})) { const nk = SET_ALIAS[k] || k; out.sets[nk] = (out.sets[nk] || 0) + q; }
  for (const [pid, n] of Object.entries(c?.extra || {})) canonPids(pid).forEach(id => out.extra[id] = (out.extra[id] || 0) + n);
  return out;
}
function canonCombo(v) {
  const c = {...v, blade: canonPid(v.blade || '')};
  if (c.assist && PART_ALIAS[c.assist]) { const [o, a] = canonPids(c.assist); c.over = o; c.assist = a; }
  return c;
}
function derive() {
  const d = Store.docs;
  S = {settings: {...DEFAULT_SETTINGS, ...(d.settings || {})}, coll: canonColl(d.collection), thumbs: {...(d.thumbs || {})}, photos: {}, pstats: {},
       combos: [], decks: [], players: [], matches: [], tourneys: [], clips: []};
  S.settings.fixedRatchet = (S.settings.fixedRatchet || []).map(canonPid);
  for (const [k, v] of Object.entries(d)) {
    if (!v || !v.kind) continue;
    if (v.kind === 'part' && !P[v.pid]) reg(v.cat, v.key, v.name, v.type || (v.base && P[v.base] ? P[v.base].type0 : '') || '', {code: v.code || v.name, custom: true, line: 'Custom', base: v.base ? canonPid(v.base) : ''});
    if (v.kind === 'photo') S.photos[canonPid(v.pid)] = v.src;
    if (v.kind === 'pstat') S.pstats[canonPid(v.pid)] = v.vals;
    if (v.kind === 'combo') S.combos.push(canonCombo(v));
    if (v.kind === 'deck') S.decks.push(v);
    if (v.kind === 'player') S.players.push(v);
    if (v.kind === 'match') S.matches.push(v);
    if (v.kind === 'tourney') S.tourneys.push(v);
    if (v.kind === 'clip') S.clips.push(v);
  }
  S.combos.sort((a, b) => b.created - a.created); S.decks.sort((a, b) => b.created - a.created);
  S.players.sort((a, b) => a.name.localeCompare(b.name)); S.matches.sort((a, b) => b.date - a.date);
  S.tourneys.sort((a, b) => (b.date || '').localeCompare(a.date || '')); S.clips.sort((a, b) => b.date - a.date);
  for (const p of Object.values(P)) p.type = p.type0 || '';
  for (const [pid, t] of Object.entries(d.types || {})) { const id = canonPid(pid); if (P[id]) P[id].type = t; }
  S.counts = ownedCounts();
}
// Player colour swatches: [light-theme colour, dark-theme colour]
const SWATCHES = {
  blue: ['Blue', '#2A48F5', '#7088FF'], red: ['Red', '#E2432A', '#FF6B4F'], green: ['Green', '#0F9467', '#2EC48C'],
  purple: ['Purple', '#8B4CE0', '#B184F7'], orange: ['Orange', '#D9690B', '#FF9A3D'], teal: ['Teal', '#0B8DA1', '#2CC6DA'],
  pink: ['Pink', '#D2367A', '#F26AA8'], gold: ['Gold', '#B28100', '#EBC23C'], lime: ['Lime', '#5E9B0A', '#9BD93A'],
  slate: ['Slate', '#4B5568', '#A7B2C6'],
};
let appliedColors = '';
function applyColors() {
  const c = (S.settings.colors || ['blue', 'red']).map((k, i) => SWATCHES[k] ? k : ['blue', 'red'][i]);
  const key = c.join(); if (key === appliedColors) return; appliedColors = key;
  const [a, b] = c.map(k => SWATCHES[k]);
  const light = `--p1:${a[1]};--p1-soft:color-mix(in srgb,${a[1]} 13%,#fff);--p2:${b[1]};--p2-soft:color-mix(in srgb,${b[1]} 13%,#fff)`;
  const dark = `--p1:${a[2]};--p1-soft:color-mix(in srgb,${a[2]} 20%,#161B24);--p2:${b[2]};--p2-soft:color-mix(in srgb,${b[2]} 20%,#161B24)`;
  let st = document.getElementById('pcolors');
  if (!st) { st = document.createElement('style'); st.id = 'pcolors'; document.head.appendChild(st); }
  st.textContent = `:root{${light}}@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${dark}}}:root[data-theme="dark"]{${dark}}`;
}
function saveSettings(patch) { Store.put('settings', {...S.settings, ...patch}); }
function saveColl(c) { Store.put('collection', c); }
function ownedCounts() {
  const c = {};
  for (const [k, q] of Object.entries(S.coll.sets || {})) { const s = SET_BY_KEY[k]; if (!s || !q) continue; s.combos.forEach(cb => comboParts(cb).forEach(pid => c[pid] = (c[pid] || 0) + q)); }
  for (const [pid, n] of Object.entries(S.coll.extra || {})) c[pid] = Math.max(0, (c[pid] || 0) + n);
  return c;
}
const player = id => S.players.find(p => p.id === id);
const pname = id => player(id)?.name || 'Unknown';
const combo = id => S.combos.find(c => c.id === id);
const deck = id => S.decks.find(d => d.id === id);

/* ================= LOCAL VIDEO STORE ================= */
const IDB = {
  db: null,
  open() { if (this.db) return Promise.resolve(this.db); return new Promise((res, rej) => { const r = indexedDB.open('bxt-clips', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(this.db = r.result); r.onerror = () => rej(r.error); }); },
  async tx(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('clips', mode); const st = t.objectStore('clips'); const r = fn(st); t.oncomplete = () => res(r?.result); t.onerror = () => rej(t.error); }); },
  put(k, v) { return this.tx('readwrite', s => s.put(v, k)); },
  get(k) { return this.tx('readonly', s => s.get(k)); },
  del(k) { return this.tx('readwrite', s => s.delete(k)); },
  keys() { return this.tx('readonly', s => s.getAllKeys()); }
};
let localClips = new Set();
const clipURLs = {};
async function refreshLocalClips() { try { localClips = new Set(await IDB.keys()); } catch { localClips = new Set(); } }
async function clipURL(id) { if (clipURLs[id]) return clipURLs[id]; const b = await IDB.get(id); if (!b) return null; return clipURLs[id] = URL.createObjectURL(b); }

/* ================= UI PRIMITIVES ================= */
let toastT;
function toast(msg) { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
let sheetClose = null;
function openSheet(title, body, onClose) {
  $('#layer').innerHTML = `<div class="sheet-back" data-a="sheet-bg"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-h"><h2>${esc(title)}</h2><button class="btn ghost sm" data-a="sheet-close" aria-label="Close">${I.x}</button></div><div class="sheet-b" id="sheetBody">${body}</div></div></div>`;
  sheetClose = onClose || null;
}
function setSheet(body) { const b = $('#sheetBody'); if (b) b.innerHTML = body; }
function closeSheet() { $('#layer').innerHTML = ''; const f = sheetClose; sheetClose = null; f && f(); }
function confirmSheet(title, msg, yesLabel, onYes) {
  openSheet(title, `<p>${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="confirm-yes">${esc(yesLabel)}</button></div>`);
  pendingConfirm = onYes;
}
let pendingConfirm = null;

const I = {
  stadium: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="9" ry="6"/><ellipse cx="12" cy="12" rx="4" ry="2.5"/><path d="M3 12v2c0 3.3 4 6 9 6s9-2.7 9-6v-2"/></svg>',
  score: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>',
  build: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
  coll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="M15.5 10.5l6-3.5v10l-6-3.5z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="8" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="8" cy="16" r="1.4" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  rec: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="currentColor"/></svg>',
  undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
  timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  starF: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M4 20h16"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
  sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 20v-4h-4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

/* ================= NAV ================= */
const VIEWS = [
  ['score', 'Score', I.score], ['build', 'Build', I.build], ['collection', 'Collection', I.coll], ['insights', 'Insights', I.stats],
  ['tournaments', 'Tourneys', I.trophy], ['players', 'Players', I.users], ['clips', 'Clips', I.video], ['prefs', 'Setup', I.gear]
];
let view = 'score';
function routeFromHash() { const h = location.hash.slice(1); view = VIEWS.some(v => v[0] === h) ? h : 'score'; }
let menuOpen = false, slideDir = 0;
const sideOrder = () => S.settings.swapSides ? [1, 0] : [0, 1];
function liveScore() {
  if (Live.on && Live.view) { const v = Live.view; const n = i => esc((v.players[i]?.name || 'P' + (i + 1)).split(' ')[0]); return `<button class="livepill" data-a="nav" data-v="score" aria-label="Live match score">${v.done ? '<span class="lp-done">Final</span>' : '<i class="lvdot"></i>'}<span class="lp-n" style="color:var(--p1)">${n(0)}</span><b class="num">${v.st.score[0]}</b><span class="muted">–</span><b class="num">${v.st.score[1]}</b><span class="lp-n" style="color:var(--p2)">${n(1)}</span></button>`; }
  if (!M || (!M.p[0] && !M.p[1] && !M.rounds.length)) return '';
  const st = replay(); const n = i => esc((M.p[i] ? pname(M.p[i]) : 'P' + (i + 1)).split(' ')[0]);
  const [a, b] = sideOrder();
  return `<button class="livepill" data-a="nav" data-v="score" aria-label="Current match score">${M.done ? '<span class="lp-done">Final</span>' : Cam.recording ? '<i class="lp-rec" aria-label="Recording"></i>' : ''}${setsNeed() > 1 ? `<span class="lp-sets num">${st.sets[a]}–${st.sets[b]}</span>` : ''}<span class="lp-n" style="color:var(--p${a + 1})">${n(a)}</span><b class="num">${st.score[a]}</b><span class="muted">–</span><b class="num">${st.score[b]}</b><span class="lp-n" style="color:var(--p${b + 1})">${n(b)}</span></button>`;
}
const VIEW_NAME = {tournaments: 'Tournaments', prefs: 'Settings'};
function renderNav() {
  const cur = VIEWS.find(v => v[0] === view);
  document.documentElement?.classList.toggle('noscroll', menuOpen);
  $('#nav').innerHTML = `<header class="topbar">
    <div class="tb-left">${acctChip()}<div class="tb-title"><span class="tb-logo">BEY<b>X</b></span><span class="tb-sec">${VIEW_NAME[cur[0]] || cur[1]}</span></div></div>
    <nav class="tabs" aria-label="Sections">${VIEWS.filter(([k]) => k !== 'prefs').map(([k, l, ic]) => `<button class="tab" data-a="nav" data-v="${k}"${view === k ? ' aria-current="page"' : ''}>${ic}<span>${VIEW_NAME[k] || l}</span></button>`).join('')}</nav>
    <div class="tb-right">${liveScore()}
    <button class="iconbtn" data-a="nav" data-v="prefs" aria-label="Settings"${view === 'prefs' ? ' aria-current="page"' : ''}>${I.gear}</button>
    <button class="iconbtn menubtn" data-a="menu" aria-label="${menuOpen ? 'Close menu' : 'Menu'}" aria-expanded="${menuOpen}">${menuOpen ? I.x : I.menu}</button></div>
  </header>
  ${menuOpen ? `<div class="menu-back" data-a="menu-close"></div><nav class="menu" aria-label="Sections">${VIEWS.map(([k, l, ic]) => `<button class="menuitem" data-a="nav" data-v="${k}"${view === k ? ' aria-current="page"' : ''}>${ic}<span>${VIEW_NAME[k] || l}</span></button>`).join('')}<div class="menu-hint">Swipe left or right on any screen to move to the next one.</div></nav>` : ''}`;
  fitHeader();
}
function fitHeader() {
  const hb = $('.topbar'); if (!hb || !hb.querySelector) return;
  const tabs = hb.querySelector('.tabs'), L = hb.querySelector('.tb-left'), R = hb.querySelector('.tb-right');
  if (!tabs || !L || !R) return;
  // Try, in order: full labels truly centred, full labels centred in the space left over, then the same with icons only, then the menu.
  const W = () => hb.clientWidth - 24;
  const sym = () => tabs.scrollWidth + Math.max(L.scrollWidth, R.scrollWidth) * 2 + 40 <= W();
  const asym = () => tabs.scrollWidth + L.scrollWidth + R.scrollWidth + 40 <= W();
  hb.classList.remove('t-full', 't-icons', 't-menu', 't-asym');
  for (const mode of ['t-full', 't-icons']) {
    hb.classList.add(mode);
    if (sym()) return;
    hb.classList.add('t-asym');
    if (asym()) return;
    hb.classList.remove(mode, 't-asym');
  }
  hb.classList.add('t-menu');
}
let fitRaf = 0;
window.addEventListener('resize', () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitHeader); });
function go(v, dir) {
  menuOpen = false; slideDir = dir || 0;
  if (view === v) { render(); return; }
  try { history.replaceState(null, '', '#' + v); } catch {}
  view = v; render(); window.scrollTo(0, 0);
}
let lastRenderKey = '';
function acctChip() {
  if (Store.user) { const p = Store.profile; return `<button class="avbtn" data-a="nav" data-v="prefs" title="Signed in as ${esc(p.name)}" aria-label="Account">${p.avatar ? `<img src="${esc(p.avatar)}" alt="">` : `<span>${esc(p.name[0] || '?')}</span>`}</button>`; }
  return Store.configured ? `<button class="btn sm discord" data-a="signin">Sign in</button>` : '';
}
function render(fromSync) {
  try { applyColors(); } catch {}
  // don't wipe an open picker/sheet on background sync
  renderNav();
  const scroll = window.scrollY;
  const fn = {score: vScore, build: vBuild, collection: vCollection, insights: vInsights, tournaments: vTourneys, players: vPlayers, clips: vClips, prefs: vPrefs}[view];
  $('#view').innerHTML = `<div class="wrap${slideDir ? (slideDir > 0 ? ' in-next' : ' in-prev') : ''}">${fn()}</div>`;
  slideDir = 0;
  if (view === 'clips') hydrateClips();
  if (Cam.stream) Cam.paintQS();
  scheduleGhosts();
  if (fromSync) window.scrollTo(0, scroll);
}

/* ================= SCORER ================= */
let M = LS.get('bxt-live', null);
function freshMatch() {
  const s = S.settings;
  const last = s.lastP || ['', ''];
  let pp = [...last].map(id => player(id) ? id : '');
  if (s.me && player(s.me)) { const opp = pp.find(id => id && id !== s.me) || ''; pp = [s.me, opp]; }
  M = {id: uid(), sets: s.setsOn ? Math.max(2, s.setsToWin || 2) : 1, mode: s.mode || 'casual', p: pp, deck: ['', ''], combo: ['', ''],
       lu: [emptyLU(), emptyLU()], om: ['cycle', 'fixed', 'pick'].includes(s.beyOrder) ? s.beyOrder : 'cycle', hide: s.hideOrders !== false,
       stadium: s.stadium || '', rounds: [], tid: '', started: Date.now(), done: false, ptw: s.pointsToWin, fl: s.faultLimit};
  persistLive();
}
// Stadium picker: Hasbro / Takara Tomy filter (defaults to your Collection brand), choice remembered for next time
function stadiumSheet(forLive) {
  const b = S.settings.stadiumBrand || (S.settings.brand === 'takara' ? 'takara' : S.settings.brand === 'all' ? 'all' : 'hasbro');
  const cur = forLive ? (Live.view?.set.stadium || '') : (M?.stadium || '');
  const list = STADIUMS.filter(x => b === 'all' || x[2] === b || x[2] === 'any');
  openSheet('Stadium', `<div class="stsheet" style="display:flex;flex-direction:column;gap:10px">
    <div class="seg" role="group" aria-label="Brand">${[['hasbro', 'Hasbro'], ['takara', 'Takara Tomy'], ['all', 'Both']].map(([k, l]) => `<button data-a="stbrand" data-v="${k}" data-i="${forLive ? 1 : 0}" aria-pressed="${b === k}">${l}</button>`).join('')}</div>
    <div class="clist">${list.map(x => `<button class="citem pickable${cur === x[0] ? ' sel' : ''}" data-a="stpick" data-v="${x[0]}" data-i="${forLive ? 1 : 0}"><div class="t"><b>${esc(x[1])}</b><small class="muted">${[x[3], x[4]].filter(Boolean).map(esc).join(' · ')}</small></div>${cur === x[0] ? '<span class="chip on">In use</span>' : ''}</button>`).join('')}</div>
    ${cur ? `<button class="btn ghost" data-a="stpick" data-v="" data-i="${forLive ? 1 : 0}">Don't record a stadium</button>` : ''}</div>`);
}
// Start a new match with the same players' lineups (decks kept, orders cleared)
function freshFrom(keep, withPlayers) {
  keep = keep || {p: ['', '']};
  freshMatch();
  if (withPlayers && keep.p) M.p = [...keep.p];
  M.tid = keep.pair ? '' : keep.tid; // a tournament pairing doesn't carry over to the next match
  M.ltp = null;
  if (keep.stadium !== undefined) M.stadium = keep.stadium;
  M.lu = (keep.lu || [emptyLU(), emptyLU()]).map(l => ({...emptyLU(), kind: l.kind, deck: l.deck, name: l.name, combos: [...(l.combos || [])]}));
  syncDeckField(); persistLive();
}
function persistLive() { LS.set('bxt-live', M); }
const setsNeed = () => (M && M.sets > 1) ? M.sets : 1;
function replay() {
  const st = {score: [0, 0], faults: [0, 0], deckIdx: [...(M.deckIdx0 || [0, 0])], sets: [0, 0], setLog: [], pts: [0, 0]};
  const need = setsNeed();
  for (const r of M.rounds) {
    if (r.t === 'fault') { st.faults[r.s]++; continue; }
    if (r.t === 'minus') { st.score[r.s] = Math.max(0, st.score[r.s] - 1); st.pts[r.s] = Math.max(0, st.pts[r.s] - 1); continue; }
    st.score[r.s] += r.pts; st.pts[r.s] += r.pts; st.faults = [0, 0];
    if (need > 1 && st.score[r.s] >= M.ptw) {
      st.sets[r.s]++; st.setLog.push([...st.score]);
      if (st.sets[r.s] < need) st.score = [0, 0]; // next set starts from 0; the deciding set's score stays on screen
    }
  }
  return st;
}
/* ---- Lineups: which deck each player brought, and the order they play it in ----
   kind: ''        not chosen yet
         'deck'    a saved deck            (combos = its 3 combos)
         'quick'   a one-off Quick deck    (combos + optional name, not saved)
         'combo'   a single combo          (only when "Allow single combos" is on)
         'none'    Untracked: don't record this player's beys
   Orders: om 'cycle' = set an order, reshuffle after every 3 rounds; 'fixed' = set once; 'pick' = tap the bey each round.
   orders[c] is the order for cycle c (rounds 3c+1 … 3c+3). Launch-error penalty points don't count as rounds. */
function emptyLU() { return {kind: '', deck: '', name: '', combos: [], orders: [], pick: ''}; }
function ensureLU() {
  if (!M || M.lu) return;
  // a match saved by the previous version: carry its decks / combos over, using the current settings
  M.om = ['cycle', 'fixed', 'pick'].includes(S.settings.beyOrder) ? S.settings.beyOrder : 'cycle'; M.hide = S.settings.hideOrders !== false;
  M.lu = [0, 1].map(i => {
    const d = deck(M.deck?.[i]);
    if (d) { const k = (M.deckIdx0 || [0, 0])[i] || 0; const cs = [...d.combos]; return {...emptyLU(), kind: 'deck', deck: d.id, combos: cs, orders: [[...cs.slice(k), ...cs.slice(0, k)]]}; }
    if (M.combo?.[i] && combo(M.combo[i])) return {...emptyLU(), kind: 'combo', combos: [M.combo[i]]};
    return emptyLU();
  });
}
const isDeckLU = l => l.kind === 'deck' || l.kind === 'quick';
function realRounds() { return M.rounds.filter(r => r.t !== 'fault' && r.t !== 'minus' && r.t !== 'penalty').length; }
function cyclePos() { const r = realRounds(); return {r, c: Math.floor(r / 3), pos: r % 3}; }
function orderNow(i) { const l = M.lu[i]; if (!isDeckLU(l) || M.om === 'pick') return null; const {c} = cyclePos(); return M.om === 'fixed' ? l.orders[0] || null : l.orders[c] || null; }
function liveCombo(i) {
  ensureLU(); const l = M.lu[i];
  if (l.kind === 'combo') return combo(l.combos[0]) || null;
  if (!isDeckLU(l)) return null;
  if (M.om === 'pick') return combo(l.pick) || null;
  const o = orderNow(i); return o ? combo(o[cyclePos().pos]) || null : null;
}
// What still has to happen before the next round can be scored, for player i ('' when ready)
function luNeeds(i) {
  ensureLU(); const l = M.lu[i];
  if (!l.kind) return 'deck';
  if (l.kind === 'combo') return l.combos[0] && combo(l.combos[0]) ? '' : 'deck';
  if (!isDeckLU(l)) return '';
  if (M.om === 'pick') return l.pick ? '' : 'pick';
  if (!l.orders[0]) return 'order';
  if (M.om === 'cycle' && !orderNow(i)) return 'reshuffle';
  return '';
}
function luName(i) { const l = M.lu[i]; return l.kind === 'deck' ? (deck(l.deck)?.name || 'Deck') : l.kind === 'quick' ? (l.name || 'Quick deck') : l.kind === 'combo' ? 'Single combo' : l.kind === 'none' ? 'Untracked' : ''; }
function syncDeckField() { M.deck = M.lu.map(l => l.kind === 'deck' ? l.deck : ''); M.combo = M.lu.map(l => l.kind === 'combo' ? l.combos[0] || '' : ''); }
function setLU(i, l) { M.lu[i] = {...emptyLU(), ...l}; syncDeckField(); persistLive(); render(); }
// The 3 cards for a player: past rounds of this cycle face up, the current one face up once both are ready,
// later ones face down when orders are hidden
function luCards(i) {
  const l = M.lu[i], o = orderNow(i); if (!o) return '';
  const {pos} = cyclePos(); const ready = !luNeeds(0) && !luNeeds(1);
  return `<div class="lucards">${o.map((cid, k) => {
    const c = combo(cid); const show = k < pos || (k === pos && ready) || (k > pos && !M.hide);
    const cls = k < pos ? 'done' : k === pos ? 'now' : 'later';
    return `<div class="lucard ${cls}${show ? '' : ' hidden'}"><span class="eyebrow num">${k + 1}</span>${show && c ? `${icon(c.blade, 34)}<small>${esc(comboLabel(c))}</small>` : `<div class="qmark">?</div><small>${k === pos ? 'Locked in' : 'Hidden'}</small>`}</div>`;
  }).join('')}</div>`;
}
function luSelect(i) {
  const pid = M.p[i]; const mine = S.decks.filter(d => pid && d.owner === pid), other = S.decks.filter(d => !(pid && d.owner === pid));
  const opt = d => `<option value="deck:${d.id}">${esc(d.name)}${d.owner && d.owner !== pid ? ` (${esc(pname(d.owner))})` : ''}</option>`;
  return `<select data-ch="lineup" data-i="${i}" aria-label="Deck for player ${i + 1}"><option value="">Choose a deck…</option>
    ${mine.length ? `<optgroup label="${esc(pname(pid))}'s decks">${mine.map(opt).join('')}</optgroup>` : ''}
    ${other.length ? `<optgroup label="${mine.length ? 'Other decks' : 'Decks'}">${other.map(opt).join('')}</optgroup>` : ''}
    <optgroup label="Other"><option value="quick">Quick deck…</option><option value="none">Untracked (don't record beys)</option>${S.settings.allowCombo ? '<option value="combo">Single combo…</option>' : ''}</optgroup></select>`;
}
// The "Beys in play" column for one player
function luPanel(i) {
  ensureLU(); const l = M.lu[i], need = luNeeds(i), started = M.rounds.length > 0 && !M.done;
  const who = esc(M.p[i] ? pname(M.p[i]) : 'Player ' + (i + 1));
  if (!l.kind) return luSelect(i);
  const head = `<div class="luhead"><b>${esc(luName(i))}</b>${started ? '' : `<button class="btn sm ghost" data-a="luchange" data-i="${i}">Change</button>`}</div>`;
  if (l.kind === 'none') return head + `<div class="muted" style="font-size:.85rem">Beys aren't recorded for ${who}.</div>`;
  if (l.kind === 'combo') return head + `<select data-ch="combo" data-i="${i}" aria-label="Bey for player ${i + 1}"><option value="">Which bey?</option>${S.combos.map(c => `<option value="${c.id}"${c.id === l.combos[0] ? ' selected' : ''}>${esc(comboLabel(c))}</option>`).join('')}</select>`;
  if (M.om === 'pick') return head + `<div class="muted" style="font-size:.82rem">Tap the bey ${who} is launching${need ? '' : ''}:</div><div class="combochips">${l.combos.map(cid => { const c = combo(cid); return c ? `<button class="cchip" data-a="lupick" data-i="${i}" data-v="${cid}" aria-pressed="${l.pick === cid}">${icon(c.blade)}<span>${esc(comboLabel(c))}</span></button>` : ''; }).join('')}</div>`;
  const {pos} = cyclePos();
  let act = '';
  if (need === 'order') act = `<button class="btn primary sm" data-a="luorder" data-i="${i}">Set ${who}'s order</button>`;
  else if (need === 'reshuffle') act = `<button class="btn primary sm" data-a="luorder" data-i="${i}">Set ${who}'s order for rounds ${realRounds() + 1}–${realRounds() + 3}</button>`;
  else if (pos === 0 && !M.done && (M.om === 'cycle' || realRounds() === 0)) act = `<button class="btn sm ghost" data-a="luorder" data-i="${i}">Change order</button>`;
  return head + luCards(i) + act;
}
// Banner shown above the scorer when something has to happen before the next round
function luBanner() {
  if (M.done) return '';
  const needs = [0, 1].map(luNeeds);
  if (!needs[0] && !needs[1]) return '';
  const {r} = cyclePos();
  const n = i => esc(M.p[i] ? pname(M.p[i]) : 'Player ' + (i + 1));
  const msg = needs.includes('reshuffle') ? `Round ${r + 1}: each bey has battled. Each player sets their order again (the same order is fine).`
    : needs.includes('order') ? (M.hide ? 'Each player sets their order in secret. Pass the phone when it asks.' : 'Set each player\'s order of play.')
    : needs.includes('pick') ? 'Tap the bey each player is launching.' : 'Choose a deck for each player.';
  return `<div class="lubanner" role="status"><b>${msg}</b><span class="muted">${needs.map((x, i) => x ? `${n(i)}: ${({deck: 'choose a deck', order: 'set order', reshuffle: 'set order again', pick: 'pick a bey'})[x]}` : `${n(i)}: ready`).join(' · ')}</span></div>`;
}
// After every 3rd round: pause until each player has submitted their order again (the same order is allowed)
function newOrderPrompt() {
  if (!M || M.done || ORD) return;
  const need = [0, 1].map(luNeeds);
  if (!need.includes('reshuffle')) { if ($('#layer .nop')) closeSheet(); return; }
  const {r} = cyclePos(), n = i => esc(M.p[i] ? pname(M.p[i]) : 'Player ' + (i + 1));
  const row = i => need[i] === 'reshuffle'
    ? `<div class="noprow"><b>${n(i)}</b><button class="btn primary" data-a="luorder" data-i="${i}">Set ${n(i)}'s order</button></div>`
    : `<div class="noprow"><b>${n(i)}</b><span class="chip good">${M.lu[i].kind === 'none' ? 'Untracked' : 'Ready'}</span></div>`;
  const body = `<div class="nop" style="display:flex;flex-direction:column;gap:12px"><div class="muted">Each bey has battled once. Before round ${r + 1}, each player sets the order of their 3 beys again. Using the same order as before is fine, but it has to be submitted.${M.hide ? ' It\'s private: you\'ll be asked to pass the phone.' : ''}</div>${row(0)}${row(1)}</div>`;
  openSheet(`Round ${r} done: set orders`, body);
}
/* ---- Private order screen (pass the phone) ---- */
let ORD = null;
const ordItem = cid => { const c = combo(cid); return c ? {id: cid, label: comboLabel(c), blade: c.blade, parts: comboParts(c)} : null; };
function openOrder(i) {
  ensureLU(); const l = M.lu[i]; if (!isDeckLU(l)) return;
  const {r} = cyclePos();
  ORD = {i, step: M.hide ? 'cover' : 'pick', picked: [], items: l.combos.map(ordItem).filter(Boolean), who: M.p[i] ? pname(M.p[i]) : 'Player ' + (i + 1), opp: M.p[1 - i] ? pname(M.p[1 - i]) : 'the other player', r};
  paintOrder();
}
function paintOrder() {
  if (!ORD) { $('#layer').innerHTML = ''; return; }
  const {step, picked, items, r} = ORD;
  const who = esc(ORD.who), opp = esc(ORD.opp);
  const item = id => items.find(x => x.id === id);
  let body;
  if (step === 'cover') body = `<div class="eyebrow">Secret order</div><h2 style="font-size:1.5rem">Hand the phone to ${who}</h2>
      <div class="muted">${opp}, look away. ${who} will set the order their beys battle in${r ? ' for the next 3 rounds' : ''}.</div>
      <div class="row" style="justify-content:center"><button class="btn primary" data-a="ord-show">I'm ${who}, show my beys</button><button class="btn ghost" data-a="ord-cancel">Cancel</button></div>`;
  else if (step === 'done') body = `<div class="eyebrow">Order locked</div><h2 style="font-size:1.5rem">Locked in</h2>
      <div class="muted">Hand the phone back. ${opp} only sees each bey when it's up.</div>
      <div class="row" style="justify-content:center"><button class="btn primary" data-a="ord-close">Done</button></div>`;
  else body = `<div class="eyebrow">${who} · ${r ? `rounds ${r + 1}–${r + 3}` : 'order of play'}</div><h2 style="font-size:1.3rem">Tap your beys in the order they'll battle</h2>
      <div class="ordslots">${[0, 1, 2].map(k => { const c = item(picked[k]); return `<div class="ordslot${c ? ' on' : ''}"><span class="eyebrow num">${k + 1}</span>${c ? `${icon(c.blade, 40)}<small>${esc(c.label)}</small>` : '<small class="muted">—</small>'}</div>`; }).join('')}</div>
      <div class="clist">${items.map(c => { const k = picked.indexOf(c.id); return `<button class="citem pickable${k >= 0 ? ' sel' : ''}" data-a="ord-tap" data-v="${c.id}"><div class="icons">${c.parts.map(p => icon(p)).join('')}</div><div class="t"><b>${esc(c.label)}</b></div>${k >= 0 ? `<span class="chip on num">${k + 1}</span>` : ''}</button>`; }).join('')}</div>
      <div class="row" style="justify-content:center"><button class="btn ghost" data-a="ord-reset">Reset</button></div>
      <div class="row" style="justify-content:center"><button class="btn primary" data-a="ord-lock"${picked.length === items.length ? '' : ' disabled'}>Lock in</button><button class="btn ghost" data-a="ord-cancel">Cancel</button></div>`;
  $('#layer').innerHTML = `<div class="overlay ordlay"><div class="winbox ordbox" role="dialog" aria-label="Set order">${body}</div></div>`;
}
function lockOrder() {
  if (ORD.live) { const order = [...ORD.picked]; ORD = null; $('#layer').innerHTML = ''; Live.act('order', {order}); return; }
  const {i, picked} = ORD, l = M.lu[i]; const {c, r} = cyclePos();
  const slot = M.om === 'fixed' ? 0 : c;
  l.orders = [...l.orders]; l.orders[slot] = [...picked];
  if (r === 0) l.orders.length = 1; // (re)setting before the match starts
  persistLive();
  if (M.hide) { ORD.step = 'done'; paintOrder(); } else { ORD = null; $('#layer').innerHTML = ''; newOrderPrompt(); }
  render();
}
/* ================= BLADER CODE ACCOUNTS (no Discord needed) =================
   A nickname plus an 8-character code (netlify/functions/blader.mjs). The code is the login, so it's shown
   with a QR code that opens the app signed in. A signed-in player can keep bladers in their Family to see or
   reset a lost code. */
const Blader = {
  async call(method, body) {
    const r = await fetch('/api/blader', {method, headers: {...(Store.token ? {Authorization: 'Bearer ' + Store.token} : {}), ...(body ? {'Content-Type': 'application/json'} : {})}, body: body ? JSON.stringify(body) : undefined});
    const j = await r.json().catch(() => ({error: r.status === 404 || r.status === 405
      ? 'Blader accounts aren\'t switched on for this site yet: the file netlify/functions/blader.mjs is missing from the latest deploy. Upload it to GitHub and let Netlify redeploy.'
      : 'Server error (' + r.status + ')'}));
    return {ok: r.ok, status: r.status, ...j};
  },
  async create(name) {
    const r = await this.call('POST', {op: 'create', name}).catch(() => null);
    if (!r?.ok) return toast(r?.error || 'Couldn\'t create the account');
    LS.set('bxt-blader-code', r.code);
    Store.useToken(r.token); codeSheet(r.name, r.code, true);
  },
  async login(code) {
    const r = await this.call('POST', {op: 'login', code}).catch(() => null);
    if (!r?.ok) return toast(r?.error || 'Couldn\'t sign in');
    LS.set('bxt-blader-code', String(code).toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^(.{4})(.{4})$/, '$1-$2'));
    if (Store.user && Store.user.uid !== Store.readToken(r.token)?.uid) await Store.signOut(true);
    closeSheet(); Store.useToken(r.token); toast(`Signed in as ${r.name}`);
  },
  async myCode() {
    const r = await this.call('POST', {op: 'mycode'}).catch(() => null);
    const code = r?.ok ? r.code : LS.get('bxt-blader-code', '');
    if (!code) return toast(r?.error || 'Couldn\'t load your code');
    codeSheet(Store.profile.name, code, false, r?.guardian);
  },
  family: null,
  async loadFamily() { const r = await this.call('GET').catch(() => null); this.family = r?.ok ? r.family : []; if (view === 'prefs') render(true); },
  async famAct(op, extra) {
    const r = await this.call('POST', {op, ...extra}).catch(() => null);
    if (!r?.ok) { toast(r?.error || 'That didn\'t work'); return null; }
    await this.loadFamily(); return r;
  }
};
const bladerLink = code => `${location.origin}/#blader=${String(code).replace(/[^A-Za-z0-9]/g, '')}`;
function qrSVG(text, px = 180) {
  if (typeof qrcode !== 'function') return '';
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), cell = px / (n + 8); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${((x + 4) * cell).toFixed(2)} ${((y + 4) * cell).toFixed(2)}h${cell.toFixed(2)}v${cell.toFixed(2)}h-${cell.toFixed(2)}z`;
  return `<svg class="qr" viewBox="0 0 ${px} ${px}" width="${px}" height="${px}" role="img" aria-label="QR code"><rect width="${px}" height="${px}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
function vFamily() {
  if (Blader.family === null) { Blader.family = []; Blader.loadFamily(); }
  const fam = Blader.family;
  return `<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>Family</h3>
    <div class="muted" style="font-size:.86rem">Make Blader code accounts for kids or anyone without Discord: just a nickname, no email. They're in your Family, so you can always see their code or reset it if it's lost.</div>
    ${fam.length ? `<div class="famlist">${fam.map(f => `<div class="famrow"><span class="ltav">${esc(f.name[0] || '?')}</span><div class="t"><b>${esc(f.name)}</b><small class="muted">Code hidden</small></div>
      <div class="row" style="gap:4px"><button class="btn sm" data-a="fam-show" data-v="${f.uid}">Show code</button><button class="btn sm ghost" data-a="fam-reset" data-v="${f.uid}">New code</button><button class="btn sm ghost danger" data-a="fam-remove" data-v="${f.uid}" aria-label="Remove ${esc(f.name)} from your family">${I.x}</button></div></div>`).join('')}</div>` : ''}
    <div class="row" style="gap:8px"><input type="text" id="famname" placeholder="Nickname, e.g. Leo" maxlength="24" style="flex:1;min-width:0"><button class="btn primary" data-a="fam-add">Add a blader</button></div>
    <div class="row" style="gap:8px"><input type="text" id="famlink" placeholder="Or add an existing Blader code" maxlength="9" autocapitalize="characters" style="flex:1;min-width:0;text-transform:uppercase"><button class="btn" data-a="fam-link">Add to family</button></div></div>`;
}
function signInSheet() {
  openSheet('Sign in', `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="muted">Signing in saves everything to an account and syncs it between devices. It's also how you join live matches and live tournaments.</div>
    <button class="btn discord" data-a="signin-discord">Sign in with Discord</button>
    <div class="card" style="display:flex;flex-direction:column;gap:8px;padding:12px"><b>No Discord? Use a Blader code</b>
      <div class="muted" style="font-size:.86rem">Just a nickname and a secret code. No email or personal details needed, so it's great for younger players.</div>
      <div class="row" style="gap:8px"><input type="text" id="blcode" placeholder="Your code, e.g. BX7K-Q2MD" autocapitalize="characters" autocomplete="off" maxlength="9" style="flex:1;min-width:0;text-transform:uppercase;letter-spacing:.1em;font-family:var(--display)"><button class="btn primary" data-a="bl-login">Sign in</button></div>
      <div class="row" style="gap:8px"><input type="text" id="blname" placeholder="New? Pick a nickname" maxlength="24" autocomplete="off" style="flex:1;min-width:0"><button class="btn" data-a="bl-create">Create a Blader code</button></div>
      <div class="muted" style="font-size:.8rem">Don't use your real full name. If a grown-up has made you a code, type it above or scan their QR code with your camera.</div></div></div>`);
}
function codeSheet(name, code, fresh, guardian) {
  openSheet(fresh ? 'Your Blader code' : `${name}'s Blader code`, `<div class="codesheet" style="display:flex;flex-direction:column;gap:12px;align-items:center;text-align:center">
    ${fresh ? `<div><b>Welcome, ${esc(name)}!</b><div class="muted">This code is your login. Write it down, take a photo of it, or ask a grown-up to keep it safe.</div></div>` : `<div class="muted">This code is ${guardian === undefined ? 'the' : 'your'} login. Keep it secret: anyone with it can use the account.</div>`}
    <div class="blcode num">${esc(code)}</div>
    ${qrSVG(bladerLink(code))}
    <div class="muted" style="font-size:.84rem">On another phone or tablet, scan this with the camera to open the app signed in. Or tap Sign in → type the code.</div>
    ${fresh ? '<div class="note" style="text-align:left">Without the code there\'s no way back into this account. A grown-up can add you to their <b>Family</b> in Settings so they can always find your code.</div>' : ''}
    <div class="row" style="justify-content:center"><button class="btn" data-a="bl-copy" data-v="${esc(code)}">Copy code</button><button class="btn primary" data-a="sheet-close">Done</button></div></div>`);
}
/* ================= LIVE MATCHES (two phones) =================
   One player starts a live match and shares a 5-letter code; the other joins on their own phone.
   The server (netlify/functions/live.mjs) keeps the match and each player's secret order, and only tells each
   phone what that player may see. Both phones poll every 1.5 s while the match is on screen. When it ends, each
   phone saves the match into its own account, with the other player linked by their Discord account. */
const Live = {
  code: LS.get('bxt-live-code', ''), view: null, timer: 0, busy: false, saved: LS.get('bxt-live-saved', {}),
  get on() { return !!this.code; },
  async call(method, body, qs) {
    const r = await fetch('/api/live' + (qs || ''), {method, headers: {Authorization: 'Bearer ' + Store.token, ...(body ? {'Content-Type': 'application/json'} : {})}, body: body ? JSON.stringify(body) : undefined});
    if (r.status === 204) return null;
    const j = await r.json().catch(() => ({error: 'Server error (' + r.status + ')'}));
    if (r.status === 401) { toast('Sign in with Discord again'); throw new Error('auth'); }
    return {ok: r.ok, status: r.status, ...j};
  },
  set(v) {
    if (v && v.closed) { toast('The live match has ended.'); this.end(); return; }
    const was = this.view; this.view = v;
    if (v) this.afterUpdate(was);
    if (view === 'score') render(true);
    this.prompt();
  },
  // After every 3rd round, pause until this player submits their order again
  prompt() {
    const v = this.view; if (!v || ORD) return;
    const open = $('#layer .nop');
    if (v.done || v.needs[v.side] !== 'reshuffle') { if (open) closeSheet(); return; }
    if (open) return;
    openSheet(`Round ${v.cycle.r} done: set your order`, `<div class="nop" style="display:flex;flex-direction:column;gap:12px"><div class="muted">Each bey has battled once. Set the order of your 3 beys for the next 3 rounds. The same order as before is fine, but you have to submit it. Your opponent is doing the same, and neither of you sees the other's order.</div>
      <div class="row"><button class="btn primary" data-a="lv-order">Set your order</button></div></div>`);
  },
  async start() {
    if (!Store.user) return toast('Sign in with Discord first');
    const s = S.settings;
    const r = await this.call('POST', {op: 'create', set: {ptw: s.pointsToWin, fl: s.faultLimit, sets: s.setsOn ? s.setsToWin : 1, mode: s.mode, om: s.beyOrder || 'cycle', stadium: s.stadium || ''}}).catch(() => null);
    if (!r?.ok) return toast(r?.error || 'Couldn\'t start a live match');
    this.code = r.code; LS.set('bxt-live-code', r.code); closeSheet(); this.set(r); this.poll();
  },
  async join(code) {
    if (!Store.user) return toast('Sign in with Discord first');
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 5) return toast('Codes are 5 letters and numbers');
    const r = await this.call('POST', {op: 'join', code}).catch(() => null);
    if (!r?.ok) return toast(r?.error || 'Couldn\'t join');
    this.code = code; LS.set('bxt-live-code', code); closeSheet(); this.set(r); this.poll();
  },
  async act(op, extra) {
    if (!this.view || this.busy) return;
    this.busy = true;
    try {
      const r = await this.call('POST', {code: this.code, op, v: this.view.v, n: this.view.rounds.length, game: this.view.game, ...(extra || {})});
      if (r.ok) { this.set(r); if (op === 'score' || op === 'fault') vib(30); }
      else { if (r.view) this.set(r.view); toast(r.error === 'stale' ? 'The other phone scored that first. Check the score.' : r.error || 'That didn\'t work'); }
    } catch {} finally { this.busy = false; }
  },
  async poll() {
    clearTimeout(this.timer);
    if (!this.code) return;
    if (document.visibilityState === 'visible') {
      try {
        const r = await this.call('GET', null, `?code=${this.code}&since=${this.view?.v || ''}`);
        if (r && r.ok !== false && r.code) this.set(r);
        else if (r && (r.status === 404 || r.status === 403)) { toast(r.error); this.end(); return; }
      } catch {}
    }
    this.timer = setTimeout(() => this.poll(), view === 'score' ? 1500 : 5000);
  },
  async leave() {
    if (this.code) this.call('POST', {code: this.code, op: 'leave'}).catch(() => {});
    this.end();
  },
  end() { clearTimeout(this.timer); this.code = ''; this.view = null; LS.set('bxt-live-code', ''); render(true); },
  // ---- linking players to this account ----
  mePlayer() {
    const uidv = Store.user?.uid;
    let p = player(S.settings.me) || S.players.find(x => x.discord && x.discord === uidv);
    if (!p) { p = {kind: 'player', id: uid(), name: Store.user?.name || 'Me', discord: uidv, created: Date.now()}; Store.put('player_' + p.id, p); }
    else if (!p.discord && uidv) Store.put('player_' + p.id, {...p, discord: uidv});
    if (S.settings.me !== p.id) saveSettings({me: p.id});
    return p.id;
  },
  oppPlayer(o) {
    if (!o) return '';
    let p = S.players.find(x => x.discord === o.uid) || S.players.find(x => !x.discord && x.name.toLowerCase() === String(o.name).toLowerCase());
    if (!p) { p = {kind: 'player', id: uid(), name: o.name, discord: o.uid, created: Date.now()}; Store.put('player_' + p.id, p); }
    else if (!p.discord) Store.put('player_' + p.id, {...p, discord: o.uid});
    return p.id;
  },
  // save (or unsave after an undo) the finished match in this account
  afterUpdate(was) {
    const v = this.view, id = 'match_live_' + v.code + '_' + v.game;
    if (v.done && v.players[1] && this.saved[id] !== v.v) {
      const me = this.mePlayer(), opp = this.oppPlayer(v.players[1 - v.side]);
      const p = v.side === 0 ? [me, opp] : [opp, me];
      const sets = v.set.sets > 1;
      Store.put(id, {kind: 'match', id: id.slice(6), mode: v.set.mode, p, names: p.map(pname), deck: ['', ''], rounds: v.rounds, score: sets ? v.st.sets : v.st.score, winner: v.winner,
        pts: v.st.pts, ...(sets ? {sets: v.set.sets, setScores: v.st.setLog} : {}), ptw: v.set.ptw, fl: v.set.fl, tid: '', live: v.code, stadium: v.set.stadium || '', lk: v.lu.map(l => l.kind || ''),
        date: v.rounds[0]?.at || Date.now(), ended: Date.now()});
      this.saved[id] = v.v; LS.set('bxt-live-saved', this.saved);
      if (!was?.done) { beep(1046, .12); setTimeout(() => beep(1318, .25), 140); }
    } else if (!v.done && this.saved[id]) { Store.del(id); delete this.saved[id]; LS.set('bxt-live-saved', this.saved); }
  }
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Live.on) Live.poll(); });
function liveSheet() {
  if (!Store.user) return openSheet('Live match', `<div style="display:flex;flex-direction:column;gap:12px"><div class="muted">Play on two phones: each player sets their deck order on their own phone (and picks a new one every 3 rounds), either phone can score, and the match is saved to both accounts.</div>
    <div class="muted">You both need to be signed in, with Discord or a Blader code.</div><div class="row"><button class="btn discord" data-a="signin">Sign in</button></div></div>`);
  openSheet('Live match', `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="muted">Play on two phones. Each player picks their deck and sets their order on their own phone, so nobody sees the other's order. Either phone can score, and the result is saved to both accounts.</div>
    <div class="note">Uses your current settings: first to ${S.settings.pointsToWin}, ${S.settings.mode}, ${({cycle: 'new order every 3 rounds', fixed: 'order set once', pick: 'pick each round'})[S.settings.beyOrder || 'cycle']}.</div>
    <button class="btn primary" data-a="lv-start">Start a live match</button>
    <div class="row" style="gap:8px"><input type="text" id="lvcode" placeholder="Join code" maxlength="5" autocapitalize="characters" autocomplete="off" style="flex:1;min-width:0;text-transform:uppercase;letter-spacing:.2em;font-family:var(--display)"><button class="btn" data-a="lv-join">Join</button></div></div>`);
}
// ---- live scorer screen ----
function vLive() {
  const v = Live.view;
  if (!v) return `<div class="empty"><h3>Connecting to live match ${esc(Live.code)}…</h3><button class="btn" data-a="lv-leave">Leave</button></div>`;
  const me = v.side, names = [0, 1].map(i => v.players[i]?.name || (i ? 'Waiting…' : 'Host'));
  const nm = i => esc(names[i]) + (i === me ? ' <span class="muted" style="font-weight:500">(you)</span>' : '');
  const off = v.done || !v.players[1] ? ' disabled' : '';
  const side = i => {
    const left = v.set.fl - v.st.faults[i];
    return `<section class="side s${i}" aria-label="${esc(names[i])}"><div class="lvname">${nm(i)}</div>
      <div class="scoreline"><div class="score">${v.st.score[i]}</div></div>
      <div class="pips">${Array.from({length: v.set.ptw}, (_, k) => `<i class="${k < v.st.score[i] ? 'on' : ''}"></i>`).join('')}</div>
      ${v.set.sets > 1 ? `<div class="setdots"><span>Sets</span>${Array.from({length: v.set.sets}, (_, k) => `<i class="${k < v.st.sets[i] ? 'on' : ''}"></i>`).join('')}</div>` : ''}
      <div class="pts">${[['spin', 'SPIN', 1], ['burst', 'BURST', 2], ['over', 'OVER', 2], ['xtreme', 'XTREME', 3]].map(([t, l, n]) => `<button class="pt${t === 'xtreme' ? ' x' : ''}" data-a="lv-pt" data-i="${i}" data-v="${t}"${off}><small>${l}</small><b>+${n}</b></button>`).join('')}</div>
      <div class="adjrow"><button class="faultbtn" data-a="lv-fault" data-i="${i}"${off}>F: ${left}<span class="fd">${Array.from({length: v.set.fl}, (_, k) => `<i class="${k < left ? '' : 'used'}"></i>`).join('')}</span></button>
        <button class="minusbtn" data-a="lv-minus" data-i="${i}"${off || !v.st.score[i] ? ' disabled' : ''}>−1</button></div></section>`;
  };
  const card = (c) => `<div class="lucard ${c.state}${c.combo ? '' : ' hidden'}"><span class="eyebrow num">${v.set.om === 'pick' ? '' : c.k + 1}</span>${c.combo ? `${icon(c.combo.b, 34)}<small>${esc(c.combo.label)}</small>` : `<div class="qmark">?</div><small>${c.state === 'now' ? (c.ready === false ? 'Choosing' : 'Locked in') : 'Hidden'}</small>`}</div>`;
  const status = {deck: 'choosing a deck', order: 'setting their order', reshuffle: 'setting their order', pick: 'picking a bey', '': 'ready'};
  const started = v.rounds.length > 0 && !v.done;
  const myPanel = () => {
    const l = v.lu[me], need = v.needs[me];
    if (!l.kind) {
      const mine = S.decks.filter(d => d.owner && d.owner === S.settings.me), other = S.decks.filter(d => !(d.owner && d.owner === S.settings.me));
      const opt = d => `<option value="deck:${d.id}">${esc(d.name)}</option>`;
      return `<select data-ch="lv-lineup" aria-label="Your deck"><option value="">Choose your deck…</option>${mine.length ? `<optgroup label="Your decks">${mine.map(opt).join('')}</optgroup>` : ''}${other.length ? `<optgroup label="${mine.length ? 'Other decks' : 'Decks'}">${other.map(opt).join('')}</optgroup>` : ''}
        <optgroup label="Other"><option value="quick">Quick deck…</option><option value="none">Untracked</option>${S.settings.allowCombo ? S.combos.map(c => `<option value="combo:${c.id}">Single: ${esc(comboLabel(c))}</option>`).join('') : ''}</optgroup></select>`;
    }
    let out = `<div class="luhead"><b>${esc(l.name || ({none: 'Untracked', combo: 'Single combo'})[l.kind] || 'Deck')}</b>${started ? '' : `<button class="btn sm ghost" data-a="lv-change">Change</button>`}</div>`;
    if (l.kind === 'none') return out + `<div class="muted" style="font-size:.85rem">Your beys aren't recorded.</div>`;
    if (l.kind === 'combo') return out + `<div class="lucards">${l.combos.map(c => card({k: 0, state: 'now', combo: c})).join('')}</div>`;
    if (v.set.om === 'pick') return out + `<div class="muted" style="font-size:.82rem">Tap the bey you're launching:</div><div class="combochips">${l.combos.map(c => `<button class="cchip" data-a="lv-pick" data-v="${esc(c.id)}" aria-pressed="${l.pick === c.id}">${icon(c.b)}<span>${esc(c.label)}</span></button>`).join('')}</div>`;
    out += l.cards.length ? `<div class="lucards">${l.cards.map(card).join('')}</div>` : '';
    if (need === 'order') out += `<button class="btn primary sm" data-a="lv-order">Set your order</button>`;
    else if (need === 'reshuffle') out += `<button class="btn primary sm" data-a="lv-order">Set your order for rounds ${v.cycle.r + 1}–${v.cycle.r + 3}</button>`;
    else if (!v.done && v.cycle.pos === 0 && (v.set.om === 'cycle' || v.cycle.r === 0)) out += `<button class="btn sm ghost" data-a="lv-order">Change order</button>`;
    return out;
  };
  const oppPanel = () => {
    const o = 1 - me, l = v.lu[o];
    if (!v.players[1]) return `<div class="muted">Waiting for your opponent to join…</div>`;
    return `<div class="luhead"><b>${esc(l.name || ({none: 'Untracked', combo: 'Single combo'})[l.kind] || 'Choosing…')}</b></div>
      ${l.cards.length ? `<div class="lucards">${l.cards.map(card).join('')}</div>` : ''}<div class="muted" style="font-size:.82rem">${esc(names[o])} is ${status[v.needs[o]]}.</div>`;
  };
  const labels = {spin: 'Spin', burst: 'Burst', over: 'Over', xtreme: 'Xtreme', penalty: 'Penalty', fault: 'F', minus: 'Point off'};
  const log = v.rounds.map(r => `<span class="chip s${r.s}">${esc(names[r.s].split(' ')[0])} · ${labels[r.t]}${r.t === 'minus' ? ' −1' : r.pts ? ' +' + r.pts : ''}</span>`).join('');
  const waiting = !v.players[1];
  const nd = v.needs, banner = waiting ? '' : v.done ? '' : (nd[0] || nd[1]) ? `<div class="lubanner" role="status"><b>${nd[me] === 'reshuffle' || nd[1 - me] === 'reshuffle' ? `Round ${v.cycle.r + 1}: each player sets their order again.` : 'Get ready: choose your deck and set your order on your own phone.'}</b><span class="muted">You: ${({deck: 'choose your deck', order: 'set your order', reshuffle: 'set your order again', pick: 'pick your bey', '': 'ready'})[nd[me]]} · ${esc(names[1 - me])}: ${status[nd[1 - me]]}</span></div>` : '';
  const decks = `<div class="card beys"><div class="eyebrow">Decks · ${({cycle: 'new order every 3 rounds', fixed: 'order set once', pick: 'pick each round'})[v.set.om]}</div><div class="beygrid"><div class="beycol s${me}">${myPanel()}</div><div class="beycol s${1 - me}">${oppPanel()}</div></div></div>`;
  return `<div class="sbar"><div class="lvtag"><span class="lvdot"></span>${v.tp ? esc(v.tp.name || 'Tournament') + ' match' : `Live · <b class="num">${esc(v.code)}</b> · ${v.set.mode}`}</div>
      <div class="tools"><button class="btn sm" data-a="lv-undo"${v.rounds.length && !waiting ? '' : ' disabled'}>${I.undo}<span>Undo</span></button><button class="btn sm ghost" data-a="lv-leave">Leave</button></div></div>
    ${waiting ? `<div class="card lvwait"><div class="eyebrow">Share this code with your opponent</div><div class="lvcode num">${esc(v.code)}</div><div class="muted">They open the app on their phone, sign in with Discord, then tap <b>Live</b> and enter the code.</div><div class="row" style="justify-content:center"><button class="btn" data-a="lv-share">Share code</button></div></div>` : ''}
    ${v.done ? `<div class="card lvdone"><h2 style="color:var(${v.winner ? '--p2' : '--p1'})">${esc(names[v.winner])} wins ${v.set.sets > 1 ? v.st.sets.join('–') : v.st.score.join('–')}</h2><div class="muted">Saved to your matches${v.players[1 - me] ? ` and ${esc(names[1 - me])}'s` : ''}.</div><div class="row" style="justify-content:center">${v.tp ? `<button class="btn primary" data-a="lt-back">Back to ${esc(v.tp.name || 'tournament')}</button>` : `<button class="btn primary" data-a="lv-rematch">Rematch</button><button class="btn" data-a="lv-leave">Finish</button>`}</div></div>` : ''}
    <div class="target"><button class="stchip" data-a="stadium-live"${v.rounds.length && !v.done ? ' disabled' : ''} aria-label="Stadium">${I.stadium}<span>${v.set.stadium ? esc(stadiumName(v.set.stadium)) : 'Choose stadium'}</span></button> · First to <b class="num">${v.set.ptw}</b>${v.set.sets > 1 ? ` · best of ${v.set.sets * 2 - 1} sets` : ''} · <span class="num">${v.set.fl}</span> launch errors a round</div>
    ${banner ? banner + decks : ''}
    <div class="arena">${side(0)}${side(1)}</div>
    ${banner ? '' : decks}
    ${log ? `<div class="card"><div class="eyebrow" style="margin-bottom:8px">Round log</div><div class="log">${log}</div></div>` : ''}`;
}
/* ---- Quick deck ---- */
let QD = null;
function openQuick(i, live) {
  QD = {i, name: '', combos: [], save: live ? true : !!M.p[i], live: !!live};
  paintQuick();
}
function paintQuick() {
  const {i, name, combos, save} = QD;
  const who = QD.live ? 'you' : M.p[i] ? pname(M.p[i]) : 'Player ' + (i + 1);
  openSheet('Quick deck', `<div style="display:flex;flex-direction:column;gap:12px">
    <label class="f">Name (optional)<input type="text" id="qdname" data-in="qdname" value="${esc(name)}" placeholder="e.g. ${esc(who)}'s deck"></label>
    <div class="muted" style="font-size:.86rem">Pick the 3 beys ${esc(who)} brought. ${combos.length}/3 chosen.</div>
    ${S.combos.length ? `<div class="clist">${S.combos.map(c => { const k = combos.indexOf(c.id); return `<button class="citem pickable${k >= 0 ? ' sel' : ''}" data-a="qd-tap" data-v="${c.id}"><div class="icons">${comboParts(c).map(p => icon(p)).join('')}</div><div class="t"><b>${esc(comboLabel(c))}</b></div>${k >= 0 ? `<span class="chip on num">${k + 1}</span>` : ''}</button>`; }).join('')}</div>`
      : `<div class="empty">No combos yet. Build them under Build → Combos, or use Untracked for now.</div>`}
    <div class="muted" style="font-size:.82rem">Not listed? Build it under Build → Combos first, or choose Untracked.</div>
    ${QD.live || M.p[i] ? `<label class="row" style="gap:8px"><input type="checkbox" data-ch="qdsave"${save ? ' checked' : ''}> Save it as ${QD.live ? 'one of your decks' : `one of ${esc(who)}'s decks`}</label>` : ''}
    <div class="row" style="justify-content:flex-end"><button class="btn primary" data-a="qd-ok"${combos.length === 3 ? '' : ' disabled'}>Use this deck</button></div></div>`);
}
function snapCombo(c) { return c ? {id: c.id, label: comboLabel(c), b: c.blade, o: c.over || '', a: c.assist, r: c.ratchet, t: c.bit} : null; }
function recordWin(pid, mode, excludeId) {
  let w = 0, l = 0;
  for (const m of S.matches) { if (m.mode !== mode || m.id === excludeId) continue; const i = m.p.indexOf(pid); if (i < 0) continue; if (m.winner === i) w++; else l++; }
  return {w, l, rate: pct(w, w + l)};
}
function vScore() {
  if (Live.on) return vLive();
  if (!M) freshMatch();
  const st = replay();
  const comp = M.mode === 'competitive';
  const clips = S.clips.filter(c => c.matchId === M.id).length;
  const playersOpts = (sel) => `<option value="">Player…</option>` + S.players.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(p.name)}</option>`).join('') + `<option value="__new">+ New player…</option>`;
  const side = i => {
    const pid = M.p[i]; const wr = pid ? recordWin(pid, M.mode) : null;
    const left = M.fl - st.faults[i];
    const off = M.done ? ' disabled' : '';
    return `<section class="side s${i}" aria-label="Player ${i + 1}">
      <select class="psel" id="pl${i}" data-ch="player" data-i="${i}" aria-label="Player ${i + 1}">${playersOpts(pid)}</select>
      <div class="scoreline"><div class="score">${st.score[i]}</div>
        <div class="wr">${pid ? `<b>${wr.w + wr.l ? wr.rate + '%' : '—'}</b><span class="num">${wr.w}–${wr.l}</span>` : ''}</div></div>
      <div class="pips">${Array.from({length: M.ptw}, (_, k) => `<i class="${k < st.score[i] ? 'on' : ''}"></i>`).join('')}</div>
      ${setsNeed() > 1 ? `<div class="setdots" aria-label="${st.sets[i]} sets won"><span>Sets</span>${Array.from({length: setsNeed()}, (_, k) => `<i class="${k < st.sets[i] ? 'on' : ''}"></i>`).join('')}</div>` : ''}
      <div class="pts">
        <button class="pt" data-a="pt" data-i="${i}" data-v="spin"${off}><small>SPIN</small><b>+1</b></button>
        <button class="pt" data-a="pt" data-i="${i}" data-v="burst"${off}><small>BURST</small><b>+2</b></button>
        <button class="pt" data-a="pt" data-i="${i}" data-v="over"${off}><small>OVER</small><b>+2</b></button>
        <button class="pt x" data-a="pt" data-i="${i}" data-v="xtreme"${off}><small>XTREME</small><b>+3</b></button>
      </div>
      <div class="adjrow"><button class="faultbtn" data-a="fault" data-i="${i}"${off} aria-label="Launch error, ${left} left">F: ${left}<span class="fd">${Array.from({length: M.fl}, (_, k) => `<i class="${k < left ? '' : 'used'}"></i>`).join('')}</span></button>
        <button class="minusbtn" data-a="minus" data-i="${i}"${off || !st.score[i] ? ' disabled' : ''} aria-label="Take 1 point off ${esc(pid ? pname(pid) : 'player ' + (i + 1))}">−1</button></div>
    </section>`;
  };
  const labels = {spin: 'Spin', burst: 'Burst', over: 'Over', xtreme: 'Xtreme', penalty: 'Penalty', fault: 'F', minus: 'Point off'};
  const log = M.rounds.map(r => `<span class="chip s${r.s}">${esc(pname(M.p[r.s]).split(' ')[0])} · ${labels[r.t]}${r.t === 'minus' ? ' −1' : r.pts ? ' +' + r.pts : ''}</span>`).join('');
  const tsel = comp ? `<select id="tsel" data-ch="tourney" aria-label="Tournament"><option value="">No tournament</option>${S.tourneys.map(t => `<option value="${t.id}"${t.id === M.tid ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select>` : '';
  const needDeck = S.decks.length === 0 && !M.rounds.length ? `<div class="note">Each player picks a deck of 3 beys. Build decks under Build → Decks, or use Quick deck or Untracked from the deck list. <button class="btn sm" data-a="nav" data-v="build">Build a deck</button></div>` : '';
  const needCombo = '';
  ensureLU();
  const banner = luBanner();
  const beys = `<div class="card beys"><div class="eyebrow">Decks${M.om === 'pick' ? ' · pick each round' : M.om === 'fixed' ? ' · order set once' : ' · new order every 3 rounds'}${M.hide && M.om !== 'pick' ? ' · orders hidden' : ''}</div><div class="beygrid${S.settings.swapSides ? ' swap' : ''}"><div class="beycol s0">${luPanel(0)}</div><div class="beycol s1">${luPanel(1)}</div></div></div>`;
  return `<div class="sbar">
     <div class="seg mode" role="group" aria-label="Game type"><button data-a="mode" data-v="casual" aria-pressed="${!comp}">Casual</button><button data-a="mode" data-v="competitive" aria-pressed="${comp}">Competitive</button></div>
     <div class="tools">
       <button class="btn sm" data-a="record" style="color:var(--p2)" aria-label="Record">${I.rec}<span>${Cam.recording ? 'Rec' : Cam.stream ? 'Camera' : 'Record'}${clips ? ` (${clips})` : ''}</span></button>
       <button class="btn sm" data-a="undo"${M.rounds.length ? '' : ' disabled'} aria-label="Undo">${I.undo}<span>Undo</span></button>
       <button class="btn sm" data-a="newmatch">New</button>
       <button class="btn sm" data-a="lv-open" aria-label="Live match on two phones"><span class="lvdot"></span><span>Live</span></button>
     </div></div>
   <div class="target"><button class="stchip" data-a="stadium" aria-label="Stadium">${I.stadium}<span>${M.stadium ? esc(stadiumName(M.stadium)) : 'Choose stadium'}</span></button> · ${setsNeed() > 1 ? `Set <b class="num">${Math.min(st.setLog.length + 1, setsNeed() * 2 - 1)}</b> · best of ${setsNeed() * 2 - 1} · ` : ''}First to <b class="num">${M.ptw}</b> · <span class="num">${M.fl}</span> launch errors a round${M.done ? ' · <b style="color:var(--good)">Match saved</b>' : ''}</div>
   ${tsel}${needDeck}${needCombo}
   ${banner ? banner + beys : ''}
   <div class="arena${S.settings.swapSides ? ' swap' : ''}">${side(0)}${side(1)}</div>
   <button class="launchbar" data-a="countdown"${M.done ? ' disabled' : ''}>${I.timer}<span>3-2-1 Go Shoot</span></button>
   ${banner ? '' : beys}
   ${Store.user ? `<div class="syncrow"><span class="muted">${esc(Store.status)}</span></div>` : ''}
   ${log ? `<div class="card"><div class="eyebrow" style="margin-bottom:8px">Round log</div><div class="log">${log}</div></div>` : ''}`;
}
function score(i, type) {
  if (M.done) return;
  if (!M.p[0] || !M.p[1]) return toast('Pick both players first');
  if (M.p[0] === M.p[1]) return toast('Pick two different players');
  ensureLU();
  const need = [0, 1].map(luNeeds), k = need.findIndex(Boolean);
  if (k >= 0) { const n = M.p[k] ? pname(M.p[k]) : 'Player ' + (k + 1); return toast(({deck: `Choose a deck for ${n} first`, order: `Set ${n}'s order first`, reshuffle: `Set ${n}'s order for the next 3 rounds first`, pick: `Tap which bey ${n} is launching`})[need[k]]); }
  const pts = {spin: 1, burst: 2, over: 2, xtreme: 3}[type];
  M.rounds.push({s: i, t: type, pts, c: [snapCombo(liveCombo(0)), snapCombo(liveCombo(1))], at: Date.now()});
  if (M.om === 'pick') M.lu.forEach(l => { l.pick = ''; });
  vib(30); afterPoint();
}
// −1: takes a point off (a judge's penalty or a correction). It isn't a round, so stats and deck order ignore it.
function minusPoint(i) {
  if (M.done) return;
  if (!replay().score[i]) return toast('Already on 0');
  M.rounds.push({s: i, t: 'minus', pts: -1, at: Date.now()});
  vib(15); afterPoint();
  toast(`−1 to ${M.p[i] ? pname(M.p[i]) : 'player ' + (i + 1)}. Undo puts it back.`);
}
function fault(i) {
  if (M.done) return;
  if (!M.p[0] || !M.p[1]) return toast('Pick both players first');
  const st = replay();
  M.rounds.push({s: i, t: 'fault', pts: 0, at: Date.now()});
  if (st.faults[i] + 1 >= M.fl) {
    M.rounds.push({s: 1 - i, t: 'penalty', pts: 1, c: [snapCombo(liveCombo(0)), snapCombo(liveCombo(1))], at: Date.now()});
    toast(`${pname(M.p[i])} hit the launch error limit. +1 to ${pname(M.p[1 - i])}`);
  }
  vib(15); afterPoint();
}
function vib(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch {} }
function afterPoint() {
  const st = replay();
  const need = setsNeed();
  const w = need > 1 ? (st.sets[0] >= need ? 0 : st.sets[1] >= need ? 1 : -1) : (st.score[0] >= M.ptw ? 0 : st.score[1] >= M.ptw ? 1 : -1);
  if (w >= 0) finishMatch(w, st);
  else if (need > 1 && M.rounds.length && st.setLog.length > (M.lastSets || 0)) { const sl = st.setLog[st.setLog.length - 1]; toast(`Set ${st.setLog.length} to ${pname(M.p[sl[0] > sl[1] ? 0 : 1])}, ${sl[0]}–${sl[1]}. Sets ${st.sets[0]}–${st.sets[1]}`); beep(988, .15); }
  if (M && !M.done) M.lastSets = st.setLog.length;
  persistLive(); render();
  newOrderPrompt();
}
function finishMatch(w, st) {
  M.done = true;
  const sets = setsNeed() > 1;
  const m = {kind: 'match', id: M.id, mode: M.mode, p: M.p, names: M.p.map(pname), deck: M.deck, rounds: M.rounds, score: sets ? st.sets : st.score, winner: w,
             pts: st.pts, lk: (M.lu || []).map(l => l.kind || ''), ...(sets ? {sets: M.sets, setScores: st.setLog} : {}), ptw: M.ptw, fl: M.fl, tid: M.mode === 'competitive' ? (M.tid || '') : '', pair: M.mode === 'competitive' && M.tid ? (M.pair || '') : '', stadium: M.stadium || '', date: M.started, ended: Date.now()};
  Store.put('match_' + M.id, m);
  if (M.ltp && LT.code === M.ltp.code) LT.act('report', {pair: M.ltp.pair, sa: m.score[0], sb: m.score[1]}).then(r => r?.ok && toast('Result sent to the tournament'));
  saveSettings({lastP: M.p});
  const recLive = Cam.recording;
  if (recLive && S.settings.recOn321 === true) setTimeout(() => Cam.stop(), 1500);
  beep(1046, .12); setTimeout(() => beep(1318, .25), 140);
  const wr = recordWin(M.p[w], M.mode);
  const clips = S.clips.filter(c => c.matchId === M.id).length + (recLive ? 1 : 0);
  setTimeout(() => {
    $('#layer').innerHTML = `<div class="overlay" data-a="win-close"><div class="winbox" role="dialog" aria-label="Match result">
      <div class="eyebrow">${M.mode === 'competitive' ? 'Competitive' : 'Casual'} · ${m.tid ? esc(S.tourneys.find(t => t.id === m.tid)?.name || '') : 'Match saved'}</div>
      <h2 style="font-size:1.6rem;color:var(${w ? '--p2' : '--p1'})">${esc(pname(M.p[w]))} wins</h2>
      <div class="big num">${sets ? `${st.sets[0]} – ${st.sets[1]}` : `${st.score[0]} – ${st.score[1]}`}</div>
      ${sets ? `<div class="muted num">${st.setLog.map((s, k) => `Set ${k + 1}: ${s[0]}–${s[1]}`).join(' · ')}</div>` : ''}
      <div class="muted">${esc(pname(M.p[w]))} is now ${wr.w}–${wr.l} (${wr.rate}%) in ${M.mode} games${clips ? ` · <span class="reccount">${clips} clip${clips > 1 ? 's' : ''} saved with this match</span>` : ''}</div>
      <div class="row" style="justify-content:center">${m.pair ? `<button class="btn primary" data-a="tback">Back to tournament</button>` : M.ltp ? `<button class="btn primary" data-a="lt-back">Back to tournament</button>` : `<button class="btn primary" data-a="rematch">Rematch</button>`}<button class="btn" data-a="win-close">Close</button></div>
    </div></div>`;
  }, 250);
}
let AC;
function beep(f, d) {
  if (!S.settings.sound) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f;
    const t = AC.currentTime; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .03);
  } catch {}
}
function countdown() {
  if (Cam.stream && !Cam.recording && S.settings.recOn321 === true) Cam.start();
  const steps = ['3', '2', '1', 'GO SHOOT!'];
  let k = 0;
  const show = () => {
    if (k >= steps.length) { $('#layer').innerHTML = ''; return; }
    const go = k === 3;
    $('#layer').innerHTML = `<div class="overlay" aria-live="assertive"><div class="cd${go ? ' go' : ''}">${steps[k]}</div></div>`;
    beep(go ? 1320 : 880, go ? .45 : .15); vib(go ? 120 : 40);
    k++; setTimeout(show, go ? 900 : 1000);
  };
  show();
}

/* ================= CAMERA (live preview + recording) ================= */
const Cam = {
  stream: null, rec: null, chunks: [], recording: false, facing: 'environment', min: false, t0: 0, timer: null, matchId: '', maxFps: 30, fps: 30,
  supported: !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder),
  async open() {
    if (!this.supported) { $('#camIn').value = ''; $('#camIn').click(); return; }
    if (this.stream) { this.min = false; this.paint(); return; }
    const want = S.settings.camFps || 60;
    const video = {facingMode: this.facing, width: {ideal: 1920}, height: {ideal: 1080}, frameRate: {ideal: want}};
    try { this.stream = await navigator.mediaDevices.getUserMedia({video, audio: true}); }
    catch { try { this.stream = await navigator.mediaDevices.getUserMedia({video}); } catch (e) {
      toast(e.name === 'NotAllowedError' ? 'Camera access was blocked. Allow it in your browser settings, or use your camera app.' : 'Camera unavailable. Opening your camera app instead.');
      $('#camIn').value = ''; $('#camIn').click(); return; } }
    this.readTrack(); this.paint(); render();
    try { this.wake = await navigator.wakeLock?.request('screen'); } catch {}
  },
  readTrack() {
    const t = this.stream.getVideoTracks()[0];
    const caps = t.getCapabilities ? t.getCapabilities() : {};
    this.maxFps = Math.round(caps.frameRate?.max || t.getSettings().frameRate || 30);
    this.fps = Math.round(t.getSettings().frameRate || 30);
  },
  options() { return [24, 30, 60, 120, 240].filter(f => f <= Math.max(this.maxFps, 30)); },
  async setFps(f) {
    saveSettings({camFps: f});
    const t = this.stream?.getVideoTracks()[0]; if (!t) return;
    if (this.recording) return toast('Stop recording to change frame rate');
    try { await t.applyConstraints({frameRate: {ideal: f, max: f}}); } catch {}
    this.readTrack(); this.paint();
    if (this.fps < f) toast(`This camera gives ${this.fps} fps in the browser`);
  },
  async flip() {
    if (this.recording) return toast('Stop recording to switch camera');
    this.facing = this.facing === 'environment' ? 'user' : 'environment';
    this.stream.getTracks().forEach(t => t.stop()); this.stream = null; await this.open();
  },
  mime() { return ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)) || ''; },
  start() {
    if (!this.stream || this.recording) return;
    const mimeType = this.mime();
    try { this.rec = new MediaRecorder(this.stream, mimeType ? {mimeType, videoBitsPerSecond: 10e6} : undefined); }
    catch { return toast('Recording isn\'t supported in this browser'); }
    this.chunks = []; this.matchId = M?.id || ''; this.recFps = this.fps; this.round = M ? M.rounds.filter(r => r.t !== 'fault' && r.t !== 'minus').length + 1 : 0;
    const round = this.round, t0 = Date.now();
    const rec = this.rec;
    rec.ondataavailable = e => { if (e.data.size) this.chunks.push(e.data); };
    rec.onstop = () => {
      const blob = new Blob(this.chunks, {type: rec.mimeType || mimeType || 'video/mp4'});
      this.chunks = []; if (blob.size) saveClip(blob, this.matchId, this.recFps, {round, dur: Math.round((Date.now() - t0) / 1000)});
    };
    rec.start(1000); this.recording = true; this.t0 = Date.now();
    this.timer = setInterval(() => { const el = $('#camTime'); if (el) el.textContent = this.elapsed(); }, 500);
    this.paint(); render();
  },
  stop() { if (!this.recording) return; this.recording = false; clearInterval(this.timer); try { this.rec.stop(); } catch {} this.paint(); render(); },
  close() { this.stop(); this.stream?.getTracks().forEach(t => t.stop()); this.stream = null; try { this.wake?.release(); } catch {} $('#camdock').innerHTML = ''; render(); },
  elapsed() { const s = Math.floor((Date.now() - this.t0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; },
  paint() {
    const d = $('#camdock'); if (!this.stream) { d.innerHTML = ''; return; }
    let v = d.querySelector('video');
    if (!v) {
      d.innerHTML = `<div class="camdock" role="region" aria-label="Camera"><div class="cam-vid"><video autoplay muted playsinline></video></div><div class="cam-side"><div class="cbar" id="cbar"></div><div class="qs" id="camqs"></div></div></div>`;
      v = d.querySelector('video'); v.srcObject = this.stream;
      const fit = () => { if (v.videoWidth) d.firstElementChild.style.setProperty('--ar', `${v.videoWidth} / ${v.videoHeight}`); };
      v.addEventListener('loadedmetadata', fit); v.addEventListener('resize', fit);
    } else if (v.srcObject !== this.stream) v.srcObject = this.stream;
    d.firstElementChild.classList.toggle('min', this.min);
    $('#cbar').innerHTML = `
      <button class="btn sm${this.recording ? '' : ' primary'}" data-a="cam-rec" style="${this.recording ? 'color:var(--p2)' : ''}">${this.recording ? '■ Stop' : I.rec + ' Record'}</button>
      ${this.recording ? `<span class="recdot"><i></i><span id="camTime">${this.elapsed()}</span></span>` : `<select id="camfps" data-ch="camfps" aria-label="Frame rate">${this.options().map(f => `<option value="${f}"${f === (S.settings.camFps || 60) ? ' selected' : ''}>${f} fps</option>`).join('')}</select>`}
      <span style="flex:1"></span>
      <button class="btn sm ghost" data-a="cam-flip" aria-label="Switch camera">⇄</button>
      <button class="btn sm ghost cam-minbtn" data-a="cam-min" aria-label="${this.min ? 'Show preview' : 'Hide preview'}">${this.min ? '▢' : '–'}</button>
      <button class="btn sm ghost" data-a="cam-close" aria-label="Close camera">${I.x}</button>
      <span class="muted cam-note">${this.recording ? 'Saves to Clips with this match' : `Live ${this.fps} fps · max ${this.maxFps} fps · turn sideways for full view`}</span>`;
    this.paintQS();
  },
  paintQS() {
    const q = $('#camqs'); if (!q || !M) return; q.classList.toggle('swap', !!S.settings.swapSides);
    const st = replay(); const off = M.done ? ' disabled' : '';
    q.innerHTML = [0, 1].map(i => `<div class="qs-row s${i}"><div class="qs-name"><span>${esc(M.p[i] ? pname(M.p[i]) : 'Player ' + (i + 1))}</span><b class="num">${st.score[i]}</b></div>
      <div class="qs-btns"><button class="pt" data-a="pt" data-i="${i}" data-v="spin"${off}><small>SPIN</small><b>+1</b></button><button class="pt" data-a="pt" data-i="${i}" data-v="burst"${off}><small>BURST</small><b>+2</b></button><button class="pt" data-a="pt" data-i="${i}" data-v="over"${off}><small>OVER</small><b>+2</b></button><button class="pt x" data-a="pt" data-i="${i}" data-v="xtreme"${off}><small>XTREME</small><b>+3</b></button><button class="faultbtn" data-a="fault" data-i="${i}"${off}>F: ${M.fl - st.faults[i]}</button><button class="minusbtn" data-a="minus" data-i="${i}"${off || !st.score[i] ? ' disabled' : ''} aria-label="Take 1 point off">−1</button></div></div>`).join('')
      + `<div class="row" style="gap:6px"><button class="btn sm" data-a="countdown">${I.timer}3-2-1</button><button class="btn sm" data-a="undo"${M.rounds.length ? '' : ' disabled'}>${I.undo}Undo</button></div>`;
  }
};

/* ================= BUILD (combos + decks) ================= */
let buildTab = 'combos';
let draft = {blade: '', over: '', assist: '', ratchet: '', bit: '', editing: ''};
let deckDraft = {name: '', owner: '', combos: [], editing: ''};
function vBuild() {
  return `<div class="head"><div><div class="eyebrow">Workshop</div><h1>Build</h1></div>
    <div class="seg" role="group"><button data-a="btab" data-v="combos" aria-pressed="${buildTab === 'combos'}">Combos</button><button data-a="btab" data-v="decks" aria-pressed="${buildTab === 'decks'}">Decks</button></div></div>` +
    (buildTab === 'combos' ? vCombos() : vDecks());
}
const fixedR = bid => !!bid && (FIXED_R.has(bid) || (S.settings.fixedRatchet || []).includes(bid));
function isCX(bid) { return P[bid]?.line === 'CX'; }
function vCombos() {
  const slot = (cat, label, dis) => {
    const v = draft[cat];
    return `<button class="slot${v ? ' filled' : ''}${dis ? ' dis' : ''}" data-a="${dis ? '' : 'pickpart'}" data-v="${cat}" ${dis ? 'aria-disabled="true"' : ''}>
      <span class="lbl">${label}</span>${v ? icon(v) : `<div class="pi" style="--sz:72px;border-style:dashed">${I.plus}</div>`}<span class="val">${v ? esc(pn(v)) : dis ? (cat === 'assist' || cat === 'over' ? 'CX blades only' : 'Built in') : cat === 'ratchet' || cat === 'over' ? 'Optional' : 'Choose'}</span></button>`;
  };
  const ok = draft.blade && draft.bit;
  const noR = RB_BITS.includes(draft.bit) || fixedR(draft.blade);
  const name = draft.blade ? comboLabel(draft) : 'New combo';
  const list = S.combos.length ? `<div class="clist">${S.combos.map(c => {
      const st = comboStats()[c.id];
      return `<div class="citem"><button class="citap" data-a="combostats" data-v="${c.id}" aria-label="Ratings for ${esc(comboLabel(c))}"><div class="icons">${comboParts(c).map(p => icon(p)).join('')}</div><div class="t"><b>${esc(comboLabel(c))}</b><small>${st ? `${st.w}–${st.l} rounds · ${pct(st.w, st.w + st.l)}% win${st.dw + st.dl && st.sw + st.sl ? ` · in a deck ${st.dw}–${st.dl}` : ''}` : 'Not battled yet'}${ownWarn(c)}</small></div></button>
        <button class="btn sm" data-a="editcombo" data-v="${c.id}">Edit</button><button class="btn sm ghost danger" data-a="delcombo" data-v="${c.id}" aria-label="Delete combo">${I.trash}</button></div>`; }).join('')}</div>`
    : `<div class="empty"><h3>No combos yet</h3>Pick a blade, ratchet and bit above, then save.</div>`;
  return `<div class="card" style="display:flex;flex-direction:column;gap:14px">
      <div class="row" style="justify-content:space-between"><div><div class="eyebrow">${draft.editing ? 'Editing combo' : 'Combo builder'}</div><div class="comboname">${esc(name)}</div></div>
      <div class="row">${S.settings.showRandom !== false ? `<button class="btn" data-a="randomise">${I.dice}Randomise</button>` : ''}${draft.blade ? `<button class="btn" data-a="draftstats">Ratings</button>` : ''}${draft.blade || draft.editing ? `<button class="btn ghost" data-a="cleardraft">Clear</button>` : ''}<button class="btn primary" data-a="savecombo"${ok ? '' : ' disabled'}>${draft.editing ? 'Save changes' : 'Save combo'}</button></div></div>
      <div class="slots${isCX(draft.blade) || draft.over ? ' five' : ''}">${slot('blade', 'Blade')}${isCX(draft.blade) || draft.over ? slot('over', 'Over') : ''}${slot('assist', 'Assist', !isCX(draft.blade))}${slot('ratchet', 'Ratchet', noR)}${slot('bit', 'Bit')}</div>
      ${draft.blade && !noR && !draft.ratchet ? `<div class="note">No ratchet picked. That's fine for blades with a built-in ratchet. <button class="btn sm" data-a="markfixed" data-v="${draft.blade}">${esc(pn(draft.blade))} has a built-in ratchet</button></div>` : ''}
      <div class="muted" style="font-size:.85rem">Parts you own show first. Turn on “Show every part” in the picker to use anything in the database.</div>
    </div>
    <div class="head"><h2>Your combos <span class="muted num">${S.combos.length}</span></h2></div>${list}`;
}
function ownWarn(c) {
  const miss = comboParts(c).filter(p => !S.counts[p]);
  return miss.length ? ` · <span style="color:var(--warn)">Not in collection: ${miss.map(p => esc(pn(p))).join(', ')}</span>` : '';
}
let pickCat = '', pickAll = false, pickQ = '';
function openPicker(cat) { pickCat = cat; pickQ = ''; openSheet('Choose ' + CAT_LABEL[cat], pickerBody()); }
function pickerBody() {
  const all = Object.values(P).filter(p => p.cat === pickCat);
  let list = all.filter(p => pickAll || S.counts[p.id]);
  if (pickQ) list = all.filter(p => (p.name + ' ' + (p.alt || '') + ' ' + (p.code || '')).toLowerCase().includes(pickQ.toLowerCase()));
  list.sort((a, b) => (S.counts[b.id] ? 1 : 0) - (S.counts[a.id] ? 1 : 0) || dn(a).localeCompare(dn(b), undefined, {numeric: true}));
  return `<div class="row"><input type="search" id="pickq" data-in="pickq" placeholder="Search ${CAT_LABEL[pickCat].toLowerCase()}s" value="${esc(pickQ)}" style="flex:1;min-width:0">
     <label class="row" style="gap:6px;font-size:.88rem"><input type="checkbox" id="pickall" data-ch="pickall"${pickAll ? ' checked' : ''}> Show every part</label></div>
    ${list.length ? `<div class="pgrid">${list.map(p => `<button class="ptile${draft[pickCat] === p.id ? ' sel' : ''}${S.counts[p.id] ? '' : ' off'}" data-a="choosepart" data-v="${p.id}">${S.counts[p.id] ? `<span class="cnt">${S.counts[p.id]}</span>` : ''}${icon(p.id)}<span class="nm">${esc(dn(p))}</span>${tags(p)}</button>`).join('')}</div>`
      : `<div class="empty"><h3>None in your collection</h3>Add expansions under Collection, or turn on “Show every part”.</div>`}`;
}
let comboStatsCache = null, comboStatsKey = null;
// How a player's beys were played in a match: 'deck' (a saved or Quick deck), 'single' (one combo) or 'none'.
// Matches from before this was recorded: a deck on the match means deck, otherwise single.
function beyKind(m, i) {
  const k = m.lk?.[i];
  if (k) return k === 'deck' || k === 'quick' ? 'deck' : k === 'none' ? 'none' : 'single';
  return m.deck?.[i] ? 'deck' : 'single';
}
function comboStats() {
  if (comboStatsKey === S.matches) return comboStatsCache;
  const r = {};
  for (const m of S.matches) for (const rd of m.rounds) { if (!rd.c || rd.t === 'fault' || rd.t === 'minus') continue; rd.c.forEach((c, i) => { if (!c) return; const o = r[c.id] = r[c.id] || {w: 0, l: 0, dw: 0, dl: 0, sw: 0, sl: 0}; const d = beyKind(m, i) === 'deck'; if (rd.s === i) { o.w++; d ? o.dw++ : o.sw++; } else { o.l++; d ? o.dl++ : o.sl++; } }); }
  comboStatsKey = S.matches; return comboStatsCache = r;
}
function vDecks() {
  const sel = deckDraft.combos;
  const issues = deckIssues(sel);
  return `<div class="card" style="display:flex;flex-direction:column;gap:14px">
     <div class="row" style="justify-content:space-between"><div class="eyebrow">${deckDraft.editing ? 'Editing deck' : 'Deck builder · pick 3 combos'}</div><span class="chip ${sel.length === 3 ? 'on' : ''} num">${sel.length}/3</span></div>
     <div class="row" style="gap:10px;align-items:flex-end"><label class="f" style="flex:2;min-width:180px">Deck name<input type="text" id="deckname" data-in="deckname" value="${esc(deckDraft.name)}" placeholder="e.g. Tournament main"></label>
       <label class="f" style="flex:1;min-width:140px">Whose deck<select data-ch="deckowner"><option value="">Anyone</option>${S.players.map(p => `<option value="${p.id}"${p.id === deckDraft.owner ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label></div>
     ${S.combos.length ? `<div class="clist">${S.combos.map(c => { const k = sel.indexOf(c.id); return `<div class="citem pickable${k >= 0 ? ' sel' : ''}" data-a="deckcombo" data-v="${c.id}" role="button" tabindex="0" aria-pressed="${k >= 0}"><div class="icons">${comboParts(c).map(p => icon(p)).join('')}</div><div class="t"><b>${esc(comboLabel(c))}</b></div>${k >= 0 ? `<span class="chip on">Slot ${k + 1}</span>` : ''}</div>`; }).join('')}</div>`
       : `<div class="empty"><h3>Build combos first</h3>A deck is 3 of your saved combos. <button class="btn sm" data-a="btab" data-v="combos">Go to combos</button></div>`}
     ${issues.length && sel.length ? `<div class="note" style="color:var(--warn)">Not tournament legal: ${issues.map(esc).join('; ')}. Fine for casual practice.</div>` : ''}
     <div class="row" style="justify-content:flex-end">${deckDraft.editing ? `<button class="btn ghost" data-a="cleardeck">Cancel</button>` : ''}<button class="btn primary" data-a="savedeck"${sel.length === 3 ? '' : ' disabled'}>${deckDraft.editing ? 'Save changes' : 'Save deck'}</button></div>
   </div>
   <div class="head"><h2>Your decks <span class="muted num">${S.decks.length}</span></h2></div>
   ${S.decks.length ? `<div class="grid g2">${S.decks.map(d => { const iss = deckIssues(d.combos); return `<div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div class="row" style="justify-content:space-between"><div><h3>${esc(d.name)}</h3>${d.owner && player(d.owner) ? `<div class="muted" style="font-size:.82rem">${esc(pname(d.owner))}'s deck</div>` : ''}</div>${iss.length ? '<span class="chip warn">Duplicate parts</span>' : '<span class="chip good">Legal</span>'}</div>
      ${d.combos.map((cid, k) => { const c = combo(cid); return c ? `<div class="row" style="gap:8px;flex-wrap:nowrap"><span class="eyebrow num">${k + 1}</span>${comboParts(c).map(p => icon(p, 30)).join('')}<span style="font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(comboLabel(c))}</span></div>` : `<div class="muted">Deleted combo</div>`; }).join('')}
      <div class="row" style="justify-content:flex-end"><button class="btn sm" data-a="editdeck" data-v="${d.id}">Edit</button><button class="btn sm ghost danger" data-a="deldeck" data-v="${d.id}" aria-label="Delete deck">${I.trash}</button></div></div>`; }).join('')}</div>`
     : `<div class="empty"><h3>No decks yet</h3>Each player picks a deck of 3 beys on the scorer. You can also make a Quick deck there.</div>`}`;
}
function deckIssues(ids) {
  const seen = {}, out = [];
  ids.map(combo).filter(Boolean).forEach(c => comboParts(c).forEach(p => { seen[p] = (seen[p] || 0) + 1; }));
  for (const [p, n] of Object.entries(seen)) if (n > 1) out.push(`${CAT_LABEL[P[p]?.cat] || ''} ${pn(p)} used ${n}×`);
  return out;
}

/* ================= RATINGS ================= */
// Stats printed on the back of the box, for parts we have them for. Anything else is estimated from the part's type.
const OFFICIAL = {
  'blade:tricera-press': {A: 20, D: 65, S: 15}, 'blade:dran-dagger': {A: 50, D: 25, S: 25},
  'ratchet:M-85': {A: 8, D: 19, S: 13, H: 85}, 'ratchet:7-55': {A: 6, D: 14, S: 10, H: 55},
  'bit:BS': {A: 5, D: 60, S: 30, X: 5, R: 30}, 'bit:K': {A: 35, D: 25, S: 15, X: 25, R: 80},
};
const STAT_KEYS = {blade: ['A', 'D', 'S'], over: ['A', 'D', 'S'], assist: ['A', 'D', 'S'], ratchet: ['A', 'D', 'S', 'H'], bit: ['A', 'D', 'S', 'X', 'R']};
const STAT_NAME = {A: 'Attack', D: 'Defence', S: 'Stamina', X: 'Dash', R: 'Burst resist', H: 'Height'};
const BIT_PROFILE = {A: {A: 40, D: 15, S: 10, X: 40, R: 30}, D: {A: 5, D: 50, S: 30, X: 5, R: 35}, S: {A: 5, D: 25, S: 55, X: 10, R: 30}, B: {A: 25, D: 30, S: 30, X: 20, R: 35}};
function bitKind(p) {
  if (p.type) return p.type;
  const n = (p.name + ' ' + p.code).toLowerCase();
  if (/needle|spike|wedge|dot/.test(n)) return 'D';
  if (/ball|orb|glide|hexa|elevate|narrow|merge/.test(n)) return 'S';
  if (/flat|rush|accel|quake|cyclone|jolt|zap|level|turbo|kick/.test(n)) return 'A';
  return 'B';
}
function partStats(pid) {
  const p = P[pid]; if (!p) return null;
  const src = S.pstats[pid] ? 'yours' : OFFICIAL[pid] ? 'box' : (p.base && (S.pstats[p.base] || OFFICIAL[p.base])) ? 'box' : 'est';
  const known = S.pstats[pid] || OFFICIAL[pid] || (p.base && (S.pstats[p.base] || OFFICIAL[p.base]));
  if (known) return {v: known, src};
  if (p.cat === 'blade') return {v: ({A: {A: 55, D: 25, S: 20}, D: {A: 20, D: 60, S: 20}, S: {A: 20, D: 25, S: 55}, B: {A: 35, D: 35, S: 30}})[p.type] || {A: 33, D: 34, S: 33}, src};
  if (p.cat === 'assist' || p.cat === 'over') return {v: {A: 10, D: 10, S: 10}, src};
  if (p.cat === 'ratchet') {
    const [pr, ht] = String(p.code).split('-'); const h = +ht || 60, prongs = /^\d$/.test(pr) ? (+pr || 10) : 9;
    return {v: {A: Math.round(4 + (85 - h) / 6), D: Math.round(10 + prongs * 1.1), S: Math.round(8 + (h - 50) / 8), H: h}, src};
  }
  return {v: {...BIT_PROFILE[bitKind(p)]}, src};
}
function comboRating(c) {
  const b = partStats(c.blade)?.v || {}, o = c.over ? partStats(c.over)?.v || {} : {}, a = c.assist ? partStats(c.assist)?.v || {} : {}, r = c.ratchet ? partStats(c.ratchet)?.v || {} : {}, t = partStats(c.bit)?.v || {};
  const sc = k => Math.min(100, Math.round(((b[k] || 0) + (a[k] || 0) * .5 + (o[k] || 0) * .5 + (r[k] || 0) + (t[k] || 0) * .5) / 1.15));
  return {A: sc('A'), D: sc('D'), S: sc('S'), R: Math.min(100, Math.round((t.R || 30) * .6 + (r.D || 12) * 2)), X: t.X || 0, H: r.H || 0};
}
const bar = (k, val, max = 100) => `<div class="sbarrow"><span class="sk">${STAT_NAME[k]}</span><span class="sb"><i class="k-${k}" style="width:${Math.min(100, val / max * 100)}%"></i></span><b class="num">${val}</b></div>`;
function synergy(bladeId) {
  // which ratchets and bits have won the most rounds alongside this blade, from your matches
  const rr = {}, tt = {};
  for (const m of S.matches) for (const rd of m.rounds) { if (!rd.c || rd.t === 'fault') continue; rd.c.forEach((c, i) => { if (!c || c.b !== bladeId) return; const win = rd.s === i;
    if (c.r) { const o = rr[c.r] = rr[c.r] || {w: 0, n: 0}; o.n++; if (win) o.w++; } if (c.t) { const o = tt[c.t] = tt[c.t] || {w: 0, n: 0}; o.n++; if (win) o.w++; } }); }
  const best = o => Object.entries(o).filter(([, x]) => x.n >= 3).sort((x, y) => y[1].w / y[1].n - x[1].w / x[1].n)[0];
  return {r: best(rr), t: best(tt)};
}
function comboSheet(c, title) {
  const R = comboRating(c), st = c.id ? comboStats()[c.id] : null, syn = synergy(c.blade);
  const parts = comboParts(c);
  const srcNote = s => s === 'box' ? 'From the box' : s === 'yours' ? 'Your numbers' : 'Estimated';
  openSheet(title || comboLabel(c), `
    <div class="rating"><div class="row" style="justify-content:space-between"><h3>${esc(comboLabel(c))}</h3>${c.blade && P[c.blade]?.type ? `<span class="tag ty t-${P[c.blade].type}">${TYPE_LABEL[P[c.blade].type]}</span>` : ''}</div>
      ${bar('A', R.A)}${bar('D', R.D)}${bar('S', R.S)}${bar('R', R.R)}${R.X ? bar('X', R.X) : ''}${R.H ? `<div class="sbarrow"><span class="sk">Height</span><span class="sb"><i class="k-H" style="width:${R.H}%"></i></span><b class="num">${R.H}</b></div>` : ''}
      <div class="muted" style="font-size:.8rem">Overall rating combines each part's stats. Parts marked "Estimated" use their type until you add the numbers from the box.</div></div>
    ${st || syn.r || syn.t ? `<div class="note" style="display:flex;flex-direction:column;gap:4px">${st ? `<span><b>Your results:</b> ${st.w}–${st.l} rounds (${pct(st.w, st.w + st.l)}% won)</span>${st.dw + st.dl ? `<span>In a deck: ${st.dw}–${st.dl} (${pct(st.dw, st.dw + st.dl)}%)</span>` : ''}${st.sw + st.sl ? `<span>On its own: ${st.sw}–${st.sl} (${pct(st.sw, st.sw + st.sl)}%)</span>` : ''}` : ''}
      ${syn.r ? `<span>Best ratchet with ${esc(pn(c.blade))}: <b>${esc(pn(syn.r[0]))}</b> (${syn.r[1].w}/${syn.r[1].n} rounds)</span>` : ''}${syn.t ? `<span>Best bit with ${esc(pn(c.blade))}: <b>${esc(pn(syn.t[0]))}</b> (${syn.t[1].w}/${syn.t[1].n} rounds)</span>` : ''}</div>` : ''}
    <div class="partstats">${parts.map(pid => { const p = P[pid], ps = partStats(pid);
      return `<div class="pstat"><div class="row" style="flex-wrap:nowrap;gap:10px">${icon(pid, 56)}<div style="min-width:0;flex:1"><div class="eyebrow">${CAT_LABEL[p.cat]}</div><b>${esc(dn(p))}</b><div>${tags(p)}</div></div><span class="srcchip ${ps.src}">${srcNote(ps.src)}</span></div>
        ${STAT_KEYS[p.cat].map(k => bar(k, ps.v[k] ?? 0, k === 'H' ? 100 : 100)).join('')}
        <div class="row" style="justify-content:flex-end"><button class="btn sm ghost" data-a="editstats" data-v="${pid}">Enter box stats</button></div></div>`; }).join('')}</div>`);
}
function statsEditor(pid) {
  const p = P[pid], ps = partStats(pid);
  openSheet('Box stats: ' + dn(p), `<div class="muted">Copy the numbers from the back of the packaging. They replace the estimate everywhere this part is used.</div>
    <div class="grid g2">${STAT_KEYS[p.cat].map(k => `<label class="f">${STAT_NAME[k]}<input type="number" inputmode="numeric" min="0" max="100" id="st_${k}" value="${ps.v[k] ?? ''}"></label>`).join('')}</div>
    <div class="row" style="justify-content:space-between">${S.pstats[pid] ? `<button class="btn ghost danger" data-a="clearstats" data-v="${pid}">Use estimate again</button>` : '<span></span>'}<div class="row"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="savestats" data-v="${pid}">Save</button></div></div>`);
}

/* ================= RANDOMISER ================= */
const REEL_CATS = ['blade', 'assist', 'ratchet', 'bit'];
let RZ = null;
function randPool(cat) {
  let all = Object.values(P).filter(p => p.cat === cat && !RB_BITS.includes(p.id) && p.line !== 'Collab').map(p => p.id);
  if (cat === 'blade') all = all.filter(id => P[id].line !== 'Collab');
  const owned = all.filter(id => S.counts[id]);
  if (S.settings.randomAny) return {ids: all, any: true};
  return owned.length ? {ids: owned, any: false} : {ids: all, any: true, fallback: true};
}
const pick = a => a[Math.floor(Math.random() * a.length)];
function openRandomiser() {
  RZ = {cur: {blade: '', assist: '', ratchet: '', bit: ''}, lock: {}, spinning: 0, pools: Object.fromEntries(REEL_CATS.map(c => [c, randPool(c)]))};
  const fb = REEL_CATS.filter(c => RZ.pools[c].fallback && c !== 'assist');
  $('#layer').innerHTML = `<div class="rz" role="dialog" aria-label="Randomiser">
    <div class="vtop"><button class="btn sm" data-a="rz-close">${I.x}Close</button><div class="vt"><b>Randomiser</b><span>${S.settings.randomAny ? 'Every part in the game' : 'Parts you own'}${fb.length ? ` · none owned for ${fb.join(', ')}, so using all` : ''}</span></div></div>
    <div class="reels">${REEL_CATS.map(c => `<div class="reel" data-cat="${c}"><div class="reel-label">${CAT_LABEL[c] === 'Assist Blade' ? 'Assist' : CAT_LABEL[c]}</div>
      <div class="reel-win" data-reel="${c}"><div class="reel-strip" id="strip-${c}">${reelItem(c === 'assist' ? '' : '')}</div><div class="reel-line"></div></div>
      <button class="lockbtn" data-a="rz-lock" data-v="${c}" aria-pressed="false">Hold</button></div>`).join('')}</div>
    <div class="slot-res" id="rzRes"><b>Pull down on the reels</b><span>or tap Spin</span></div>
    <div class="row" style="justify-content:center;gap:10px;padding:0 16px 16px"><button class="btn primary spinbtn" data-a="rz-spin">${I.dice}Spin</button><button class="btn" data-a="rz-rate" id="rzRate" disabled>Ratings</button><button class="btn" data-a="rz-save" id="rzSave" disabled>Save combo</button></div>
  </div>`;
  document.querySelectorAll('.reel-win').forEach(w => {
    let y0 = null;
    w.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, {passive: true});
    w.addEventListener('touchmove', e => { if (y0 !== null) e.preventDefault(); }, {passive: false});
    w.addEventListener('touchend', e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 25) spinAll(); y0 = null; }, {passive: true});
  });
  $('.reels').addEventListener('wheel', e => { if (e.deltaY < -20 || e.deltaY > 20) { e.preventDefault(); spinAll(); } }, {passive: false});
}
function reelItem(pid) {
  if (!pid) return `<div class="ri empty"><span>—</span></div>`;
  return `<div class="ri">${icon(pid, 54)}<span>${esc(dn(P[pid]))}</span></div>`;
}
function spinReel(cat, target, dur) {
  const strip = $('#strip-' + cat); if (!strip) return;
  const pool = RZ.pools[cat].ids; const H = 84;
  const items = []; for (let k = 0; k < 22; k++) items.push(pool.length ? pick(pool) : '');
  items.push(target, pool.length ? pick(pool) : '');
  strip.style.transition = 'none'; strip.style.transform = 'translateY(0)';
  strip.innerHTML = [RZ.cur[cat] || ''].concat(items).map(reelItem).join('');
  void strip.offsetHeight;
  strip.style.transition = `transform ${dur}ms cubic-bezier(.12,.75,.16,1)`;
  strip.style.transform = `translateY(${-(items.length - 1) * H}px)`;
  RZ.spinning++;
  setTimeout(() => { RZ.spinning--; RZ.cur[cat] = target; vib(12); if (!RZ.spinning) showRz(); }, dur + 30);
}
function spinAll() {
  if (!RZ || RZ.spinning) return;
  vib(20);
  const t = {};
  for (const c of REEL_CATS) t[c] = RZ.lock[c] ? RZ.cur[c] : (RZ.pools[c].ids.length ? pick(RZ.pools[c].ids) : '');
  if (!isCX(t.blade)) t.assist = '';
  if (fixedR(t.blade) || RB_BITS.includes(t.bit)) t.ratchet = '';
  else if (!t.assist) t.assist = pick(RZ.pools.assist.ids) || '';
  REEL_CATS.forEach((c, k) => {
    if (RZ.lock[c] && !(c === 'assist' && !isCX(t.blade))) return;
    if (c === 'ratchet' && !t.ratchet) { const s = $('#strip-ratchet'); s.style.transition = 'none'; s.style.transform = 'translateY(0)'; s.innerHTML = reelItem(''); RZ.cur.ratchet = ''; return; }
    if (c === 'assist' && !t.assist) { const s = $('#strip-assist'); s.style.transition = 'none'; s.style.transform = 'translateY(0)'; s.innerHTML = reelItem(''); RZ.cur.assist = ''; return; }
    spinReel(c, t[c], 1300 + k * 350 + Math.random() * 200);
  });
  $('#rzRes').innerHTML = '<b>Spinning…</b><span>&nbsp;</span>';
  $('#rzRate').disabled = $('#rzSave').disabled = true;
}
function showRz() {
  const c = RZ.cur; if (!c.blade || !c.bit) return;
  const R = comboRating(c);
  $('#rzRes').innerHTML = `<b>${esc(comboLabel(c))}</b><span>Attack ${R.A} · Defence ${R.D} · Stamina ${R.S}</span>`;
  $('#rzRate').disabled = $('#rzSave').disabled = false;
}

/* ================= COLLECTION ================= */
let collTab = 'sets', setLine = 'All', setQ = '', partCat = 'blade', ownedOnly = false, partKind = 'all';
function vCollection() {
  const owned = Object.values(S.coll.sets || {}).filter(Boolean).length;
  const partsOwned = Object.values(S.counts).filter(Boolean).length;
  return `<div class="head"><div><div class="eyebrow">Collection</div><h1>${owned} sets · ${partsOwned} parts</h1></div>
    <div class="ctools">${brandSeg()}<div class="row" style="gap:8px"><div class="seg" role="group"><button data-a="ctab" data-v="sets" aria-pressed="${collTab === 'sets'}">Sets</button><button data-a="ctab" data-v="parts" aria-pressed="${collTab === 'parts'}">Parts</button></div>
      <button class="ownbtn" data-a="owned" aria-pressed="${ownedOnly}">${ownedOnly ? I.check : ''}Owned only</button></div></div></div>` +
    (collTab === 'sets' ? vSets() : vParts());
}
// Which company's products to show in Collection. Parts follow too: only parts that come in that brand's
// products, plus anything you own or made yourself.
const brandOf = s => s.brand === 'Hasbro' ? 'hasbro' : 'takara';
const BRAND_PARTS = {hasbro: new Set(), takara: new Set()};
SETS_X.forEach(s => s.combos.forEach(c => comboParts(c).forEach(pid => BRAND_PARTS[brandOf(s)].add(pid))));
const brandNow = () => ['hasbro', 'takara', 'all'].includes(S.settings.brand) ? S.settings.brand : 'hasbro';
function brandSeg() { const b = brandNow(); return `<div class="seg" role="group" aria-label="Show products from">${[['hasbro', 'Hasbro'], ['takara', 'Takara Tomy'], ['all', 'Both']].map(([k, l]) => `<button data-a="brand" data-v="${k}" aria-pressed="${b === k}">${l}</button>`).join('')}</div>`; }
function namingSeg() { const h = S.settings.naming !== 'takara'; return `<div class="seg" role="group" aria-label="Blade names"><button data-a="naming" data-v="hasbro" aria-pressed="${h}">Hasbro names</button><button data-a="naming" data-v="takara" aria-pressed="${!h}">Takara names</button></div>`; }
function vSets() {
  const lines = ['All', 'BX', 'UX', 'CX', 'Other'];
  let list = SETS_X;
  if (!lines.includes(setLine)) setLine = 'All';
  if (setLine !== 'All') list = list.filter(s => s.line === setLine);
  if (brandNow() !== 'all') list = list.filter(s => brandOf(s) === brandNow() || S.coll.sets[s.key]);
  if (ownedOnly) list = list.filter(s => S.coll.sets[s.key]);
  if (setQ) list = list.filter(s => (s.code + ' ' + s.name).toLowerCase().includes(setQ.toLowerCase()));
  return `<div class="card" style="display:flex;flex-direction:column;gap:12px">
    <div class="row"><input type="search" id="setq" data-in="setq" placeholder="Search sets or codes" value="${esc(setQ)}" style="flex:1;min-width:0">
    <div class="seg" role="group" style="overflow-x:auto;max-width:100%">${lines.map(l => `<button data-a="setline" data-v="${l}" aria-pressed="${setLine === l}">${l}</button>`).join('')}</div></div>
    <div class="note">${brandNow() === 'takara' ? 'Showing Takara Tomy (Japanese) products.' : brandNow() === 'hasbro' ? 'Showing Hasbro products (what Kmart, Target, Big W and Toys"R"Us stock). Switch to Both or Takara Tomy to see Japanese releases. Anything you already own always shows.' : 'Showing Hasbro and Takara Tomy products. Hasbro ones are tagged.'} Set how many of each product you own and every part inside goes straight into your parts, including all three Beys in deck sets and the loose parts in customize sets. Random boosters are listed once per possible pull, so add the ones you got.</div>
    <div class="setlist">${list.map(s => { const q = S.coll.sets[s.key] || 0; const parts = s.combos.flatMap(comboParts);
      return `<div class="setrow"><span class="code">${esc(s.code)}</span>
        <div style="display:flex;gap:3px;flex:none">${parts.slice(0, 4).map(p => icon(p, 34, colourOf(s.key, p))).join('')}</div>
        <div class="info"><b>${esc(s.name).replace(/(\d)-(\d)/g, '$1&#8209;$2')}</b><small><span class="mcode">${esc(s.code)} · </span>${s.brand ? '<span class="tag" style="margin-right:4px">Hasbro</span>' : ''}${esc(s.kind)}${s.note ? ' · ' + esc(s.note) : ''}</small></div>
        <div class="stepper${q ? ' on' : ''}" aria-label="Quantity owned"><button data-a="setq-" data-v="${s.key}" aria-label="One fewer">−</button><span class="num">${q}</span><button data-a="setq+" data-v="${s.key}" aria-label="One more">+</button></div></div>`; }).join('') || `<div class="empty">${ownedOnly ? 'You haven\'t added any sets here yet. Turn off Owned only to see them all.' : 'No sets match.'}</div>`}</div></div>`;
}
function vParts() {
  const cats = [['blade', 'Blades'], ['over', 'Over'], ['assist', 'Assist'], ['ratchet', 'Ratchets'], ['bit', 'Bits']];
  let list = Object.values(P).filter(p => p.cat === partCat);
  if (brandNow() !== 'all') list = list.filter(p => BRAND_PARTS[brandNow()].has(p.id) || S.counts[p.id] || p.custom);
  if (ownedOnly) list = list.filter(p => S.counts[p.id]);
  const reps = Object.values(P).filter(p => p.base).length;
  if (partKind === 'official') list = list.filter(p => !p.custom);
  if (partKind === 'replica') list = list.filter(p => p.base);
  list.sort((a, b) => (S.counts[b.id] ? 1 : 0) - (S.counts[a.id] ? 1 : 0) || dn(a).localeCompare(dn(b), undefined, {numeric: true}));
  return `<div class="row" style="justify-content:space-between"><div class="seg pcats" role="group" aria-label="Part type">${cats.map(([k, l]) => `<button data-a="pcat" data-v="${k}" aria-pressed="${partCat === k}" title="${CAT_LABEL[k]}s">${l}</button>`).join('')}</div>
     <div class="seg" role="group" aria-label="Official or replica"><button data-a="pkind" data-v="all" aria-pressed="${partKind === 'all'}">All</button><button data-a="pkind" data-v="official" aria-pressed="${partKind === 'official'}">Official</button><button data-a="pkind" data-v="replica" aria-pressed="${partKind === 'replica'}">Replicas${reps ? ` (${reps})` : ''}</button></div>
     <div class="row"><button class="btn sm" data-a="bulkphotos">Import photos</button>${Object.keys(S.photos).length ? `<button class="btn sm" data-a="cleanphotos">Remove white backgrounds</button>` : ''}<button class="btn sm" data-a="addpart">${I.plus}Custom part</button></div></div>
     ${partCat === 'blade' ? `<div class="legend"><span><i style="background:var(--atk)"></i>Attack</span><span><i style="background:var(--def)"></i>Defence</span><span><i style="background:var(--sta)"></i>Stamina</span><span><i style="background:var(--bal)"></i>Balance</span><span><i style="background:var(--unk)"></i>Type not set</span></div>` : ''}
     ${list.length ? `<div class="pgrid">${list.map(p => { const oc = S.counts[p.id] ? ownedColourways(p.id) : {}; const fc = S.counts[p.id] || S.thumbs?.[p.id] ? featuredColour(p.id) : STD; const many = Object.keys(oc).length > 1;
       return `<button class="ptile${S.counts[p.id] ? '' : ' off'}" data-a="partdetail" data-v="${p.id}">${S.counts[p.id] ? `<span class="cnt">${S.counts[p.id]}</span>` : ''}${icon(p.id, 0, fc)}<span class="nm">${esc(dn(p))}</span>${fc !== STD || many ? `<span class="cways">${Object.keys(oc).map(c => `<i style="background:${colourHex(c === STD ? (STD_COLOURS[p.id] || '') : c) || (c === STD ? 'var(--line)' : 'var(--accent)')}" title="${esc(cwName(p.id, c))} ×${oc[c]}"></i>`).join('')}<small>${esc(many ? Object.keys(oc).length + ' colours' : cwName(p.id, fc))}</small></span>` : ''}${tags(p)}</button>`; }).join('')}</div>`
       : partKind === 'replica' ? `<div class="empty"><h3>No replica ${CAT_LABEL[partCat].toLowerCase()}s yet</h3>Add one with Custom part and choose the official part it copies.</div>` : `<div class="empty"><h3>Nothing owned here yet</h3>Add sets you've bought, or tap any part to add it as a loose part.</div>`}${photoCredit(false)}`;
}
function cpFields(cat) {
  const offi = Object.values(P).filter(p => p.cat === cat && !p.custom).sort((a, b) => dn(a).localeCompare(dn(b), undefined, {numeric: true}));
  const label = {blade: 'blade', over: 'over blade', assist: 'assist blade', ratchet: 'ratchet', bit: 'bit'}[cat];
  return `<label class="f">Replica of (official ${label})<select id="cpbase" data-ch="cpbase"><option value="">None, it's a new design</option>${offi.map(p => `<option value="${p.id}">${esc(dn(p))}${p.code && p.cat !== 'ratchet' && p.cat !== 'blade' ? ' (' + esc(p.code) + ')' : ''}</option>`).join('')}</select></label>
    <div class="muted" style="font-size:.82rem;margin-top:-8px">A replica uses the official part's photo, type and code, so combos read the same.</div>
    <label class="f">Name<input type="text" id="cpname" placeholder="Name" autocomplete="off"></label>
    ${cat === 'blade' ? `<label class="f">Type (if it's a new design)<select id="cptype"><option value="">Not set</option><option value="A">Attack</option><option value="D">Defence</option><option value="S">Stamina</option><option value="B">Balance</option></select></label>`
      : `<label class="f">Code (if it's a new design)<input type="text" id="cpcode" placeholder="${cat === 'ratchet' ? 'e.g. 3-60' : 'e.g. LF'}" autocomplete="off"></label>`}`;
}
function partDetail(pid) {
  const p = P[pid]; const fromSets = (S.counts[pid] || 0) - (S.coll.extra[pid] || 0);
  const inSets = SETS_X.filter(s => s.combos.some(c => comboParts(c).includes(pid)));
  openSheet(dn(p), `<div class="row" style="flex-wrap:nowrap">${icon(pid, 96, S.counts[pid] || S.thumbs?.[pid] ? featuredColour(pid) : STD)}<div style="min-width:0"><div class="eyebrow">${CAT_LABEL[p.cat]}${p.line ? ' · ' + esc(p.line) : ''}</div>
      <h2>${esc(dn(p))}</h2><div style="margin:4px 0">${tags(p)}</div><div class="muted">${p.alt ? `${S.settings.naming === 'takara' ? 'Hasbro' : 'Takara Tomy'} name: ${esc(S.settings.naming === 'takara' ? p.alt : p.name)}` : ''}</div></div></div>
    ${p.cat === 'blade' ? `<div class="row" style="justify-content:space-between"><div style="flex:1;min-width:180px"><b>Built-in ratchet</b><div class="muted" style="font-size:.84rem">Turn on for blades like the Infinity line, where the ratchet can't be swapped. Combos then skip the ratchet.</div></div><label class="row" style="gap:6px"><input type="checkbox" data-ch="fixedr" data-v="${pid}"${fixedR(pid) ? ' checked' : ''}${FIXED_R.has(pid) ? ' disabled' : ''}> On</label></div>` : ''}
    ${p.cat === 'ratchet' ? '' : `<div><div class="eyebrow" style="margin-bottom:6px">Type</div><div class="seg typeseg" role="group" aria-label="Type" style="flex-wrap:wrap">${[['A', 'Attack'], ['D', 'Defence'], ['S', 'Stamina'], ['B', 'Balance'], ['', 'Not set']].map(([k, l]) => `<button class="t-${k || 'U'}" data-a="settype" data-v="${pid}" data-t="${k}" aria-pressed="${(p.type || '') === k}">${l}</button>`).join('')}</div></div>`}
    <div class="row" style="justify-content:space-between"><div><b>Owned: <span class="num">${S.counts[pid] || 0}</span></b><div class="muted" style="font-size:.85rem">${Math.max(0, fromSets)} from sets · ${S.coll.extra[pid] || 0} loose</div></div>
      <div class="stepper on"><button data-a="extra-" data-v="${pid}" aria-label="Remove one loose">−</button><span class="num">${S.coll.extra[pid] || 0}</span><button data-a="extra+" data-v="${pid}" aria-label="Add one loose">+</button></div></div>
    <div class="row"><button class="btn" data-a="photo" data-v="${pid}">${S.photos[pid] ? 'Replace photo' : 'Add your own photo'}</button>${S.photos[pid] ? `<button class="btn ghost danger" data-a="delphoto" data-v="${pid}">Remove photo</button>` : ''}${p.custom ? `<button class="btn ghost danger" data-a="delpart" data-v="${pid}">Delete custom part</button>` : ''}</div>
    ${STAT_KEYS[p.cat] ? `<div class="pstat"><div class="row" style="justify-content:space-between"><div class="eyebrow">Stats</div><span class="srcchip ${partStats(pid).src}">${partStats(pid).src === 'box' ? 'From the box' : partStats(pid).src === 'yours' ? 'Your numbers' : 'Estimated'}</span></div>${STAT_KEYS[p.cat].map(k => bar(k, partStats(pid).v[k] ?? 0)).join('')}<div class="row" style="justify-content:flex-end"><button class="btn sm ghost" data-a="editstats" data-v="${pid}">Enter box stats</button></div></div>` : ''}
    ${p.custom ? '' : (() => { const cw = colourways(pid), oc = ownedColourways(pid); if (cw.length < 2 && !Object.keys(oc).some(c => c !== STD)) return '';
      return `<div class="cwlist"><div class="eyebrow">Colourways</div>${cw.map(x => { const vk = x.label === STD ? pid : pid + '@' + cslug(x.label), mine = !!S.photos[vk];
        return `<div class="cwrow">${icon(pid, 52, x.label)}<div class="t"><b>${esc(cwName(pid, x.label))}</b>${oc[x.label] ? ` <span class="chip on num">You own ${oc[x.label]}</span>` : ''}<small class="muted">${x.sets.slice(0, 4).map(s2 => esc(s2.code + ' ' + s2.name)).join(' · ')}${x.sets.length > 4 ? ` +${x.sets.length - 4} more` : ''}</small></div>
          <div class="row" style="gap:4px">${(() => { const cur = featuredColour(pid) === x.label && (S.counts[pid] || S.thumbs?.[pid]), picked = S.thumbs?.[pid] === x.label;
            return picked ? `<button class="btn sm primary" data-a="thumbpick" data-v="${pid}" data-c="" title="Go back to picking automatically">${I.check}Picture</button>` : `<button class="btn sm${cur ? ' ghost' : ''}" data-a="thumbpick" data-v="${pid}" data-c="${esc(x.label)}">${cur ? 'Shown now' : 'Use as picture'}</button>`; })()}
            ${x.label === STD ? '' : `<button class="btn sm" data-a="photo" data-v="${vk}">${mine ? 'Replace photo' : 'Add photo'}</button>${mine ? `<button class="btn sm ghost danger" data-a="delphoto" data-v="${vk}" aria-label="Remove photo">${I.trash}</button>` : ''}`}</div></div>`; }).join('')}
        <div class="muted" style="font-size:.8rem">Tap <b>Use as picture</b> to choose which colour shows for this part across the app. Tap it again to go back to the colour you own most of. Colourways come from the Beyblade Wiki and from comparing each set's photo with the standard release. Owning a set that has a special colour shows that colour in your collection.</div></div>`; })()}
    ${dbLink(p)}${!S.photos[pid] && APP_PHOTOS[pid] ? photoCredit(true) : ''}
    ${inSets.length ? `<div><div class="eyebrow" style="margin-bottom:6px">Comes in</div><div class="row" style="gap:6px">${inSets.map(s => `<span class="chip">${esc(s.code)} ${esc(s.name)}${colourOf(s.key, pid) !== STD ? ` · <b>${esc(colourOf(s.key, pid))}</b>` : ''}</span>`).join('')}</div></div>` : ''}`);
}
// Credit for the published part photos (set in part-photos.json)
function photoCredit(short) {
  if (!APP_PHOTO_CREDIT) return '';
  const host = APP_PHOTO_CREDIT.replace(/^https:\/\//, '').replace(/\/.*$/, '');
  return `<div class="muted credit" style="font-size:.78rem">${short ? 'Photos' : 'Part photos'}: <a href="${esc(APP_PHOTO_CREDIT)}" target="_blank" rel="noopener">${host === 'beyblade.phstudy.org' ? 'BEYBLADE X database (beyblade.phstudy.org)' : esc(host)}</a>${short ? '' : ', plus photos added in this app. Your own photos always show first.'}</div>`;
}
function dbLink(p) {
  if (p.custom) return '';
  const base = 'https://www.beybxdb.com/parts-system-guide/parts/';
  const cat = {blade: 'bxux-blade', ratchet: 'ratchet', bit: 'bit'}[p.cat];
  if (!cat) return '';
  const direct = p.cat === 'blade' && (p.line === 'BX' || p.line === 'UX') ? base + cat + '/' + slug(p.name) : '';
  return `<div class="note" style="display:flex;flex-direction:column;gap:6px"><span>See the official part photo on BeyBXDB or Beyblade Hub, then save it or snap your own with “Add your own photo”.</span><span class="row" style="gap:8px">${direct ? `<a class="btn sm" href="${direct}" target="_blank" rel="noopener">Open ${esc(p.name)} on BeyBXDB ↗</a>` : ''}<a class="btn sm${direct ? ' ghost' : ''}" href="${base + cat}" target="_blank" rel="noopener">All ${CAT_LABEL[p.cat].toLowerCase()}s on BeyBXDB ↗</a><a class="btn sm ghost" href="https://beybladehub.app/en/parts/${{blade: 'blades', ratchet: 'ratchets', bit: 'bits'}[p.cat]}" target="_blank" rel="noopener">Beyblade Hub ↗</a></span></div>`;
}
let photoTarget = '';
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
// Clears white/near-white background that touches the image edge, then softens the cut edge
function knockOut(x, s) {
  const d = x.getImageData(0, 0, s, s), p = d.data, n = s * s, seen = new Uint8Array(n), q = [];
  const bg = i => { const r = p[i * 4], g = p[i * 4 + 1], b = p[i * 4 + 2]; return p[i * 4 + 3] < 12 || (r > 226 && g > 226 && b > 226 && Math.max(r, g, b) - Math.min(r, g, b) < 20); };
  for (let k = 0; k < s; k++) q.push(k, (s - 1) * s + k, k * s, k * s + s - 1);
  while (q.length) {
    const i = q.pop(); if (seen[i]) continue; seen[i] = 1; if (!bg(i)) continue;
    p[i * 4 + 3] = 0; const xx = i % s, yy = (i / s) | 0;
    if (xx > 0) q.push(i - 1); if (xx < s - 1) q.push(i + 1); if (yy > 0) q.push(i - s); if (yy < s - 1) q.push(i + s);
  }
  // Enclosed white (the hole in a ratchet, gaps between blade wings): only flat, near-pure white patches,
  // so shaded white plastic on the part itself is kept
  const lum = i => (p[i * 4] + p[i * 4 + 1] + p[i * 4 + 2]) / 3;
  const flat = i => p[i * 4 + 3] > 0 && lum(i) >= 238 && Math.max(p[i * 4], p[i * 4 + 1], p[i * 4 + 2]) - Math.min(p[i * 4], p[i * 4 + 1], p[i * 4 + 2]) < 14;
  const done = new Uint8Array(n);
  for (let start = 0; start < n; start++) {
    if (done[start] || !flat(start)) continue;
    const region = [], st = [start]; done[start] = 1; let sum = 0;
    while (st.length) {
      const i = st.pop(); region.push(i); sum += lum(i); const xx = i % s;
      for (const j of [xx > 0 ? i - 1 : -1, xx < s - 1 ? i + 1 : -1, i - s, i + s]) if (j >= 0 && j < n && !done[j] && flat(j)) { done[j] = 1; st.push(j); }
    }
    if (region.length >= 30 && sum / region.length >= 248) for (const i of region) p[i * 4 + 3] = 0;
  }
  const clear = new Uint8Array(n); for (let i = 0; i < n; i++) clear[i] = p[i * 4 + 3] === 0;
  for (let i = 0; i < n; i++) {
    if (clear[i]) continue; const xx = i % s;
    const edge = (xx > 0 && clear[i - 1]) || (xx < s - 1 && clear[i + 1]) || (i >= s && clear[i - s]) || (i < n - s && clear[i + s]);
    if (edge) { const l = (p[i * 4] + p[i * 4 + 1] + p[i * 4 + 2]) / 3; if (l > 195) p[i * 4 + 3] = Math.max(0, Math.round(255 * (255 - l) / 60)); }
  }
  x.putImageData(d, 0, 0);
}
function encodeAlpha(c) { const w = c.toDataURL('image/webp', .86); return w.startsWith('data:image/webp') ? w : c.toDataURL('image/png'); }
async function thumbFromSrc(src) {
  const img = await loadImg(src);
  const s = 240, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d', {willReadFrequently: true});
  const m = Math.max(img.width, img.height), w = img.width / m * s, h = img.height / m * s;
  x.drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
  knockOut(x, s);
  return encodeAlpha(c);
}
async function toThumb(file) {
  const url = URL.createObjectURL(file);
  try { return await thumbFromSrc(url); } finally { URL.revokeObjectURL(url); }
}
let cleaning = false;
async function cleanAllPhotos() {
  if (cleaning) return; cleaning = true;
  const ids = Object.keys(S.photos); let n = 0;
  toast(`Removing backgrounds from ${ids.length} photos…`);
  for (const pid of ids) {
    try { const src = await thumbFromSrc(S.photos[pid]); Store.put('photo_' + slug(pid), {kind: 'photo', pid, src}); n++; } catch {}
    if (n % 20 === 0) await new Promise(r => setTimeout(r, 0));
  }
  cleaning = false; render(); toast(`Backgrounds removed from ${n} photo${n === 1 ? '' : 's'}`);
}
const norm = s => String(s || '').toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]/g, '');
const abbr = s => String(s || '').split(/\s+/).map(w => w.slice(0, 2)).join('').toLowerCase();
const HUB_BLADES = {DrSw:'Dran Sword',HlSc:'Hells Scythe',WzAr:'Wizard Arrow',KnSh:'Knight Shield',KnLn:'Knight Lance',ShEd:'Shark Edge',LnCl:'Leon Claw',VpTl:'Viper Tail',
 RhHr:'Rhino Horn',DrDg:'Dran Dagger',HlCh:'Hells Chain',PhWn:'Phoenix Wing',WyGl:'Wyvern Gale',UnSt:'Unicorn Sting',SpCw:'Sphinx Cowl',TyBt:'Tyranno Beat',WsTg:'Weiss Tiger',
 CbDg:'Cobalt Dragoon',BlSh:'Black Shell',WhWv:'Whale Wave',BrSc:'Savage Bear',CrGr:'Crimson Garuda',ShDr:'Shelter Drake',TrPr:'Tricera Press',SmCl:'Samurai Calibur',
 CbDr:'Cobalt Drake',GtTc:'Tackle Goat',DrSt:'Dran Strike',HvRg:"Heaven's Ring",LuDr:'Luster Dragoon',SgSp:'Siegsuperion',PhFt:'Phoenix Feather',ShKn:'Knife Shinobi',
 SmSt:'Samurai Steel',PtSw:'Ptera Swing',MmTs:'Mammoth Tusk',CrCr:'Croc Crunch',TyRr:'Roar Tyranno',TrSp:'Tricera Spiky',ShGl:'Gill Shark',DrBs:'Dran Buster',
 HlHm:'Hells Hammer',WzRd:'Wizard Rod',ShSh:'Shinobi Shadow',LnCr:'Leon Crest',PhRd:'Phoenix Rudder',SlWl:'Silver Wolf',SmSb:'Samurai Saber',KnMl:'Knight Mail',
 ImDr:'Impact Drake',GhCr:'Ghost Circle',GlRc:'Golem Rock',ScSp:'Scorpio Spear',ShSc:'Shark Scale',ClMr:'Clock Mirage',MtDg:'Meteor Dragoon',MmCr:'Mummy Curse',
 BlGr:'Bullet Griffon',GlVl:'Glory Valkyrie',HlNt:'Nether Incendio',BsBr:'Valor Bison',OrCl:'Orochi Cluster',ArPg:'Aero Pegasus',WyHv:'Wyvern Hover',DrSp:'Dranzer Spiral',
 DrSl:'Driger Slash',LtLdU:'Lightning L-Drago (Upper)',LtLdR:'Lightning L-Drago (Rapid)',DrSh:'Draciel Shield',XnXc:'Xeno Xcalibur',RkLn:'Rock Leone',S2:'Storm Spriggan',
 DgSt:'Dragoon Storm',StPg:'Storm Pegasis',V2:'Victory Valkyrie',
 'main-Br':'Dran Brave','main-Ar':'Wizard Arc','main-Dr':'Perseus Dark','main-Rp':'Hells Reaper','main-Bs':'Fox Brush','main-Bl':'Pegasus Blast','main-Fl':'Cerberus Flame',
 'main-Ec':'Sol Eclipse','main-Hn':'Wolf Hunt','main-Mg':'Emperor Might','metal-Bl':'Bahamut Blitz','metal-Fr':'Knight Fortress','metal-Rg':'Ragna Rage','metal-Dl':'Unicorn Delta',
 'metal-Wh':'Brachio Whip','metal-Tr':'Tread Croc',
 Capt:'Captain America',Redh:'Red Hulk',Mile:'Miles Morales',Gree:'Green Goblin',Iron:'Iron Man',Than:'Thanos',Spid:'Spider-Man',Veno:'Venom',Obiw:'Obi-Wan Kenobi',
 Gene:'General Grievous',Chew:'Chewbacca',Stor:'Stormtrooper',Luke:'Luke Skywalker',Dart:'Darth Vader',Mand:'The Mandalorian',Moff:'Moff Gideon',Grog:'Grogu',
 Opme:'Optimus Prime',Mega:'Megatron',Opal:'Optimus Primal',Star:'Starscream',Bumb:'Bumblebee',Shoc:'Shockwave',Trex:'T-Rex',Mosa:'Mosasaurus',Spno:'Spinosaurus',Qtzl:'Quetzalcoatlus'};
function guessAny(fname) {
  // "HellsHammer (Metal Coat Blue).png" → that part's Metal Coat: Blue colourway photo
  const bare = fname.replace(/\.[a-z0-9]+$/i, '').replace(/\s*\(\d+\)$/, '').trim();
  const cm = bare.match(/^(.*?)\s*\(([^()]+)\)$/);
  if (cm) {
    const pid = guessAny(cm[1] + '.png');
    if (pid && !pid.includes('@')) {
      const want = cslug(cm[2].replace(/;.*$/, '').replace(/\b(ver|version)\b\.?/gi, ''));
      const cw = colourways(pid).find(x => x.label !== STD && (cslug(x.label).includes(want) || want.includes(cslug(x.label).replace(/^metal-coat-/, ''))));
      if (cw) return pid + '@' + cslug(cw.label);
      return pid;
    }
  }
  // wiki/image-site style names: "BladeHellsHammer", "BitKick", "Ratchet1-60", "OverBladeTough", "AssistBladeSlash"
  const pre = bare.match(/^(OverBlade|AssistBlade|Blade|Bit|Ratchet|MainBlade|MetalBlade)[\s_-]*(.+)$/i);
  if (pre) {
    const kind = pre[1].toLowerCase(), rest = pre[2];
    const cat = kind === 'overblade' ? 'over' : kind === 'assistblade' ? 'assist' : kind === 'bit' ? 'bit' : kind === 'ratchet' ? 'ratchet' : 'blade';
    if (cat === 'ratchet' && P['ratchet:' + rest.toUpperCase()]) return 'ratchet:' + rest.toUpperCase();
    const g = guessPart(rest + '.png', cat); if (g) return g;
  }
  const om = bare.match(/^over[-_ ]([A-Za-z]+)$/i); if (om) { const o = Object.values(P).find(p => p.cat === 'over' && (p.code.toLowerCase() === om[1].toLowerCase() || norm(p.name).startsWith(norm(om[1])))); if (o) return o.id; }
  const base = fname.replace(/\.[a-z0-9]+$/i, '').replace(/\s*\(\d+\)$/, '').replace(/[-_](v\d+|official|z5m)$/i, '').trim();
  if (HUB_BLADES[base]) { const id = bladeId(HUB_BLADES[base]); if (P[id]) return id; }
  const am = base.match(/^assist-([A-Za-z]+)$/); if (am && P['assist:' + am[1].toUpperCase()]) return 'assist:' + am[1].toUpperCase();
  if (/^(\d|M)-\d\d$/i.test(base) && P['ratchet:' + base.toUpperCase()]) return 'ratchet:' + base.toUpperCase();
  const bit = Object.values(P).find(p => p.cat === 'bit' && p.code === base) || Object.values(P).find(p => p.cat === 'bit' && p.code.toLowerCase() === base.toLowerCase());
  if (bit) return bit.id;
  for (const cat of ['blade', 'ratchet', 'bit', 'over', 'assist']) { const g = guessPart(fname, cat); if (g) return g; }
  return '';
}
function guessPart(fname, cat) {
  const f = norm(fname.replace(/\.[a-z0-9]+$/i, '').replace(/-v\d+$/i, '').replace(/^chip-/i, ''));
  const parts = Object.values(P).filter(p => p.cat === cat);
  for (const p of parts) if ([norm(p.name), norm(p.alt), norm(p.code), norm(String(p.name).replace(/\s*\([^)]*\)$/, ''))].includes(f)) return p.id;
  for (const p of parts) if (p.cat === 'blade' && [abbr(p.name), abbr(p.alt)].includes(f)) return p.id;
  for (const p of parts) if (p.cat === 'blade' && (f.includes(norm(p.name)) || (p.alt && f.includes(norm(p.alt))))) return p.id;
  return '';
}
let bulk = [];
async function handleBulk(files) {
  toast(`Reading ${files.length} image${files.length > 1 ? 's' : ''}\u2026`);
  bulk = [];
  for (const f of files) { try { bulk.push({name: f.name, src: await toThumb(f), pid: guessAny(f.name)}); } catch { } }
  // one photo per part: keep the first match, later duplicates go to review
  const seen = new Set(); bulk.forEach(b => { if (b.pid && seen.has(b.pid)) b.pid = ''; else if (b.pid) seen.add(b.pid); });
  bulk.sort((a, b) => (a.pid ? 1 : 0) - (b.pid ? 1 : 0));
  const groups = Object.entries(CAT_LABEL).map(([c, l]) => `<optgroup label="${l}s">${Object.values(P).filter(p => p.cat === c).sort((a, b) => dn(a).localeCompare(dn(b), undefined, {numeric: true})).map(p => `<option value="${p.id}">${esc(dn(p))}${p.code && p.cat !== 'ratchet' ? ' (' + esc(p.code) + ')' : ''}</option>`).join('')}</optgroup>`).join('');
  const matched = bulk.filter(b => b.pid).length;
  openSheet('Import part photos', `<div class="note"><b>${matched} of ${bulk.length}</b> matched to a part automatically.${bulk.length - matched ? ` The ${bulk.length - matched} at the top didn't match: pick a part for any you want, or leave them on \u201cSkip\u201d.` : ''}</div>
    <div class="row" style="justify-content:flex-end"><button class="btn primary" data-a="savebulk">Save photos</button></div>
    <div class="clist">${bulk.map((b, k) => `<div class="citem"><div class="pi" style="--sz:48px"><img src="${b.src}" alt=""></div><div class="t"><small>${esc(b.name)}</small>
      ${b.pid ? (() => { const [bp, cs] = b.pid.split('@'), cw = cs ? colourways(bp).find(x => cslug(x.label) === cs) : null; return `<b>${esc(pn(bp))}${cw ? ` · ${esc(cw.label)}` : ''} <span class="muted" style="font-weight:500;font-size:.8rem">${CAT_LABEL[P[bp].cat]}${cw ? ' colourway' : ''}${S.photos[b.pid] ? ' \u00b7 replaces photo' : ''}</span></b>`; })()
        : `<select id="bk${k}" data-ch="bulkpick" data-i="${k}" style="width:100%"><option value="">Skip</option>${groups}</select>`}</div>
      ${b.pid ? `<button class="btn sm ghost" data-a="bulkskip" data-i="${k}" aria-label="Skip this photo">${I.x}</button>` : ''}</div>`).join('')}</div>`);
}
async function handlePhoto(file) {
  try {
    const src = await toThumb(file);
    Store.put('photo_' + slug(photoTarget), {kind: 'photo', pid: photoTarget, src});
    toast('Photo saved'); partDetail(photoTarget.split('@')[0]); render();
  } catch { toast('That image could not be read. Try a JPG or PNG.'); }
}

/* ================= INSIGHTS ================= */
let insMode = 'casual', insPlayer = null, insShowAll = false, insStadium = '', insBeys = 'all';
// Combo and part stats: every round, only rounds where the bey was part of a deck, or only single-combo rounds
function insBeysSeg() { return `<div class="seg" role="group" aria-label="Which rounds">${[['all', 'All'], ['deck', 'In a deck'], ['single', 'On its own']].map(([k, l]) => `<button data-a="insbeys" data-v="${k}" aria-pressed="${insBeys === k}">${l}</button>`).join('')}</div>`; }
function finishColors() { return {spin: 'var(--sta)', burst: 'var(--bal)', over: 'var(--def)', xtreme: 'var(--atk)', penalty: 'var(--unk)'}; }
function rivalPair() {
  const r = S.settings.rival || ['', ''];
  let a = S.settings.personalOnly && player(S.settings.me) ? S.settings.me : player(r[0]) ? r[0] : (player(S.settings.me) ? S.settings.me : S.players[0]?.id || '');
  let b = player(r[1]) && r[1] !== a ? r[1] : '';
  if (!b && a) { const cnt = {}; S.matches.forEach(m => { const i = m.p.indexOf(a); if (i >= 0) cnt[m.p[1 - i]] = (cnt[m.p[1 - i]] || 0) + 1; }); b = Object.entries(cnt).sort((x, y) => y[1] - x[1])[0]?.[0] || S.players.find(p => p.id !== a)?.id || ''; }
  return [a, b];
}
function vRivalry() {
  if (S.players.length < 2) return '';
  const [a, b] = rivalPair();
  const h2h = S.matches.filter(m => m.p.includes(a) && m.p.includes(b) && a !== b).sort((x, y) => x.date - y.date);
  const won = (m, pid) => m.p[m.winner] === pid;
  const wa = h2h.filter(m => won(m, a)).length, wb = h2h.length - wa;
  const split = mode => { const x = h2h.filter(m => m.mode === mode); const w = x.filter(m => won(m, a)).length; return `${w}–${x.length - w}`; };
  let streak = 0, who = '';
  for (let k = h2h.length - 1; k >= 0; k--) { const w = h2h[k].p[h2h[k].winner]; if (!who) who = w; if (w === who) streak++; else break; }
  const last = h2h.slice(-8);
  const opts = sel => S.players.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
  // nemesis: who has beaten player A the most
  const beat = {}; S.matches.forEach(m => { const i = m.p.indexOf(a); if (i >= 0 && m.winner !== i) beat[m.p[1 - i]] = (beat[m.p[1 - i]] || 0) + 1; });
  const nem = Object.entries(beat).sort((x, y) => y[1] - x[1])[0];
  const total = wa + wb;
  return `<div class="card rival">
    <div class="row" style="justify-content:space-between"><h3>Rivalry</h3><span class="muted" style="font-size:.82rem">All matches, casual + competitive</span></div>
    <div class="rv-pick"><select id="rivalA" data-ch="rivalA" aria-label="First player"${S.settings.personalOnly && player(S.settings.me) ? ' disabled' : ''}>${opts(a)}</select><span class="muted">vs</span><select id="rivalB" data-ch="rivalB" aria-label="Second player">${opts(b)}</select></div>
    ${total ? `<div class="rv-score"><div class="rv-n" style="color:var(--p1)">${esc(pname(a))}</div><div class="rv-num num"><b style="color:var(--p1)">${wa}</b><span class="muted">–</span><b style="color:var(--p2)">${wb}</b></div><div class="rv-n" style="color:var(--p2);text-align:right">${esc(pname(b))}</div></div>
      <div class="fbar"><i style="width:${wa / total * 100}%;background:var(--p1)"></i><i style="width:${wb / total * 100}%;background:var(--p2)"></i></div>
      <div class="row" style="justify-content:space-between;gap:8px"><span class="muted" style="font-size:.84rem">Casual ${split('casual')} · Competitive ${split('competitive')}</span>
        <span class="rv-last" aria-label="Recent results">${last.map(m => `<i class="${won(m, a) ? 'a' : 'b'}" title="${fmtDate(m.date)} ${m.score[m.p.indexOf(a)]}–${m.score[m.p.indexOf(b)]}"></i>`).join('')}</span></div>
      <div style="font-size:.9rem"><b>${wa === wb ? 'Dead even' : esc(pname(wa > wb ? a : b)) + ' leads'}</b>${streak > 1 ? ` · ${esc(pname(who))} has won the last ${streak}` : ''}</div>`
      : `<div class="muted">No matches between these two yet.</div>`}
    ${nem ? `<div class="note">Nemesis of ${esc(pname(a))}: <b>${esc(pname(nem[0]))}</b>, with ${nem[1]} win${nem[1] > 1 ? 's' : ''} against them.</div>` : ''}
  </div>`;
}
function vInsights() {
  const personal = S.settings.personalOnly && player(S.settings.me);
  if (personal) insPlayer = S.settings.me;
  if (insPlayer === null) insPlayer = player(S.settings.me) ? S.settings.me : '';
  const msAll = S.matches.filter(m => m.mode === insMode && (!insPlayer || m.p.includes(insPlayer)));
  const stKey = m => m.stadium || '-'; // '-' = no stadium recorded
  const usedSt = [...new Set(msAll.map(stKey))];
  if (insStadium && !usedSt.includes(insStadium)) insStadium = '';
  const ms = msAll.filter(m => !insStadium || stKey(m) === insStadium);
  // per-stadium table (always over every stadium, so they can be compared)
  const stRows = {};
  for (const m of msAll) {
    const k = stKey(m), o = stRows[k] = stRows[k] || {k, m: 0, w: 0, pts: 0, x: 0, scored: 0};
    o.m++; const i = insPlayer ? m.p.indexOf(insPlayer) : -1; if (i >= 0 && m.winner === i) o.w++;
    const sc = m.pts || m.score; o.pts += sc[0] + sc[1];
    for (const r of m.rounds || []) { if (r.t === 'fault' || r.t === 'minus') continue; if (i >= 0 && r.s !== i) continue; o.scored += r.pts; if (r.t === 'xtreme') o.x += r.pts; }
  }
  const pRows = {}, fin = {spin: 0, burst: 0, over: 0, xtreme: 0, penalty: 0}, cRows = {}, partRows = {};
  let rounds = 0;
  for (const m of ms) {
    m.p.forEach((pid, i) => { const o = pRows[pid] = pRows[pid] || {pid, name: m.names?.[i] || pname(pid), m: 0, w: 0, pf: 0, pa: 0, x: 0}; o.m++; if (m.winner === i) o.w++; o.pf += (m.pts || m.score)[i]; o.pa += (m.pts || m.score)[1 - i]; });
    for (const r of m.rounds) {
      if (r.t === 'fault' || r.t === 'minus') continue; rounds++;
      if (!insPlayer || m.p[r.s] === insPlayer) fin[r.t] += r.pts;
      if (r.t === 'xtreme' && pRows[m.p[r.s]]) pRows[m.p[r.s]].x++;
      (r.c || []).forEach((c, i) => {
        if (!c || (insPlayer && m.p[i] !== insPlayer)) return;
        if (insBeys !== 'all' && beyKind(m, i) !== insBeys) return;
        const o = cRows[c.id] = cRows[c.id] || {label: c.label, w: 0, l: 0, fin: {}}; r.s === i ? (o.w++, o.fin[r.t] = (o.fin[r.t] || 0) + 1) : o.l++;
        [c.b, c.o, c.a, c.r, c.t].filter(Boolean).flatMap(canonPids).forEach(pid => { const q = partRows[pid] = partRows[pid] || {pid, w: 0, l: 0}; r.s === i ? q.w++ : q.l++; });
      });
    }
  }
  const finTotal = Object.values(fin).reduce((a, b) => a + b, 0);
  const pr = insPlayer ? pRows[insPlayer] : null;
  const tiles = [
    ['Matches', ms.length],
    [insPlayer ? 'Win rate' : 'Rounds', insPlayer ? (pr ? pct(pr.w, pr.m) + '%' : '—') : rounds],
    [insPlayer ? 'Record' : 'Avg points / match', insPlayer ? (pr ? `${pr.w}–${pr.m - pr.w}` : '—') : (ms.length ? (ms.reduce((a, m) => a + (m.pts || m.score)[0] + (m.pts || m.score)[1], 0) / ms.length).toFixed(1) : '—')],
    ['Xtreme share', finTotal ? pct(fin.xtreme, finTotal) + '%' : '—'],
  ];
  const fc = finishColors();
  const combosSorted = Object.values(cRows).sort((a, b) => (b.w + b.l) - (a.w + a.l)).slice(0, 12);
  const partBy = cat => Object.values(partRows).filter(x => P[x.pid]?.cat === cat && x.w + x.l >= 2).sort((a, b) => pct(b.w, b.w + b.l) - pct(a.w, a.w + a.l) || (b.w + b.l) - (a.w + a.l)).slice(0, 6);
  const partTable = (cat, title) => { const rows = partBy(cat); return `<div class="card"><h3 style="margin-bottom:8px">${title}</h3>${rows.length ? rows.map(x => `<div class="row" style="flex-wrap:nowrap;padding:5px 0">${icon(x.pid, 30)}<span style="flex:1;min-width:0;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(pn(x.pid))}</span><span class="muted num" style="font-size:.82rem">${x.w}–${x.l}</span><b class="num" style="width:44px;text-align:right">${pct(x.w, x.w + x.l)}%</b></div>`).join('') : '<div class="muted" style="font-size:.88rem">Needs at least 2 tagged rounds.</div>'}</div>`; };
  return `<div class="head"><div><div class="eyebrow">Insights</div><h1>${insMode === 'competitive' ? 'Competitive' : 'Casual'} stats</h1></div>
     <div class="row">${personal ? `<span class="chip on">${esc(pname(S.settings.me))}'s stats</span>` : player(S.settings.me) ? `<div class="seg" role="group" aria-label="Whose stats"><button data-a="insme" data-v="${S.settings.me}" aria-pressed="${insPlayer === S.settings.me}">Personal</button><button data-a="insme" data-v="" aria-pressed="${!insPlayer}">Everyone</button></div>` : ''}${personal ? '' : `<select id="insp" data-ch="insplayer" aria-label="Player"><option value="">All players</option>${S.players.map(p => `<option value="${p.id}"${p.id === insPlayer ? ' selected' : ''}>${esc(p.name)}${p.id === S.settings.me ? ' (you)' : ''}</option>`).join('')}</select>`}
     ${usedSt.length > 1 || insStadium ? `<select data-ch="insstadium" aria-label="Stadium"><option value="">All stadiums</option>${usedSt.map(k => `<option value="${esc(k)}"${insStadium === k ? ' selected' : ''}>${k !== '-' ? esc(stadiumName(k)) : 'No stadium recorded'}</option>`).join('')}</select>` : ''}
     <div class="seg mode" role="group"><button data-a="insmode" data-v="casual" aria-pressed="${insMode === 'casual'}">Casual</button><button data-a="insmode" data-v="competitive" aria-pressed="${insMode === 'competitive'}">Competitive</button></div></div></div>
   ${ms.length ? `
   <div class="grid g4">${tiles.map(([k, v]) => `<div class="card tile"><span class="v num">${v}</span><span class="k">${k}</span></div>`).join('')}</div>
   ${vRivalry()}
   ${Object.keys(stRows).length > 1 || (Object.keys(stRows).length === 1 && Object.keys(stRows)[0] !== '-') ? `<div class="card"><h3 style="margin-bottom:6px">Stadiums${insPlayer ? ' · ' + esc(pname(insPlayer)) : ''}</h3><div class="tbl-wrap"><table><thead><tr><th>Stadium</th><th class="r">Matches</th>${insPlayer ? '<th>Win rate</th>' : ''}<th class="r">Avg pts / match</th><th class="r">Xtreme share</th></tr></thead><tbody>
     ${Object.values(stRows).sort((a, b) => b.m - a.m).map(o => `<tr${insStadium === o.k ? ' class="sel"' : ''}><td><b>${o.k !== '-' ? esc(stadiumName(o.k)) : '<span class="muted">Not recorded</span>'}</b></td><td class="r num">${o.m}</td>${insPlayer ? `<td><div class="barcell"><div class="b"><i style="width:${pct(o.w, o.m)}%"></i></div><span class="num">${pct(o.w, o.m)}%</span></div></td>` : ''}<td class="r num">${(o.pts / o.m).toFixed(1)}</td><td class="r num">${o.scored ? pct(o.x, o.scored) + '%' : '—'}</td></tr>`).join('')}
   </tbody></table></div>${insStadium ? '' : '<div class="muted" style="font-size:.8rem;margin-top:6px">Pick a stadium at the top to see every stat for just that stadium.</div>'}</div>` : ''}
   <div class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between"><h3>How points were scored</h3><span class="muted num">${finTotal} pts</span></div>
     <div class="fbar">${Object.entries(fin).filter(([, v]) => v).map(([k, v]) => `<i style="width:${v / finTotal * 100}%;background:${fc[k]}" title="${k} ${v}"></i>`).join('')}</div>
     <div class="legend">${Object.entries(fin).map(([k, v]) => `<span><i style="background:${fc[k]}"></i>${k[0].toUpperCase() + k.slice(1)} <b class="num">${v}</b> <span class="num">(${pct(v, finTotal)}%)</span></span>`).join('')}</div></div>
   ${personal ? '' : `<div class="card"><h3 style="margin-bottom:6px">Players</h3><div class="tbl-wrap"><table><thead><tr><th>Player</th><th class="r">Played</th><th class="r">W–L</th><th>Win rate</th><th class="r">Pts for</th><th class="r">Pts against</th><th class="r">Xtremes</th></tr></thead><tbody>
     ${Object.values(pRows).sort((a, b) => pct(b.w, b.m) - pct(a.w, a.m) || b.m - a.m).map(o => `<tr><td><b>${esc(o.name)}</b></td><td class="r">${o.m}</td><td class="r">${o.w}–${o.m - o.w}</td><td><div class="barcell"><div class="b"><i style="width:${pct(o.w, o.m)}%"></i></div><span class="num">${pct(o.w, o.m)}%</span></div></td><td class="r">${o.pf}</td><td class="r">${o.pa}</td><td class="r">${o.x}</td></tr>`).join('')}
   </tbody></table></div></div>`}
   <div class="card"><div class="row" style="justify-content:space-between;margin-bottom:6px"><h3>Combos${insPlayer ? ' used by ' + esc(pname(insPlayer)) : ''}</h3>${insBeysSeg()}</div>${combosSorted.length ? `<div class="tbl-wrap"><table><thead><tr><th>Combo</th><th class="r">Rounds</th><th class="r">Won</th><th>Round win rate</th><th>Best finish</th></tr></thead><tbody>
     ${combosSorted.map(c => { const best = Object.entries(c.fin).sort((a, b) => b[1] - a[1])[0]; return `<tr><td><b>${esc(c.label)}</b></td><td class="r">${c.w + c.l}</td><td class="r">${c.w}</td><td><div class="barcell"><div class="b"><i style="width:${pct(c.w, c.w + c.l)}%"></i></div><span class="num">${pct(c.w, c.w + c.l)}%</span></div></td><td>${best ? `<span class="chip"><i class="tdot" style="background:${fc[best[0]]}"></i>${best[0]} ×${best[1]}</span>` : '—'}</td></tr>`; }).join('')}
   </tbody></table></div>` : '<div class="muted">Tag which bey each player used in the scorer to see combo stats.</div>'}</div>
   ${insBeys !== 'all' ? `<div class="muted" style="font-size:.84rem">Part tables below count ${insBeys === 'deck' ? 'only rounds where the bey was part of a deck' : 'only rounds played with a single combo'}. Change it with the filter on Combos.</div>` : ''}
   <div class="grid g3">${partTable('blade', 'Best blades' + (insBeys === 'deck' ? ' in decks' : insBeys === 'single' ? ' on their own' : ''))}${partTable('ratchet', 'Best ratchets')}${partTable('bit', 'Best bits')}</div>
   <div class="card"><div class="row" style="justify-content:space-between;margin-bottom:4px"><h3>Matches</h3><span class="muted" style="font-size:.82rem">Tap the bin to remove a wrongly entered match</span></div>${matchList(insShowAll ? ms : ms.slice(0, 15))}${!insShowAll && ms.length > 15 ? `<div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm" data-a="insmore">Show all ${ms.length}</button></div>` : ''}</div>`
   : `${vRivalry()}<div class="empty"><h3>No ${insMode} matches${insPlayer ? ' for ' + esc(pname(insPlayer)) : ''} yet</h3>Switch the scorer to ${insMode === 'casual' ? 'Casual' : 'Competitive'} and finish a match. Stats appear here.<br><br><button class="btn primary" data-a="nav" data-v="score">Open scorer</button></div>`}`;
}
function matchList(ms) {
  if (!ms.length) return '<div class="muted">No matches yet.</div>';
  return `<div class="mlist">${ms.map(m => {
    const n = m.names || m.p.map(pname); const clips = S.clips.filter(c => c.matchId === m.id).length;
    const t = m.tid ? S.tourneys.find(x => x.id === m.tid) : null;
    return `<div class="mrow"><div class="minfo"><div class="mtop"><b style="color:var(${m.winner === 0 ? '--p1' : '--muted'})">${esc(n[0])}</b><span class="num mscore" title="${m.sets ? (m.setScores || []).map(s => s.join('–')).join(', ') : ''}">${m.sets ? '<small>Sets </small>' : ''}${m.score[0]}–${m.score[1]}</span><b style="color:var(${m.winner === 1 ? '--p2' : '--muted'})">${esc(n[1])}</b></div>
      <div class="muted msub">${m.sets ? (m.setScores || []).map(s => s.join('–')).join(', ') + ' · ' : ''}${fmtDate(m.date)} · ${fmtTime(m.date)} · ${m.mode}${t ? ' · ' + esc(t.name) : ''}</div></div>
      ${clips ? `<button class="iconbtn sm" data-a="matchclips" data-v="${m.id}" aria-label="Watch ${clips} clips">${I.video}</button>` : ''}
      ${(m.rounds || []).some(r => r.t !== 'fault' && r.t !== 'minus') ? `<button class="btn sm ghost" data-a="editmatch" data-v="${m.id}">Edit beys</button>` : ''}
      <button class="iconbtn sm del" data-a="delmatch" data-v="${m.id}" aria-label="Delete match">${I.trash}</button></div>`; }).join('')}</div>`;
}

/* ---- Fixing the beys recorded in a past match ----
   Each round stores a snapshot of the combo each player used. Swapping one replaces it in the rounds you pick, so
   combo, part and Insights stats all follow. Optionally the same swap is made in the deck that player used. */
let EM = null;
function editMatch(id) {
  const m = S.matches.find(x => x.id === id); if (!m) return;
  const any = [0, 1].some(i => emBeys(m, i).length);
  EM = {id, side: EM?.id === id ? EM.side : 0, from: '', to: '', rounds: null, fixDeck: true, mode: EM?.id === id ? EM.mode : any ? 'swap' : 'rounds', draft: null};
  paintEditMatch();
}
// rounds that had beys in play (not launch errors or −1)
const emPlayed = m => (m.rounds || []).map((r, k) => ({r, k})).filter(x => x.r.t !== 'fault' && x.r.t !== 'minus');
// Round-by-round editor: a bey for each round for one player, or fill them all from a deck in order
function paintRoundEditor(m) {
  const i = EM.side, names = m.names || m.p.map(pname), rows = emPlayed(m);
  if (!EM.draft) EM.draft = Object.fromEntries(rows.map(({r, k}) => [k, r.c?.[i]?.id || '']));
  const known = new Set(S.combos.map(c => c.id));
  const extra = {}; rows.forEach(({r}) => { const c = r.c?.[i]; if (c && !known.has(c.id)) extra[c.id] = c.label; });
  const labels = {spin: 'Spin', burst: 'Burst', over: 'Over', xtreme: 'Xtreme', penalty: 'Penalty'};
  const mine = S.decks.filter(d => d.owner === m.p[i]), others = S.decks.filter(d => d.owner !== m.p[i]);
  let n = 0;
  return `<div class="card" style="display:flex;flex-direction:column;gap:8px;padding:12px"><b>Fill from a deck</b>
      <div class="muted" style="font-size:.84rem">Pick the deck ${esc(names[i])} actually used and the bey that went first. Rounds are filled in order (1, 2, 3, then repeat). Penalty points use the bey being launched at the time. You can still change any round below.</div>
      <div class="row" style="gap:6px;flex-wrap:wrap"><select data-ch="em-fill-deck" style="flex:1;min-width:150px"><option value="">Choose a deck…</option>${mine.length ? `<optgroup label="${esc(names[i])}'s decks">${mine.map(d => `<option value="${d.id}"${EM.fillDeck === d.id ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}</optgroup>` : ''}${others.length ? `<optgroup label="Other decks">${others.map(d => `<option value="${d.id}"${EM.fillDeck === d.id ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}</optgroup>` : ''}</select>
      ${EM.fillDeck && deck(EM.fillDeck) ? `<select data-ch="em-fill-first">${deck(EM.fillDeck).combos.map((cid, k) => `<option value="${k}"${(EM.fillFirst || 0) === k ? ' selected' : ''}>First: ${esc(combo(cid) ? comboLabel(combo(cid)) : 'deleted combo')}</option>`).join('')}</select><button class="btn sm primary" data-a="em-fill">Fill rounds</button>` : ''}</div></div>
    <div class="emrows">${rows.map(({r, k}) => { if (r.t !== 'penalty') n++; const cur = EM.draft[k] || '';
      return `<div class="emrow"><span class="num">${r.t === 'penalty' ? 'P' : 'R' + n}</span><span class="muted">${labels[r.t] || r.t}${r.s === i ? ' · won' : ''}</span>
        <select data-ch="em-row" data-v="${k}"><option value="">Not recorded</option>${S.combos.map(c => `<option value="${c.id}"${cur === c.id ? ' selected' : ''}>${esc(comboLabel(c))}</option>`).join('')}${Object.entries(extra).map(([id, l]) => `<option value="${esc(id)}"${cur === id ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></div>`; }).join('')}</div>
    <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="em-save-rounds">Save rounds</button></div>`;
}
function fillFromDeck(m) {
  const d = deck(EM.fillDeck); if (!d) return;
  // launch-error penalties happen while the next bey is being launched, so they get that bey (same as the scorer)
  let pos = EM.fillFirst || 0;
  for (const {r, k} of emPlayed(m)) { EM.draft[k] = d.combos[pos % 3]; if (r.t !== 'penalty') pos++; }
}
function saveRounds() {
  const m = S.matches.find(x => x.id === EM.id); if (!m) return;
  const i = EM.side, old = {}; emPlayed(m).forEach(({r}) => { const c = r.c?.[i]; if (c) old[c.id] = c; });
  const rounds = m.rounds.map((r, k) => {
    if (!(k in EM.draft)) return r;
    const id = EM.draft[k], c = id ? (combo(id) ? snapCombo(combo(id)) : old[id] || null) : null;
    const cs = [...(r.c || [null, null])]; cs[i] = c; return {...r, c: cs};
  });
  const deckIds = [...(m.deck || ['', ''])], lk = [0, 1].map(j => m.lk?.[j] || (m.deck?.[j] ? 'deck' : ''));
  if (EM.fillDeck && deck(EM.fillDeck)) { deckIds[i] = EM.fillDeck; lk[i] = 'deck'; }
  Store.put('match_' + m.id, {...m, rounds, deck: deckIds, lk, edited: Date.now()});
  if (M && M.id === m.id) { M.rounds = rounds; persistLive(); }
  toast('Rounds saved'); EM = {...EM, draft: null}; paintEditMatch(); render();
}
function emBeys(m, i) { const o = {}; (m.rounds || []).forEach((r, k) => { const c = r.c?.[i]; if (!c) return; const x = o[c.id] = o[c.id] || {id: c.id, label: c.label, rounds: []}; x.rounds.push(k); }); return Object.values(o); }
function paintEditMatch() {
  const m = S.matches.find(x => x.id === EM.id); if (!m) return closeSheet();
  const names = m.names || m.p.map(pname), i = EM.side, beys = emBeys(m, i);
  if (EM.from && !beys.find(b => b.id === EM.from)) EM.from = '';
  if (!EM.from && beys.length) EM.from = beys[0].id;
  const from = beys.find(b => b.id === EM.from);
  if (EM.rounds === null && from) EM.rounds = [...from.rounds];
  const d = m.deck?.[i] ? deck(m.deck[i]) : null;
  const labels = {spin: 'Spin', burst: 'Burst', over: 'Over', xtreme: 'Xtreme', penalty: 'Penalty'};
  openSheet('Edit beys used', `<div style="display:flex;flex-direction:column;gap:12px">
    <div class="muted">${esc(names[0])} ${m.score[0]}–${m.score[1]} ${esc(names[1])} · ${fmtDate(m.date)}. Fix the beys recorded for this match. Stats update straight away.</div>
    <div class="seg" role="group">${[0, 1].map(k => `<button data-a="em-side" data-i="${k}" aria-pressed="${i === k}">${esc(names[k])}</button>`).join('')}</div>
    <div class="seg" role="group" aria-label="How to edit"><button data-a="em-mode" data-v="swap" aria-pressed="${EM.mode === 'swap'}">Swap a bey</button><button data-a="em-mode" data-v="rounds" aria-pressed="${EM.mode === 'rounds'}">Round by round / whole deck</button></div>
    ${EM.mode === 'rounds' ? paintRoundEditor(m) : beys.length ? `<label class="f">Bey that was recorded<select data-ch="em-from">${beys.map(b => `<option value="${esc(b.id)}"${b.id === EM.from ? ' selected' : ''}>${esc(b.label)} · ${b.rounds.length} round${b.rounds.length > 1 ? 's' : ''}</option>`).join('')}</select></label>
    <label class="f">What was actually used<select data-ch="em-to"><option value="">Choose a combo…</option>${S.combos.filter(c => c.id !== EM.from).map(c => `<option value="${c.id}"${c.id === EM.to ? ' selected' : ''}>${esc(comboLabel(c))}</option>`).join('')}<option value="__none"${EM.to === '__none' ? ' selected' : ''}>Not recorded (remove it)</option></select></label>
    <div><div class="eyebrow" style="margin-bottom:6px">In which rounds</div><div class="row" style="gap:6px;flex-wrap:wrap">${from.rounds.map(k => { const r = m.rounds[k]; return `<label class="chip emround${EM.rounds.includes(k) ? ' on' : ''}"><input type="checkbox" data-ch="em-round" data-v="${k}"${EM.rounds.includes(k) ? ' checked' : ''}> R${m.rounds.slice(0, k + 1).filter(x => x.c).length} · ${labels[r.t] || r.t}${r.s === i ? ' won' : ''}</label>`; }).join('')}</div></div>
    ${d && d.combos.includes(EM.from) && EM.to && EM.to !== '__none' && !d.combos.includes(EM.to) ? `<label class="row" style="gap:8px"><input type="checkbox" data-ch="em-deck"${EM.fixDeck ? ' checked' : ''}> Also swap it in the deck “${esc(d.name)}”</label>` : ''}
    <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="em-save"${EM.to && EM.rounds.length ? '' : ' disabled'}>Save change</button></div>`
    : `<div class="muted">No beys were recorded for ${esc(names[i])} in this match. Use <b>Round by round / whole deck</b> to add them.</div>`}</div>`);
}
function saveEditMatch() {
  const m = S.matches.find(x => x.id === EM.id); if (!m) return;
  const i = EM.side, to = EM.to === '__none' ? null : snapCombo(combo(EM.to));
  const rounds = m.rounds.map((r, k) => EM.rounds.includes(k) && r.c?.[i]?.id === EM.from ? {...r, c: r.c.map((c, j) => j === i ? to : c)} : r);
  Store.put('match_' + m.id, {...m, rounds, edited: Date.now()});
  if (M && M.id === m.id) { M.rounds = rounds; persistLive(); }
  const d = m.deck?.[i] ? deck(m.deck[i]) : null;
  if (to && EM.fixDeck && d && d.combos.includes(EM.from) && !d.combos.includes(EM.to)) Store.put('deck_' + d.id, {...d, combos: d.combos.map(c => c === EM.from ? EM.to : c)});
  toast(`Updated ${EM.rounds.length} round${EM.rounds.length > 1 ? 's' : ''}`);
  EM = {...EM, from: '', to: '', rounds: null}; paintEditMatch(); render();
}

/* ================= TOURNAMENTS ================= */
let tSel = '';
function vTourneys() {
  if (tSel && tSel !== 'live' && !S.tourneys.find(t => t.id === tSel)) tSel = '';
  if (tSel === 'live' && !LT.on) tSel = '';
  if (tSel === 'live') return vLiveTourney();
  if (tSel) return vTourney(S.tourneys.find(t => t.id === tSel));
  return `<div class="head"><div><div class="eyebrow">Tournaments</div><h1>Events</h1></div><button class="btn primary" data-a="newtourney">${I.plus}New tournament</button></div>
    <div class="card ltcard"><div><div class="eyebrow"><span class="lvdot"></span> Live tournaments</div><div class="muted" style="font-size:.88rem">Players join on their own phones with a code, play live matches, and everyone sees rounds, standings and the bracket update as results come in.</div></div>
      ${LT.on ? `<button class="btn primary" data-a="opentourney" data-v="live">Open ${LT.view ? esc(LT.view.name) : 'live tournament'}${LT.view ? ` · ${({open: 'waiting to start', running: 'in progress', done: 'finished', closed: 'ended'})[LT.view.status]}` : ''}</button>` : `<div class="row" style="gap:8px"><button class="btn primary" data-a="lt-new">Start live tournament</button><input type="text" id="ltcode" placeholder="Code" maxlength="5" autocapitalize="characters" style="width:7.5em;text-transform:uppercase;letter-spacing:.15em;font-family:var(--display)"><button class="btn" data-a="lt-join">Join</button></div>`}</div>
    <div class="note">On your own: run Swiss, single-elimination or Swiss + top cut events on this phone. The app pairs each round, opens the scorer for each match, and keeps standings and the bracket. Or just collect tagged competitive matches.</div>
    ${S.tourneys.length ? `<div class="grid g2">${S.tourneys.map(t => { const ms = S.matches.filter(m => m.tid === t.id); const st = standings(ms)[0];
      return `<button class="card pickable" data-a="opentourney" data-v="${t.id}" style="text-align:left;display:flex;flex-direction:column;gap:6px;cursor:pointer">
        <span class="eyebrow">${t.date ? fmtDate(t.date + 'T00:00') : 'No date'}${t.location ? ' · ' + esc(t.location) : ''}</span><h2>${esc(t.name)}</h2>
        <span class="muted">${tFormat(t) === 'tag' ? `${ms.length} match${ms.length === 1 ? '' : 'es'}${st ? ` · Leader: <b style="color:var(--ink)">${esc(st.name)}</b> (${st.w}–${st.l})` : ''}` : `${T_NAMES[tFormat(t)]} · ${(t.players || []).length} players${tState(t).champ ? ` · Champion: <b style="color:var(--ink)">${esc(pname(tState(t).champ))}</b>` : ''}`}</span></button>`; }).join('')}</div>`
      : `<div class="empty"><h3>No tournaments yet</h3>Create one, then select it in the competitive scorer.</div>`}`;
}
function standings(ms) {
  const r = {};
  for (const m of ms) m.p.forEach((pid, i) => { const o = r[pid] = r[pid] || {pid, name: m.names?.[i] || pname(pid), w: 0, l: 0, pf: 0, pa: 0}; m.winner === i ? o.w++ : o.l++; o.pf += (m.pts || m.score)[i]; o.pa += (m.pts || m.score)[1 - i]; });
  return Object.values(r).sort((a, b) => b.w - a.w || (b.pf - b.pa) - (a.pf - a.pa));
}
/* ---- Tournament formats ----
   format 'tag'      : the original kind, just collects tagged competitive matches
          'swiss'    : nSwiss rounds of Swiss pairing
          'elim'     : single-elimination bracket
          'swisscut' : nSwiss Swiss rounds, then the top `cut` players into a single-elimination bracket
   t.pairs: [{id, stage: 'swiss'|'cut', round, slot, a, b}]  (b '' = bye). Results aren't stored on the
   tournament: a pairing's result is the competitive match saved with {tid, pair}, so the scorer, manual
   reports, undo and deleting a match all just work, and syncing never fights over one document. */
const tFormat = t => t.format || 'tag';
const T_NAMES = {tag: 'Collect matches', swiss: 'Swiss', elim: 'Single elimination', swisscut: 'Swiss + top cut'};
const tpn = (t, id) => t.live ? (t.players.find(p => p.id === id)?.name || '?') : pname(id);
function pairResult(t, pr) {
  if (!pr.b) return pr.a ? {w: pr.a, bye: true} : null;
  if (t.live) return pr.result ? {w: pr.result.w, score: pr.result.score, aFirst: true, by: pr.result.by} : null;
  const ms = S.matches.filter(m => m.tid === t.id && m.pair === pr.id).sort((x, y) => (y.ended || y.date) - (x.ended || x.date));
  const m = ms[0]; return m ? {w: m.p[m.winner], m, score: m.score, aFirst: m.p[0] === pr.a} : null;
}
const stagePairs = (t, stage) => (t.pairs || []).filter(p => p.stage === stage);
const lastRound = (t, stage) => Math.max(0, ...stagePairs(t, stage).map(p => p.round));
const roundDone = (t, stage, r) => stagePairs(t, stage).filter(p => p.round === r).every(p => pairResult(t, p));
// Swiss table: wins, then Buchholz (opponents' wins), then points difference
function swissTable(t) {
  const rec = {};
  const R = pid => rec[pid] = rec[pid] || {pid, name: pname(pid), w: 0, l: 0, opps: [], bye: 0, pf: 0, pa: 0, dropped: (t.dropped || []).includes(pid)};
  (t.players || []).forEach(R);
  for (const pr of stagePairs(t, 'swiss')) {
    const res = pairResult(t, pr); if (!res) continue;
    if (res.bye) { R(pr.a).w++; R(pr.a).bye++; continue; }
    const [a, b] = [R(pr.a), R(pr.b)]; a.opps.push(pr.b); b.opps.push(pr.a);
    (res.w === pr.a ? a : b).w++; (res.w === pr.a ? b : a).l++;
    const sa = res.aFirst ? res.score[0] : res.score[1], sb = res.aFirst ? res.score[1] : res.score[0];
    a.pf += sa; a.pa += sb; b.pf += sb; b.pa += sa;
  }
  const rows = Object.values(rec);
  rows.forEach(r => { r.buch = r.opps.reduce((n, o) => n + (rec[o]?.w || 0), 0); r.diff = r.pf - r.pa; });
  return rows.sort((x, y) => y.w - x.w || y.buch - x.buch || y.diff - x.diff || x.name.localeCompare(y.name));
}
function pairSwiss(t) {
  const r = lastRound(t, 'swiss') + 1, table = swissTable(t).filter(x => !x.dropped);
  let order = table.map(x => x.pid);
  if (r === 1) for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
  const played = new Set(stagePairs(t, 'swiss').filter(p => p.b).flatMap(p => [p.a + '|' + p.b, p.b + '|' + p.a]));
  const out = [];
  if (order.length % 2) { // bye: lowest-ranked player who hasn't had one
    const rec = Object.fromEntries(table.map(x => [x.pid, x]));
    const k = [...order].reverse().find(pid => !rec[pid].bye) || order[order.length - 1];
    order = order.filter(pid => pid !== k); out.push([k, '']);
  }
  const pairUp = list => { if (!list.length) return []; const [a, ...rest] = list;
    for (let j = 0; j < rest.length; j++) { if (played.has(a + '|' + rest[j])) continue; const sub = pairUp(rest.filter((_, k) => k !== j)); if (sub) return [[a, rest[j]], ...sub]; }
    return null; };
  let pairs = pairUp(order);
  if (!pairs) { pairs = []; for (let k = 0; k < order.length; k += 2) pairs.push([order[k], order[k + 1]]); } // everyone has played everyone: allow rematches
  return [...pairs, ...out].map(([a, b], k) => ({id: uid(), stage: 'swiss', round: r, slot: k, a, b}));
}
// Standard seeding: 1 v 8, 4 v 5, 2 v 7, 3 v 6 … so top seeds meet last and get the byes
function bracketOrder(size) { let a = [1]; while (a.length < size) { const n = a.length * 2 + 1; a = a.flatMap(x => [x, n - x]); } return a; }
function startBracket(seeds) {
  let size = 2; while (size < seeds.length) size *= 2;
  const ord = bracketOrder(size), out = [];
  for (let k = 0; k < size / 2; k++) { let a = seeds[ord[2 * k] - 1] || '', b = seeds[ord[2 * k + 1] - 1] || ''; if (!a) [a, b] = [b, a]; out.push({id: uid(), stage: 'cut', round: 1, slot: k, a, b}); }
  return out;
}
function nextBracketRound(t) {
  const r = lastRound(t, 'cut'), cur = stagePairs(t, 'cut').filter(p => p.round === r).sort((x, y) => x.slot - y.slot);
  const out = [];
  for (let k = 0; k < cur.length / 2; k++) out.push({id: uid(), stage: 'cut', round: r + 1, slot: k, a: pairResult(t, cur[2 * k]).w, b: pairResult(t, cur[2 * k + 1]).w});
  return out;
}
const roundName = (n, r) => { const left = n / Math.pow(2, r - 1); return left === 2 ? 'Final' : left === 4 ? 'Semi-finals' : left === 8 ? 'Quarter-finals' : `Round ${r}`; };
// What the organiser can do next, and the champion once there is one
function tState(t) {
  const f = tFormat(t), sR = lastRound(t, 'swiss'), cR = lastRound(t, 'cut');
  const players = (t.players || []).length;
  if (f === 'tag') return {};
  if (players < 2) return {next: null, msg: 'Add at least 2 players to start.'};
  if (f !== 'elim' && cR === 0) {
    if (sR === 0) return {next: 'swiss', label: 'Pair round 1'};
    if (!roundDone(t, 'swiss', sR)) return {msg: `Round ${sR} in progress.`};
    if (sR < t.nSwiss) return {next: 'swiss', label: `Pair round ${sR + 1}`};
    if (f === 'swiss') return {champ: swissTable(t)[0]?.pid, msg: 'Swiss rounds complete.'};
    return {next: 'cut', label: `Start top ${Math.min(t.cut, swissTable(t).filter(x => !x.dropped).length)} cut`};
  }
  if (cR === 0) return {next: 'cut', label: 'Start bracket'};
  const cur = stagePairs(t, 'cut').filter(p => p.round === cR);
  if (!roundDone(t, 'cut', cR)) return {msg: 'Bracket in progress.'};
  if (cur.length === 1) return {champ: pairResult(t, cur[0]).w};
  return {next: 'bracket', label: 'Next bracket round'};
}
function pairCard(t, pr, latest) {
  const res = pairResult(t, pr), n = pid => pid ? esc(tpn(t, pid)) : '—';
  if (!pr.b) return `<div class="pcard"><span class="eyebrow">Bye</span><div class="pnames"><b>${n(pr.a)}</b><span class="muted">gets a bye (counts as a win)</span></div></div>`;
  const sc = res ? (res.aFirst ? res.score : [res.score[1], res.score[0]]) : null;
  const who = pid => `<b class="${res ? (res.w === pid ? 'win' : 'lose') : ''}">${n(pid)}</b>`;
  return `<div class="pcard${res ? ' done' : ''}"><span class="eyebrow">${pr.stage === 'swiss' ? 'Table ' + (pr.slot + 1) : 'Match ' + (pr.slot + 1)}</span>
    <div class="pnames">${who(pr.a)}<span class="num pscore">${sc ? `${sc[0]}–${sc[1]}` : 'vs'}</span>${who(pr.b)}</div>
    <div class="row" style="gap:6px;justify-content:flex-end">${t.live ? ltPairButtons(t, pr, res, latest) : res ? (latest ? `<button class="btn sm ghost" data-a="tclear" data-v="${pr.id}">Clear result</button>` : '') : `<button class="btn sm primary" data-a="tplay" data-v="${pr.id}">Play</button><button class="btn sm" data-a="treport" data-v="${pr.id}">Report result</button>`}</div></div>`;
}
function bracketView(t) {
  const ps = stagePairs(t, 'cut'); if (!ps.length) return '';
  const R = lastRound(t, 'cut'), first = ps.filter(p => p.round === 1).length * 2;
  const total = Math.log2(first);
  const cols = [];
  for (let r = 1; r <= total; r++) {
    const cur = ps.filter(p => p.round === r).sort((x, y) => x.slot - y.slot), slots = first / Math.pow(2, r);
    cols.push(`<div class="bcol"><div class="eyebrow">${roundName(first, r)}</div>${Array.from({length: slots}, (_, k) => { const pr = cur.find(p => p.slot === k);
      if (!pr) return `<div class="bmatch tbd"><span>TBD</span><span>TBD</span></div>`;
      const res = pairResult(t, pr), sc = res && !res.bye ? (res.aFirst ? res.score : [res.score[1], res.score[0]]) : null;
      const line = (pid, i) => `<span class="${res ? (res.w === pid ? 'win' : 'lose') : ''}">${pid ? esc(tpn(t, pid)) : 'Bye'}${sc ? ` <b class="num">${sc[i]}</b>` : ''}</span>`;
      return `<div class="bmatch">${line(pr.a, 0)}${line(pr.b, 1)}</div>`; }).join('')}</div>`);
  }
  return `<div class="card"><h3 style="margin-bottom:8px">${tFormat(t) === 'elim' ? 'Bracket' : 'Top cut'}</h3><div class="bracket">${cols.join('')}</div></div>`;
}
function vTourneyFormat(t) {
  const f = tFormat(t), st = tState(t), sR = lastRound(t, 'swiss'), cR = lastRound(t, 'cut');
  const started = (t.pairs || []).length > 0;
  const summary = [T_NAMES[f], f !== 'elim' ? (t.nSwiss ? `${t.nSwiss} Swiss rounds` : 'Swiss rounds: auto') : '', f === 'swisscut' ? `top ${t.cut} cut` : '', `first to ${t.ptw || 4}`, `${(t.players || []).length} players`].filter(Boolean).join(' · ');
  const rounds = [];
  for (let r = cR; r >= 1; r--) { const ps = stagePairs(t, 'cut').filter(p => p.round === r).sort((x, y) => x.slot - y.slot); rounds.push(`<div class="card"><h3>${roundName(stagePairs(t, 'cut').filter(p => p.round === 1).length * 2, r)}</h3><div class="pgrid2">${ps.map(p => pairCard(t, p, r === cR)).join('')}</div></div>`); }
  for (let r = sR; r >= 1; r--) { const ps = stagePairs(t, 'swiss').filter(p => p.round === r).sort((x, y) => (x.b ? 0 : 1) - (y.b ? 0 : 1) || x.slot - y.slot); rounds.push(`<div class="card"><h3>Swiss round ${r}${f !== 'elim' ? ` of ${t.nSwiss}` : ''}</h3><div class="pgrid2">${ps.map(p => pairCard(t, p, r === sR && cR === 0)).join('')}</div></div>`); }
  const latestStage = cR ? 'cut' : 'swiss', latestR = cR || sR;
  const canUndo = latestR > 0 && !stagePairs(t, latestStage).some(p => p.round === latestR && p.b && pairResult(t, p));
  const table = f !== 'elim' && started ? swissTable(t) : [];
  return `<div><button class="btn ghost sm" data-a="opentourney" data-v="">← All tournaments</button></div>
   <div class="head"><div><div class="eyebrow">${t.date ? fmtDate(t.date + 'T00:00') : 'Tournament'}${t.location ? ' · ' + esc(t.location) : ''}</div><h1>${esc(t.name)}</h1><div class="muted">${esc(summary)}</div></div>
   <div class="row"><button class="btn" data-a="tplayers" data-v="${t.id}">${started ? 'Players' : 'Edit players'}</button><button class="btn ghost danger" data-a="deltourney" data-v="${t.id}" aria-label="Delete tournament">${I.trash}</button></div></div>
   ${st.champ ? `<div class="card tchamp"><div class="eyebrow">Champion</div><h2>${esc(pname(st.champ))}</h2></div>` : ''}
   <div class="tnext">${st.next ? `<button class="btn primary" data-a="tnext" data-v="${t.id}">${esc(st.label)}</button>` : ''}${st.msg ? `<span class="muted">${esc(st.msg)}</span>` : ''}${canUndo ? `<button class="btn ghost sm" data-a="tundo" data-v="${t.id}">Undo pairing</button>` : ''}</div>
   ${bracketView(t)}
   ${rounds.join('')}
   ${table.length ? `<div class="card"><h3 style="margin-bottom:6px">Swiss standings</h3><div class="tbl-wrap"><table><thead><tr><th>#</th><th>Player</th><th class="r">W</th><th class="r">L</th><th class="r" title="Buchholz: total wins of the players you've faced">Opp W</th><th class="r">Pts +/−</th><th></th></tr></thead><tbody>${table.map((o, k) => `<tr${o.dropped ? ' class="dropped"' : ''}><td class="num">${k + 1}</td><td>${esc(o.name)}${o.bye ? ' <span class="muted">(bye)</span>' : ''}${o.dropped ? ' <span class="muted">dropped</span>' : ''}</td><td class="r num">${o.w}</td><td class="r num">${o.l}</td><td class="r num">${o.buch}</td><td class="r num">${o.diff > 0 ? '+' : ''}${o.diff}</td><td class="r">${cR ? '' : `<button class="btn sm ghost" data-a="tdrop" data-v="${o.pid}">${o.dropped ? 'Undrop' : 'Drop'}</button>`}</td></tr>`).join('')}</tbody></table></div><div class="muted" style="font-size:.8rem;margin-top:6px">Ties are split by Opp W (Buchholz: total wins of the players you've faced), then points difference.</div></div>` : ''}
   ${!started ? `<div class="card"><h3>Players</h3>${(t.players || []).length ? `<div class="row" style="gap:6px;flex-wrap:wrap">${t.players.map((pid, k) => `<span class="chip">${f === 'elim' ? `<b class="num">${k + 1}</b> ` : ''}${esc(pname(pid))}</span>`).join('')}</div>${f === 'elim' ? '<div class="muted" style="font-size:.82rem;margin-top:6px">Seeded in this order (1 plays the lowest seed). Change it under Edit players, or shuffle.</div><div class="row" style="margin-top:8px"><button class="btn sm" data-a="tshuffle" data-v="' + t.id + '">Shuffle seeds</button></div>' : ''}` : '<div class="muted">No players yet.</div>'}</div>` : ''}`;
}
/* ---- Live tournaments: players follow along on their own phones (netlify/functions/ltourney.mjs) ---- */
const LT = {
  code: LS.get('bxt-lt-code', ''), view: null, timer: 0, busy: false, seen: LS.get('bxt-lt-seen', {}),
  get on() { return !!this.code; },
  async call(method, body, qs) {
    const r = await fetch('/api/ltourney' + (qs || ''), {method, headers: {Authorization: 'Bearer ' + Store.token, ...(body ? {'Content-Type': 'application/json'} : {})}, body: body ? JSON.stringify(body) : undefined});
    if (r.status === 204) return null;
    const j = await r.json().catch(() => ({error: 'Server error (' + r.status + ')'}));
    return {ok: r.ok, status: r.status, ...j};
  },
  set(v) {
    this.view = v ? {...v, live: true} : null;
    if (v) this.notify();
    if (view === 'tournaments') render(true);
  },
  // "Round 2: you vs Bea" when a new pairing with me in it appears
  notify() {
    const v = this.view; if (!v.me) return;
    for (const pr of v.pairs) {
      if (this.seen[pr.id] || pr.result || !(pr.a === v.me || pr.b === v.me)) continue;
      this.seen[pr.id] = 1;
      const opp = pr.a === v.me ? pr.b : pr.a;
      if (v.status === 'running') { toast(opp ? `${pr.stage === 'cut' ? 'Bracket' : 'Round ' + pr.round}: you vs ${tpn(this.view, opp)}` : `Round ${pr.round}: you have a bye`); vib(60); }
    }
    LS.set('bxt-lt-seen', this.seen);
  },
  async create(o) {
    const r = await this.call('POST', {op: 'create', ...o}).catch(() => null);
    if (!r?.ok) return toast(r?.error || 'Couldn\'t create it');
    this.follow(r.code); closeSheet(); this.set(r); tSel = 'live'; render();
  },
  async join(code) {
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 5) return toast('Codes are 5 letters and numbers');
    const r = await this.call('POST', {op: 'join', code}).catch(() => null);
    if (!r?.ok && r?.status !== 400) return toast(r?.error || 'Couldn\'t join');
    if (!r.ok) { if (!r.view) return toast(r.error); toast(r.error); } // already started: watch instead
    this.follow(code); closeSheet(); this.set(r.view || r); tSel = 'live'; render();
  },
  follow(code) { this.code = code; LS.set('bxt-lt-code', code); this.poll(); },
  forget() { clearTimeout(this.timer); this.code = ''; this.view = null; LS.set('bxt-lt-code', ''); if (tSel === 'live') tSel = ''; render(); },
  async act(op, extra) {
    if (!this.code || this.busy) return;
    this.busy = true;
    try { const r = await this.call('POST', {code: this.code, op, ...(extra || {})}); if (r.ok) this.set(r); else { if (r.view) this.set(r.view); toast(r.error || 'That didn\'t work'); } return r; }
    catch {} finally { this.busy = false; }
  },
  async poll() {
    clearTimeout(this.timer);
    if (!this.code) return;
    if (document.visibilityState === 'visible' && Store.user) {
      try {
        const r = await this.call('GET', null, `?code=${this.code}&since=${this.view?.v || ''}`);
        if (r && r.code) this.set(r); else if (r && r.status === 404) { toast('That live tournament no longer exists.'); this.forget(); return; }
      } catch {}
    }
    const active = this.view && this.view.status !== 'done' && this.view.status !== 'closed';
    this.timer = setTimeout(() => this.poll(), view === 'tournaments' && tSel === 'live' ? 3000 : active ? 8000 : 30000);
  },
  // open the live match for a pairing on this phone (both players land in the same one)
  async play(pair) {
    const r = await Live.call('POST', {op: 'tmatch', tcode: this.code, pair}).catch(() => null);
    if (!r?.ok) return toast(r?.error || 'Couldn\'t open the match');
    Live.code = r.code; LS.set('bxt-live-code', r.code); Live.set(r); Live.poll(); location.hash = 'score';
  },
  // score a pairing on this phone with the normal scorer (for guests, or one shared phone)
  scoreHere(pair) {
    const v = this.view, pr = v.pairs.find(p => p.id === pair); if (!pr) return;
    const local = id => { const tp = v.players.find(p => p.id === id); let p = S.players.find(x => tp.uid && x.discord === tp.uid) || S.players.find(x => x.name.toLowerCase() === tp.name.toLowerCase());
      if (!p) { p = {kind: 'player', id: uid(), name: tp.name, ...(tp.uid ? {discord: tp.uid} : {}), created: Date.now()}; Store.put('player_' + p.id, p); } return p.id; };
    const go2 = () => { ensureLU(); freshFrom(M, false); M.p = [local(pr.a), local(pr.b)]; M.mode = 'competitive'; M.tid = ''; M.pair = ''; M.ltp = {code: v.code, pair}; M.ptw = v.ptw; M.sets = 1;
      M.om = v.om || M.om; if (v.stadium) M.stadium = v.stadium; M.lu = [emptyLU(), emptyLU()]; syncDeckField(); persistLive(); location.hash = 'score'; };
    if (M && M.rounds.length && !M.done) confirmSheet('Score this tournament match here?', 'The match on the scorer now will be discarded.', 'Start', go2); else go2();
  }
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && LT.on) LT.poll(); });
function ltPairButtons(t, pr, res, latest) {
  if (!pr.b || t.status === 'closed') return '';
  const inPair = t.me && (pr.a === t.me || pr.b === t.me), can = t.isOrg || inPair;
  if (res) return `${res.by && res.by !== 'live' ? `<span class="muted" style="font-size:.78rem">reported by ${esc(res.by)}</span>` : ''}${latest && can ? `<button class="btn sm ghost" data-a="lt-clear" data-v="${pr.id}">Clear result</button>` : ''}`;
  const both = !t.players.find(p => p.id === pr.a)?.guest && !t.players.find(p => p.id === pr.b)?.guest;
  return `${inPair && both ? `<button class="btn sm primary" data-a="lt-play" data-v="${pr.id}">Play live</button>` : ''}${t.isOrg ? `<button class="btn sm${inPair && both ? '' : ' primary'}" data-a="lt-score" data-v="${pr.id}">Score here</button>` : ''}${can ? `<button class="btn sm" data-a="lt-report" data-v="${pr.id}">Report result</button>` : ''}${pr.live && inPair ? '<span class="muted" style="font-size:.78rem">live match open</span>' : ''}`;
}
function vLiveTourney() {
  const t = LT.view;
  if (!t) return `<div><button class="btn ghost sm" data-a="opentourney" data-v="">← All tournaments</button></div><div class="empty"><h3>Connecting to live tournament ${esc(LT.code)}…</h3><button class="btn" data-a="lt-forget">Stop following</button></div>`;
  const st = t.state, f = t.format;
  const cR = Math.max(0, ...t.pairs.filter(p => p.stage === 'cut').map(p => p.round)), sR = Math.max(0, ...t.pairs.filter(p => p.stage === 'swiss').map(p => p.round));
  const summary = [T_NAMES[f], f !== 'elim' ? (t.nSwiss ? `${t.nSwiss} Swiss rounds` : 'Swiss rounds: auto') : '', f === 'swisscut' ? `top ${t.cut} cut` : '', `first to ${t.ptw}`, t.stadium ? stadiumName(t.stadium) : '', `${t.players.length} players`, `run by ${t.organizer.name}`].filter(Boolean).join(' · ');
  const mine = t.me ? t.pairs.filter(p => !pairResult(t, p) && p.b && (p.a === t.me || p.b === t.me)) : [];
  const rounds = [];
  const firstCut = t.pairs.filter(p => p.stage === 'cut' && p.round === 1).length * 2;
  for (let r = cR; r >= 1; r--) rounds.push(`<div class="card"><h3>${roundName(firstCut, r)}</h3><div class="pgrid2">${t.pairs.filter(p => p.stage === 'cut' && p.round === r).sort((x, y) => x.slot - y.slot).map(p => pairCard(t, p, r === cR)).join('')}</div></div>`);
  for (let r = sR; r >= 1; r--) rounds.push(`<div class="card"><h3>Swiss round ${r} of ${t.nSwiss}</h3><div class="pgrid2">${t.pairs.filter(p => p.stage === 'swiss' && p.round === r).sort((x, y) => (x.b ? 0 : 1) - (y.b ? 0 : 1) || x.slot - y.slot).map(p => pairCard(t, p, r === sR && cR === 0)).join('')}</div></div>`);
  const open = t.status === 'open', closed = t.status === 'closed';
  const playersCard = `<div class="card"><h3>Players <span class="muted num">${t.players.length}</span></h3>
    <div class="ltplayers">${t.players.map(p => `<div class="ltp${t.dropped.includes(p.id) ? ' dropped' : ''}">${p.avatar ? `<img src="${esc(p.avatar)}" alt="">` : `<span class="ltav">${esc(p.name[0] || '?')}</span>`}<span>${esc(p.name)}${p.id === t.me ? ' <span class="muted">(you)</span>' : ''}${p.guest ? ' <span class="muted">guest</span>' : ''}${t.dropped.includes(p.id) ? ' <span class="muted">dropped</span>' : ''}</span>
      ${t.isOrg && !closed && t.status !== 'done' ? (open ? `<button class="btn sm ghost" data-a="lt-remove" data-v="${p.id}" aria-label="Remove ${esc(p.name)}">${I.x}</button>` : `<button class="btn sm ghost" data-a="lt-drop" data-v="${p.id}">${t.dropped.includes(p.id) ? 'Undrop' : 'Drop'}</button>`) : ''}</div>`).join('')}</div>
    ${t.isOrg && open ? `<div class="row" style="gap:8px;margin-top:10px"><input type="text" id="ltguest" placeholder="Add a guest (no app needed)" style="flex:1;min-width:0"><button class="btn" data-a="lt-addguest">Add</button></div>` : ''}</div>`;
  return `<div><button class="btn ghost sm" data-a="opentourney" data-v="">← All tournaments</button></div>
   <div class="head"><div><div class="eyebrow"><span class="lvdot"></span> Live tournament · <b class="num">${esc(t.code)}</b></div><h1>${esc(t.name)}</h1><div class="muted">${esc(summary)}</div></div>
     <div class="row"><button class="btn" data-a="lt-share">Share code</button>${t.isOrg && !closed ? `<button class="btn ghost danger" data-a="lt-end">End</button>` : `<button class="btn ghost" data-a="lt-forget">${t.me && !closed && t.status !== 'done' ? 'Leave' : 'Stop following'}</button>`}</div></div>
   ${closed ? '<div class="note">The organiser has ended this tournament.</div>' : ''}
   ${open ? `<div class="card lvwait"><div class="eyebrow">Players join with this code</div><div class="lvcode num">${esc(t.code)}</div><div class="muted">They open the app, sign in with Discord, go to Tournaments → Join live tournament, and type the code. Guests without the app can be added below.</div>${t.isOrg ? `<button class="btn primary" data-a="lt-start"${t.players.length < 2 ? ' disabled' : ''}>Start tournament</button>` : '<div class="muted">Waiting for the organiser to start.</div>'}</div>` : ''}
   ${st.champ ? `<div class="card tchamp"><div class="eyebrow">Champion</div><h2>${esc(tpn(t, st.champ))}</h2></div>` : ''}
   ${mine.length && !closed ? `<div class="card ltmine"><div class="eyebrow">Your match</div>${mine.map(p => pairCard(t, p, true)).join('')}</div>` : ''}
   ${!open && !closed ? `<div class="tnext">${t.isOrg && st.next ? `<button class="btn primary" data-a="lt-next">${esc(st.label)}</button>` : ''}${st.msg ? `<span class="muted">${esc(st.msg)}</span>` : ''}${t.isOrg && (cR || sR) ? `<button class="btn ghost sm" data-a="lt-undo">Undo pairing</button>` : ''}</div>` : ''}
   ${bracketView(t)}
   ${rounds.join('')}
   ${t.table.length ? `<div class="card"><h3 style="margin-bottom:6px">Swiss standings</h3><div class="tbl-wrap"><table><thead><tr><th>#</th><th>Player</th><th class="r">W</th><th class="r">L</th><th class="r" title="Buchholz">Opp W</th><th class="r">Pts +/−</th></tr></thead><tbody>${t.table.map((o, k) => `<tr${o.dropped ? ' class="dropped"' : ''}><td class="num">${k + 1}</td><td>${esc(o.name)}${o.id === t.me ? ' <span class="muted">(you)</span>' : ''}${o.bye ? ' <span class="muted">(bye)</span>' : ''}${o.dropped ? ' <span class="muted">dropped</span>' : ''}</td><td class="r num">${o.w}</td><td class="r num">${o.l}</td><td class="r num">${o.buch}</td><td class="r num">${o.diff > 0 ? '+' : ''}${o.diff}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
   ${playersCard}`;
}
function ltNewSheet() {
  if (!Store.user) return openSheet('Live tournament', `<div class="muted">Sign in with Discord or a Blader code to run or join a live tournament.</div><div class="row" style="margin-top:10px"><button class="btn discord" data-a="signin">Sign in</button></div>`);
  openSheet('Start a live tournament', `<div style="display:flex;flex-direction:column;gap:10px"><div class="muted">Players join on their own phones with a code. Rounds are paired automatically as results come in, and everyone sees the standings and bracket update.</div>
    <label class="f">Name<input type="text" id="ltname" placeholder="e.g. Saturday Locals #5"></label>
    <label class="f">Format<select id="tfmt" data-ch="tfmt"><option value="swiss">Swiss</option><option value="swisscut">Swiss + top cut</option><option value="elim">Single elimination</option></select></label>
    <div class="grid g2" id="tfmtopts"><label class="f">Swiss rounds<input type="number" id="tswiss" min="1" max="12" placeholder="Auto"></label><label class="f" id="tcutw" style="display:none">Top cut<select id="tcut"><option value="4">Top 4</option><option value="8">Top 8</option><option value="2">Top 2 (final)</option><option value="16">Top 16</option></select></label><label class="f">First to (points)<input type="number" id="tptw" min="1" max="12" value="${S.settings.pointsToWin}"></label></div>
    <label class="row" style="gap:8px"><input type="checkbox" id="ltplay" checked> I'm playing too</label>
    <div class="muted" style="font-size:.82rem">Live matches use your order-of-play setting (${({cycle: 'new order every 3 rounds', fixed: 'order set once', pick: 'pick each round'})[S.settings.beyOrder || 'cycle']}).</div>
    <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="lt-create">Create</button></div></div>`);
}
function tPlayersSheet(t) {
  const started = (t.pairs || []).length > 0, inT = new Set(t.players || []);
  openSheet(started ? 'Players' : 'Edit players', `<div style="display:flex;flex-direction:column;gap:10px">
    ${started ? '<div class="muted">Players can\'t be added once pairing has started. Use Drop in the standings for anyone who leaves.</div>' : '<div class="muted">Tick who\'s playing. For a bracket, players are seeded in the order you tick them.</div>'}
    <div class="clist">${S.players.map(p => `<label class="citem pickable${inT.has(p.id) ? ' sel' : ''}"><input type="checkbox" data-ch="tpl" data-v="${p.id}"${inT.has(p.id) ? ' checked' : ''}${started ? ' disabled' : ''}><div class="t"><b>${esc(p.name)}</b></div>${inT.has(p.id) ? `<span class="chip on num">${t.players.indexOf(p.id) + 1}</span>` : ''}</label>`).join('') || '<div class="muted">No players yet.</div>'}</div>
    ${started ? '' : `<label class="f">Add new players (comma separated)<input type="text" id="tnew" placeholder="e.g. Sam, Jordan"></label><div class="row" style="justify-content:flex-end"><button class="btn primary" data-a="taddp" data-v="${t.id}">Add</button></div>`}</div>`);
}
function vTourney(t) {
  if (tFormat(t) !== 'tag') return vTourneyFormat(t);
  const ms = S.matches.filter(m => m.tid === t.id);
  const st = standings(ms);
  return `<div><button class="btn ghost sm" data-a="opentourney" data-v="">← All tournaments</button></div>
   <div class="head"><div><div class="eyebrow">${t.date ? fmtDate(t.date + 'T00:00') : 'Tournament'}${t.location ? ' · ' + esc(t.location) : ''}</div><h1>${esc(t.name)}</h1></div>
   <div class="row"><button class="btn" data-a="addtmatches" data-v="${t.id}">Add past matches</button><button class="btn primary" data-a="playtourney" data-v="${t.id}">Score a match</button><button class="btn ghost danger" data-a="deltourney" data-v="${t.id}">Delete</button></div></div>
   <div class="card"><h3 style="margin-bottom:6px">Standings</h3>${st.length ? `<div class="tbl-wrap"><table><thead><tr><th>#</th><th>Player</th><th class="r">W</th><th class="r">L</th><th class="r">Pts +/−</th></tr></thead><tbody>${st.map((o, k) => `<tr><td class="num">${k + 1}</td><td><b>${esc(o.name)}</b></td><td class="r">${o.w}</td><td class="r">${o.l}</td><td class="r">${o.pf - o.pa > 0 ? '+' : ''}${o.pf - o.pa}</td></tr>`).join('')}</tbody></table></div>` : '<div class="muted">No matches yet.</div>'}</div>
   <div class="card"><h3 style="margin-bottom:6px">Matches</h3>${matchList(ms)}</div>`;
}

/* ================= PLAYERS ================= */
const PCOLORS = ['#2A48F5', '#E2432A', '#11996A', '#8B4CE0', '#D98A06', '#0E8FA3', '#D2367A', '#4B5568'];
function vPlayers() {
  return `<div class="head"><div><div class="eyebrow">Bladers</div><h1>Players</h1></div><button class="btn primary" data-a="newplayer">${I.plus}New player</button></div>
   ${S.players.length ? `<div class="grid g2">${S.players.map(p => { const c = recordWin(p.id, 'casual'), k = recordWin(p.id, 'competitive');
     return `<button class="card pickable" data-a="openplayer" data-v="${p.id}" style="display:flex;gap:12px;align-items:center;text-align:left;cursor:pointer">
       <span class="av" style="background:${esc(p.color || PCOLORS[0])}">${esc(p.name.slice(0, 1).toUpperCase())}</span>
       <span style="flex:1;min-width:0"><b style="font-family:var(--display);font-size:1.1rem">${esc(p.name)}</b>${p.id === S.settings.me ? ' <span class="chip on">You</span>' : ''}<br>
       <span class="muted" style="font-size:.86rem">Competitive ${k.w}–${k.l}${k.w + k.l ? ` (${k.rate}%)` : ''} · Casual ${c.w}–${c.l}${c.w + c.l ? ` (${c.rate}%)` : ''}</span></span></button>`; }).join('')}</div>`
     : `<div class="empty"><h3>No players yet</h3>Add yourself and your friends. The scorer remembers the last two players.</div>`}`;
}
function playerForm(p, assignSide) {
  const col = p?.color || PCOLORS[S.players.length % PCOLORS.length];
  openSheet(p ? 'Edit player' : 'New player', `<label class="f">Name<input type="text" id="pname" value="${esc(p?.name || '')}" placeholder="Blader name" autocomplete="off"></label>
    <div><div class="eyebrow" style="margin-bottom:6px">Colour</div><div class="swatches" id="pcols">${PCOLORS.map(c => `<button data-a="pcol" data-v="${c}" style="background:${c}" aria-label="Colour ${c}" aria-pressed="${c === col}"></button>`).join('')}</div></div>
    <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="saveplayer" data-v="${p?.id || ''}" data-i="${assignSide ?? ''}">Save</button></div>`);
  setTimeout(() => $('#pname')?.focus(), 50);
}
function playerProfile(pid) {
  const p = player(pid); if (!p) return;
  const ms = S.matches.filter(m => m.p.includes(pid));
  const block = mode => { const r = recordWin(pid, mode); const mm = ms.filter(m => m.mode === mode); let pf = 0, pa = 0; mm.forEach(m => { const i = m.p.indexOf(pid); pf += (m.pts || m.score)[i]; pa += (m.pts || m.score)[1 - i]; });
    return `<div class="card tile"><span class="eyebrow">${mode}</span><span class="v num">${r.w + r.l ? r.rate + '%' : '—'}</span><span class="k num">${r.w}–${r.l} · ${pf} pts for, ${pa} against</span></div>`; };
  const fav = {}; ms.forEach(m => { const i = m.p.indexOf(pid); m.rounds.forEach(r => { const c = r.c?.[i]; if (c) { const o = fav[c.id] = fav[c.id] || {label: c.label, n: 0, w: 0}; o.n++; if (r.s === i) o.w++; } }); });
  const favs = Object.values(fav).sort((a, b) => b.n - a.n).slice(0, 5);
  const clips = S.clips.filter(c => ms.some(m => m.id === c.matchId)).length;
  openSheet(p.name, `<div class="row"><span class="av" style="background:${esc(p.color)};width:52px;height:52px;font-size:1.4rem">${esc(p.name[0].toUpperCase())}</span><div style="flex:1"><h2>${esc(p.name)}</h2><span class="muted">${ms.length} matches · ${clips} clips</span></div>
     <button class="btn sm" data-a="editplayer" data-v="${pid}">Edit</button><button class="btn sm ghost danger" data-a="delplayer" data-v="${pid}">Delete</button></div>
    <div class="grid g2">${block('competitive')}${block('casual')}</div>
    <div><h3 style="margin-bottom:6px">Most used combos</h3>${favs.length ? favs.map(f => `<div class="row" style="justify-content:space-between;padding:4px 0"><b>${esc(f.label)}</b><span class="muted num">${f.n} rounds · ${pct(f.w, f.n)}% won</span></div>`).join('') : '<div class="muted">No tagged combos yet.</div>'}</div>
    <div><h3 style="margin-bottom:6px">Match history</h3>${matchList(ms.slice(0, 20))}</div>`);
}

/* ================= CLIPS ================= */
let clipFilter = 'all', clipQuota = null;
const fmtDur = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
function vClips() {
  let list = S.clips;
  if (clipFilter === 'fav') list = list.filter(c => c.fav);
  if (clipFilter === 'match' && clipMatch) list = list.filter(c => c.matchId === clipMatch);
  const localBytes = S.clips.filter(c => localClips.has(c.id)).reduce((a, c) => a + (c.size || 0), 0);
  const q = clipQuota;
  const storage = q ? `<div class="meter" aria-label="Storage use"><i style="width:${Math.min(100, localBytes / q.quota * 100)}%;background:var(--p2)"></i><i style="width:${Math.min(100, Math.max(0, q.usage - localBytes) / q.quota * 100)}%;background:var(--muted)"></i></div>
      <div class="legend"><span><i style="background:var(--p2)"></i>Clips <b class="num">${fmtBytes(localBytes)}</b></span><span><i style="background:var(--muted)"></i>Other app data <b class="num">${fmtBytes(Math.max(0, q.usage - localBytes))}</b></span><span><i style="background:var(--surface-2);border:1px solid var(--line)"></i>Free <b class="num">${fmtBytes(Math.max(0, q.quota - q.usage))}</b></span></div>`
    : `<div class="muted">Checking storage…</div>`;
  // one card per match, its clips (rounds) inside
  const groups = new Map();
  [...list].sort((a, b) => a.date - b.date).forEach(c => { const k = c.matchId || '__imported'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); });
  const ordered = [...groups.entries()].sort((a, b) => b[1][b[1].length - 1].date - a[1][a[1].length - 1].date);
  const row = (c, idx) => { const here = localClips.has(c.id);
    return `<div class="cliprow"><button class="cthumb" data-a="${here ? 'playclip' : ''}" data-v="${c.id}" aria-label="Play clip"${here ? '' : ' disabled'}>${here ? `<video data-clip="${c.id}" muted playsinline preload="metadata"></video><span class="cplay">${I.play}</span>` : `<span class="cother">Other<br>device</span>`}</button>
      <div class="cinfo"><b>${c.round ? 'Round ' + c.round : 'Clip ' + (idx + 1)}</b><span class="muted">${fmtTime(c.date)}${c.dur ? ' · ' + fmtDur(c.dur) : ''} · ${fmtBytes(c.size)}${c.fps ? ' · ' + c.fps + ' fps' : ''}</span></div>
      <div class="cacts"><button class="iconbtn sm${c.fav ? ' fav' : ''}" data-a="favclip" data-v="${c.id}" aria-label="${c.fav ? 'Unfavourite' : 'Favourite'}">${c.fav ? I.starF : I.star}</button><button class="iconbtn sm" data-a="saveclip" data-v="${c.id}" aria-label="Save to gallery"${here ? '' : ' disabled'}>${I.save}</button><button class="iconbtn sm del" data-a="delclip" data-v="${c.id}" aria-label="Delete clip">${I.trash}</button></div></div>`; };
  const card = ([k, cs]) => {
    const m = S.matches.find(x => x.id === k); const c0 = cs[0];
    const n = m?.names || (k === '__imported' ? null : c0.names) || ['?', '?'];
    const head = k === '__imported' ? `<div><div class="eyebrow">Imported</div><h3>Videos from your gallery</h3></div>`
      : `<div style="min-width:0"><div class="eyebrow">${fmtDate(m?.date || c0.date)} · ${fmtTime(m?.date || c0.date)} · ${esc(m?.mode || c0.mode || '')}</div>
         <h3 class="cg-score"><span style="color:var(--p1)">${esc(n[0])}</span> <span class="num">${m ? m.score[0] + '–' + m.score[1] : 'vs'}</span> <span style="color:var(--p2)">${esc(n[1])}</span></h3></div>
         ${m ? `<span class="chip good">${esc(n[m.winner])} won</span>` : `<span class="chip">Not finished</span>`}`;
    return `<section class="card cgroup"><div class="cg-head">${head}</div><div class="cg-list">${cs.map(row).join('')}</div>
      ${cs.length > 1 ? `<div class="row" style="justify-content:flex-end"><button class="btn sm ghost danger" data-a="delgroup" data-v="${k}">${I.trash}Delete all ${cs.length}</button></div>` : ''}</section>`;
  };
  return `<div class="head"><div><div class="eyebrow">Recordings</div><h1>Clips</h1></div>
     <div class="row"><div class="seg" role="group"><button data-a="clipf" data-v="all" aria-pressed="${clipFilter === 'all'}">All</button><button data-a="clipf" data-v="fav" aria-pressed="${clipFilter === 'fav'}">Favourites</button>${clipMatch ? `<button data-a="clipf" data-v="match" aria-pressed="${clipFilter === 'match'}">This match</button>` : ''}</div>
     <button class="btn sm" data-a="importclip">${I.plus}Import video</button></div></div>
   <details class="card storage"><summary class="row" style="justify-content:space-between;cursor:pointer"><h3>Storage on this device</h3><span class="muted num" style="font-size:.85rem">${q ? fmtBytes(Math.max(0, q.quota - q.usage)) + ' free' : ''}</span></summary>${storage}
     <div class="muted" style="font-size:.82rem">This is the space your browser gives this app, usually a share of your phone's free storage. Clips stay on the device that recorded them; match details sync everywhere. Save favourites to your gallery to keep them safe.</div></details>
   ${ordered.length ? ordered.map(card).join('')
     : `<div class="empty"><h3>${clipFilter === 'fav' ? 'No favourites yet' : 'No clips yet'}</h3>Tap Record in the scorer to film a battle. Each recording is saved under its match with the round, date, players and score.</div>`}`;
}
let clipMatch = '';
async function hydrateClips() {
  if (!clipQuota) { try { const e = await navigator.storage?.estimate?.(); if (e) { clipQuota = {usage: e.usage || 0, quota: e.quota || 0}; if (view === 'clips') render(true); return; } } catch {} }
  document.querySelectorAll('video[data-clip]').forEach(async v => { const u = await clipURL(v.dataset.clip); if (u) v.src = u + '#t=0.3'; });
}
async function saveClip(file, matchId, fps, extra = {}) {
  if (!file) return;
  const id = uid();
  try { await IDB.put(id, file); } catch (e) { return toast('Not enough space to save this clip on this device.'); }
  localClips.add(id); clipQuota = null;
  const m = M && M.id === matchId ? M : S.matches.find(x => x.id === matchId);
  Store.put('clip_' + id, {kind: 'clip', id, matchId: matchId || '', date: Date.now(), size: file.size, type: file.type || 'video/mp4', fav: false, fps: fps || 30, device: DEVICE,
    names: m ? m.p.map(pname) : ['Unlinked', 'clip'], mode: m?.mode || '', ...extra});
  toast(matchId ? 'Clip saved with this match' : 'Clip imported');
  render();
}
async function playClip(id) {
  const c = S.clips.find(x => x.id === id); const u = await clipURL(id); if (!u) return toast('This clip is stored on another device.');
  const m = S.matches.find(x => x.id === c.matchId); const n = m?.names || c.names || ['?', '?'];
  const fps = c.fps || 30;
  $('#layer').innerHTML = `<div class="viewer" role="dialog" aria-label="Clip player">
    <div class="vtop"><button class="btn sm" data-a="viewer-close">${I.x}Close</button>
      <div class="vt"><b>${esc(n[0])} vs ${esc(n[1])}${c.round ? ' · Round ' + c.round : ''}</b><span>${fmtDate(c.date)} ${fmtTime(c.date)}${m ? ` · ${m.score[0]}–${m.score[1]}` : ''}</span></div></div>
    <div class="vstage" id="vstage"><video id="pv" src="${u}" playsinline webkit-playsinline disablepictureinpicture preload="auto"></video><button class="vbig" data-a="vtoggle" id="vbig" aria-label="Play">${I.play}</button><span class="vbub num" id="vbub" hidden></span><span class="vhint">Drag sideways on the video to scrub</span></div>
    <div class="vctrl">
      <div class="row" style="flex-wrap:nowrap;gap:10px"><button class="iconbtn" data-a="vtoggle" id="vpp" aria-label="Play">${I.play}</button><input type="range" id="vscrub" data-in="scrub" min="0" max="1000" value="0" aria-label="Position" style="flex:1;min-width:0"><span class="num vtime" id="vtime">0:00</span></div>
      <div class="row" style="justify-content:space-between;gap:8px"><div class="seg" role="group" id="spd" aria-label="Speed">${[0.1, 0.25, 0.5, 1].map(r => `<button data-a="speed" data-v="${r}" aria-pressed="${r === 1}">${r}×</button>`).join('')}</div>
        <div class="row" style="gap:6px"><button class="btn sm" data-a="frame" data-v="-1" aria-label="Previous frame">◀</button><button class="btn sm" data-a="frame" data-v="1" aria-label="Next frame">▶</button><select id="clipfps" data-ch="clipfps" data-v="${id}" aria-label="Recorded frame rate">${[24, 30, 60, 120, 240].map(f => `<option value="${f}"${f === fps ? ' selected' : ''}>${f} fps</option>`).join('')}</select></div></div>
      <div class="row" style="justify-content:space-between"><div class="row" style="gap:6px"><button class="btn sm${c.fav ? ' fav' : ''}" data-a="favclip" data-v="${id}">${c.fav ? I.starF : I.star}${c.fav ? 'Favourite' : 'Favourite'}</button><button class="btn sm" data-a="saveclip" data-v="${id}">${I.save}Save to gallery</button></div><button class="btn sm danger" data-a="delclip" data-v="${id}">${I.trash}Delete</button></div>
    </div></div>`;
  const v = $('#pv'), sc = $('#vscrub'), tm = $('#vtime');
  let raf = 0;
  const tick = () => { if (v.duration) { sc.value = Math.round(v.currentTime / v.duration * 1000); tm.textContent = fmtDur(v.currentTime); } if (!v.paused) raf = requestAnimationFrame(tick); };
  const sync = () => { const p = v.paused; $('#vpp').innerHTML = p ? I.play : I.pause; $('#vbig').hidden = !p; cancelAnimationFrame(raf); tick(); };
  v.addEventListener('play', sync); v.addEventListener('pause', sync); v.addEventListener('ended', sync); v.addEventListener('seeked', tick); v.addEventListener('loadedmetadata', tick);
  v.addEventListener('click', () => v.paused ? v.play() : v.pause());
  // drag sideways on the video to scrub; drag down to close
  let g = null; const stg = $('#vstage'), bub = $('#vbub');
  stg.addEventListener('touchstart', e => { if (e.touches.length !== 1 || e.target.closest('button')) return; const t = e.touches[0]; g = {x: t.clientX, y: t.clientY, t0: v.currentTime, lock: null, was: !v.paused}; }, {passive: true});
  stg.addEventListener('touchmove', e => {
    if (!g) return; const t = e.touches[0], dx = t.clientX - g.x, dy = t.clientY - g.y;
    if (!g.lock) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; g.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; if (g.lock === 'x') v.pause(); }
    if (g.lock === 'x' && v.duration) { e.preventDefault(); const nt = Math.max(0, Math.min(v.duration, g.t0 + dx / stg.clientWidth * v.duration)); v.currentTime = nt; bub.textContent = fmtDur(nt) + ' / ' + fmtDur(v.duration); bub.hidden = false; tick(); }
  }, {passive: false});
  stg.addEventListener('touchend', e => { if (!g) return; const dy = e.changedTouches[0].clientY - g.y; if (g.lock === 'y' && dy > 90) closeViewer(); bub.hidden = true; g = null; }, {passive: true});
}
function closeViewer() { const v = $('#pv'); try { v?.pause(); } catch {} $('#layer').innerHTML = ''; }
async function shareOrDownload(blob, filename, title) {
  const file = new File([blob], filename, {type: blob.type || 'application/octet-stream'});
  if (navigator.canShare && navigator.canShare({files: [file]})) {
    try { await navigator.share({files: [file], title}); return 'shared'; }
    catch (e) { if (e.name === 'AbortError') return 'cancelled'; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
  return 'downloaded';
}
async function saveClipToDevice(id) {
  const c = S.clips.find(x => x.id === id); const b = await IDB.get(id); if (!b) return toast('This clip is stored on another device.');
  const ext = (c.type || '').includes('quicktime') ? 'mov' : (c.type || '').includes('webm') ? 'webm' : 'mp4';
  const n = (c.names || ['clip', '']).join('-vs-').replace(/[^a-z0-9-]+/gi, '');
  const r = await shareOrDownload(b, `beyx-${n}-${new Date(c.date).toISOString().slice(0, 10)}.${ext}`, 'Beyblade X clip');
  toast(r === 'shared' ? 'Clip shared. Pick “Save Video” to add it to your gallery' : r === 'cancelled' ? 'Save cancelled' : 'Clip downloaded');
}

/* ================= SETTINGS ================= */
function vPrefs() {
  const s = S.settings;
  const step = (k, min, max) => `<div class="stepper on"><button data-a="pref-" data-v="${k}" data-i="${min}" aria-label="Decrease">−</button><span class="num">${s[k]}</span><button data-a="pref+" data-v="${k}" data-i="${max}" aria-label="Increase">+</button></div>`;
  return `<div class="head"><div><div class="eyebrow">Setup</div><h1>Settings</h1></div><span class="sync${Store.mode === 'cloud' ? ' cloud' : ''}"><i></i>${esc(Store.status)}</span></div>
   <div class="card" style="display:flex;flex-direction:column;gap:14px">
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Which player are you?</b><div class="muted" style="font-size:.86rem">You'll always be Player 1 in new matches, and Insights can show just your stats.</div></div>
       <select id="meSel" data-ch="me"><option value="">Not set</option>${S.players.map(p => `<option value="${p.id}"${p.id === s.me ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Swap sides on the scorer</b><div class="muted" style="font-size:.86rem">Show Player 2 on the left, to match where you're standing at the stadium.</div></div><label class="row" style="gap:6px"><input type="checkbox" id="swapSides" data-ch="swapsides"${s.swapSides ? ' checked' : ''}> On</label></div>
     <div class="row" style="justify-content:space-between"><div><b>Points to win</b><div class="muted" style="font-size:.86rem">A match ends when a player reaches this score. Standard is 4.</div></div>${step('pointsToWin', 1, 12)}</div>
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Play in sets</b><div class="muted" style="font-size:.86rem">Each set is first to ${s.pointsToWin} points; win enough sets to take the match.</div></div><label class="row" style="gap:6px"><input type="checkbox" id="setsOn" data-ch="tog" data-v="setsOn"${s.setsOn ? ' checked' : ''}> On</label></div>
     ${s.setsOn ? `<div class="row" style="justify-content:space-between"><div><b>Sets to win</b><div class="muted" style="font-size:.86rem">Best of ${s.setsToWin * 2 - 1}.</div></div>${step('setsToWin', 2, 5)}</div>` : ''}
     <div class="row" style="justify-content:space-between"><div><b>Launch error limit</b><div class="muted" style="font-size:.86rem">Faults allowed per round before the opponent gets +1.</div></div>${step('faultLimit', 1, 5)}</div>
     <div class="row" style="justify-content:space-between"><div><b>Blade names</b><div class="muted" style="font-size:.86rem">Hasbro (Sword Dran) or Takara Tomy (Dran Sword). Same parts either way.</div></div>${namingSeg()}</div>
     <div class="row" style="justify-content:space-between"><div><b>Countdown sound</b><div class="muted" style="font-size:.86rem">Beeps for 3, 2, 1, Go Shoot and match point.</div></div><label class="row" style="gap:6px"><input type="checkbox" id="snd" data-ch="sound"${s.sound ? ' checked' : ''}> On</label></div>
     <div class="note">Changes apply to the next match you start.</div></div>
   <div class="card" style="display:flex;flex-direction:column;gap:14px"><h3>Decks &amp; order of play</h3>
     <div style="display:flex;flex-direction:column;gap:8px"><div><b>Order of play</b><div class="muted" style="font-size:.86rem">${s.beyOrder === 'pick' ? 'No set order: tap the bey each player launches, round by round.' : s.beyOrder === 'fixed' ? 'Each player sets their order once, before the match.' : 'Each player sets their order before the match, then sets it again after every 3 rounds, once each bey has battled. Re-submitting the same order is fine.'}</div></div>
       <div class="seg" role="group" aria-label="Order of play" style="flex-wrap:wrap">${[['cycle', 'New order every 3 rounds'], ['fixed', 'Set once'], ['pick', 'Pick each round']].map(([k, l]) => `<button data-a="beyorder" data-v="${k}" aria-pressed="${(s.beyOrder || 'cycle') === k}">${l}</button>`).join('')}</div></div>
     ${s.beyOrder !== 'pick' ? `<div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Hide orders (pass the phone)</b><div class="muted" style="font-size:.86rem">Each player sets their order privately, and the other only sees each bey when it's up. Turn off if you're scoring a match for other people.</div></div><label class="row" style="gap:6px"><input type="checkbox" data-ch="tog" data-v="hideOrders"${s.hideOrders !== false ? ' checked' : ''}> On</label></div>` : ''}
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Allow single combos</b><div class="muted" style="font-size:.86rem">Adds "Single combo" to the deck list, for playing one bey instead of a deck.</div></div><label class="row" style="gap:6px"><input type="checkbox" data-ch="tog" data-v="allowCombo"${s.allowCombo ? ' checked' : ''}> On</label></div>
     <div class="note">Changes apply to the next match you start.</div></div>
   <div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>Part photos for everyone</h3>
     <div class="muted" style="font-size:.86rem">Photos you add to parts are saved in your account only. To show them to everyone who uses this app, export them, then upload the file to your GitHub repo next to <code>index.html</code>. People who add their own photo for a part still see theirs.</div>
     <div class="row" style="justify-content:space-between"><div><b>${Object.keys(S.photos).filter(pid => P[pid.split('@')[0]] && !P[pid.split('@')[0]].custom).length}</b> of your photos can be shared · <b>${Object.keys(APP_PHOTOS).length}</b> published in the app now</div>
       <button class="btn" data-a="exportphotos"${Object.keys(S.photos).filter(pid => P[pid.split('@')[0]] && !P[pid.split('@')[0]].custom).length ? '' : ' disabled'}>${I.save}Export photos for the app</button></div>
     <div class="muted" style="font-size:.8rem">Only publish photos you took yourself or have permission to share.</div></div>
   ${Store.user ? vFamily() : ''}
   <div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>Account &amp; sync</h3>
     ${Store.user ? `<div class="row" style="justify-content:space-between"><div class="row">${Store.profile.avatar ? `<img src="${esc(Store.profile.avatar)}" alt="" style="width:40px;height:40px;border-radius:50%">` : `<span class="ltav" style="width:40px;height:40px">${esc((Store.profile.name || '?')[0])}</span>`}<div><b>${esc(Store.profile.name)}</b><div class="muted" style="font-size:.86rem">${Store.user.blader ? 'Signed in with a Blader code.' : 'Signed in with Discord.'} Everything except video files syncs between your devices.</div></div></div><div class="row" style="gap:6px">${Store.user.blader ? '<button class="btn" data-a="bl-mycode">Show my code</button>' : ''}<button class="btn" data-a="signout">Sign out</button></div></div>`
       : Store.configured ? `<div class="muted">Sign in to keep players, combos, decks, collection, matches and tournaments in sync between devices, and to play live matches and tournaments. Use Discord, or a Blader code (just a nickname, no email). Anything you've made on this device is added to your account the first time you sign in.</div><div class="row"><button class="btn discord" data-a="signin-discord">Sign in with Discord</button><button class="btn" data-a="signin">Use a Blader code</button></div>`
       : `<div class="muted">Signing in only works on the hosted copy of the app (Netlify), so here everything is saved on this device only.</div>`}
     <div class="row"><button class="btn" data-a="exportdata">${I.save}Export backup</button><button class="btn" data-a="importdata">Import backup</button></div>
     <div class="muted" style="font-size:.84rem">App version ${APP_VERSION}. A backup is a JSON file of all your data. Importing adds to what's here; items with the same ID are replaced. Use it to bring data over from the earlier version of this app.</div></div>
   <div class="card" style="display:flex;flex-direction:column;gap:14px"><h3>Player colours</h3>
     <div class="muted" style="font-size:.86rem;margin-top:-6px">Used everywhere a colour shows which side is which: the scorer, the score in the header, rivalries and match results.</div>
     ${[0, 1].map(i => { const cur = (s.colors || ['blue', 'red'])[i]; return `<div class="colrow"><div class="colname"><span class="coldot" style="background:var(--p${i + 1})"></span><b>Player ${i + 1}</b>${i === 0 && player(s.me) ? ` <span class="muted">(${esc(pname(s.me))})</span>` : ''}</div>
       <div class="swatches" role="group" aria-label="Player ${i + 1} colour">${Object.entries(SWATCHES).map(([k, v]) => `<button class="sw" data-a="pcolor" data-i="${i}" data-v="${k}" aria-pressed="${cur === k}" aria-label="${v[0]}" title="${v[0]}" style="--sl:${v[1]};--sd:${v[2]}"></button>`).join('')}</div></div>`; }).join('')}
   </div>
   <div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>Insights &amp; Build</h3>
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Only show my stats</b><div class="muted" style="font-size:.86rem">${player(s.me) ? 'Insights shows only your matches and hides everyone else\'s.' : 'Pick which player you are above first.'}</div></div><label class="row" style="gap:6px"><input type="checkbox" id="personalOnly" data-ch="tog" data-v="personalOnly"${s.personalOnly ? ' checked' : ''}${player(s.me) ? '' : ' disabled'}> On</label></div>
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Show the randomiser</b><div class="muted" style="font-size:.86rem">The slot-machine button on the Build screen.</div></div><label class="row" style="gap:6px"><input type="checkbox" id="showRandom" data-ch="tog" data-v="showRandom"${s.showRandom !== false ? ' checked' : ''}> On</label></div>
     <div class="row" style="justify-content:space-between"><div style="flex:1;min-width:200px"><b>Randomise from every part</b><div class="muted" style="font-size:.86rem">Off: only parts you own. On: any part in the game.</div></div><label class="row" style="gap:6px"><input type="checkbox" id="randomAny" data-ch="tog" data-v="randomAny"${s.randomAny ? ' checked' : ''}> On</label></div></div>
   <div class="card" style="display:flex;flex-direction:column;gap:10px"><h3>Recording</h3>
     <div class="row" style="justify-content:space-between"><div><b>Start recording on 3-2-1</b><div class="muted" style="font-size:.86rem">If the camera is open, the countdown starts recording and the match result stops it.</div></div><label class="row" style="gap:6px"><input type="checkbox" id="autorec" data-ch="autorec"${s.recOn321 ? ' checked' : ''}> On</label></div></div>`;
}

/* ================= EVENTS ================= */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, v = el.dataset.v, i = el.dataset.i !== undefined && el.dataset.i !== '' ? +el.dataset.i : null;
  if (a === 'sheet-bg') { if (e.target === el) closeSheet(); return; }
  switch (a) {
    case 'nav': go(v); break;
    case 'menu': menuOpen = !menuOpen; renderNav(); break;
    case 'syncnow': if (Store.user) { el.disabled = true; Store.connect().then(() => toast(Store.mode === 'cloud' ? 'Synced' : Store.status)); } else toast(Store.configured ? 'Sign in with Discord to sync' : 'Sync only works on the hosted app'); break;
    case 'insme': insPlayer = v; insShowAll = false; render(); break;
    case 'insmore': insShowAll = true; render(); break;
    case 'menu-close': menuOpen = false; renderNav(); break;
    case 'sheet-close': closeSheet(); break;
    case 'confirm-yes': { const f = pendingConfirm; pendingConfirm = null; closeSheet(); f && f(); break; }
    // scorer
    case 'mode': { if (M.rounds.length && !M.done) return toast('Finish or start a new match to switch type'); ensureLU(); const keep = M; saveSettings({mode: v}); freshFrom(keep, true); M.mode = v; persistLive(); render(); break; }
    case 'pt': score(i, v); break;
    case 'minus': minusPoint(i); break;
    case 'fault': fault(i); break;
    case 'undo': if (M.done) { M.done = false; Store.del('match_' + M.id); if (M.ltp && LT.code === M.ltp.code) LT.act('clear', {pair: M.ltp.pair}); } M.rounds.pop(); persistLive(); render(); break;
    case 'newmatch': ensureLU(); if (M.rounds.length && !M.done) confirmSheet('Start a new match?', 'The current scores will be discarded. Players and decks stay.', 'New match', () => { freshFrom(M, true); render(); }); else { freshFrom(M, true); render(); } break;
    case 'rematch': { ensureLU(); $('#layer').innerHTML = ''; freshFrom(M, true); render(); break; }
    case 'win-close': if (e.target === el || el.tagName === 'BUTTON') $('#layer').innerHTML = ''; break;
    case 'countdown': beep(1, .01); countdown(); break;
    case 'record': Cam.open(); break;
    // live matches
    case 'lv-open': liveSheet(); break;
    case 'lv-start': Live.start(); break;
    case 'lv-join': Live.join($('#lvcode')?.value); break;
    case 'lv-leave': if (Live.view && Live.view.rounds.length && !Live.view.done) confirmSheet('Leave the live match?', 'The match ends for both players and isn\'t saved.', 'Leave', () => Live.leave()); else Live.leave(); break;
    case 'lv-share': { const t = `Join my Beyblade live match: code ${Live.code}`; if (navigator.share) navigator.share({text: t, url: location.origin}).catch(() => {}); else { navigator.clipboard?.writeText(Live.code); toast('Code copied'); } break; }
    case 'lv-pt': Live.act('score', {side: i, type: v}); break;
    case 'lv-fault': Live.act('fault', {side: i}); break;
    case 'lv-minus': Live.act('minus', {side: i}); break;
    case 'lv-undo': Live.act('undo'); break;
    case 'lv-rematch': Live.act('rematch'); break;
    case 'lv-pick': Live.act('pick', {id: Live.view.lu[Live.view.side].pick === v ? '' : v}); break;
    case 'lv-change': Live.act('lineup', {kind: ''}); break;
    case 'lv-order': { if ($('#layer .nop')) closeSheet(); const lv = Live.view, l = lv.lu[lv.side]; ORD = {live: true, step: 'pick', picked: [], who: 'You', opp: '', r: lv.cycle.r, items: l.combos.map(c => ({id: c.id, label: c.label, blade: c.b, parts: [c.b, c.o, c.a, c.r, c.t].filter(Boolean)}))}; paintOrder(); break; }
    // lineups
    case 'luchange': if (M.rounds.length && !M.done) return toast('Decks are locked once scoring starts'); setLU(i, emptyLU()); break;
    case 'luorder': openOrder(i); break;
    case 'lupick': M.lu[i].pick = M.lu[i].pick === v ? '' : v; persistLive(); render(); break;
    case 'ord-show': ORD.step = 'pick'; paintOrder(); break;
    case 'ord-tap': { const k = ORD.picked.indexOf(v); if (k >= 0) ORD.picked.splice(k, 1); else ORD.picked.push(v); paintOrder(); break; }
    case 'ord-reset': ORD.picked = []; paintOrder(); break;
    case 'ord-lock': lockOrder(); break;
    case 'ord-cancel': case 'ord-close': { const wasLive = ORD?.live; ORD = null; $('#layer').innerHTML = ''; render(); if (wasLive) Live.prompt(); else newOrderPrompt(); break; }
    case 'qd-tap': { const k = QD.combos.indexOf(v); if (k >= 0) QD.combos.splice(k, 1); else if (QD.combos.length < 3) QD.combos.push(v); else toast('A deck holds 3 beys. Tap one to remove it.'); QD.name = $('#qdname')?.value || QD.name; paintQuick(); break; }
    case 'qd-ok': { const {i: qi, combos, save} = QD; const name = ($('#qdname')?.value || '').trim(); closeSheet();
      if (QD.live) { QD = null; let dn2 = name || 'Quick deck'; if (save) { const me = Live.mePlayer(); const id = uid(); dn2 = name || 'My deck'; Store.put('deck_' + id, {kind: 'deck', id, name: dn2, owner: me, combos: [...combos], created: Date.now()}); toast('Deck saved'); }
        Live.act('lineup', {kind: save ? 'deck' : 'quick', name: dn2, combos: combos.map(id => snapCombo(combo(id)))}); break; }
      if (save && M.p[qi]) { const id = uid(); Store.put('deck_' + id, {kind: 'deck', id, name: name || `${pname(M.p[qi])}'s deck`, owner: M.p[qi], combos: [...combos], created: Date.now()}); setLU(qi, {kind: 'deck', deck: id, combos: [...combos]}); toast('Deck saved for ' + pname(M.p[qi])); }
      else setLU(qi, {kind: 'quick', name, combos: [...combos]});
      QD = null; break; }
    // build
    case 'btab': buildTab = v; location.hash = 'build'; render(); break;
    case 'pickpart': openPicker(v); break;
    case 'choosepart': draft[pickCat] = v; if (pickCat === 'blade' && !isCX(v)) { draft.assist = ''; draft.over = ''; } if (pickCat === 'blade' && fixedR(v)) draft.ratchet = ''; if (pickCat === 'bit' && RB_BITS.includes(v)) draft.ratchet = ''; closeSheet(); render(); break;
    case 'cleardraft': draft = {blade: '', over: '', assist: '', ratchet: '', bit: '', editing: ''}; render(); break;
    case 'savecombo': { const id = draft.editing || uid(); const old = combo(id); Store.put('combo_' + id, {kind: 'combo', id, blade: draft.blade, over: draft.over || '', assist: draft.assist, ratchet: draft.ratchet, bit: draft.bit, created: old?.created || Date.now()}); toast(draft.editing ? 'Combo updated' : 'Combo saved'); draft = {blade: '', assist: '', ratchet: '', bit: '', editing: ''}; render(); break; }
    case 'editcombo': { const c = combo(v); draft = {blade: c.blade, over: c.over || '', assist: c.assist, ratchet: c.ratchet, bit: c.bit, editing: c.id}; window.scrollTo(0, 0); render(); break; }
    case 'delcombo': confirmSheet('Delete combo?', `${comboLabel(combo(v))} will be removed. Past match stats keep its name.`, 'Delete', () => { Store.del('combo_' + v); render(); }); break;
    case 'deckcombo': { const k = deckDraft.combos.indexOf(v); if (k >= 0) deckDraft.combos.splice(k, 1); else if (deckDraft.combos.length < 3) deckDraft.combos.push(v); else toast('A deck holds 3 combos. Tap one to remove it.'); render(); break; }
    case 'savedeck': { const id = deckDraft.editing || uid(); const old = deck(id); Store.put('deck_' + id, {kind: 'deck', id, name: deckDraft.name.trim() || `Deck ${S.decks.length + 1}`, owner: deckDraft.owner || '', combos: [...deckDraft.combos], created: old?.created || Date.now()}); toast('Deck saved'); deckDraft = {name: '', owner: '', combos: [], editing: ''}; render(); break; }
    case 'editdeck': { const d = deck(v); deckDraft = {name: d.name, owner: d.owner || '', combos: [...d.combos], editing: d.id}; window.scrollTo(0, 0); render(); break; }
    case 'cleardeck': deckDraft = {name: '', owner: '', combos: [], editing: ''}; render(); break;
    case 'deldeck': confirmSheet('Delete deck?', `${deck(v).name} will be removed.`, 'Delete', () => { Store.del('deck_' + v); render(); }); break;
    // collection
    case 'ctab': collTab = v; render(); break;
    case 'setline': setLine = v; render(); break;
    case 'owned': ownedOnly = !ownedOnly; render(); break;
    case 'markfixed': case 'togfixed': { const f = new Set(S.settings.fixedRatchet || []); if (a === 'markfixed' || !f.has(v)) f.add(v); else f.delete(v); saveSettings({fixedRatchet: [...f]}); if (f.has(v) && draft.blade === v) draft.ratchet = ''; if ($('#sheetBody')) partDetail(v); render(); toast(f.has(v) ? pn(v) + ' saved as having a built-in ratchet' : pn(v) + ' takes a separate ratchet again'); break; }
    case 'pcolor': { const cols = [...(S.settings.colors || ['blue', 'red'])]; const o = 1 - i; if (cols[o] === v) cols[o] = cols[i]; cols[i] = v; saveSettings({colors: cols}); render(); break; }
    case 'pkind': partKind = v; render(); break;
    case 'combostats': comboSheet(combo(v)); break;
    case 'draftstats': comboSheet({...draft, id: draft.editing || ''}, 'Ratings'); break;
    case 'editstats': statsEditor(v); break;
    case 'savestats': { const p = P[v], vals = {}; for (const k of STAT_KEYS[p.cat]) { const x = $('#st_' + k).value; if (x !== '') vals[k] = Math.max(0, Math.min(100, +x)); } Store.put('pstat_' + slug(v), {kind: 'pstat', pid: v, vals}); closeSheet(); toast('Box stats saved'); render(); break; }
    case 'clearstats': Store.del('pstat_' + slug(v)); closeSheet(); toast('Back to the estimate'); render(); break;
    case 'randomise': openRandomiser(); break;
    case 'rz-close': $('#layer').innerHTML = ''; RZ = null; break;
    case 'rz-spin': spinAll(); break;
    case 'rz-lock': { if (!RZ?.cur[v] && v !== 'assist') return toast('Spin first, then hold the parts you like'); RZ.lock[v] = !RZ.lock[v]; el.setAttribute('aria-pressed', RZ.lock[v]); el.textContent = RZ.lock[v] ? 'Held' : 'Hold'; break; }
    case 'rz-rate': if (RZ?.cur.blade) { const c = {...RZ.cur}; comboSheet(c, 'Ratings'); } break;
    case 'rz-save': if (RZ?.cur.blade) { const id = uid(); Store.put('combo_' + id, {kind: 'combo', id, blade: RZ.cur.blade, assist: RZ.cur.assist, ratchet: RZ.cur.ratchet, bit: RZ.cur.bit, created: Date.now()}); toast('Saved: ' + comboLabel(RZ.cur)); $('#rzSave').disabled = true; render(); } break;
    case 'naming': saveSettings({naming: v}); render(); break;
    case 'beyorder': saveSettings({beyOrder: v}); if (M && !M.rounds.length) { M.om = v; M.lu.forEach(l => { l.orders = []; l.pick = ''; }); persistLive(); } render(); break;
    case 'brand': saveSettings({brand: v, ...(v === 'all' ? {} : {naming: v})}); render(); break;
    case 'setq+': case 'setq-': { const c = {sets: {...S.coll.sets}, extra: {...S.coll.extra}}; c.sets[v] = Math.max(0, (c.sets[v] || 0) + (a === 'setq+' ? 1 : -1)); if (!c.sets[v]) delete c.sets[v]; saveColl(c); render(); break; }
    case 'pcat': partCat = v; render(); break;
    case 'partdetail': partDetail(v); break;
    case 'extra+': case 'extra-': { const c = {sets: {...S.coll.sets}, extra: {...S.coll.extra}}; c.extra[v] = Math.max(0, (c.extra[v] || 0) + (a === 'extra+' ? 1 : -1)); if (!c.extra[v]) delete c.extra[v]; saveColl(c); partDetail(v); render(); break; }
    case 'photo': photoTarget = v; $('#photoIn').value = ''; $('#photoIn').click(); break;
    case 'settype': { const t = el.dataset.t; const types = {...(Store.docs.types || {})}; if (t === (P[v].type0 || '')) delete types[v]; else types[v] = t; Store.put('types', types); partDetail(v); render(); break; }
    case 'cleanphotos': cleanAllPhotos(); break;
    case 'bulkphotos': $('#bulkIn').value = ''; $('#bulkIn').click(); break;
    case 'bulkskip': if (bulk[i]) { bulk[i].pid = ''; el.closest('.citem').style.opacity = .35; el.disabled = true; } break;
    case 'savebulk': { let n = 0; bulk.forEach(b => { if (b.pid) { Store.put('photo_' + slug(b.pid), {kind: 'photo', pid: b.pid, src: b.src}); n++; } }); bulk = []; closeSheet(); render(); toast(`${n} photo${n === 1 ? '' : 's'} saved`); break; }
    case 'thumbpick': { const t2 = {...(S.thumbs || {})}; const c2 = el.dataset.c || ''; if (c2) t2[v] = c2; else delete t2[v]; Store.put('thumbs', t2); partDetail(v); render(); toast(c2 ? `Showing ${cwName(v, c2)}` : 'Picture set back to automatic'); break; }
    case 'delphoto': Store.del('photo_' + slug(v)); partDetail(v.split('@')[0]); render(); break;
    case 'addpart': openSheet('Custom part', `<label class="f">Part type<select id="cpcat" data-ch="cpcat">${Object.entries(CAT_LABEL).map(([k, l]) => `<option value="${k}"${k === partCat ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        <div id="cpmore" style="display:flex;flex-direction:column;gap:14px">${cpFields(partCat)}</div>
        <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="savepart">Add part</button></div>`); break;
    case 'savepart': {
      const cat = $('#cpcat').value, base = $('#cpbase')?.value || '', bp = P[base];
      const name = $('#cpname').value.trim() || (bp ? dn(bp) + ' (3D printed)' : '');
      if (!name) return toast('Pick the official part it copies, or give it a name');
      const code = bp ? (bp.code || '') : ($('#cpcode')?.value.trim() || name);
      const type = bp ? (bp.type0 || bp.type || '') : ($('#cptype')?.value || '');
      const key = 'c-' + slug((bp ? bp.key : code) + '-' + name) + '-' + uid().slice(-4); const pid = cat + ':' + key;
      Store.put('part_' + slug(pid), {kind: 'part', pid, cat, key, name, code, type, base});
      const c = {sets: {...S.coll.sets}, extra: {...S.coll.extra}}; c.extra[pid] = 1; saveColl(c); closeSheet(); partCat = cat; render(); toast('Part added to your collection'); break; }
    case 'delpart': confirmSheet('Delete custom part?', 'It will be removed from your collection.', 'Delete', () => { Store.del('part_' + slug(v)); delete P[v]; const c = {sets: {...S.coll.sets}, extra: {...S.coll.extra}}; delete c.extra[v]; saveColl(c); render(); }); break;
    // insights
    case 'insmode': insMode = v; render(); break;
    case 'insbeys': insBeys = v; render(); break;
    case 'delmatch': { const mm = S.matches.find(x => x.id === v); const nn = mm ? (mm.names || mm.p.map(pname)) : ['', '']; confirmSheet('Delete this match?', mm ? `${nn[0]} ${mm.score[0]}–${mm.score[1]} ${nn[1]} on ${fmtDate(mm.date)} will be removed from all stats, rivalries and tournaments. Its clips are kept.` : 'It will be removed from all stats.', 'Delete match', () => { Store.del('match_' + v); render(); }); break; }
    case 'matchclips': clipMatch = v; clipFilter = 'match'; closeSheet(); location.hash = 'clips'; render(); break;
    // tourneys
    case 'newtourney': openSheet('New tournament', `<label class="f">Name<input type="text" id="tname" placeholder="e.g. Saturday Locals #4"></label><div class="grid g2"><label class="f">Date<input type="date" id="tdate" value="${new Date().toISOString().slice(0, 10)}"></label><label class="f">Location (optional)<input type="text" id="tloc"></label></div>
      <label class="f">Format<select id="tfmt" data-ch="tfmt"><option value="swiss">Swiss</option><option value="swisscut">Swiss + top cut</option><option value="elim">Single elimination</option><option value="tag">Just collect matches</option></select></label>
      <div class="grid g2" id="tfmtopts"><label class="f">Swiss rounds<input type="number" id="tswiss" min="1" max="12" placeholder="Auto"></label><label class="f" id="tcutw" style="display:none">Top cut<select id="tcut"><option value="4">Top 4</option><option value="8">Top 8</option><option value="2">Top 2 (final)</option><option value="16">Top 16</option></select></label><label class="f">First to (points)<input type="number" id="tptw" min="1" max="12" value="${S.settings.pointsToWin}"></label></div>
      <div class="muted" style="font-size:.82rem">Leave Swiss rounds empty to use the usual number for your player count. You pick players next.</div>
      <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="savetourney">Create</button></div>`); break;
    case 'savetourney': { const name = $('#tname').value.trim(); if (!name) return toast('Name the tournament'); const id = uid(); const format = $('#tfmt').value;
      Store.put('tourney_' + id, {kind: 'tourney', id, name, date: $('#tdate').value, location: $('#tloc').value.trim(), created: Date.now(), format, players: [], pairs: [], dropped: [],
        nSwiss: +$('#tswiss').value || 0, cut: +$('#tcut').value || 4, ptw: Math.max(1, Math.min(12, +$('#tptw').value || S.settings.pointsToWin))});
      closeSheet(); tSel = id; render(); if (format !== 'tag') tPlayersSheet(S.tourneys.find(x => x.id === id)); break; }
    case 'tplayers': tPlayersSheet(S.tourneys.find(x => x.id === v)); break;
    case 'taddp': { const t = S.tourneys.find(x => x.id === v); const names = ($('#tnew').value || '').split(',').map(x => x.trim()).filter(Boolean); const ids = [];
      names.forEach(nm => { const ex = S.players.find(p => p.name.toLowerCase() === nm.toLowerCase()); if (ex) ids.push(ex.id); else { const p = {kind: 'player', id: uid(), name: nm, created: Date.now()}; Store.put('player_' + p.id, p); ids.push(p.id); } });
      Store.put('tourney_' + t.id, {...t, players: [...new Set([...(t.players || []), ...ids])]}); tPlayersSheet(S.tourneys.find(x => x.id === v)); render(); break; }
    case 'tshuffle': { const t = S.tourneys.find(x => x.id === v); const a2 = [...t.players]; for (let k = a2.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a2[k], a2[j]] = [a2[j], a2[k]]; } Store.put('tourney_' + t.id, {...t, players: a2}); render(); break; }
    case 'tnext': { const t = S.tourneys.find(x => x.id === v), st = tState(t); let add = [];
      const nS = t.nSwiss || Math.max(1, Math.ceil(Math.log2(Math.max(2, (t.players || []).length))));
      const tt = {...t, nSwiss: nS};
      if (st.next === 'swiss') add = pairSwiss(tt);
      else if (st.next === 'cut') add = startBracket(tFormat(t) === 'elim' ? t.players.filter(p => !(t.dropped || []).includes(p)) : swissTable(tt).filter(x => !x.dropped).slice(0, t.cut).map(x => x.pid));
      else if (st.next === 'bracket') add = nextBracketRound(t);
      Store.put('tourney_' + t.id, {...tt, pairs: [...(t.pairs || []), ...add]}); render(); break; }
    case 'tundo': { const t = S.tourneys.find(x => x.id === v); const stg = lastRound(t, 'cut') ? 'cut' : 'swiss', r = lastRound(t, stg);
      confirmSheet('Undo this pairing?', 'The round\'s pairings are removed so you can pair it again. Byes are removed too.', 'Undo', () => { Store.put('tourney_' + t.id, {...t, pairs: t.pairs.filter(p => !(p.stage === stg && p.round === r))}); render(); }); break; }
    case 'tdrop': { const t = S.tourneys.find(x => x.id === tSel); const d = new Set(t.dropped || []); d.has(v) ? d.delete(v) : d.add(v); Store.put('tourney_' + t.id, {...t, dropped: [...d]}); render(); break; }
    case 'tplay': { const t = S.tourneys.find(x => x.id === tSel), pr = t.pairs.find(p => p.id === v);
      const go2 = () => { ensureLU(); freshFrom(M, false); M.p = [pr.a, pr.b]; M.mode = 'competitive'; M.tid = t.id; M.pair = pr.id; M.ptw = t.ptw || M.ptw; M.sets = 1;
        // a player who owns exactly one deck gets it picked for them
        M.lu = [pr.a, pr.b].map(pid => { const ds = S.decks.filter(d => d.owner === pid); return ds.length === 1 ? {...emptyLU(), kind: 'deck', deck: ds[0].id, combos: [...ds[0].combos]} : emptyLU(); });
        syncDeckField(); persistLive(); location.hash = 'score'; };
      if (M && M.rounds.length && !M.done) confirmSheet('Start this tournament match?', 'The match on the scorer now will be discarded.', 'Start', go2); else go2(); break; }
    case 'treport': { const t = S.tourneys.find(x => x.id === tSel), pr = t.pairs.find(p => p.id === v);
      openSheet('Report result', `<div style="display:flex;flex-direction:column;gap:12px"><div class="muted">For a match scored somewhere else. It counts for the tournament and the players' competitive records.</div>
        <div class="grid g2"><label class="f">${esc(pname(pr.a))}<input type="number" id="rsa" min="0" max="99" value="${t.ptw || 4}"></label><label class="f">${esc(pname(pr.b))}<input type="number" id="rsb" min="0" max="99" value="0"></label></div>
        <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="treport-ok" data-v="${pr.id}">Save result</button></div></div>`); break; }
    case 'treport-ok': { const t = S.tourneys.find(x => x.id === tSel), pr = t.pairs.find(p => p.id === v); const sa = +$('#rsa').value || 0, sb = +$('#rsb').value || 0;
      if (sa === sb) return toast('There has to be a winner'); const id = uid();
      Store.put('match_' + id, {kind: 'match', id, mode: 'competitive', p: [pr.a, pr.b], names: [pname(pr.a), pname(pr.b)], deck: ['', ''], rounds: [], score: [sa, sb], pts: [sa, sb], winner: sa > sb ? 0 : 1, ptw: t.ptw || 4, fl: S.settings.faultLimit, tid: t.id, pair: pr.id, manual: true, date: Date.now(), ended: Date.now()});
      closeSheet(); render(); break; }
    case 'tclear': { const t = S.tourneys.find(x => x.id === tSel);
      confirmSheet('Clear this result?', 'The match is deleted, so the pairing can be played again.', 'Clear', () => { S.matches.filter(m => m.tid === t.id && m.pair === v).forEach(m => Store.del('match_' + m.id)); render(); }); break; }
    // stadium
    case 'stadium': stadiumSheet(false); break;
    case 'stadium-live': stadiumSheet(true); break;
    case 'stbrand': saveSettings({stadiumBrand: v}); stadiumSheet(i === 1); break;
    case 'stpick': closeSheet(); saveSettings({stadium: v});
      if (i === 1) Live.act('stadium', {stadium: v});
      else { M.stadium = v; persistLive(); const sv = M.done && S.matches.find(m => m.id === M.id); if (sv) Store.put('match_' + sv.id, {...sv, stadium: v}); render(); }
      break;
    // live tournaments
    case 'lt-new': ltNewSheet(); break;
    case 'lt-create': LT.create({stadium: S.settings.stadium || '', name: $('#ltname').value, format: $('#tfmt').value, nSwiss: +$('#tswiss').value || 0, cut: +$('#tcut').value || 4, ptw: +$('#tptw').value || S.settings.pointsToWin, om: S.settings.beyOrder || 'cycle', play: $('#ltplay').checked}); break;
    case 'lt-join': if (!Store.user) { ltNewSheet(); break; } LT.join($('#ltcode')?.value); break;
    case 'lt-share': { const t2 = `Join my Beyblade tournament "${LT.view?.name || ''}": code ${LT.code}`; if (navigator.share) navigator.share({text: t2, url: location.origin}).catch(() => {}); else { navigator.clipboard?.writeText(LT.code); toast('Code copied'); } break; }
    case 'lt-start': LT.act('start'); break;
    case 'lt-next': LT.act('next'); break;
    case 'lt-undo': confirmSheet('Undo the latest pairing?', 'Its pairings are removed so you can change drops and pair it again. After any drops, tap the pair button to pair it again. Automatic pairing turns back on after that.', 'Undo', () => LT.act('undo')); break;
    case 'lt-addguest': { const n2 = $('#ltguest')?.value; LT.act('addguest', {name: n2}); break; }
    case 'lt-remove': LT.act('remove', {pid: v}); break;
    case 'lt-drop': LT.act('drop', {pid: v, undrop: LT.view.dropped.includes(v)}); break;
    case 'lt-end': confirmSheet('End the live tournament?', 'Everyone sees it as ended and no more results can be entered.', 'End', () => LT.act('end')); break;
    case 'lt-forget': if (LT.view?.me && LT.view.status === 'running') confirmSheet('Leave the tournament?', 'You\'ll be dropped and not paired again.', 'Leave', () => LT.act('leave').then(() => LT.forget())); else LT.forget(); break;
    case 'lt-play': LT.play(v); break;
    case 'lt-score': LT.scoreHere(v); break;
    case 'lt-clear': confirmSheet('Clear this result?', 'The pairing can then be played or reported again.', 'Clear', () => LT.act('clear', {pair: v})); break;
    case 'lt-report': { const t2 = LT.view, pr = t2.pairs.find(p => p.id === v);
      openSheet('Report result', `<div style="display:flex;flex-direction:column;gap:12px"><div class="grid g2"><label class="f">${esc(tpn(t2, pr.a))}<input type="number" id="rsa" min="0" max="99" value="${t2.ptw}"></label><label class="f">${esc(tpn(t2, pr.b))}<input type="number" id="rsb" min="0" max="99" value="0"></label></div>
        <div class="row" style="justify-content:flex-end"><button class="btn" data-a="sheet-close">Cancel</button><button class="btn primary" data-a="lt-report-ok" data-v="${pr.id}">Save result</button></div></div>`); break; }
    case 'lt-report-ok': { const sa = +$('#rsa').value || 0, sb = +$('#rsb').value || 0; if (sa === sb) return toast('There has to be a winner'); closeSheet(); LT.act('report', {pair: v, sa, sb}); break; }
    case 'lt-back': $('#layer').innerHTML = ''; if (Live.view?.done) Live.leave(); tSel = 'live'; location.hash = 'tournaments'; break;
    case 'editmatch': editMatch(v); break;
    case 'em-side': EM.side = i; EM.from = ''; EM.to = ''; EM.rounds = null; EM.draft = null; EM.fillDeck = ''; EM.fillFirst = 0; paintEditMatch(); break;
    case 'em-mode': EM.mode = v; EM.draft = null; paintEditMatch(); break;
    case 'em-fill': { const m = S.matches.find(x => x.id === EM.id); fillFromDeck(m); paintEditMatch(); toast('Filled. Check the rounds, then Save rounds.'); break; }
    case 'em-save-rounds': saveRounds(); break;
    case 'em-save': saveEditMatch(); break;
    case 'tback': $('#layer').innerHTML = ''; tSel = M?.tid || ''; location.hash = 'tournaments'; break;
    case 'opentourney': tSel = v; render(); break;
    case 'deltourney': confirmSheet('Delete tournament?', 'Its matches stay in your competitive stats.', 'Delete', () => { S.matches.filter(m => m.tid === v).forEach(m => Store.put('match_' + m.id, {...m, tid: ''})); Store.del('tourney_' + v); tSel = ''; render(); }); break;
    case 'playtourney': if (M.rounds.length && !M.done) return toast('Finish the current match first'); { ensureLU(); freshFrom(M, true); M.mode = 'competitive'; M.tid = v; M.pair = ''; persistLive(); location.hash = 'score'; } break;
    case 'addtmatches': { const free = S.matches.filter(m => m.mode === 'competitive' && !m.tid);
      openSheet('Add matches', free.length ? `<div class="clist">${free.map(m => `<label class="citem" style="cursor:pointer"><input type="checkbox" class="tm" value="${m.id}"><div class="t"><b>${esc((m.names || m.p.map(pname)).join(' vs '))} · ${m.score[0]}–${m.score[1]}</b><small>${fmtDate(m.date)} ${fmtTime(m.date)}</small></div></label>`).join('')}</div><div class="row" style="justify-content:flex-end"><button class="btn primary" data-a="savetmatches" data-v="${v}">Add selected</button></div>` : '<div class="empty">Every competitive match is already in a tournament.</div>'); break; }
    case 'savetmatches': document.querySelectorAll('.tm:checked').forEach(cb => { const m = S.matches.find(x => x.id === cb.value); if (m) Store.put('match_' + m.id, {...m, tid: v}); }); closeSheet(); render(); break;
    // players
    case 'newplayer': playerForm(null); break;
    case 'pcol': document.querySelectorAll('#pcols button').forEach(b => b.setAttribute('aria-pressed', b === el)); break;
    case 'saveplayer': { const name = $('#pname').value.trim(); if (!name) return toast('Enter a name'); const color = document.querySelector('#pcols [aria-pressed="true"]')?.dataset.v || PCOLORS[0];
      const id = v || uid(); const old = player(id); Store.put('player_' + id, {kind: 'player', id, name, color, created: old?.created || Date.now()});
      if (i !== null && M) { M.p[i] = id; persistLive(); } closeSheet(); render(); toast(v ? 'Player updated' : 'Player added'); break; }
    case 'openplayer': playerProfile(v); break;
    case 'editplayer': playerForm(player(v)); break;
    case 'delplayer': confirmSheet('Delete player?', 'Their profile is removed. Matches stay in stats under their name.', 'Delete', () => { Store.del('player_' + v); render(); }); break;
    // clips
    case 'clipf': clipFilter = v; render(); break;
    case 'importclip': $('#importIn').value = ''; $('#importIn').click(); break;
    case 'playclip': playClip(v); break;
    case 'viewer-close': closeViewer(); break;
    case 'vtoggle': { const pv = $('#pv'); if (pv) pv.paused ? pv.play() : pv.pause(); break; }
    case 'delgroup': { const ids = S.clips.filter(c => (c.matchId || '__imported') === v).map(c => c.id);
      confirmSheet('Delete these clips?', `All ${ids.length} videos for this match are removed from this device for good. The match result stays in your stats.`, 'Delete all', async () => { for (const id of ids) { try { await IDB.del(id); } catch {} localClips.delete(id); if (clipURLs[id]) { URL.revokeObjectURL(clipURLs[id]); delete clipURLs[id]; } Store.del('clip_' + id); } clipQuota = null; render(); toast(`Deleted ${ids.length} clips`); }); break; }
    case 'favclip': { const c = S.clips.find(x => x.id === v); Store.put('clip_' + v, {...c, fav: !c.fav}); if ($('#pv')) { el.innerHTML = (!c.fav ? I.starF : I.star) + 'Favourite'; el.classList.toggle('fav', !c.fav); } render(); break; }
    case 'saveclip': saveClipToDevice(v); break;
    case 'delclip': confirmSheet('Delete clip?', 'The video is removed from this device for good.', 'Delete', async () => { try { await IDB.del(v); } catch {} localClips.delete(v); if (clipURLs[v]) { URL.revokeObjectURL(clipURLs[v]); delete clipURLs[v]; } clipQuota = null; Store.del('clip_' + v); render(); }); break;
    case 'speed': { const pv = $('#pv'); if (pv) pv.playbackRate = +v; document.querySelectorAll('#spd button').forEach(b => b.setAttribute('aria-pressed', b === el)); break; }
    case 'frame': { const pv = $('#pv'); if (!pv) break; pv.pause(); const fps = +($('#clipfps')?.value || 30); pv.currentTime = Math.max(0, pv.currentTime + (+v) / fps); break; }
    // prefs
    case 'pref+': case 'pref-': { const n = S.settings[v] + (a === 'pref+' ? 1 : -1); if (n < (a === 'pref-' ? i : -Infinity) || n > (a === 'pref+' ? i : Infinity)) return; saveSettings({[v]: n}); if (M && !M.rounds.length) { M.ptw = S.settings.pointsToWin; M.fl = S.settings.faultLimit; M.sets = S.settings.setsOn ? S.settings.setsToWin : 1; persistLive(); } render(); break; }
    case 'exportphotos': {
      // your photos of official parts (custom parts only exist in your account), merged over what's already published
      const shareable = pid => { const b2 = pid.split('@')[0]; return P[b2] && !P[b2].custom; };
      const mine = Object.fromEntries(Object.entries(S.photos).filter(([pid]) => shareable(pid)));
      const photos = {...APP_PHOTOS, ...mine};
      const blob = new Blob([JSON.stringify({v: 1, exported: new Date().toISOString(), count: Object.keys(photos).length, photos})], {type: 'application/json'});
      const r = await shareOrDownload(blob, 'part-photos.json', 'Beyblade X part photos');
      if (r !== 'cancelled') toast(`Exported ${Object.keys(photos).length} photos (${fmtBytes(blob.size)}). Upload part-photos.json to GitHub next to index.html.`);
      break; }
    case 'exportdata': { const r = await shareOrDownload(new Blob([JSON.stringify(Store.docs, null, 1)], {type: 'application/json'}), `beyx-backup-${new Date().toISOString().slice(0, 10)}.json`, 'Beyblade X backup'); if (r !== 'cancelled') toast('Backup saved'); break; }
    case 'importdata': $('#backupIn').value = ''; $('#backupIn').click(); break;
    case 'signin': Store.signIn(); break;
    case 'signin-discord': Store.discord(); break;
    case 'bl-login': Blader.login($('#blcode')?.value || ''); break;
    case 'bl-create': { const n2 = ($('#blname')?.value || '').trim(); if (!n2) return toast('Pick a nickname first'); Blader.create(n2); break; }
    case 'bl-mycode': Blader.myCode(); break;
    case 'bl-copy': navigator.clipboard?.writeText(v).then(() => toast('Code copied')).catch(() => toast(v)); break;
    case 'fam-add': { const n2 = ($('#famname')?.value || '').trim(); if (!n2) return toast('Type a nickname'); const r = await Blader.famAct('family-add', {name: n2}); if (r) codeSheet(r.name, r.code, false); break; }
    case 'fam-link': { const r = await Blader.famAct('family-link', {code: $('#famlink')?.value || ''}); if (r) toast(`${r.name} is in your family now`); break; }
    case 'fam-show': { const f = Blader.family.find(x => x.uid === v); if (f) codeSheet(f.name, f.code, false); break; }
    case 'fam-reset': { const f = Blader.family.find(x => x.uid === v); confirmSheet(`New code for ${f.name}?`, 'The old code stops working straight away. Their data stays. They\'ll need the new code to sign in again.', 'Make new code', async () => { const r = await Blader.famAct('family-reset', {uid: v}); if (r) codeSheet(r.name, r.code, false); }); break; }
    case 'fam-remove': { const f = Blader.family.find(x => x.uid === v); confirmSheet(`Remove ${f.name} from your family?`, 'Their account and data stay, but you won\'t be able to see or reset their code any more.', 'Remove', () => Blader.famAct('family-remove', {uid: v})); break; }
    case 'signout': { const bc = Store.user?.blader ? LS.get('bxt-blader-code', '') : '';
      confirmSheet('Sign out?', Store.user?.blader ? `Your data stays in your account. You'll need your Blader code to sign back in${bc ? `: ${bc}` : ''}. Make sure it's written down.` : 'Your data stays in your account. This device will be cleared until you sign in again.', 'Sign out', () => { Blader.family = null; Store.signOut(); }); break; }
    case 'cam-rec': Cam.recording ? Cam.stop() : Cam.start(); break;
    case 'cam-flip': Cam.flip(); break;
    case 'cam-close': Cam.close(); break;
    case 'cam-min': Cam.min = !Cam.min; Cam.paint(); break;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) { menuOpen = false; renderNav(); } if (e.key === 'Escape' && $('#layer').innerHTML) { if ($('#pv')) closeViewer(); else { RZ = null; closeSheet(); } } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-a]')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('change', e => {
  const el = e.target, ch = el.dataset.ch; if (!ch) return; const i = +el.dataset.i;
  if (ch === 'player') { if (el.value === '__new') { el.value = M.p[i] || ''; return playerForm(null, i); } if (M.rounds.length && !M.done) { el.value = M.p[i]; return toast('Players are locked once scoring starts'); } M.p[i] = el.value; persistLive(); render(); }
  if (ch === 'lineup') { const v2 = el.value; ensureLU();
    if (v2.startsWith('deck:')) { const d = deck(v2.slice(5)); if (d) setLU(i, {kind: 'deck', deck: d.id, combos: [...d.combos]}); }
    else if (v2 === 'quick') { el.value = ''; openQuick(i); }
    else if (v2 === 'none') setLU(i, {kind: 'none'});
    else if (v2 === 'combo') setLU(i, {kind: 'combo'}); }
  if (ch === 'combo') { ensureLU(); M.lu[i] = {...M.lu[i], kind: 'combo', combos: el.value ? [el.value] : []}; syncDeckField(); persistLive(); render(); }
  if (ch === 'qdsave' && QD) QD.save = el.checked;
  if (ch === 'lv-lineup') { const v2 = el.value;
    if (v2.startsWith('deck:')) { const d = deck(v2.slice(5)); if (d) { const cs = d.combos.map(combo).filter(Boolean); if (cs.length !== 3) return toast('That deck has a deleted combo. Fix it under Build → Decks.'); Live.act('lineup', {kind: 'deck', name: d.name, combos: cs.map(snapCombo)}); } }
    else if (v2.startsWith('combo:')) { const c = combo(v2.slice(6)); if (c) Live.act('lineup', {kind: 'combo', name: comboLabel(c), combos: [snapCombo(c)]}); }
    else if (v2 === 'quick') { el.value = ''; openQuick(Live.view.side, true); }
    else if (v2 === 'none') Live.act('lineup', {kind: 'none', name: 'Untracked'}); }
  if (ch === 'deckowner') deckDraft.owner = el.value;
  if (ch === 'tourney') { M.tid = el.value; M.pair = ''; persistLive(); }
  if (ch === 'tfmt') { const f = el.value; $('#tfmtopts').style.display = f === 'tag' ? 'none' : ''; $('#tcutw').style.display = f === 'swisscut' ? '' : 'none'; $('#tswiss').closest('label').style.display = f === 'elim' ? 'none' : ''; }
  if (ch === 'tpl') { const t = S.tourneys.find(x => x.id === tSel); if (!t) return; let pl = [...(t.players || [])]; pl = el.checked ? [...pl, el.dataset.v] : pl.filter(p => p !== el.dataset.v); Store.put('tourney_' + t.id, {...t, players: [...new Set(pl)]}); tPlayersSheet(S.tourneys.find(x => x.id === tSel)); render(); }
  if (ch === 'pickall') { pickAll = el.checked; setSheet(pickerBody()); }
  if (ch === 'bulkpick') { if (bulk[i]) bulk[i].pid = el.value; }
  if (ch === 'ownedonly') { ownedOnly = el.checked; render(); }
  if (ch === 'insplayer') { insPlayer = el.value; insShowAll = false; render(); }
  if (ch === 'insstadium') { insStadium = el.value; render(); }
  if (ch === 'em-from') { EM.from = el.value; EM.rounds = null; paintEditMatch(); }
  if (ch === 'em-to') { EM.to = el.value; paintEditMatch(); }
  if (ch === 'em-round') { const k = +el.dataset.v; EM.rounds = el.checked ? [...new Set([...EM.rounds, k])] : EM.rounds.filter(x => x !== k); paintEditMatch(); }
  if (ch === 'em-deck') EM.fixDeck = el.checked;
  if (ch === 'em-row') EM.draft[el.dataset.v] = el.value;
  if (ch === 'em-fill-deck') { EM.fillDeck = el.value; EM.fillFirst = 0; paintEditMatch(); }
  if (ch === 'em-fill-first') EM.fillFirst = +el.value;
  if (ch === 'sound') saveSettings({sound: el.checked});
  if (ch === 'autorec') saveSettings({recOn321: el.checked});
  if (ch === 'fixedr') { const f = new Set(S.settings.fixedRatchet || []); el.checked ? f.add(el.dataset.v) : f.delete(el.dataset.v); saveSettings({fixedRatchet: [...f]}); render(); }
  if (ch === 'tog') { saveSettings({[el.dataset.v]: el.checked}); if (el.dataset.v === 'setsOn' && M && !M.rounds.length) { M.sets = el.checked ? S.settings.setsToWin : 1; persistLive(); } if (el.dataset.v === 'personalOnly') { insPlayer = null; } if (el.dataset.v === 'hideOrders' && M && !M.rounds.length) { M.hide = el.checked; persistLive(); } render(); }
  if (ch === 'stat') { /* handled on save */ }
  if (ch === 'me') { saveSettings({me: el.value}); if (M && !M.rounds.length && el.value) { M.p[0] = el.value; if (M.p[1] === el.value) M.p[1] = ''; persistLive(); } render(); }
  if (ch === 'swapsides') { saveSettings({swapSides: el.checked}); render(); }
  if (ch === 'rivalA' || ch === 'rivalB') { const r = [...rivalPair()]; r[ch === 'rivalA' ? 0 : 1] = el.value; saveSettings({rival: r}); render(); }
  if (ch === 'cpcat') { const m = $('#cpmore'); if (m) m.innerHTML = cpFields(el.value); }
  if (ch === 'cpbase') { const n = $('#cpname'); if (n) n.placeholder = el.value ? dn(P[el.value]) + ' (3D printed)' : 'Name'; }
  if (ch === 'camfps') Cam.setFps(+el.value);
  if (ch === 'clipfps') { const c = S.clips.find(x => x.id === el.dataset.v); if (c) Store.put('clip_' + c.id, {...c, fps: +el.value}); }
});
document.addEventListener('input', e => {
  const k = e.target.dataset.in; if (!k) return;
  if (k === 'pickq') { pickQ = e.target.value; const pos = e.target.selectionStart; setSheet(pickerBody()); const n = $('#pickq'); n.focus(); n.setSelectionRange(pos, pos); }
  if (k === 'setq') { setQ = e.target.value; const pos = e.target.selectionStart; render(); const n = $('#setq'); n.focus(); n.setSelectionRange(pos, pos); }
  if (k === 'deckname') deckDraft.name = e.target.value;
  if (k === 'qdname' && QD) QD.name = e.target.value;
  if (k === 'scrub') { const pv = $('#pv'); if (pv?.duration) pv.currentTime = e.target.value / 1000 * pv.duration; }
});
$('#camIn').addEventListener('change', e => saveClip(e.target.files[0], M?.id, 30, {round: M ? M.rounds.filter(r => r.t !== 'fault' && r.t !== 'minus').length + 1 : 0}));
$('#importIn').addEventListener('change', e => saveClip(e.target.files[0], ''));
$('#backupIn').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('not a backup');
    const ents = Object.entries(data).filter(([, v]) => v && typeof v === 'object');
    ents.forEach(([k, v]) => Store.put(k, v));
    render(); toast(`Imported ${ents.length} item${ents.length === 1 ? '' : 's'}`);
  } catch { toast('That file isn\'t a Beyblade X Tracker backup.'); }
});
$('#photoIn').addEventListener('change', e => e.target.files[0] && handlePhoto(e.target.files[0]));
$('#bulkIn').addEventListener('change', e => e.target.files.length && handleBulk([...e.target.files]));
window.addEventListener('hashchange', () => { routeFromHash(); render(); window.scrollTo(0, 0); });

/* ================= GESTURES ================= */
let sw = null, swBusy = false, ghosts = {}, ghostTimer = 0;
const viewIndex = () => VIEWS.findIndex(v => v[0] === view);
const VIEW_FN = () => ({score: vScore, build: vBuild, collection: vCollection, insights: vInsights, tournaments: vTourneys, players: vPlayers, clips: vClips, prefs: vPrefs});
const isTouch = () => window.matchMedia ? matchMedia('(pointer: coarse)').matches : true;
// Build the screens on either side ahead of time, parked just off-screen, so a swipe only has to move them.
function buildGhost(dir) {
  const j = viewIndex() + dir; if (j < 0 || j >= VIEWS.length) return null;
  const g = document.createElement('div'); g.className = 'swipe-next'; g.setAttribute('aria-hidden', 'true'); g.inert = true;
  try { g.innerHTML = `<div class="wrap">${VIEW_FN()[VIEWS[j][0]]()}</div>`; } catch { return null; }
  g.style.transform = `translate3d(${dir * 100}%,0,0)`;
  $('#view').appendChild(g); return g;
}
function buildGhosts() {
  if (sw || swBusy) return;
  Object.values(ghosts).forEach(g => g.remove()); ghosts = {};
  for (const dir of [-1, 1]) { const g = buildGhost(dir); if (g) ghosts[dir] = g; }
}
function scheduleGhosts() {
  if (!isTouch()) return;
  ghosts = {}; clearTimeout(ghostTimer);
  ghostTimer = setTimeout(() => window.requestIdleCallback ? requestIdleCallback(buildGhosts, {timeout: 600}) : buildGhosts(), 150);
}
function park(g, dir) { if (!g) return; g.style.transition = 'none'; g.style.transform = `translate3d(${dir * 100}%,0,0)`; }
document.addEventListener('touchstart', e => {
  sw = null;
  if (swBusy || e.touches.length !== 1 || menuOpen || $('#layer').innerHTML) return;
  if (e.target.closest('#nav,#layer,#camdock')) return; // the header never takes part in a swipe
  const t = e.touches[0];
  if (t.clientX < 18 || t.clientX > innerWidth - 18) return; // leave the browser's edge-swipe alone
  if (e.target.closest('input,select,textarea,video,.tbl-wrap,.seg,.combochips,.noswipe')) return;
  sw = {x: t.clientX, y: t.clientY, t: Date.now(), lastX: t.clientX, lastT: Date.now(), vx: 0, lock: null, dx: 0, el: $('#view > .wrap'), dir: 0};
}, {passive: true});
document.addEventListener('touchmove', e => {
  if (e.touches.length > 1) { e.preventDefault(); return; } // no pinch zoom
  if (menuOpen) { const m = e.target.closest('.menu'); if (!m || m.scrollHeight <= m.clientHeight) e.preventDefault(); return; }
  if (!sw || !sw.el) return;
  const t = e.touches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y, now = Date.now();
  if (!sw.lock) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    sw.lock = Math.abs(dx) > Math.abs(dy) * 1.3 ? 'x' : 'y';
    if (sw.lock === 'y') { sw = null; return; }
    clearTimeout(ghostTimer);
    const top = (window.scrollY + 14) + 'px';
    for (const d of [-1, 1]) { if (!ghosts[d] || !ghosts[d].isConnected) ghosts[d] = buildGhost(d); if (ghosts[d]) ghosts[d].style.top = top; }
  }
  e.preventDefault();
  sw.vx = (t.clientX - sw.lastX) / Math.max(now - sw.lastT, 1); sw.lastX = t.clientX; sw.lastT = now;
  const dir = dx < 0 ? 1 : -1, W = $('#view').clientWidth, g = ghosts[dir];
  if (sw.dir !== dir) { park(ghosts[-dir], -dir); sw.dir = dir; }
  const d = g ? dx : dx * .2; // rubber band at the first and last screen
  sw.dx = dx;
  sw.el.style.transition = 'none'; sw.el.style.transform = `translate3d(${d}px,0,0)`;
  if (g) { g.style.transition = 'none'; g.style.transform = `translate3d(${d + dir * W}px,0,0)`; }
}, {passive: false});
function endSwipe() {
  if (!sw) return; const s = sw; sw = null;
  if (s.lock !== 'x' || !s.el) return;
  const W = $('#view').clientWidth, dir = s.dir, g = ghosts[dir];
  const flick = Math.abs(s.vx) > .35 && Math.sign(s.vx) === -dir;
  if (g && (Math.abs(s.dx) > W * .22 || flick)) {
    swBusy = true;
    const remaining = W - Math.abs(s.dx), speed = Math.max(Math.abs(s.vx), 1.2);
    const dur = Math.round(Math.max(140, Math.min(280, remaining / speed)));
    const ease = `transform ${dur}ms cubic-bezier(.2,.75,.3,1)`;
    s.el.style.transition = ease; g.style.transition = ease;
    s.el.style.transform = `translate3d(${-dir * W}px,0,0)`; g.style.transform = 'translate3d(0,0,0)';
    const target = VIEWS[viewIndex() + dir][0];
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      menuOpen = false; slideDir = 0; view = target;
      try { history.replaceState(null, '', '#' + target); } catch {}
      render(); window.scrollTo(0, 0); swBusy = false;
    };
    g.addEventListener('transitionend', finish, {once: true});
    setTimeout(finish, dur + 60);
  } else {
    const ease = 'transform .24s cubic-bezier(.2,.75,.3,1)';
    s.el.style.transition = ease; s.el.style.transform = '';
    if (g) { g.style.transition = ease; g.style.transform = `translate3d(${dir * 100}%,0,0)`; }
  }
}
document.addEventListener('touchend', endSwipe, {passive: true});
document.addEventListener('touchcancel', endSwipe, {passive: true});
document.addEventListener('gesturestart', e => e.preventDefault());

/* ================= BOOT ================= */
routeFromHash();
refreshLocalClips().then(() => { if (view === 'clips') render(true); });
Store.init();
if (Live.on) Live.poll();
if (LT.on) LT.poll();
try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {}
try { navigator.storage?.persist?.(); } catch {}
