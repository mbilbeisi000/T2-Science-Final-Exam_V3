import { QuizSection } from './types';

export const QUIZ_SECTIONS: QuizSection[] = [
  {
    id: '2.3',
    title: '2.3 Common Ecosystems',
    description: 'Explore forests, deserts, and oceans!',
    icon: 'Trees',
    color: 'bg-emerald-400',
    video_url: 'https://www.youtube.com/embed/W-a4gB209gI?autoplay=1',
    questions: [
      {
        id: 1,
        question_text: "The addition of ____ materials to the air, water, and land is called ____.",
        type: "MULTI_SELECT",
        options: ["harmful", "pollution", "clean", "recycling", "natural", "weather", "safe", "protection"],
        correct_answer: "harmful,pollution",
        explanation_correct: "Pollution happens when harmful substances are added to the environment, making the air, water, or land dirty.",
        explanation_wrong: "Pollution is specifically about adding harmful things. Recycling and protection are ways we help the environment, not harm it.",
        hint: "Think about what happens when trash or smoke makes nature dirty and unsafe."
      },
      {
        id: 2,
        question_text: "Burning fossil ____ such as coal and oil in factories releases harmful gases into the air and causes ____ pollution.",
        type: "MULTI_SELECT",
        options: ["fuels", "air", "rocks", "water", "plants", "land", "metals", "soil"],
        correct_answer: "fuels,air",
        explanation_correct: "Fossil fuels like coal and oil release smoke when burned, which is the biggest source of air pollution.",
        explanation_wrong: "Coal and oil are fuels, and the smoke they release goes up into the air, not the soil or rocks.",
        hint: "Think about the name for the materials we burn to get energy, and where the smoke goes."
      },
      {
        id: 3,
        question_text: "When harmful gases produced by burning ____ fuels dissolve in water vapor in the air, ____ rain forms.",
        type: "MULTI_SELECT",
        options: ["fossil", "acid", "solar", "clean", "natural", "soft", "wind", "heavy"],
        correct_answer: "fossil,acid",
        explanation_correct: "Gases from burning fossil fuels mix with water in the air to create acid rain, which can hurt plants and lakes.",
        explanation_wrong: "Acid rain is caused by pollution. Solar and wind energy are clean and don't cause this problem.",
        hint: "Think about what happens to rain when it mixes with factory smoke. Does it stay clean or become harmful?"
      },
      {
        id: 4,
        question_text: "____ spills from tankers are a direct cause of ____ pollution that would cause fish to ____.",
        type: "MULTI_SELECT",
        options: ["Oil", "water", "die", "Water", "air", "swim", "Sand", "land", "hide", "Salt", "ocean", "grow"],
        correct_answer: "Oil,water,die",
        explanation_correct: "Oil spills from ships make the water toxic, which can poison fish and sea birds.",
        explanation_wrong: "Oil is a harmful substance in the water. It doesn't help fish grow; it makes them very sick.",
        hint: "Think about what might leak from a giant ship and make the water dangerous for fish."
      },
      {
        id: 5,
        question_text: "Riding a bus instead of driving a car ____ the release of ____ gases.",
        type: "MULTI_SELECT",
        options: ["reduces", "harmful", "increases", "clean", "stops", "safe", "creates", "natural"],
        correct_answer: "reduces,harmful",
        explanation_correct: "Buses can carry many people at once, so using them means fewer cars on the road and less harmful exhaust gas.",
        explanation_wrong: "Using public transport helps the environment by reducing pollution, not increasing it.",
        hint: "Think about whether there would be more or less smoke if many people shared one large vehicle."
      },
      {
        id: 6,
        question_text: "One benefit of using ____ panels or wind power is to reduce ____ pollution.",
        type: "MULTI_SELECT",
        options: ["solar", "air", "plastic", "water", "metal", "soil", "glass", "noise"],
        correct_answer: "solar,air",
        explanation_correct: "Solar and wind power are clean energy sources that don't release harmful gases like fossil fuels do.",
        explanation_wrong: "Solar panels catch sunlight to make electricity without making the air dirty.",
        hint: "Think about how we can use the power of the sun to make electricity without making smoke."
      },
      {
        id: 7,
        question_text: "____ may ____ an ecosystem by creating a wildlife preserve.",
        type: "MULTI_SELECT",
        options: ["Humans", "protect", "Animals", "destroy", "Plants", "remove", "Machines", "pollute"],
        correct_answer: "Humans,protect",
        explanation_correct: "Humans can help nature by creating wildlife preserves, which are safe areas where hunting and harming plants are against the law.",
        explanation_wrong: "Wildlife preserves are built to protect nature, not destroy it.",
        hint: "Think about who has the power to create special rules to keep a forest or park safe for animals."
      },
      {
        id: 8,
        question_text: "An area that receives very little rain and has hot days and cold nights is a ____. Most deserts have ____ soil because of very little ____.",
        type: "MULTI_SELECT",
        options: ["desert", "dry", "rain", "forest", "wet", "sun", "ocean", "deep", "water", "river", "soft", "wind"],
        correct_answer: "desert,dry,rain",
        explanation_correct: "Deserts are very dry ecosystems with extreme temperatures and soil that is often rocky or sandy.",
        explanation_wrong: "Deserts are known for being dry, not wet. They get very little rain throughout the year.",
        hint: "Think about an ecosystem where plants have to store water for a very long time because it rarely rains."
      },
      {
        id: 9,
        question_text: "The Arabian ____ is almost entirely covered with ____.",
        type: "MULTI_SELECT",
        options: ["Desert", "sand", "Forest", "trees", "Ocean", "water", "Mountain", "rocks"],
        correct_answer: "Desert,sand",
        explanation_correct: "The Arabian Desert is a vast ecosystem that is mostly covered by sand dunes.",
        explanation_wrong: "The Arabian region is famous for its sandy desert, not for being a forest or an ocean.",
        hint: "Think about the name of the vast, sandy ecosystem that covers much of our region."
      },
      {
        id: 10,
        question_text: "Plants that can survive in the desert are ____ to climates with very little rain.",
        options: ["adapted", "removed", "broken", "washed"],
        correct_answer: "adapted",
        explanation_correct: "Desert plants like cacti are adapted, meaning they have special features to help them live with very little water.",
        explanation_wrong: "Plants aren't 'broken' by the desert; they have learned how to live there successfully!",
        hint: "Think about how some animals have special traits that help them live in places where others can't."
      },
      {
        id: 11,
        question_text: "Many desert animals survive in the ____ and burrow ____ during hot day hours.",
        type: "MULTI_SELECT",
        options: ["desert", "underground", "forest", "upward", "ocean", "underwater", "city", "indoors"],
        correct_answer: "desert,underground",
        explanation_correct: "Many desert animals dig holes to stay underground during the day where it is much cooler.",
        explanation_wrong: "Animals go down into the cool earth to hide from the heat, not up into the air.",
        hint: "Think about how animals might escape the scorching heat of the sun during the middle of the day."
      },
      {
        id: 12,
        question_text: "Oryxes are adapted to live in the ____ Desert and can survive without ____.",
        type: "MULTI_SELECT",
        options: ["Arabian", "water", "Sahara", "sand", "Rocky", "food", "Cold", "air"],
        correct_answer: "Arabian,water",
        explanation_correct: "The Arabian Oryx is perfectly adapted to our desert and can survive for a long time without drinking water.",
        explanation_wrong: "Oryxes live in the Arabian Desert. Every animal needs air and food, but desert animals are special because they need very little water.",
        hint: "Think about the name of the desert we live in, and what resource is most precious there."
      },
      {
        id: 13,
        question_text: "____ rain forests are located near the ____ and have ____ and ____ climates.",
        type: "MULTI_SELECT",
        options: ["Tropical", "equator", "warm", "moist", "Dry", "poles", "cold", "dry", "Mountain", "desert", "hot", "windy", "Ocean", "coast", "cool", "salty"],
        correct_answer: "Tropical,equator,warm,moist",
        explanation_correct: "Tropical rain forests are found near the equator, where it is always warm and very rainy.",
        explanation_wrong: "Rain forests are moist and warm, not dry or cold like the poles.",
        hint: "Think about the name for a forest that gets a lot of rain and is located in the warmest part of the world."
      },
      {
        id: 14,
        question_text: "Water in the oceans that has salts dissolved in it is called ____ water.",
        options: ["salt", "fresh", "clean", "rain"],
        correct_answer: "salt",
        explanation_correct: "Ocean water is called salt water because it has a lot of salt dissolved in it.",
        explanation_wrong: "Fresh water is what we find in rivers. Ocean water is salty!",
        hint: "Think about the flavor of the water in the vast oceans compared to the water in a river."
      },
      {
        id: 15,
        question_text: "Most ocean ecosystems are located in the ____ layer because organisms that make food using ____ are found there.",
        type: "MULTI_SELECT",
        options: ["top", "sunlight", "bottom", "darkness", "middle", "wind", "deep", "heat"],
        correct_answer: "top,sunlight",
        explanation_correct: "Most ocean life is near the surface (top layer) because that's where sunlight can reach for plants to grow.",
        explanation_wrong: "Plants cannot grow in total darkness at the bottom of the ocean. They need light!",
        hint: "Do plants need light from the sun or darkness from the deep to grow?"
      }
    ]
  },
  {
    id: '3.1',
    title: '3.1 Physical Properties',
    description: 'Discover how we describe objects around us!',
    video_url: 'https://www.youtube.com/embed/SwYS6H9CaK8?autoplay=1',
    icon: 'Box',
    color: 'bg-blue-400',
    questions: [
      {
        id: 1,
        question_text: "____ is anything that takes up space and has ____.",
        type: "MULTI_SELECT",
        options: ["Matter", "mass", "Energy", "weight", "Air", "volume", "Water", "shape"],
        correct_answer: "Matter,mass",
        explanation_correct: "Matter is everything around us. It is defined as anything that takes up space and has mass (the amount of material in an object).",
        explanation_wrong: "Energy doesn't take up space like matter does. Mass is the correct scientific term for the amount of matter in an object.",
        hint: "Think about what we call all the 'stuff' in the universe and the measure of how much 'stuff' is in an object."
      },
      {
        id: 2,
        question_text: "A property that can be ____ or measured without changing the identity of the substance is a ____ property.",
        type: "MULTI_SELECT",
        options: ["observed", "physical", "changed", "chemical", "heated", "thermal", "broken", "solid"],
        correct_answer: "observed,physical",
        explanation_correct: "Physical properties are traits you can see, feel, or measure (like color or size) without changing what the object is made of.",
        explanation_wrong: "Chemical properties involve changing the substance into something new. Physical properties can be noticed just by looking or measuring.",
        hint: "What do we call a trait that you can notice with your senses or a tool like a ruler?"
      },
      {
        id: 3,
        question_text: "An object that bends more easily is more ____. A plastic ruler is more ____ than a wooden stick.",
        type: "MULTI_SELECT",
        options: ["flexible", "hard", "heavy", "solid"],
        correct_answer: "flexible,flexible",
        explanation_correct: "Flexibility is a physical property that describes how easily a material can bend without breaking.",
        explanation_wrong: "Hardness describes how difficult it is to scratch something. Bending is all about flexibility.",
        hint: "If you can bend a straw but not a thick branch, which one has more 'bendiness'?"
      },
      {
        id: 4,
        question_text: "A ____ is an object or material that conducts electricity or ____.",
        type: "MULTI_SELECT",
        options: ["conductor", "heat", "insulator", "cold", "plastic", "air", "rubber", "water"],
        correct_answer: "conductor,heat",
        explanation_correct: "A conductor is a material that allows heat or electricity to flow through it easily, like most metals.",
        explanation_wrong: "Insulators block the flow of energy. Conductors 'lead' or carry energy from one place to another.",
        hint: "Think about why a metal spoon gets hot in a bowl of soup. It 'carries' the heat to your hand."
      },
      {
        id: 5,
        question_text: "____ is the ability of a substance to conduct electricity or ____.",
        type: "MULTI_SELECT",
        options: ["Conductivity", "heat", "Solubility", "water", "Density", "air", "Flexibility", "light"],
        correct_answer: "Conductivity,heat",
        explanation_correct: "Conductivity is the physical property that describes how well a substance can move electricity or heat.",
        explanation_wrong: "Solubility is about dissolving, not conducting. Conductivity is the 'ability' of a conductor.",
        hint: "Think about the name for the 'power' a metal has to let heat or electricity travel through it."
      },
      {
        id: 6,
        question_text: "An ____ such as wood, plastic or rubber resists the transfer of heat and ____.",
        type: "MULTI_SELECT",
        options: ["insulator", "electricity", "conductor", "water", "metal", "light", "liquid", "air"],
        correct_answer: "insulator,electricity",
        explanation_correct: "An insulator is a material that blocks or slows down the flow of heat and electricity, keeping us safe.",
        explanation_wrong: "Conductors help energy move, but insulators stop it. Rubber and plastic are famous for stopping electricity.",
        hint: "Think about the rubber coating on a wire or a wooden handle on a hot pot. They keep you from getting shocked or burned!"
      },
      {
        id: 7,
        question_text: "The amount of substance that can ____ in a given amount of another substance is ____.",
        type: "MULTI_SELECT",
        options: ["dissolve", "solubility", "freeze", "melting", "boil", "heating", "mix", "density"],
        correct_answer: "dissolve,solubility",
        explanation_correct: "Solubility is the property that describes how much of a substance can dissolve (mix completely) into another liquid.",
        explanation_wrong: "Density is about how heavy something is for its size. Solubility is all about things 'disappearing' into a liquid.",
        hint: "When you stir sugar into tea and it seems to vanish, what is that property called?"
      },
      {
        id: 8,
        question_text: "In a solution of salt or sugar in ____, the water is called the ____.",
        type: "MULTI_SELECT",
        options: ["water", "solvent", "salt", "solute", "oil", "liquid", "air", "gas"],
        correct_answer: "water,solvent",
        explanation_correct: "In a solution, the solvent is the substance that does the dissolving. Water is the most common solvent.",
        explanation_wrong: "The solute is the thing that gets dissolved. The solvent is the liquid that 'swallows' it up.",
        hint: "In a mix of salt and water, which part is the liquid that does the hard work of dissolving?"
      },
      {
        id: 9,
        question_text: "In a solution of salt in water, the salt is called the ____.",
        options: ["solute", "solvent", "mixture", "liquid"],
        correct_answer: "solute",
        explanation_correct: "The solute is the substance that is dissolved in a solvent to make a solution.",
        explanation_wrong: "The solvent is the liquid. The solute is the solid part (like salt or sugar) that you add to it.",
        hint: "This is the solid part that you stir into a drink until you can't see the crystals anymore."
      },
      {
        id: 10,
        question_text: "The temperature at which a solid changes into a liquid is its ____ point. The melting point of ice is ____ °C.",
        type: "MULTI_SELECT",
        options: ["melting", "0", "boiling", "100", "freezing", "-10", "heating", "50"],
        correct_answer: "melting,0",
        explanation_correct: "The melting point is the temperature where a solid turns into a liquid. For ice, this happens at 0 degrees Celsius.",
        explanation_wrong: "Boiling happens at 100°C. Melting is when things turn from ice to water.",
        hint: "Think about the exact moment an ice cube stops being a solid and starts to flow."
      },
      {
        id: 11,
        question_text: "The temperature at which a liquid changes into a gas is its ____ point. The boiling point of water is ____ °C.",
        type: "MULTI_SELECT",
        options: ["boiling", "100", "melting", "0", "freezing", "cooling", "50"],
        correct_answer: "boiling,100",
        explanation_correct: "The boiling point is the temperature where a liquid turns into a gas (vapor). For water, this is 100 degrees Celsius.",
        explanation_wrong: "Freezing happens at 0°C. Boiling is much hotter and creates steam.",
        hint: "Think about how much heat you need to add to water before it starts turning into steam."
      },
      {
        id: 12,
        question_text: "A ____ change may change the ____ or structure but it does not change the material.",
        type: "MULTI_SELECT",
        options: ["physical", "state", "chemical", "color", "thermal", "shape", "liquid", "size"],
        correct_answer: "physical,state",
        explanation_correct: "A physical change might change how something looks or its state (solid, liquid, gas), but it's still the same substance.",
        explanation_wrong: "Chemical changes create entirely new substances. Physical changes just change the appearance.",
        hint: "If you freeze water into ice, it looks different, but it's still water! What kind of change is that?"
      },
      {
        id: 13,
        question_text: "Physical changes that occur in nature include water ____ from oceans and water vapor ____ into liquid water drops in a cloud.",
        type: "MULTI_SELECT",
        options: ["evaporating", "condensing", "freezing", "melting", "boiling", "heating", "cooling", "drying"],
        correct_answer: "evaporating,condensing",
        explanation_correct: "Evaporation turns liquid water into gas, and condensation turns that gas back into liquid drops to form clouds.",
        explanation_wrong: "Freezing and melting are also physical changes, but clouds are formed by gas turning back into liquid.",
        hint: "Think about water 'disappearing' into the air and then 'appearing' again as tiny drops in a cloud."
      },
      {
        id: 14,
        question_text: "Physical changes that occur in nature include water ____ to form ice and snow and ____ to form rivers.",
        type: "MULTI_SELECT",
        options: ["freezing", "melting", "boiling", "condensing", "evaporating", "cooling", "heating"],
        correct_answer: "freezing,melting",
        explanation_correct: "Water freezing into ice and ice melting into liquid water are common physical changes in the water cycle.",
        explanation_wrong: "Boiling doesn't usually happen in nature to form rivers. Freezing and melting are the main changes for snow and ice.",
        hint: "What happens to water on a very cold mountain, and what happens to that ice when the sun comes out?"
      }
    ]
  },
  {
    id: '3.2',
    title: '3.2 Measuring Matter',
    description: 'Learn how to measure weight, volume, and more!',
    video_url: 'https://www.youtube.com/embed/yFyV7vVAvlM?autoplay=1',
    icon: 'Ruler',
    color: 'bg-rose-400',
    questions: [
      {
        id: 1,
        question_text: "A system of measurement based on tens is called the ____.",
        options: ["metric system", "decimal rule", "standard unit", "number system"],
        correct_answer: "metric system",
        explanation_correct: "The metric system (also known as the SI system) is a modern form of measurement where units are based on tens, making it easy to convert between them.",
        explanation_wrong: "The metric system is specifically designed around the number ten. Other systems might use different bases.",
        hint: "Think about a system where everything is counted in tens, hundreds, and thousands."
      },
      {
        id: 2,
        question_text: "In the metric system, the base unit of mass is ____.",
        options: ["kilogram", "gram", "meter", "liter"],
        correct_answer: "kilogram",
        explanation_correct: "In the SI (metric) system, the base unit for measuring mass is the kilogram (kg).",
        explanation_wrong: "The meter is for length and the liter is for volume. The kilogram is the standard base unit for mass.",
        hint: "Think about the name for the standard unit of mass in the metric system."
      },
      {
        id: 3,
        question_text: "Drag and drop to match the metric conversions:",
        type: "MATCHING",
        correct_answer: "", // Not used for MATCHING, but required by type if we don't make it optional
        explanation_correct: "Metric prefixes tell us the size: 'kilo' means 1000, 'centi' means 1/100, and 'milli' means 1/1000. So 1kg = 1000g, 1m = 100cm, and 1L = 1000mL.",
        explanation_wrong: "Remember the powers of ten: kilo is 1000, centi is 100, and milli is 1000.",
        hint: "Think about the 'magic numbers' in the metric system that help us change between big and small units.",
        matching_pairs: [
          { id: "kg_g", left: "1 kg", right: "g", drop_value: "1000" },
          { id: "m_cm", left: "1 m", right: "cm", drop_value: "100" },
          { id: "ml_l", left: "1000 mL", right: "L", drop_value: "1" }
        ]
      },
      {
        id: 4,
        question_text: "The measure of the amount of matter in an object is called ____. Mass is measured with a ____.",
        type: "MULTI_SELECT",
        options: ["mass", "balance", "weight", "ruler", "volume", "spring scale", "density", "meter"],
        correct_answer: "mass,balance",
        explanation_correct: "Mass is the amount of 'stuff' in an object. We use a pan balance to measure it by comparing it to known weights.",
        explanation_wrong: "Weight is different from mass because it depends on gravity. A balance is the correct tool for mass.",
        hint: "Think about the property that measures the amount of matter, and the tool used to compare it to known weights."
      },
      {
        id: 5,
        question_text: "A measure of the pull of gravity on an object is called ____. Weight is measured with a ____.",
        type: "MULTI_SELECT",
        options: ["weight", "spring scale", "mass", "balance", "volume", "ruler", "force", "meter"],
        correct_answer: "weight,spring scale",
        explanation_correct: "Weight is the force of gravity pulling on an object. It is measured using a spring scale, which stretches based on that pull.",
        explanation_wrong: "Mass stays the same everywhere, but weight changes if gravity changes. A spring scale measures this pull.",
        hint: "Think about what changes if you go to the moon, and the tool that uses a stretchy spring."
      },
      {
        id: 6,
        question_text: "Weight is expressed in a unit called a ____ (N).",
        options: ["newton", "gram", "kilogram", "liter"],
        correct_answer: "newton",
        explanation_correct: "In science, weight is a force, so we measure it in Newtons (N) instead of grams.",
        explanation_wrong: "Grams and kilograms measure mass. Newtons measure the force of gravity (weight).",
        hint: "Think about the unit we use to measure the 'pull' of the Earth on an object."
      },
      {
        id: 7,
        question_text: "The amount of ____ an object takes up is its ____.",
        type: "MULTI_SELECT",
        options: ["space", "volume", "mass", "weight", "air", "size", "matter", "density"],
        correct_answer: "space,volume",
        explanation_correct: "Volume is the scientific word for the amount of three-dimensional space an object occupies.",
        explanation_wrong: "Mass is the amount of matter, but volume is the amount of space that matter fills.",
        hint: "Think about the 'room' or space an object needs to fit into."
      },
      {
        id: 8,
        question_text: "____ can be measured in L, mL, m³ or cm³.",
        options: ["Volume", "Mass", "Weight", "Length"],
        correct_answer: "Volume",
        explanation_correct: "Volume can be measured for liquids (using liters or milliliters) or for solids (using cubic meters or cubic centimeters).",
        explanation_wrong: "Mass is measured in grams, and weight is measured in Newtons. Only volume uses liters and cubic units.",
        hint: "Which property describes how much space a liquid or solid fills up?"
      },
      {
        id: 9,
        question_text: "To find the volume of a rectangular block, multiply the ____ by the ____ by the height.",
        type: "MULTI_SELECT",
        options: ["length", "width", "mass", "height", "volume", "weight", "area", "size"],
        correct_answer: "length,width",
        explanation_correct: "For a regular shape like a box, you find the volume by multiplying its three dimensions: length × width × height.",
        explanation_wrong: "You need all three dimensions of space (length, width, and height) to find the volume of a block.",
        hint: "Think about the three measurements you need to take with a ruler to describe a box."
      },
      {
        id: 10,
        question_text: "We use a ____ to measure distances.",
        options: ["ruler", "balance", "thermometer", "spring scale"],
        correct_answer: "ruler",
        explanation_correct: "A ruler or meter stick is the standard tool used to measure length and distance in centimeters or meters.",
        explanation_wrong: "A balance is for mass and a thermometer is for temperature. A ruler measures length.",
        hint: "Think about the tool you use in class to measure the length of your pencil in centimeters."
      },
      {
        id: 11,
        question_text: "The volume of a ____ is usually measured in liters (L) or milliliters (mL).",
        options: ["liquid", "solid", "gas", "metal"],
        correct_answer: "liquid",
        explanation_correct: "We use liters and milliliters to measure the volume of fluids like water, milk, or juice.",
        explanation_wrong: "Solids are usually measured in cubic centimeters. Liquids are measured in liters.",
        hint: "Think about things that flow and take the shape of their container."
      },
      {
        id: 12,
        question_text: "One cubic centimeter (cm³) is equal to ____ milliliter.",
        options: ["one", "ten", "hundred", "thousand"],
        correct_answer: "one",
        explanation_correct: "In the metric system, 1 cubic centimeter (a solid measurement) is exactly the same amount of space as 1 milliliter (a liquid measurement).",
        explanation_wrong: "They are equivalent units! 1 cm³ = 1 mL.",
        hint: "Think about how a tiny cube of space is the same as a tiny drop of liquid."
      },
      {
        id: 13,
        question_text: "The ____ of a liquid can be found by placing it in a ____.",
        type: "MULTI_SELECT",
        options: ["volume", "graduated cylinder", "mass", "balance", "weight", "ruler", "size", "container"],
        correct_answer: "volume,graduated cylinder",
        explanation_correct: "A graduated cylinder is a tall, thin container with marks (graduations) used to accurately measure liquid volume.",
        explanation_wrong: "You use a graduated cylinder to measure volume, not mass or weight.",
        hint: "Think about the name of the tool used in labs to measure the volume of liquids precisely."
      },
      {
        id: 14,
        question_text: "Objects of the same material have the ____ density.",
        options: ["same", "different", "higher", "lower"],
        correct_answer: "same",
        explanation_correct: "Density is a physical property of the material itself. A small piece of iron has the same density as a huge block of iron.",
        explanation_wrong: "Density doesn't change just because you have more or less of the same material.",
        hint: "If two things are made of the exact same 'stuff', will their 'thickness' or density be equal?"
      },
      {
        id: 15,
        question_text: "Two iron nails of different sizes have the ____ density because they are made of the ____ material.",
        type: "MULTI_SELECT",
        options: ["same", "different"],
        correct_answer: "same,same",
        explanation_correct: "Since density depends on the material and not the size, any two objects made of iron will have the same density.",
        explanation_wrong: "Size doesn't affect density if the material is the same. Both nails are made of iron, so they have the same density.",
        hint: "Does the 'stuff' an object is made of change just because the object is bigger or smaller?"
      },
      {
        id: 16,
        type: "INPUT",
        question_text: "The volume of the box shown below is = [___] cm³ = [___] mL = [___] L.",
        image_url: "/3.2.jpeg",
        options: [],
        correct_answer: "1000,1000,1",
        explanation_correct: "To find the volume, we multiply Length (20cm) × Width (10cm) × Height (5cm) = 1000 cm³. Since 1 cm³ = 1 mL, it is also 1000 mL. And 1000 mL = 1 Liter.",
        explanation_wrong: "Remember the formula: Volume = L × W × H. Also, 1 cm³ = 1 mL and 1000 mL = 1 L.",
        hint: "Multiply 20 × 10 × 5 first. Then remember that cubic centimeters and milliliters are the same, and 1000 milliliters make 1 liter!"
      }
    ]
  },
  {
    id: '3.3',
    title: '3.3 Chemical Properties',
    description: 'See how substances change and react!',
    video_url: 'https://www.youtube.com/embed/0OqbvrlFaWs?autoplay=1',
    icon: 'Beaker',
    color: 'bg-purple-400',
    questions: [
      {
        id: 1,
        question_text: "When new materials ____ , we say a ____ change has taken place.",
        type: "MULTI_SELECT",
        options: ["form", "chemical", "break", "physical", "move", "thermal", "cool", "natural"],
        correct_answer: "form,chemical",
        explanation_correct: "A chemical change is a change in which one or more new substances are made. The new materials have different properties from the original ones.",
        explanation_wrong: "Physical changes don't create new materials. Chemical changes are all about forming something brand new!",
        hint: "Think about what happens when you make something completely new that wasn't there before."
      },
      {
        id: 2,
        question_text: "Rusting is a ____ change.",
        options: ["chemical", "physical", "thermal", "temporary"],
        correct_answer: "chemical",
        explanation_correct: "Rusting is a chemical change because iron reacts with oxygen to form a new substance (rust) that is red-brown and crumbly.",
        explanation_wrong: "Rust isn't just iron changing shape; it's a new substance forming. That makes it a chemical change.",
        hint: "Think about whether a rusty nail is still made of the same strong, shiny material it started as."
      },
      {
        id: 3,
        question_text: "When baking soda is added to vinegar, the formation of ____ could suggest that a chemical ____ has taken place.",
        type: "MULTI_SELECT",
        options: ["bubbles", "change", "heat", "reaction", "water", "process", "smoke", "burn"],
        correct_answer: "bubbles,change",
        explanation_correct: "Bubbling is a sign that a gas is being produced. One of the new substances made during this chemical change is a gas.",
        explanation_wrong: "While heat can be involved, the most obvious sign when mixing baking soda and vinegar is the fizzing bubbles.",
        hint: "Think about what you see when you mix baking soda and vinegar. What is being created?"
      },
      {
        id: 4,
        question_text: "Combustion is a ____ change during which temperature changes and ____ is given off.",
        type: "MULTI_SELECT",
        options: ["chemical", "light", "physical", "water", "thermal", "air", "natural", "smoke"],
        correct_answer: "chemical,light",
        explanation_correct: "Combustion (burning) is a chemical change that releases energy. You can see this energy as light and feel it as heat.",
        explanation_wrong: "Burning something creates new substances like ash, so it must be a chemical change. It also gives off bright light!",
        hint: "Think about a campfire. It gets hot and you can see it glowing in the dark!"
      },
      {
        id: 5,
        question_text: "A ____ property is the ability of a substance to undergo a chemical change.",
        options: ["chemical", "physical", "solid", "liquid"],
        correct_answer: "chemical",
        explanation_correct: "A chemical property describes how a substance can change into a completely different substance, like the ability to rust or burn.",
        explanation_wrong: "Physical properties describe how something looks or feels. Chemical properties describe how it reacts.",
        hint: "This property is all about the 'potential' for a substance to have a reaction and change."
      },
      {
        id: 6,
        question_text: "Substances that can ____ are said to be combustible. Wood, paper and fuels are combustible. ____ are not combustible.",
        type: "MULTI_SELECT",
        options: ["burn", "Metals", "freeze", "Liquids", "melt", "Plastics", "boil", "Solids"],
        correct_answer: "burn,Metals",
        explanation_correct: "Combustible means a substance can burn. Wood and paper are combustible, but metals like iron and gold are not.",
        explanation_wrong: "Metals are used for cooking pots because they don't burn when you put them on the stove!",
        hint: "Think about why we can use a wooden log to start a fire, but we can't do the same with a metal spoon."
      },
      {
        id: 7,
        question_text: "____, water vapor and carbon dioxide produced by the burning of wood are ____ combustible.",
        type: "MULTI_SELECT",
        options: ["Ash", "not", "Smoke", "very", "Heat", "always", "Fire", "highly"],
        correct_answer: "Ash,not",
        explanation_correct: "The products of burning, like ash and carbon dioxide, have different properties and cannot be burned again.",
        explanation_wrong: "Once wood turns into ash, the 'burning' part is over. Ash won't catch fire again!",
        hint: "Can you set fire to the gray powder left over after a campfire has gone out?"
      },
      {
        id: 8,
        question_text: "Chemical changes happen ____ at higher temperature.",
        options: ["faster", "slower", "never", "equally"],
        correct_answer: "faster",
        explanation_correct: "Temperature affects the speed of a chemical change. Many changes, like rusting and cooking, happen faster when it is hot.",
        explanation_wrong: "Heat gives particles more energy to react, so higher temperatures always speed up chemical changes.",
        hint: "Think about why we keep milk in a cold fridge instead of on a warm counter."
      }
    ]
  },
  {
    id: '4.1',
    title: '4.1 Static and Current Electricity',
    description: 'Learn about charges, currents, and how electricity moves!',
    video_url: 'https://www.youtube.com/embed/Oh1DqHfc4BU?autoplay=1',
    icon: 'Zap',
    color: 'bg-yellow-400',
    questions: [
      {
        id: 1,
        question_text: "Moving negative electric charges form an electric ____ which allows a bulb to light.",
        options: ["current", "charge", "insulator", "plastic"],
        correct_answer: "current",
        explanation_correct: "Electric charges can move and flow through materials. When charges move continuously, it forms an electric current. Current electricity is the energy of moving negative electric charges.",
        explanation_wrong: "Electric current is formed when electric charges move continuously. The other options describe materials or properties, not the movement itself.",
        hint: "Think about the 'river' of energy that flows through a wire to make a lamp glow."
      },
      {
        id: 2,
        question_text: "The inside of an electrical wire is made of ____ which is a conductor. The outside is made of ____ which is an insulator to protect us.",
        type: "MULTI_SELECT",
        options: ["copper", "plastic", "rubber", "wood", "metal"],
        correct_answer: "copper,plastic",
        explanation_correct: "Conductors allow electric charges to move through them easily. Copper is a conductor. Plastic is an insulator that does not allow charges to move easily and protects us.",
        explanation_wrong: "Copper must be inside because it allows electricity to flow. Plastic must be outside because it is an insulator that protects people.",
        hint: "Think about which material is a metal that lets electricity pass through, and which is a soft material that keeps us safe."
      },
      {
        id: 3,
        question_text: "A lamp or a light ____ converts electrical energy into ____ energy.",
        type: "MULTI_SELECT",
        options: ["bulb", "light", "speaker", "sound", "battery", "chemical", "wire", "thermal"],
        correct_answer: "bulb,light",
        explanation_correct: "Some devices convert electrical energy into other forms of energy. A light bulb converts electrical energy into light energy.",
        explanation_wrong: "A light bulb changes electrical energy into light energy. The other choices describe different devices or energy conversions.",
        hint: "Think about the name for the part of a lamp that glows, and the type of energy it produces."
      },
      {
        id: 4,
        question_text: "A telephone ____ or a buzzer converts the electrical energy into ____ energy.",
        type: "MULTI_SELECT",
        options: ["speaker", "sound", "bulb", "light", "copper", "plastic", "battery", "thermal"],
        correct_answer: "speaker,sound",
        explanation_correct: "A buzzer or speaker converts electrical energy into sound energy.",
        explanation_wrong: "Speakers and buzzers make sound by converting electrical energy into sound energy.",
        hint: "Think about the part of a phone that lets you hear a person's voice, and the energy it uses to do that."
      },
      {
        id: 5,
        question_text: "A toaster converts ____ energy into ____ energy (heat).",
        type: "MULTI_SELECT",
        options: ["electric", "thermal", "light", "sound", "chemical"],
        correct_answer: "electric,thermal",
        explanation_correct: "Special wires in a toaster convert electrical energy into thermal energy (heat).",
        explanation_wrong: "A toaster uses electrical energy and changes it into thermal energy (heat).",
        hint: "What kind of energy do we get from a wall outlet, and what do we call the heat that toasts the bread?"
      },
      {
        id: 6,
        question_text: "An object has ____ if it can cause a ____.",
        type: "MULTI_SELECT",
        options: ["energy", "change", "charge", "wire", "sound", "light", "plastic", "current"],
        correct_answer: "energy,change",
        explanation_correct: "Energy is the ability to cause a change.",
        explanation_wrong: "Energy is defined as the ability to cause a change.",
        hint: "Think about the word that describes the power to make something different or move."
      },
      {
        id: 7,
        question_text: "____ has chemical energy because it gives us energy to move.",
        options: ["Food", "Plastic", "Copper", "Glass"],
        correct_answer: "Food",
        explanation_correct: "Fuels and food contain stored chemical energy. The energy in food helps your body move.",
        explanation_wrong: "Food contains chemical energy that your body uses to move.",
        hint: "Think about what you need to provide your body so you have the strength to run and jump."
      },
      {
        id: 8,
        question_text: "____ charge is a property of matter that can be positive or ____.",
        type: "MULTI_SELECT",
        options: ["Electric", "negative", "Thermal", "light", "Chemical", "sound", "Static", "equal"],
        correct_answer: "Electric,negative",
        explanation_correct: "Electric charge is a property of matter that can be positive or negative.",
        explanation_wrong: "Electric charge has two types: positive and negative.",
        hint: "What is the property that can be plus (+) or minus (-)? Think about the two types of charges."
      },
      {
        id: 9,
        question_text: "An object is ____ when it has ____ numbers of positive and negative charges.",
        type: "MULTI_SELECT",
        options: ["neutral", "equal", "negative", "different", "positive"],
        correct_answer: "neutral,equal",
        explanation_correct: "If an object has equal numbers of positive and negative charges, it is neutral.",
        explanation_wrong: "Neutral means equal numbers of positive and negative charges.",
        hint: "If you have the same number of pluses and minuses, they balance out. What word describes something that isn't positive or negative?"
      },
      {
        id: 10,
        question_text: "A buildup of positive or negative ____ on an object is called ____ electricity.",
        type: "MULTI_SELECT",
        options: ["charges", "static", "current", "thermal", "electrons", "light", "energy", "sound"],
        correct_answer: "charges,static",
        explanation_correct: "Static electricity is a buildup of positive or negative electric charges in an object.",
        explanation_wrong: "Static electricity means electric charges build up on an object.",
        hint: "Think about the kind of electricity that makes a balloon stick to your sweater after you rub it."
      },
      {
        id: 11,
        question_text: "When a rubber balloon is rubbed with a wool cloth, ____ charges move from the wool to the ____.",
        type: "MULTI_SELECT",
        options: ["negative", "balloon", "positive", "wool", "thermal"],
        correct_answer: "negative,balloon",
        explanation_correct: "Negative charges move from the wool cloth to the balloon, giving the balloon an overall negative charge.",
        explanation_wrong: "Rubbing moves negative charges onto the balloon, which makes it negatively charged.",
        hint: "Which type of charge moves when you rub things together, and where do they go to make the balloon stick?"
      },
      {
        id: 12,
        question_text: "When an object ____ some of its ____ charges it will have a positive charge.",
        type: "MULTI_SELECT",
        options: ["loses", "negative", "gains", "positive"],
        correct_answer: "loses,negative",
        explanation_correct: "When an object loses negative charges, it has more positive charges and becomes positively charged.",
        explanation_wrong: "Losing negative charges leaves more positive charges, making the object positive.",
        hint: "If you give away some of your 'minus' charges, will you have more 'plus' or 'minus' left over?"
      },
      {
        id: 13,
        question_text: "When an object ____ some ____ charges it will have a negative charge.",
        type: "MULTI_SELECT",
        options: ["gains", "negative", "loses", "positive"],
        correct_answer: "gains,negative",
        explanation_correct: "When negative charges build up on an object, it has an overall negative charge.",
        explanation_wrong: "Gaining negative charges makes an object negatively charged.",
        hint: "To make an object have a 'minus' charge, does it need to get more 'minus' charges or lose them?"
      },
      {
        id: 14,
        question_text: "Objects that have ____ charges repel each other. (e.g. two negatively charged objects will ____ each other).",
        type: "MULTI_SELECT",
        options: ["similar", "repel", "opposite", "attract", "equal"],
        correct_answer: "similar,repel",
        explanation_correct: "Objects that have the same charge repel each other.",
        explanation_wrong: "Objects with the same type of charge push away from each other.",
        hint: "If two things have the same type of charge, do they want to pull together or push away from each other?"
      },
      {
        id: 15,
        question_text: "A charged object can ____ an uncharged object.",
        options: ["attract", "repel", "melt", "erase"],
        correct_answer: "attract",
        explanation_correct: "Uncharged objects can be attracted to charged objects because electric charges inside them move and redistribute.",
        explanation_wrong: "Charged objects can attract uncharged objects because charges inside the uncharged object shift.",
        hint: "Think about a balloon sticking to a wall. Does it pull toward the wall or push away from it?"
      },
      {
        id: 16,
        question_text: "Objects that have ____ charges ____ each other (one is positively charged and the other is negatively charged).",
        type: "MULTI_SELECT",
        options: ["opposite", "attract", "similar", "repel", "equal"],
        correct_answer: "opposite,attract",
        explanation_correct: "Objects that have opposite charges attract each other.",
        explanation_wrong: "Positive and negative charges pull toward each other.",
        hint: "If one object is positive and the other is negative, they are different. Do different charges pull together or push apart?"
      }
    ]
  }
];
