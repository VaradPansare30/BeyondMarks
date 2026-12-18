
const questions = [
    {
        question: "Why do plants need sunlight?",
        subject: "Science",
        topic: "Photosynthesis",
        difficulty: "Easy",
        options: [
            "To absorb water",
            "To prepare their food",
            "To absorb oxygen",
            "To increase soil nutrients"
        ],
        correctAnswer: "To prepare their food",
        referenceExplanation: "Plants use sunlight, water and carbon dioxide to prepare food through photosynthesis.",
        keyConcepts: ["Sunlight", "Photosynthesis", "Food production in plants"],
        misconceptions: ["Plants get their food directly from soil"]
    },
    {
        question: "Why does an object fall towards the ground when dropped?",
        subject: "Science",
        topic: "Force and Gravity",
        difficulty: "Easy",
        options: [
            "Because of magnetic force",
            "Because of gravity",
            "Because of air pressure",
            "Because of friction"
        ],
        correctAnswer: "Because of gravity",
        referenceExplanation: "Earth's gravitational force attracts objects towards its centre.",
        keyConcepts: ["Gravity", "Gravitational force", "Earth's attraction"],
        misconceptions: ["Heavy objects always fall faster than light objects"]
    },
    {
        question: "What happens to water when it is heated to its boiling point?",
        subject: "Science",
        topic: "States of Matter",
        difficulty: "Easy",
        options: [
            "It freezes",
            "It changes into water vapour",
            "It becomes ice",
            "It disappears completely"
        ],
        correctAnswer: "It changes into water vapour",
        referenceExplanation: "When water reaches its boiling point, it changes from liquid into gas through boiling.",
        keyConcepts: ["Boiling", "Liquid state", "Gaseous state"],
        misconceptions: ["Water disappears when it boils"]
    },
    {
        question: "Why do we see lightning before hearing thunder?",
        subject: "Science",
        topic: "Light and Sound",
        difficulty: "Easy",
        options: [
            "Light travels faster than sound",
            "Sound travels faster than light",
            "Thunder happens later",
            "Lightning produces no sound"
        ],
        correctAnswer: "Light travels faster than sound",
        referenceExplanation: "Light travels much faster than sound, so lightning reaches our eyes before thunder reaches our ears.",
        keyConcepts: ["Speed of light", "Speed of sound", "Wave propagation"],
        misconceptions: ["Lightning and thunder occur at different times"]
    },
    {
        question: "Why does ice float on water?",
        subject: "Science",
        topic: "Density",
        difficulty: "Easy",
        options: [
            "Ice is heavier than water",
            "Ice has lower density than liquid water",
            "Ice contains air only",
            "Water pushes ice upwards because it is hot"
        ],
        correctAnswer: "Ice has lower density than liquid water",
        referenceExplanation: "Ice has a lower density than liquid water because of its open molecular structure, so it floats.",
        keyConcepts: ["Density", "Floating", "Expansion of water on freezing"],
        misconceptions: ["All solid substances are denser than their liquids"]
    },
    {
        question: "Why should we wash our hands before eating?",
        subject: "Science",
        topic: "Microorganisms and Health",
        difficulty: "Easy",
        options: [
            "To make our hands smell good",
            "To remove harmful microorganisms",
            "To improve digestion directly",
            "To increase body temperature"
        ],
        correctAnswer: "To remove harmful microorganisms",
        referenceExplanation: "Washing hands removes dirt and many harmful microorganisms that can enter our body through food.",
        keyConcepts: ["Microorganisms", "Hygiene", "Disease prevention"],
        misconceptions: ["Only visibly dirty hands contain microorganisms"]
    },
    {
        question: "Which gas do humans breathe in to help release energy from food?",
        subject: "Science",
        topic: "Respiration",
        difficulty: "Easy",
        options: [
            "Carbon dioxide",
            "Nitrogen",
            "Oxygen",
            "Hydrogen"
        ],
        correctAnswer: "Oxygen",
        referenceExplanation: "Oxygen is used during cellular respiration to release energy from food.",
        keyConcepts: ["Oxygen", "Cellular respiration", "Energy production"],
        misconceptions: ["Humans breathe in oxygen only to fill their lungs"]
    },
    {
        question: "Why does an electric bulb glow when connected to a battery in a complete circuit?",
        subject: "Science",
        topic: "Electricity",
        difficulty: "Easy",
        options: [
            "Because air enters the bulb",
            "Because electric current flows through it",
            "Because the battery produces light directly",
            "Because the wire becomes magnetic"
        ],
        correctAnswer: "Because electric current flows through it",
        referenceExplanation: "A complete circuit allows electric current to flow through the bulb, causing its filament or light-emitting component to produce light.",
        keyConcepts: ["Electric current", "Complete circuit", "Electrical energy"],
        misconceptions: ["Electricity flows through an incomplete circuit"]
    },
    {
        question: "What is the main function of red blood cells?",
        subject: "Science",
        topic: "Human Body",
        difficulty: "Easy",
        options: [
            "Fight infections",
            "Carry oxygen",
            "Digest food",
            "Produce hormones"
        ],
        correctAnswer: "Carry oxygen",
        referenceExplanation: "Red blood cells contain haemoglobin, which helps transport oxygen throughout the body.",
        keyConcepts: ["Red blood cells", "Haemoglobin", "Oxygen transport"],
        misconceptions: ["Red blood cells are mainly responsible for fighting infections"]
    },
    {
        question: "Why does a metal spoon become hot when left in hot tea?",
        subject: "Science",
        topic: "Heat Transfer",
        difficulty: "Easy",
        options: [
            "Because of radiation only",
            "Because of conduction",
            "Because of evaporation",
            "Because of reflection"
        ],
        correctAnswer: "Because of conduction",
        referenceExplanation: "Heat travels through the metal spoon from its hotter end to its cooler end by conduction.",
        keyConcepts: ["Heat transfer", "Conduction", "Thermal energy"],
        misconceptions: ["Heat moves through metal only by radiation"]
    },
    {
        question: "Why do we see our image in a plane mirror?",
        subject: "Science",
        topic: "Light and Reflection",
        difficulty: "Easy",
        options: [
            "Because light is absorbed",
            "Because light is reflected",
            "Because the mirror produces light",
            "Because sound waves hit the mirror"
        ],
        correctAnswer: "Because light is reflected",
        referenceExplanation: "A plane mirror reflects light rays from an object into our eyes, allowing us to see its image.",
        keyConcepts: ["Reflection", "Light rays", "Plane mirror"],
        misconceptions: ["Mirrors create their own images without light"]
    },
    {
        question: "Why do plants have roots?",
        subject: "Science",
        topic: "Plant Structure",
        difficulty: "Easy",
        options: [
            "Only to produce flowers",
            "To absorb water and minerals and anchor the plant",
            "To prepare food using sunlight",
            "To release oxygen only"
        ],
        correctAnswer: "To absorb water and minerals and anchor the plant",
        referenceExplanation: "Roots absorb water and minerals from the soil and help hold the plant firmly in place.",
        keyConcepts: ["Root system", "Water absorption", "Mineral absorption", "Plant support"],
        misconceptions: ["Roots are responsible for photosynthesis"]
    },
    {
        question: "Why does a moving bicycle eventually stop when we stop pedalling?",
        subject: "Science",
        topic: "Force and Motion",
        difficulty: "Easy",
        options: [
            "Because gravity disappears",
            "Because friction and air resistance oppose its motion",
            "Because the bicycle loses its mass",
            "Because the road pulls it backwards"
        ],
        correctAnswer: "Because friction and air resistance oppose its motion",
        referenceExplanation: "Friction between moving parts and the road, along with air resistance, opposes motion and gradually slows the bicycle.",
        keyConcepts: ["Friction", "Air resistance", "Motion", "Opposing forces"],
        misconceptions: ["A moving object needs a continuous forward force to keep moving"]
    },
    {
        question: "Why is the pH of pure water approximately 7 at room temperature?",
        subject: "Science",
        topic: "Acids and Bases",
        difficulty: "Medium",
        options: [
            "Because it is acidic",
            "Because it is basic",
            "Because it is neutral",
            "Because it contains no molecules"
        ],
        correctAnswer: "Because it is neutral",
        referenceExplanation: "Pure water at room temperature is neutral because its hydrogen ion and hydroxide ion concentrations are equal.",
        keyConcepts: ["pH scale", "Neutral substances", "Acids and bases"],
        misconceptions: ["All liquids with a pH of 7 are acids"]
    },
    {
        question: "Why are convex mirrors commonly used as rear-view mirrors in vehicles?",
        subject: "Science",
        topic: "Light and Reflection",
        difficulty: "Medium",
        options: [
            "They produce enlarged images",
            "They provide a wider field of view",
            "They produce only inverted images",
            "They absorb reflected light"
        ],
        correctAnswer: "They provide a wider field of view",
        referenceExplanation: "Convex mirrors form virtual, erect and diminished images, allowing drivers to see a wider area behind their vehicles.",
        keyConcepts: ["Convex mirrors", "Field of view", "Virtual images"],
        misconceptions: ["Convex mirrors produce enlarged images"]
    },
    {
        question: "Why does a fuse wire melt when excessive electric current flows through it?",
        subject: "Science",
        topic: "Electricity and Safety",
        difficulty: "Medium",
        options: [
            "Because current cools the wire",
            "Because excessive current produces heat",
            "Because the wire absorbs water",
            "Because voltage becomes zero"
        ],
        correctAnswer: "Because excessive current produces heat",
        referenceExplanation: "Excessive current produces heat in the fuse wire. When the temperature becomes high enough, the wire melts and breaks the circuit.",
        keyConcepts: ["Electric current", "Heating effect of current", "Electrical safety", "Fuse"],
        misconceptions: ["A fuse works by reducing the voltage of the circuit"]
    },
    {
        question: "Why do we use copper wires in electrical wiring?",
        subject: "Science",
        topic: "Metals and Electricity",
        difficulty: "Medium",
        options: [
            "Copper is a poor conductor",
            "Copper is a good conductor of electricity",
            "Copper does not allow current to flow",
            "Copper produces electricity by itself"
        ],
        correctAnswer: "Copper is a good conductor of electricity",
        referenceExplanation: "Copper has low electrical resistance and allows electric current to flow efficiently.",
        keyConcepts: ["Electrical conductivity", "Resistance", "Metals"],
        misconceptions: ["All metals conduct electricity equally well"]
    },
    {
        question: "What happens during photosynthesis?",
        subject: "Science",
        topic: "Life Processes",
        difficulty: "Medium",
        options: [
            "Plants break down food to release energy",
            "Plants use light energy to make food from carbon dioxide and water",
            "Plants absorb food directly from sunlight",
            "Plants convert oxygen into soil minerals"
        ],
        correctAnswer: "Plants use light energy to make food from carbon dioxide and water",
        referenceExplanation: "During photosynthesis, green plants use light energy and chlorophyll to convert carbon dioxide and water into glucose, releasing oxygen.",
        keyConcepts: ["Photosynthesis", "Chlorophyll", "Glucose", "Carbon dioxide", "Oxygen"],
        misconceptions: ["Plants obtain their food directly from sunlight"]
    },
    {
        question: "Why does a sharp knife cut vegetables more easily than a blunt knife?",
        subject: "Science",
        topic: "Pressure",
        difficulty: "Medium",
        options: [
            "A sharp knife has a larger contact area",
            "A sharp knife produces more pressure because its contact area is smaller",
            "A sharp knife has no friction",
            "A blunt knife is always heavier"
        ],
        correctAnswer: "A sharp knife produces more pressure because its contact area is smaller",
        referenceExplanation: "Pressure equals force divided by area. A sharp knife has a smaller contact area, so it produces greater pressure for the same applied force.",
        keyConcepts: ["Pressure", "Force", "Area", "Pressure formula"],
        misconceptions: ["A sharp knife cuts better only because it is heavier"]
    },
    {
        question: "Why does the sky appear blue during the day?",
        subject: "Science",
        topic: "Light and Scattering",
        difficulty: "Medium",
        options: [
            "Because the ocean reflects blue light everywhere",
            "Because air molecules scatter shorter wavelengths of sunlight more strongly",
            "Because the Sun produces only blue light",
            "Because clouds absorb all other colours"
        ],
        correctAnswer: "Because air molecules scatter shorter wavelengths of sunlight more strongly",
        referenceExplanation: "Air molecules scatter shorter wavelengths of visible sunlight, such as blue light, more strongly than longer wavelengths. This scattering makes the sky appear blue.",
        keyConcepts: ["Scattering of light", "Wavelength", "Sunlight", "Atmosphere"],
        misconceptions: ["The sky appears blue because it reflects the colour of the ocean"]
    },
    {
        question: "Why does an iron object rust when exposed to moist air?",
        subject: "Science",
        topic: "Chemical Reactions",
        difficulty: "Medium",
        options: [
            "Because iron melts in air",
            "Because iron reacts with oxygen and moisture",
            "Because nitrogen changes into iron",
            "Because water turns iron into copper"
        ],
        correctAnswer: "Because iron reacts with oxygen and moisture",
        referenceExplanation: "Rusting is a chemical process in which iron reacts with oxygen in the presence of moisture to form hydrated iron oxide.",
        keyConcepts: ["Oxidation", "Oxygen", "Moisture", "Rusting"],
        misconceptions: ["Iron rusts only because it comes in contact with water"]
    }
];

module.exports = questions;
