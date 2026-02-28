const generateButton = document.getElementById("generate-house");
const printButton = document.getElementById("print-design");
const messageBox = document.getElementById("generator-message");
const resultsSection = document.getElementById("sample-house-design");
const houseResults = document.getElementById("house-results");
const modal = document.getElementById("feature-modal");
const modalPanel = modal.querySelector(".feature-modal__panel");
const modalBody = document.getElementById("feature-modal-body");
const closeModalButton = document.getElementById("close-feature-modal");

const houseNames = [
  "Sunny Sprout House",
  "Eco Explorer Home",
  "Rainbow Leaf Lodge",
  "Bright Future Bungalow",
  "Planet Helper House",
  "Green Gadget Cottage"
];

const houseThemes = [
  { roof: "#ee7f59", wall: "#fff3cf", garage: "#d9f1ff", garden: "#8dd96f", outdoor: "#b7ea8a" },
  { roof: "#d96c95", wall: "#fff1f5", garage: "#dff3ff", garden: "#86db83", outdoor: "#d4ef97" },
  { roof: "#f3a43b", wall: "#fff4d7", garage: "#e2efff", garden: "#7bdc77", outdoor: "#bfe888" }
];

/*
  Teacher-editable sustainability points.
  Change the numbers here to make some features worth more or fewer points.
*/
const featurePoints = {
  "Solar panels": 10,
  "Wind Turbine": 10,
  "Insulation": 6,
  "LED lights": 4,
  "Smart thermostat": 5,
  "Battery storage": 8,
  "Rainwater tank": 8,
  "Greywater system": 10,
  "Low-flow taps": 5,
  "Water meter": 4,
  "Recycled materials": 7,
  "Sustainably sourced wood": 6,
  "Long-lasting walls": 5,
  "Bike storage": 5,
  "Electric car charger": 6,
  "Safe walking paths": 5,
  "Trees": 6,
  "Vegetable patch": 5,
  "Wildflowers": 6,
  "Compost": 6,
  "Green roof": 8,
  "Smart controls": 5,
  "Heat pump": 8,
  "Sensors": 4
};

const featureToZone = {
  "Solar panels": "roof",
  "Wind Turbine": "outdoor",
  "Green roof": "roof",
  "Insulation": "house",
  "LED lights": "house",
  "Smart thermostat": "house",
  "Battery storage": "house",
  "Smart controls": "house",
  "Heat pump": "house",
  "Sensors": "house",
  "Rainwater tank": "water",
  "Greywater system": "water",
  "Low-flow taps": "water",
  "Water meter": "water",
  "Recycled materials": "house",
  "Sustainably sourced wood": "house",
  "Long-lasting walls": "house",
  "Bike storage": "garage",
  "Electric car charger": "garage",
  "Safe walking paths": "garage",
  "Trees": "garden",
  "Vegetable patch": "garden",
  "Compost": "garden",
  "Wildflowers": "outdoor"
};

const featureVisuals = {
  "Solar panels": { iconClass: "mini-solar", shortLabel: "Solar panels" },
  "Wind Turbine": { iconClass: "mini-turbine", shortLabel: "Wind turbine" },
  "Green roof": { iconClass: "mini-leaves", shortLabel: "Green roof" },
  "Insulation": { iconClass: "mini-bricks", shortLabel: "Insulation" },
  "LED lights": { iconClass: "mini-device", shortLabel: "LED lights" },
  "Smart thermostat": { iconClass: "mini-device", shortLabel: "Thermostat" },
  "Battery storage": { iconClass: "mini-device", shortLabel: "Battery" },
  "Smart controls": { iconClass: "mini-device", shortLabel: "Smart controls" },
  "Heat pump": { iconClass: "mini-device", shortLabel: "Heat pump" },
  "Sensors": { iconClass: "mini-device", shortLabel: "Sensors" },
  "Rainwater tank": { iconClass: "mini-tank", shortLabel: "Rain tank" },
  "Greywater system": { iconClass: "mini-tank", shortLabel: "Greywater" },
  "Low-flow taps": { iconClass: "mini-tank", shortLabel: "Low-flow taps" },
  "Water meter": { iconClass: "mini-tank", shortLabel: "Water meter" },
  "Recycled materials": { iconClass: "mini-bricks", shortLabel: "Recycled materials" },
  "Sustainably sourced wood": { iconClass: "mini-bricks", shortLabel: "Wood" },
  "Long-lasting walls": { iconClass: "mini-bricks", shortLabel: "Strong walls" },
  "Bike storage": { iconClass: "mini-car", shortLabel: "Bike storage" },
  "Electric car charger": { iconClass: "mini-car", shortLabel: "EV charger" },
  "Safe walking paths": { iconClass: "mini-car", shortLabel: "Safe paths" },
  "Trees": { iconClass: "mini-leaves", shortLabel: "Trees" },
  "Vegetable patch": { iconClass: "mini-leaves", shortLabel: "Veg patch" },
  "Wildflowers": { iconClass: "mini-leaves", shortLabel: "Wildflowers" },
  "Compost": { iconClass: "mini-leaves", shortLabel: "Compost" }
};

/*
  Teacher-editable learning content for quiz writing.
*/
const featureInfo = {
  "Solar panels": {
    whatIsIt: "Solar panels are flat panels that catch sunlight and turn it into electricity for a house. They usually sit on the roof where they can get the most sun.",
    whyGood: "They help because they use a renewable energy source instead of burning fossil fuels. This can lower pollution and save energy from the grid.",
    facts: [
      "They work best in bright sunlight.",
      "They are often put on roofs.",
      "They can help lower electricity bills."
    ],
    quizIdeas: [
      "Multiple choice: What do solar panels use to make electricity? A) Wind B) Sunlight C) Coal",
      "True or false: Solar panels can help reduce pollution."
    ]
  },
  "Wind Turbine": {
    whatIsIt: "A wind turbine uses moving air (wind) to spin blades, which turn a generator to make electricity.",
    whyGood: "It produces clean energy without burning fossil fuels and does not create air pollution while running.",
    facts: [
      "Wind is a renewable energy source.",
      "Turbines can power homes and communities.",
      "They work best in windy places.",
      "They do not produce carbon dioxide when generating electricity."
    ],
    quizIdeas: [
      "True or False: Wind turbines make electricity using moving air.",
      "Which energy source is renewable: wind or coal?",
      "Why are wind turbines better for the environment than fossil fuels?"
    ]
  },
  "LED lights": {
    whatIsIt: "LED lights are energy-saving bulbs that give bright light using less electricity. They stay cool and can last for a long time.",
    whyGood: "They are good for the environment because they use less power than older bulbs. This means less energy is wasted.",
    facts: [
      "LED stands for light-emitting diode.",
      "They use less electricity than many other bulbs.",
      "They often last for many years."
    ],
    quizIdeas: [
      "Multiple choice: Which bulb usually saves the most electricity? A) LED B) Candle C) Old filament bulb",
      "True or false: LED lights usually last longer than older bulbs."
    ]
  },
  "Smart thermostat": {
    whatIsIt: "A smart thermostat is a control that helps manage heating in a house. It can learn when people are home and change the temperature at the right time.",
    whyGood: "It helps the environment by stopping rooms from being heated when they do not need to be. Using less heat can save energy.",
    facts: [
      "It controls the temperature in the home.",
      "It can help stop wasted heating.",
      "Some can be controlled with a phone or tablet."
    ],
    quizIdeas: [
      "Multiple choice: What does a thermostat control? A) The garden B) The temperature C) The roof colour",
      "True or false: A smart thermostat can help reduce wasted energy."
    ]
  },
  "Insulation": {
    whatIsIt: "Insulation is a material placed in walls, roofs, or floors to keep heat inside. It acts like a warm coat for the house.",
    whyGood: "It is good for the environment because the house needs less heating. That means less energy is used.",
    facts: [
      "It helps keep homes warm in winter.",
      "It can also help keep homes cooler in summer.",
      "It reduces wasted heat."
    ],
    quizIdeas: [
      "Multiple choice: What does insulation do? A) Lets heat escape B) Keeps heat in C) Makes rain",
      "True or false: Good insulation can help save energy."
    ]
  },
  "Battery storage": {
    whatIsIt: "Battery storage keeps extra electricity so it can be used later. A house can store power made in the daytime and use it when it is darker.",
    whyGood: "It helps the environment because clean energy is not wasted. It can also reduce the need to use extra electricity from less clean sources.",
    facts: [
      "It stores electricity for later use.",
      "It works well with solar panels.",
      "It can help when the sun is not shining."
    ],
    quizIdeas: [
      "Multiple choice: What does battery storage do? A) Stores electricity B) Grows food C) Cleans windows",
      "True or false: Battery storage can save solar energy for later."
    ]
  },
  "Rainwater tank": {
    whatIsIt: "A rainwater tank collects water from roofs when it rains. The water can then be used for jobs like watering plants.",
    whyGood: "It saves clean drinking water by using rain instead. This means less water is taken from the mains supply.",
    facts: [
      "It stores rainwater.",
      "It is useful for gardens.",
      "It can help people waste less water."
    ],
    quizIdeas: [
      "Multiple choice: Where does a rainwater tank get water from? A) The sun B) Rain C) The road",
      "True or false: Rainwater can be used to water plants."
    ]
  },
  "Greywater system": {
    whatIsIt: "A greywater system reuses some water from sinks, baths, or showers. The water is cleaned and used again for things like flushing toilets or watering plants.",
    whyGood: "It helps the environment because fresh water is not used twice for the same job. This saves water every day.",
    facts: [
      "Greywater is used water that is not from the toilet.",
      "It can be cleaned and reused.",
      "It helps reduce water waste."
    ],
    quizIdeas: [
      "Multiple choice: Which water could be reused in a greywater system? A) Shower water B) Sea water C) Smoke",
      "True or false: Greywater systems can help save fresh water."
    ]
  },
  "Low-flow taps": {
    whatIsIt: "Low-flow taps are taps designed to use less water each time they are turned on. They still work well, but they let less water run out.",
    whyGood: "They help the environment because they save water every day. Using less water also means less energy may be needed to pump and heat it.",
    facts: [
      "They reduce the amount of water that comes out.",
      "They can be used in kitchens and bathrooms.",
      "They help save water without wasting it."
    ],
    quizIdeas: [
      "Multiple choice: What do low-flow taps help save? A) Water B) Sand C) Sunlight",
      "True or false: Low-flow taps can help cut water waste."
    ]
  },
  "Water meter": {
    whatIsIt: "A water meter measures how much water a home uses. It helps people notice if they are using too much water or if there might be a leak.",
    whyGood: "It is good for the environment because it helps families find ways to save water. Measuring something often helps people waste less of it.",
    facts: [
      "It tracks water use.",
      "It can help spot leaks.",
      "It can encourage people to use less water."
    ],
    quizIdeas: [
      "Multiple choice: What does a water meter measure? A) Water use B) Sunlight C) Noise",
      "True or false: A water meter can help people find wasted water."
    ]
  },
  "Recycled materials": {
    whatIsIt: "Recycled materials are made from things that have already been used before. For example, old metal, glass, or plastic can be turned into something new.",
    whyGood: "They are good for the environment because they reduce rubbish and mean fewer new materials need to be made. This can save energy and resources.",
    facts: [
      "They come from used materials.",
      "They help cut down waste.",
      "They can save raw materials."
    ],
    quizIdeas: [
      "Multiple choice: What does recycled mean? A) Thrown away B) Used again C) Buried underground",
      "True or false: Recycled materials can help reduce waste."
    ]
  },
  "Sustainably sourced wood": {
    whatIsIt: "Sustainably sourced wood comes from forests that are carefully managed. New trees are planted and nature is looked after.",
    whyGood: "It is better for the environment because it helps protect forests and wildlife. It also means the wood can be replaced over time.",
    facts: [
      "It comes from managed forests.",
      "New trees are planted to replace old ones.",
      "It helps protect habitats."
    ],
    quizIdeas: [
      "Multiple choice: What does sustainably sourced wood mean? A) It comes from cared-for forests B) It comes from plastic C) It comes from the moon",
      "True or false: Managed forests can help protect wildlife."
    ]
  },
  "Long-lasting walls": {
    whatIsIt: "Long-lasting walls are built with strong materials that stay in good condition for a long time. They do not need to be replaced as often.",
    whyGood: "They help the environment because fewer repairs mean less waste and fewer new materials are needed. Strong buildings can last for many years.",
    facts: [
      "They are made to last a long time.",
      "They can reduce repair work.",
      "They may reduce building waste."
    ],
    quizIdeas: [
      "Multiple choice: Why are long-lasting walls helpful? A) They reduce waste B) They make more rubbish C) They use more materials every year",
      "True or false: Strong buildings may need fewer repairs."
    ]
  },
  "Electric car charger": {
    whatIsIt: "An electric car charger powers up an electric vehicle at home. It gives the car electricity instead of petrol or diesel.",
    whyGood: "It can be better for the environment because electric cars can cause less air pollution, especially if the electricity comes from clean energy.",
    facts: [
      "It charges electric vehicles.",
      "It is often placed by a driveway or garage.",
      "It works well with renewable electricity."
    ],
    quizIdeas: [
      "Multiple choice: What does an electric car charger do? A) Waters plants B) Charges a car C) Cools a fridge",
      "True or false: Electric cars can help reduce air pollution."
    ]
  },
  "Bike storage": {
    whatIsIt: "Bike storage is a safe place to keep bicycles at home. It can be a shed, a covered rack, or a space in a garage.",
    whyGood: "It is good for the environment because it makes cycling easier. More cycling can mean fewer car journeys.",
    facts: [
      "It keeps bikes safe and tidy.",
      "It encourages people to cycle more.",
      "Cycling does not create exhaust fumes."
    ],
    quizIdeas: [
      "Multiple choice: Why is bike storage helpful? A) It makes cycling easier B) It grows vegetables C) It creates electricity",
      "True or false: Cycling can reduce pollution from travel."
    ]
  },
  "Safe walking paths": {
    whatIsIt: "Safe walking paths are clear routes that help people walk safely to places they need to go. They can include smooth paths, crossings, and enough space.",
    whyGood: "They are good for the environment because they make walking easier and can reduce car trips. More walking means less pollution from transport.",
    facts: [
      "They help people move around safely.",
      "They encourage walking instead of driving.",
      "Walking does not create exhaust fumes."
    ],
    quizIdeas: [
      "Multiple choice: What can safe walking paths encourage? A) More walking B) More traffic jams C) More smoke",
      "True or false: Walking can reduce pollution from transport."
    ]
  },
  "Trees": {
    whatIsIt: "Trees are tall plants with trunks, branches, and leaves. Around homes, they can give shade and make outdoor spaces cooler.",
    whyGood: "Trees are good for the environment because they absorb carbon dioxide and support animals. They also help create habitats and cleaner air.",
    facts: [
      "Trees give shade on sunny days.",
      "They can be homes for birds and insects.",
      "They take in carbon dioxide."
    ],
    quizIdeas: [
      "Multiple choice: What is one job trees do? A) Make plastic B) Give shade C) Charge batteries",
      "True or false: Trees can help wildlife."
    ]
  },
  "Vegetable patch": {
    whatIsIt: "A vegetable patch is a small area where food is grown. Families can grow carrots, lettuce, beans, and other healthy plants.",
    whyGood: "It helps the environment because some food can be grown close to home. That can mean less packaging and fewer food miles.",
    facts: [
      "It is used to grow food.",
      "It can help people learn where food comes from.",
      "Home-grown food may need less packaging."
    ],
    quizIdeas: [
      "Multiple choice: What grows in a vegetable patch? A) Cars B) Vegetables C) Bricks",
      "True or false: Growing food at home can reduce packaging."
    ]
  },
  "Wildflowers": {
    whatIsIt: "Wildflowers are flowers that grow naturally and help many insects. Bees and butterflies often visit them to find food.",
    whyGood: "They are good for the environment because they support biodiversity. More insects can help plants grow and keep ecosystems healthy.",
    facts: [
      "Wildflowers attract pollinators.",
      "They add colour and life to gardens.",
      "They help biodiversity."
    ],
    quizIdeas: [
      "Multiple choice: Which animals often visit wildflowers? A) Bees B) Sharks C) Penguins",
      "True or false: Wildflowers can help biodiversity."
    ]
  },
  "Compost": {
    whatIsIt: "Compost is made from food scraps and garden waste that break down over time. It turns into rich soil that helps plants grow.",
    whyGood: "It is good for the environment because it reduces rubbish and makes natural plant food. This means less waste goes in the bin.",
    facts: [
      "Compost can be made from fruit peels and leaves.",
      "It helps feed plants.",
      "It reduces waste."
    ],
    quizIdeas: [
      "Multiple choice: What can compost help make? A) Rich soil B) Plastic C) Petrol",
      "True or false: Composting can reduce rubbish."
    ]
  },
  "Green roof": {
    whatIsIt: "A green roof is a roof covered with plants and soil instead of only hard materials. It can grow small plants, grasses, or flowers.",
    whyGood: "It is good for the environment because it can help wildlife, soak up rainwater, and keep buildings cooler. Plants on roofs can also make towns greener.",
    facts: [
      "It grows plants on top of a building.",
      "It can help bees and insects.",
      "It can help absorb rainwater."
    ],
    quizIdeas: [
      "Multiple choice: What is found on a green roof? A) Plants B) Cars C) Snow only",
      "True or false: A green roof can help wildlife."
    ]
  },
  "Smart controls": {
    whatIsIt: "Smart controls are digital systems that help run things like lights or heating. They can switch things on and off at the best times.",
    whyGood: "They help the environment by reducing wasted energy. A smart system can stop devices running when nobody needs them.",
    facts: [
      "They help manage the home.",
      "They can save energy.",
      "They often use sensors or timers."
    ],
    quizIdeas: [
      "Multiple choice: What can smart controls help do? A) Waste more power B) Save energy C) Grow trees by magic",
      "True or false: Smart controls can turn things off when they are not needed."
    ]
  },
  "Sensors": {
    whatIsIt: "Sensors are small tools that notice changes such as movement, light, or temperature. They can tell a smart home what is happening.",
    whyGood: "They are good for the environment because they help systems work only when needed. This can reduce wasted electricity and heating.",
    facts: [
      "Sensors can detect movement or temperature.",
      "They can work with lights and heating.",
      "They help smart homes respond quickly."
    ],
    quizIdeas: [
      "Multiple choice: What can a sensor do? A) Detect movement B) Plant seeds C) Wash dishes",
      "True or false: Sensors can help save energy."
    ]
  },
  "Heat pump": {
    whatIsIt: "A heat pump is a machine that moves heat from outside into a building. It can warm a home in winter and sometimes help cool it in summer.",
    whyGood: "It is good for the environment because it can heat a home using less energy than some older systems. It works well with clean electricity.",
    facts: [
      "It moves heat instead of making it by burning fuel.",
      "It can be more efficient than some older heaters.",
      "It works well with renewable electricity."
    ],
    quizIdeas: [
      "Multiple choice: What does a heat pump move? A) Heat B) Trees C) Bricks",
      "True or false: A heat pump can be an energy-saving way to heat a house."
    ]
  }
};

let lastFocusedElement = null;

function getSelectedFeatures() {
  return Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map((checkbox) => ({
    category: checkbox.dataset.category,
    feature: checkbox.dataset.feature
  }));
}

function groupFeaturesByCategory(features) {
  return features.reduce((groups, feature) => {
    if (!groups[feature.category]) {
      groups[feature.category] = [];
    }
    groups[feature.category].push(feature.feature);
    return groups;
  }, {});
}

function generateHouseName(features) {
  const score = features.reduce((total, feature) => total + feature.feature.length, 0);
  return houseNames[score % houseNames.length];
}

function chooseTheme() {
  return houseThemes[Math.floor(Math.random() * houseThemes.length)];
}

function calculateSustainabilityScore(features) {
  const total = features.reduce((score, feature) => score + (featurePoints[feature.feature] || 0), 0);
  return Math.min(total, 100);
}

function createFeatureChip(feature) {
  const visual = featureVisuals[feature.feature] || { iconClass: "mini-device", shortLabel: feature.feature };
  return `
    <button class="feature-item feature-item--button" type="button" data-feature-info="${feature.feature}" aria-label="Learn more about ${feature.feature}">
      <span class="mini-icon ${visual.iconClass}" aria-hidden="true"></span>
      <span class="feature-label">${visual.shortLabel}</span>
    </button>
  `;
}

function createAnchorMarkup(zoneTitle, features) {
  return `
    <div class="zone-chip-lane">
      <h4 class="zone-heading">${zoneTitle}</h4>
      <div class="zone-chips">${features.map((feature) => createFeatureChip(feature)).join("")}</div>
    </div>
  `;
}

function groupFeaturesByZone(features) {
  return features.reduce((groups, feature) => {
    const zone = featureToZone[feature.feature] || "house";
    if (!groups[zone]) {
      groups[zone] = [];
    }
    groups[zone].push(feature);
    return groups;
  }, {});
}

function createDiagramMarkup(features, theme) {
  const zoneGroups = groupFeaturesByZone(features);
  const styleVars = [
    `--roof-accent:${theme.roof}`,
    `--wall-accent:${theme.wall}`,
    `--garage-accent:${theme.garage}`,
    `--garden-accent:${theme.garden}`,
    `--outdoor-accent:${theme.outdoor}`
  ].join(";");

  return `
    <div class="house-diagram" style="${styleVars}" role="img" aria-label="A sample sustainable house design showing the selected features.">
      <div class="house-plot">
        <section class="zone zone-roof">${createAnchorMarkup("Roof Features", zoneGroups.roof || [])}</section>
        <section class="zone zone-water">${createAnchorMarkup("Water Features", zoneGroups.water || [])}</section>
        <section class="zone zone-house">
          <div class="house-zone-layout">
            ${createAnchorMarkup("House Features", zoneGroups.house || [])}
            <div class="house-decor" aria-hidden="true">
              <div class="house-window"></div>
              <div class="house-window"></div>
              <div class="house-door"></div>
            </div>
          </div>
        </section>
        <section class="zone zone-garage">${createAnchorMarkup("Garage / Transport", zoneGroups.garage || [])}</section>
        <section class="zone zone-garden">${createAnchorMarkup("Garden Features", zoneGroups.garden || [])}</section>
        <section class="zone zone-outdoor">${createAnchorMarkup("Outdoor Features", zoneGroups.outdoor || [])}</section>
      </div>
    </div>
  `;
}

function createSummaryMarkup(groupedFeatures) {
  return Object.entries(groupedFeatures)
    .map(([category, items]) => {
      if (!items.length) {
        return "";
      }
      return `
        <section class="summary-panel">
          <h3>${category}</h3>
          <ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>
        </section>
      `;
    })
    .join("");
}

function createReasonParagraph(groupedFeatures) {
  const categoryLabels = Object.keys(groupedFeatures).map((category) => category.toLowerCase());
  const categoryText = categoryLabels.length > 1
    ? `${categoryLabels.slice(0, -1).join(", ")} and ${categoryLabels[categoryLabels.length - 1]}`
    : categoryLabels[0];

  return `This house is sustainable because it includes helpful ideas for ${categoryText}. These choices can save energy and water, support wildlife, and make travel and building choices better for the planet.`;
}

function createReflectionMarkup() {
  return `
    <section class="reflection-section">
      <h3>Reflection Questions</h3>
      <div class="reflection-field">
        <label for="reflection-why">1. Why did you choose these features?</label>
        <textarea id="reflection-why" rows="4"></textarea>
      </div>
      <div class="reflection-field">
        <label for="reflection-best">2. Which feature do you think makes the biggest difference, and why?</label>
        <textarea id="reflection-best" rows="4"></textarea>
      </div>
      <div class="reflection-field">
        <label for="reflection-improve">3. What would you improve if you had more time or money?</label>
        <textarea id="reflection-improve" rows="4"></textarea>
      </div>
    </section>
  `;
}

function buildFeatureModal(featureName) {
  const info = featureInfo[featureName];
  if (!info) {
    return `
      <h2 id="feature-modal-title">${featureName}</h2>
      <p>No extra notes have been added for this feature yet.</p>
    `;
  }

  return `
    <h2 id="feature-modal-title">${featureName}</h2>
    <section class="feature-info-block">
      <h3>What is this?</h3>
      <p>${info.whatIsIt}</p>
    </section>
    <section class="feature-info-block">
      <h3>Why is it good for the environment?</h3>
      <p>${info.whyGood}</p>
    </section>
    <section class="feature-info-block">
      <h3>Key facts</h3>
      <ul>${info.facts.map((fact) => `<li>${fact}</li>`).join("")}</ul>
    </section>
    <section class="feature-info-block">
      <h3>Quiz question ideas</h3>
      <ul>${info.quizIdeas.map((idea) => `<li>${idea}</li>`).join("")}</ul>
    </section>
  `;
}

function openFeatureModal(featureName, triggerElement) {
  lastFocusedElement = triggerElement;
  modalBody.innerHTML = buildFeatureModal(featureName);
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modalPanel.focus();
}

function closeFeatureModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  modalBody.innerHTML = "";
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function addLearnButtons() {
  const labels = Array.from(document.querySelectorAll(".checklist label"));
  labels.forEach((label) => {
    const checkbox = label.querySelector("input[type='checkbox']");
    const featureName = checkbox?.dataset.feature;
    if (!featureName || !featureInfo[featureName]) {
      return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "checklist-row";
    label.parentNode.insertBefore(wrapper, label);
    wrapper.appendChild(label);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "learn-button";
    button.dataset.featureInfo = featureName;
    button.setAttribute("aria-label", `Learn more about ${featureName}`);
    button.textContent = "Learn";
    wrapper.appendChild(button);
  });
}

function renderHouseDesign(features) {
  const groupedFeatures = groupFeaturesByCategory(features);
  const houseName = generateHouseName(features);
  const score = calculateSustainabilityScore(features);
  const theme = chooseTheme();
  const reason = createReasonParagraph(groupedFeatures);

  houseResults.innerHTML = `
    <div class="house-output">
      <h3 class="house-name">${houseName}</h3>
      ${createDiagramMarkup(features, theme)}
      <section class="score-panel">
        <p class="score-line">Sustainability score: ${score}/100</p>
        <p>Your score is higher when you include clean energy, water-saving, biodiversity, and low-carbon transport.</p>
      </section>
      <div class="summary-grid">
        ${createSummaryMarkup(groupedFeatures)}
        <section class="reason-panel">
          <h3>Why this house is sustainable</h3>
          <p>${reason}</p>
        </section>
      </div>
      ${createReflectionMarkup()}
    </div>
  `;

  resultsSection.hidden = false;
  messageBox.textContent = "Your sample house is ready below.";
  printButton.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

generateButton.addEventListener("click", () => {
  const selectedFeatures = getSelectedFeatures();
  if (selectedFeatures.length < 3) {
    resultsSection.hidden = true;
    houseResults.innerHTML = "";
    printButton.hidden = true;
    messageBox.textContent = "Choose at least 3 features to build your sample house.";
    generateButton.focus();
    return;
  }
  renderHouseDesign(selectedFeatures);
});

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-feature-info]");
  if (trigger) {
    openFeatureModal(trigger.dataset.featureInfo, trigger);
    return;
  }

  if (event.target.matches("[data-close-modal='true']")) {
    closeFeatureModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeFeatureModal();
  }
});

closeModalButton.addEventListener("click", closeFeatureModal);

printButton.hidden = true;
printButton.addEventListener("click", () => {
  if (!resultsSection.hidden) {
    window.print();
  }
});

addLearnButtons();
