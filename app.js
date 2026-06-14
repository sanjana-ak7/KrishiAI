// ══════════════════════════════════════
// KNOWLEDGE BASE
// ══════════════════════════════════════
const KB={
  soil:{
    ph:{
      sa:[0,5.5,"Strongly Acidic","Apply agricultural lime at 2-4 tonnes/ha. Avoid Ammonium Sulphate fertiliser."],
      ma:[5.5,6.5,"Moderately Acidic","Apply lime at 1-2 tonnes/ha if pH is below 6.0. Most crops tolerate this range."],
      ok:[6.5,7.5,"Ideal","No pH correction needed. This is the best range for most Indian crops."],
      al:[7.5,8.5,"Moderately Alkaline","Apply gypsum at 2-3 tonnes/ha. Use urea or ammonium sulphate as nitrogen source."],
      va:[8.5,14,"Strongly Alkaline","Apply gypsum at 4-5 tonnes/ha plus sulphur at 200 kg/ha. Consult KVK for sodic land treatment."]
    },
    n:{low:[0,150,"Low","Apply 120 kg N/ha in 3 splits."],med:[150,280,"Medium","Apply 90 kg N/ha in 2 splits."],hi:[280,999,"High","Reduce N to 60 kg/ha. Watch for lodging."]},
    p:{low:[0,15,"Low","Apply 60 kg P2O5/ha as DAP or SSP."],med:[15,30,"Medium","Apply 40 kg P2O5/ha."],hi:[30,999,"High","No extra phosphorus needed this season."]},
    k:{low:[0,150,"Low","Apply 60 kg K2O/ha as MOP."],med:[150,300,"Medium","Apply 40 kg K2O/ha."],hi:[300,999,"High","No extra potassium needed."]},
    crops:{
      Karnataka:["Finger Millet","Groundnut","Tomato","Sorghum","Sunflower","Cotton"],
      Maharashtra:["Soybean","Cotton","Jowar","Tur Dal","Onion","Sugarcane"],
      Punjab:["Wheat","Rice","Maize","Potato","Sugarcane","Sunflower"],
      "Uttar Pradesh":["Wheat","Potato","Sugarcane","Mustard","Rice","Lentil"],
      "Tamil Nadu":["Rice","Banana","Groundnut","Sugarcane","Tapioca","Turmeric"],
      "Andhra Pradesh":["Rice","Cotton","Chilli","Groundnut","Maize","Tobacco"],
      "Madhya Pradesh":["Soybean","Wheat","Gram","Maize","Linseed","Sesame"],
      Rajasthan:["Mustard","Wheat","Bajra","Guar","Moong","Clusterbean"],
      Gujarat:["Groundnut","Cotton","Castor","Wheat","Bajra","Sesame"],
      "West Bengal":["Rice","Jute","Potato","Mustard","Wheat","Vegetables"],
      Bihar:["Wheat","Rice","Maize","Lentil","Mustard","Potato"],
      Haryana:["Wheat","Rice","Sugarcane","Cotton","Mustard","Barley"]
    }
  },
  diseases:{
    Tomato:{
      Leaves:[
        {name:"Early Blight (Alternaria solani)",kw:["yellow","brown","spot","circle","dark","border","ring","lower"],conf:"High",
          imm:"Remove all infected lower leaves now. Do not compost them — burn or bury.",
          treat:"Spray Mancozeb 75% WP at 2g/litre or Chlorothalonil 75% WP at 2g/litre. Repeat every 7-10 days for 3 sprays.",
          prev:"Maintain 60cm plant spacing. Use drip irrigation, not overhead. Rotate with non-solanaceous crops next season."},
        {name:"Late Blight (Phytophthora infestans)",kw:["water","soak","dark","white","fuzzy","mould","mold","humid","wet","edge"],conf:"High",
          imm:"Spray Metalaxyl + Mancozeb (Ridomil Gold) at 2.5g/litre immediately. Remove heavily infected plants.",
          treat:"Apply Cymoxanil + Mancozeb at 2g/litre. Repeat every 5-7 days during humid periods.",
          prev:"Improve field drainage. Avoid evening irrigation. Plant resistant varieties."},
        {name:"Leaf Curl Virus (TLCV)",kw:["curl","mosaic","small","crinkle","twist","whitefly","yellow","vein"],conf:"Medium",
          imm:"Remove infected plants. Control whitefly with Imidacloprid 17.8 SL at 0.3ml/litre.",
          treat:"No cure for viral disease. Control the whitefly vector with Thiamethoxam 25 WG at 0.2g/litre and neem oil 0.5%.",
          prev:"Use certified virus-free seedlings. Install yellow sticky traps. Grow resistant varieties."}
      ],
      Stem:[
        {name:"Stem Canker / Damping Off",kw:["rot","collapse","base","black","soft","wilting","brown","stem"],conf:"High",
          imm:"Remove affected plants. Drench soil with Copper Oxychloride 3g/litre around remaining plants.",
          treat:"Apply Metalaxyl + Mancozeb as a soil drench at 2.5g/litre. Avoid overwatering.",
          prev:"Use well-drained soil. Treat seeds with Thiram 3g/kg before sowing. Avoid dense planting."}
      ]
    },
    Rice:{
      Leaves:[
        {name:"Blast (Pyricularia oryzae)",kw:["lesion","spindle","grey","white","centre","diamond","brown","border","spot"],conf:"High",
          imm:"Drain the field immediately. Spray Tricyclazole 75% WP at 0.6g/litre within 24 hours.",
          treat:"Apply Isoprothiolane 40 EC at 1.5ml/litre. Repeat after 10 days if disease continues.",
          prev:"Use resistant varieties (IR 64, Pusa Basmati 1121). Apply balanced potash. Avoid excess nitrogen."},
        {name:"Brown Plant Hopper (BPH)",kw:["yellow","hop","burn","dead","whorl","centre"],conf:"Medium",
          imm:"Drain the field. Spray Buprofezin 25 SC at 1ml/litre at plant base.",
          treat:"Apply Imidacloprid 17.8 SL at 0.25ml/litre or Thiamethoxam 25 WG at 0.3g/litre.",
          prev:"Avoid excess nitrogen. Maintain wider spacing. Grow BPH-resistant varieties (MTU 7029)."}
      ]
    },
    Wheat:{
      Leaves:[
        {name:"Yellow Rust (Puccinia striiformis)",kw:["yellow","stripe","rust","powder","strip"],conf:"High",
          imm:"Spray Propiconazole 25 EC at 1ml/litre as soon as spotted.",
          treat:"Apply Tebuconazole 25.9 EC at 1ml/litre. Repeat after 15 days if needed.",
          prev:"Sow resistant varieties (HD 2967, GW 322). Timely sowing in November in North India."},
        {name:"Powdery Mildew (Erysiphe graminis)",kw:["white","powder","powdery","fluffy","coat","surface"],conf:"High",
          imm:"Spray Sulphur 80 WP at 2.5g/litre.",
          treat:"Apply Triadimefon 25 WP at 0.1% twice at 15-day intervals.",
          prev:"Avoid dense sowing. Use resistant varieties. Ensure good field ventilation."}
      ]
    },
    Maize:{
      Leaves:[
        {name:"Turcicum Leaf Blight (Exserohilum turcicum)",kw:["long","grey","tan","lesion","cigar","elliptical","blight"],conf:"High",
          imm:"Spray Mancozeb 75% WP at 2g/litre. Remove severely infected leaves.",
          treat:"Apply Propiconazole 25 EC at 0.1% at 10-14 day intervals for 2-3 sprays.",
          prev:"Use resistant hybrids. Crop rotation with non-grasses. Destroy crop debris after harvest."}
      ]
    },
    Potato:{
      Leaves:[
        {name:"Late Blight (Phytophthora infestans)",kw:["water","dark","soak","brown","white","edge","wet","humid"],conf:"High",
          imm:"Apply Metalaxyl + Mancozeb at 2.5g/litre urgently.",
          treat:"Repeat sprays every 5-7 days. Alternate with Cymoxanil + Mancozeb.",
          prev:"Plant certified disease-free seed. Earth up to protect tubers. Destroy crop debris after harvest."}
      ]
    },
    Cotton:{
      Leaves:[
        {name:"Cotton Leaf Curl Virus (CLCuV)",kw:["curl","thick","vein","yellow","leaf","distort","wrinkle"],conf:"High",
          imm:"Remove and destroy infected plants. Control whitefly with Imidacloprid at 0.3ml/litre.",
          treat:"Spray Acetamiprid 20 SP at 0.3g/litre for whitefly control. Repeat weekly.",
          prev:"Sow Bt cotton varieties with CLCuV tolerance. Use reflective silver mulches."}
      ]
    },
    Chilli:{
      Leaves:[
        {name:"Anthracnose / Dieback (Colletotrichum)",kw:["dark","spot","sunken","tip","die","black","lesion"],conf:"High",
          imm:"Spray Carbendazim 50 WP at 1g/litre immediately.",
          treat:"Apply Mancozeb 75 WP at 2g/litre alternating with Carbendazim every 10 days.",
          prev:"Use certified seed treated with Thiram 75 WP at 3g/kg."}
      ]
    },
    Groundnut:{
      Leaves:[
        {name:"Early Leaf Spot (Cercospora arachidicola)",kw:["spot","circle","brown","yellow","halo","dark","dot"],conf:"High",
          imm:"Spray Chlorothalonil 75 WP at 2g/litre.",
          treat:"Apply Propiconazole 25 EC at 0.5ml/litre. Repeat every 10-15 days.",
          prev:"Crop rotation with cereals. Remove and burn infected debris after harvest."}
      ]
    },
    Brinjal:{
      Leaves:[
        {name:"Phomopsis Blight (Phomopsis vexans)",kw:["brown","spot","pale","irregular","lesion","circular"],conf:"Medium",
          imm:"Remove infected leaves and spray Mancozeb 75% WP at 2g/litre.",
          treat:"Apply Chlorothalonil 75 WP at 2g/litre every 10 days for 3 sprays.",
          prev:"Use disease-free seed. Avoid overhead irrigation. Maintain field sanitation."}
      ]
    },
    Onion:{
      Leaves:[
        {name:"Purple Blotch (Alternaria porri)",kw:["purple","blotch","spot","lesion","water","tip","soak"],conf:"High",
          imm:"Spray Iprodione 50 WP at 1g/litre or Mancozeb 75 WP at 2g/litre.",
          treat:"Apply Propiconazole 25 EC at 1ml/litre at 10-14 day intervals.",
          prev:"Avoid overhead irrigation. Maintain proper spacing. Practice crop rotation."}
      ]
    }
  },
  pesticides:{
    banned:["monocrotophos","endosulfan","methyl parathion","triazophos","dichlorvos","phosphamidon","aldicarb","carbofuran"],
    limits:{
      chlorpyrifos:{max:3,dose:2.0,unit:"sprays/season"},
      cypermethrin:{max:3,dose:1.0,unit:"sprays/season"},
      imidacloprid:{max:2,dose:0.3,unit:"sprays/season"},
      profenofos:{max:3,dose:2.0,unit:"sprays/season"},
      acephate:{max:3,dose:1.5,unit:"sprays/season"},
      thiamethoxam:{max:2,dose:0.3,unit:"sprays/season"},
      carbendazim:{max:3,dose:1.0,unit:"sprays/season"},
      mancozeb:{max:4,dose:2.5,unit:"sprays/season"},
      metalaxyl:{max:2,dose:2.5,unit:"sprays/season"},
      propiconazole:{max:3,dose:1.0,unit:"sprays/season"},
      "lambda-cyhalothrin":{max:2,dose:0.6,unit:"sprays/season"},
      dimethoate:{max:2,dose:2.0,unit:"sprays/season"}
    },
    ipm:[
      "Neem oil (0.5%) — broad-spectrum sucking pest control",
      "Beauveria bassiana — biological agent for borers and whitefly",
      "Trichoderma viride — soil-borne fungal disease prevention",
      "Pheromone traps — moth monitoring and mass trapping",
      "Yellow sticky traps — whitefly, aphid, and thrip monitoring",
      "NSKE 5% (Neem Seed Kernel Extract) — general pest deterrent",
      "Pseudomonas fluorescens — wilt and blast biological control"
    ]
  },
  harvest:{
    rates:{
      Tomato:{base:32,tf:2.0,hf:0.7,days:3},
      Potato:{base:10,tf:0.7,hf:0.5,days:21},
      Onion:{base:16,tf:0.8,hf:1.1,days:14},
      Mango:{base:24,tf:1.7,hf:0.6,days:5},
      Banana:{base:26,tf:1.8,hf:0.5,days:4},
      "Rice (paddy)":{base:5,tf:0.2,hf:0.7,days:60},
      Wheat:{base:3,tf:0.1,hf:0.5,days:90},
      Maize:{base:7,tf:0.3,hf:0.6,days:30},
      Chilli:{base:20,tf:1.1,hf:0.8,days:7},
      Grapes:{base:22,tf:1.4,hf:0.7,days:5}
    },
    stor:{"Open ground / field":24,"Jute sacks in shed":11,"Ventilated warehouse":4,"Cold storage":-14,"Plastic crates":3},
    trns:{"Open tractor-trolley":14,"Covered truck":4,"Refrigerated van":-9,"Local auto/tempo":7}
  },
  planner:{
    "Seed / Pre-sowing":{
      tasks:["Plough field to 15-20 cm and leave to dry for 7-10 days to kill soil pests.","Apply well-decomposed FYM at 10 tonnes/ha and mix into soil.","Correct soil pH if needed — apply lime or gypsum as per your soil test result.","Procure certified disease-free seeds. Treat with Thiram 3g/kg before sowing.","Level field. Make ridges and furrows for proper drainage.","Check irrigation source and repair drip or sprinkler systems.","Apply basal fertiliser dose — DAP and MOP as per soil test recommendation."],
      mkt:"Pre-sowing period. Monitor commodity prices to pick the most profitable crop this season.",
      risk:"Waterlogging during field preparation compacts soil and delays sowing — check drainage first."
    },
    "Germination (0-2 weeks)":{
      tasks:["Give light irrigation if soil feels dry. Avoid heavy watering.","Check germination rate — re-sow gaps if less than 70% germinated.","Apply pre-emergence herbicide (Pendimethalin 30 EC at 1 kg a.i./ha) if weeds are expected.","Watch for damping-off (seedlings collapsing). Apply Copper Oxychloride 3g/litre.","Check for cutworm damage (seedlings cut at base). Apply Chlorpyrifos granules at 10 kg/ha.","Remove all dead plant material that could harbour fungal spores.","Note germination date — needed to track stages accurately."],
      mkt:"Seeds just in the ground. Focus on cost. No market action needed yet.",
      risk:"Heavy rain or waterlogging at germination causes damping-off and poor stand."
    },
    "Vegetative (3-6 weeks)":{
      tasks:["Apply first top-dress nitrogen — Urea at 50 kg/ha.","First weeding by hand or hoe. Remove all weeds competing for nutrients.","Scout for aphids, jassids, and thrips on leaf undersides. Apply neem oil 0.5% if found.","Irrigate based on crop need — Tomato and Chilli every 4-5 days.","Check for nutrient deficiency — yellow leaves mean nitrogen shortage, purple tinge means phosphorus shortage.","Install stakes or supports for climbing crops (tomato, cucumber).","Track weather forecast. Prepare protective spray if rain is expected within 3 days."],
      mkt:"Crop establishing. Begin tracking weekly mandi prices for your commodity.",
      risk:"Aphid and jassid attack during vegetative stage reduces plant vigour significantly. Scout every 3 days."
    },
    "Flowering":{
      tasks:["Apply second nitrogen split. Add boron at 1g/litre as foliar spray to improve flower set.","Scout daily for flower drop and borer damage on buds.","Avoid all pesticide sprays between 6-10 AM to protect pollinators during peak flowering.","Spray potassium sulphate at 2g/litre to improve flower quality and fruit set.","Check irrigation carefully — drought stress during flowering drops yield by 20-35%.","Install pheromone traps for fruit borer. If more than 8 moths per trap per week, spray is needed.","Keep field weed-free — competition during flowering reduces fruit set significantly."],
      mkt:"Flowering stage. 4-6 weeks to harvest. Watch mandi price trends closely now.",
      risk:"High humidity during flowering promotes fungal infection and poor fruit set."
    },
    "Fruiting / Grain filling":{
      tasks:["Apply potassium at MOP 25 kg/ha to improve fruit and grain quality.","Monitor daily for fruit borer, mite, and aphid damage. Scout early mornings.","Reduce irrigation slightly — excess water dilutes sugar in fruits.","Spray Calcium Nitrate at 2g/litre to prevent blossom-end rot in tomato and chilli.","Scout for fungal diseases — apply preventive fungicide if weather is humid or wet.","Begin contacting aggregators, cooperatives, and mandi agents for price comparison.","Arrange packaging material — crates, gunny bags, or cartons as needed."],
      mkt:"Harvest approaching. Begin price negotiation now. Check if cold storage is available nearby.",
      risk:"Excessive rain during fruit fill causes splitting and invites fungal rots. Ensure drainage."
    },
    "Maturity / Pre-harvest":{
      tasks:["Check maturity indicators — colour change, firmness, grain hardness.","Stop irrigation 7-10 days before harvest to improve keeping quality.","Apply pre-harvest Carbendazim spray at 1g/litre to prevent post-harvest rots.","Book harvesting labour, crates, and transport vehicles in advance.","Harvest during early morning (5-8 AM) to reduce field heat stress.","Grade produce on-farm — remove damaged and over-ripe units before transport.","Contact multiple mandis and compare prices before deciding where to sell."],
      mkt:"Harvest imminent. Lock in a buyer or mandi before cutting to avoid distress selling.",
      risk:"Delayed harvest causes over-maturity, cracking, and rapid quality loss. Do not wait."
    }
  }
};

const TX={
  English:{s1:"Soil Health Summary",s2:"Suitable Crops",s3:"Fertiliser Plan",s4:"3-Season Improvement Plan",s5:"Consult your local Krishi Vigyan Kendra (KVK) for detailed guidance.",d1:"Diagnosis",d2:"Why This Diagnosis",d3:"Immediate Action (24-48 hours)",d4:"Treatment Plan",d5:"Prevention Next Season",d6:"For confirmation, contact your local agriculture extension officer.",p1:"Overall Risk",p2:"Chemical Analysis",p3:"Health Risks",p4:"Soil and Environment",p5:"Safer IPM Alternatives",p6:"Recommended Schedule",p7:"Contact your nearest KVK for a full IPM plan.",h1:"Spoilage Risk",h2:"Top Risk Factors",h3:"Immediate Actions",h4:"Optimal Sell Window",h5:"Storage Improvements",h6:"Price Strategy",w1:"Your 7-Day Plan",w2:"Weather Advisory",w3:"Market Watch",w4:"Key Risk This Week",w5:"General guidance based on ICAR guidelines. Local conditions may vary.",ph:"pH",nit:"Nitrogen",pho:"Phosphorus",pot:"Potassium",om:"Organic Matter",conf:"Confidence"},
  Hindi:{s1:"मिट्टी स्वास्थ्य सारांश",s2:"उपयुक्त फसलें",s3:"उर्वरक योजना",s4:"3-मौसम सुधार योजना",s5:"विस्तृत मार्गदर्शन के लिए अपने KVK से संपर्क करें।",d1:"निदान",d2:"यह निदान क्यों",d3:"तुरंत कदम (24-48 घंटे)",d4:"उपचार योजना",d5:"अगले मौसम में रोकथाम",d6:"पुष्टि के लिए अपने कृषि विस्तार अधिकारी से संपर्क करें।",p1:"कुल जोखिम",p2:"रासायनिक विश्लेषण",p3:"स्वास्थ्य जोखिम",p4:"मिट्टी व पर्यावरण",p5:"सुरक्षित IPM विकल्प",p6:"अनुशंसित कार्यक्रम",p7:"पूर्ण IPM योजना के लिए निकटतम KVK से संपर्क करें।",h1:"नुकसान का जोखिम",h2:"मुख्य जोखिम",h3:"तुरंत कदम",h4:"बेचने का सही समय",h5:"भंडारण सुधार",h6:"मूल्य रणनीति",w1:"आपकी 7-दिन की योजना",w2:"मौसम सलाह",w3:"बाजार जानकारी",w4:"इस सप्ताह मुख्य जोखिम",w5:"ICAR दिशानिर्देशों पर आधारित सामान्य मार्गदर्शन।",ph:"pH",nit:"नाइट्रोजन",pho:"फास्फोरस",pot:"पोटेशियम",om:"जैव पदार्थ",conf:"विश्वास स्तर"},
  Kannada:{s1:"ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸಾರಾಂಶ",s2:"ಸೂಕ್ತ ಬೆಳೆಗಳು",s3:"ಗೊಬ್ಬರ ಯೋಜನೆ",s4:"3-ಋತು ಸುಧಾರಣಾ ಯೋಜನೆ",s5:"ವಿವರವಾದ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ನಿಮ್ಮ KVK ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",d1:"ರೋಗ ನಿರ್ಧಾರಣೆ",d2:"ಈ ನಿರ್ಧಾರಣೆ ಏಕೆ",d3:"ತಕ್ಷಣದ ಕ್ರಮ (24-48 ಗಂ)",d4:"ಚಿಕಿತ್ಸಾ ಯೋಜನೆ",d5:"ಮುಂದಿನ ಋತು ತಡೆಗಟ್ಟುವಿಕೆ",d6:"ದೃಢೀಕರಣಕ್ಕಾಗಿ ನಿಮ್ಮ ಕೃಷಿ ವಿಸ್ತರಣಾ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",p1:"ಒಟ್ಟಾರೆ ಅಪಾಯ",p2:"ರಾಸಾಯನಿಕ ವಿಶ್ಲೇಷಣೆ",p3:"ಆರೋಗ್ಯ ಅಪಾಯ",p4:"ಮಣ್ಣು ಮತ್ತು ಪರಿಸರ",p5:"ಸುರಕ್ಷಿತ IPM ಪರ್ಯಾಯ",p6:"ಶಿಫಾರಸು ವೇಳಾಪಟ್ಟಿ",p7:"ಸಂಪೂರ್ಣ IPM ಯೋಜನೆಗಾಗಿ ನಿಕಟ KVK ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",h1:"ಹಾಳಾಗುವ ಅಪಾಯ",h2:"ಮುಖ್ಯ ಅಪಾಯ ಅಂಶ",h3:"ತಕ್ಷಣದ ಕ್ರಮ",h4:"ಮಾರಾಟದ ಸರಿಯಾದ ಸಮಯ",h5:"ಸಂಗ್ರಹ ಸುಧಾರಣೆ",h6:"ಬೆಲೆ ತಂತ್ರ",w1:"ನಿಮ್ಮ 7-ದಿನದ ಯೋಜನೆ",w2:"ಹವಾಮಾನ ಸಲಹೆ",w3:"ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ",w4:"ಈ ವಾರ ಮುಖ್ಯ ಅಪಾಯ",w5:"ICAR ಮಾರ್ಗದರ್ಶಿ ಸೂತ್ರಗಳ ಆಧಾರದ ಸಾಮಾನ್ಯ ಸಲಹೆ.",ph:"pH",nit:"ಸಾರಜನಕ",pho:"ರಂಜಕ",pot:"ಪೊಟ್ಯಾಷಿಯಂ",om:"ಸಾವಯವ ಪದಾರ್ಥ",conf:"ವಿಶ್ವಾಸ ಮಟ್ಟ"},
  Tamil:{s1:"மண் ஆரோக்கிய சுருக்கம்",s2:"பொருத்தமான பயிர்கள்",s3:"உர திட்டம்",s4:"3-சீசன் மேம்பாட்டு திட்டம்",s5:"விரிவான வழிகாட்டுதலுக்கு உங்கள் KVK ஐ தொடர்பு கொள்ளவும்.",d1:"நோய் கண்டறிதல்",d2:"இந்த கண்டறிதல் ஏன்",d3:"உடனடி நடவடிக்கை (24-48 மணி)",d4:"சிகிச்சை திட்டம்",d5:"அடுத்த சீசன் தடுப்பு",d6:"உறுதிப்படுத்தலுக்கு உங்கள் விரிவாக்க அதிகாரியை தொடர்பு கொள்ளவும்.",p1:"மொத்த அபாயம்",p2:"இரசாயன பகுப்பாய்வு",p3:"சுகாதார அபாயம்",p4:"மண் மற்றும் சுற்றுச்சூழல்",p5:"பாதுகாப்பான IPM மாற்றுகள்",p6:"பரிந்துரைக்கப்பட்ட அட்டவணை",p7:"முழு IPM திட்டத்திற்கு அருகிலுள்ள KVK ஐ தொடர்பு கொள்ளவும்.",h1:"கேடு அபாயம்",h2:"முக்கிய அபாய காரணிகள்",h3:"உடனடி நடவடிக்கைகள்",h4:"சிறந்த விற்பனை நேரம்",h5:"சேமிப்பு மேம்பாடுகள்",h6:"விலை மூலோபாயம்",w1:"உங்கள் 7-நாள் திட்டம்",w2:"வானிலை ஆலோசனை",w3:"சந்தை தகவல்",w4:"இந்த வாரம் முக்கிய அபாயம்",w5:"ICAR வழிகாட்டுதல்களின் பொதுவான ஆலோசனை.",ph:"pH",nit:"நைட்ரஜன்",pho:"பாஸ்பரஸ்",pot:"பொட்டாசியம்",om:"கரிம பொருள்",conf:"நம்பிக்கை நிலை"}
};

// ══════════════════════════════════════
// UI HELPERS
// ══════════════════════════════════════
function go(id,btn){
  document.querySelectorAll('.mod').forEach(m=>m.classList.remove('on'));
  document.querySelectorAll('.nb').forEach(b=>b.classList.remove('on'));
  document.getElementById('mod-'+id).classList.add('on');
  btn.classList.add('on');
  window.scrollTo({top:0,behavior:'smooth'});
}
function pl(el,g){
  document.querySelectorAll('#'+g+' .lc').forEach(c=>c.classList.remove('on'));
  el.classList.add('on');
}
function gl(g){
  const el=document.querySelector('#'+g+' .lc.on');
  return el?el.textContent.trim():'English';
}
function t(lang){return TX[lang]||TX.English;}
function sv(id,val,el){
  document.getElementById(id).textContent=val;
  const p=((el.value-el.min)/(el.max-el.min))*100;
  el.style.background=`linear-gradient(to right,#166534 0%,#166534 ${p}%,#d1d5db ${p}%)`;
}
function initSliders(){
  document.querySelectorAll('input[type=range]').forEach(el=>{
    const p=((el.value-el.min)/(el.max-el.min))*100;
    el.style.background=`linear-gradient(to right,#166534 0%,#166534 ${p}%,#d1d5db ${p}%)`;
  });
}
window.addEventListener('load',initSliders);

function addR(){
  const l=document.getElementById('slog');
  const r=document.createElement('div');
  r.className='srow';
  r.innerHTML='<input type="text" placeholder="Chemical name"/><input type="number" placeholder="ml/L" min="0" step="0.1"/><input type="number" placeholder="Times" min="0"/><button class="delbtn" onclick="delR(this)">x</button>';
  l.appendChild(r);
}
function delR(btn){
  if(document.querySelectorAll('.srow').length>1)btn.parentElement.remove();
}
function sec(h,c){return'<div class="rs"><div class="rsh">'+h+'</div><div class="rst">'+c+'</div></div>';}
function secL(h,items){return'<div class="rs"><div class="rsh">'+h+'</div><ul class="rul">'+items.map(i=>'<li>'+i+'</li>').join('')+'</ul></div>';}
function out(id,html){
  document.getElementById(id).innerHTML='<div class="rbox"><div class="rh"><span>Krishi AI — Analysis Complete</span></div><div class="rb">'+html+'</div></div>';
}
function err(id,msg){
  document.getElementById(id).innerHTML='<div class="rbox"><div class="rh" style="background:#b91c1c"><span>Input needed</span></div><div class="rb err">'+msg+'</div></div>';
}
function getRng(val,obj){
  for(const v of Object.values(obj)){if(val>=v[0]&&val<v[1])return v;}
  return null;
}

// ══════════════════════════════════════
// MODULE 1 — SOIL
// ══════════════════════════════════════
function doSoil(){
  const ph=parseFloat(document.getElementById('s-ph').value);
  if(!ph){err('sr','Please enter your soil pH value to get started.');return;}
  const lang=gl('sl-l'),T=t(lang);
  const reg=document.getElementById('s-reg').value;
  const n=parseFloat(document.getElementById('s-n').value)||0;
  const p=parseFloat(document.getElementById('s-p').value)||0;
  const k=parseFloat(document.getElementById('s-k').value)||0;
  const om=parseFloat(document.getElementById('s-om').value)||0;
  const phD=getRng(ph,KB.soil.ph)||KB.soil.ph.ok;
  const nD=n?getRng(n,KB.soil.n):null;
  const pD=p?getRng(p,KB.soil.p):null;
  const kD=k?getRng(k,KB.soil.k):null;
  const crops=KB.soil.crops[reg]||KB.soil.crops.Karnataka;
  const omTxt=om?(om<0.5?'Very low — soil structure is poor. Add FYM this season as a priority.':om<1.0?'Low — needs improvement through FYM and crop residue.':om<2.0?'Moderate — acceptable, keep improving.':'Good — healthy level.'):'Not provided.';
  let html='';
  html+=sec(T.s1,'<b>'+T.ph+':</b> '+ph+' — <b>'+phD[2]+'</b><br/>'+phD[3]+'<br/><br/><b>'+T.om+':</b> '+(om?om+'% — '+omTxt:omTxt));
  html+=secL(T.s2,crops.map((c,i)=>'<b>'+c+'</b>'+(i===0?' — Best choice for your soil':'')));
  const fl=[];
  if(nD)fl.push('<b>'+T.nit+' ('+nD[2]+'):</b> '+nD[3]);
  if(pD)fl.push('<b>'+T.pho+' ('+pD[2]+'):</b> '+pD[3]);
  if(kD)fl.push('<b>'+T.pot+' ('+kD[2]+'):</b> '+kD[3]);
  if(!fl.length)fl.push('Enter N, P, K values to get specific fertiliser doses.');
  html+=secL(T.s3,fl);
  html+=secL(T.s4,['Season 1: Apply 10 tonnes/ha FYM before sowing. If there is a fallow period, grow Dhaincha as green manure.','Season 2: Incorporate crop residues into soil instead of burning. Add 2 tonnes/ha vermicompost.','Season 3: Alternate cereal with legume — legumes fix nitrogen and reduce fertiliser cost by 25-30%.']);
  html+='<div class="rs"><div class="note">'+T.s5+'</div></div>';
  out('sr',html);
}

// ══════════════════════════════════════
// MODULE 2 — PLANNER
// ══════════════════════════════════════
function doPlan(){
  const lang=gl('pl-l'),T=t(lang);
  const crop=document.getElementById('p-crop').value;
  const stg=document.getElementById('p-stg').value;
  const loc=document.getElementById('p-loc').value||'your area';
  const sea=document.getElementById('p-sea').value;
  const con=document.getElementById('p-con').value.trim();
  const sd=KB.planner[stg]||KB.planner["Vegetative (3-6 weeks)"];
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  let html='<div class="rs"><div class="rsh">'+T.w1+'</div>';
  html+='<div style="font-size:11.5px;color:var(--mut);margin-bottom:8px">'+crop+' · '+stg+' · '+loc+' · '+sea+'</div>';
  html+='<div class="dayg">';
  sd.tasks.forEach((task,i)=>{
    html+='<div class="dayr"><div class="dayl">Day '+(i+1)+'<br/>'+days[i]+'</div><div class="dayt">'+task+'</div></div>';
  });
  html+='</div></div>';
  if(con)html+=sec('About your concern: '+con,'Scout the affected plants daily and photograph the issue. If it gets worse, use the Disease Check tab for a full diagnosis.');
  html+=sec(T.w2,'For '+sea+' in '+loc+': check IMD weather alerts daily. If rain is expected within 3 days, hold any spray applications. Water stress during '+stg+' can reduce yield by 20-35%.');
  html+=sec(T.w3,sd.mkt);
  html+=sec(T.w4,sd.risk);
  html+='<div class="rs"><div class="note">'+T.w5+'</div></div>';
  out('pr',html);
}

// ══════════════════════════════════════
// MODULE 3 — DISEASE
// ══════════════════════════════════════
function doDis(){
  const sym=document.getElementById('d-sym').value.trim();
  if(!sym){err('dr','Please describe the symptoms you are seeing.');return;}
  const lang=gl('di-l'),T=t(lang);
  const crop=document.getElementById('d-crop').value;
  const prt=document.getElementById('d-prt').value;
  const wx=document.getElementById('d-wx').value;
  const low=sym.toLowerCase();
  const list=(KB.diseases[crop]&&KB.diseases[crop][prt])||(KB.diseases[crop]&&KB.diseases[crop]['Leaves'])||[];
  let best=null,score=-1;
  list.forEach(d=>{
    const s=d.kw.filter(k=>low.includes(k)).length;
    if(s>score){score=s;best=d;}
  });
  let html='';
  if(best&&score>=1){
    const cc=best.conf==='High'?'tok':best.conf==='Medium'?'twn':'tdn';
    html+=sec(T.d1,'<b>'+best.name+'</b> <span class="tag '+cc+'">'+T.conf+': '+best.conf+'</span>');
    html+=sec(T.d2,'The symptoms you described — "'+sym.substring(0,100)+(sym.length>100?'...':'')+'" — match the typical pattern of <b>'+best.name+'</b>.'+(wx.includes('humid')||wx.includes('wet')||wx.includes('rain')?' The wet or humid weather you mentioned also strongly favours this disease.':''));
    html+=sec(T.d3,best.imm);
    html+=sec(T.d4,best.treat);
    html+=sec(T.d5,best.prev);
  } else {
    html+=sec(T.d1,'No specific disease could be matched for <b>'+crop+'</b> with these symptoms. This may be a nutrient deficiency, abiotic stress, or an uncommon pathogen.');
    html+=sec(T.d3,'Take a clear close-up photograph of the affected '+prt.toLowerCase()+' and visit your nearest Krishi Vigyan Kendra with a sample in a sealed bag.');
    html+=sec(T.d4,'As a precaution, apply Mancozeb 75% WP at 2g/litre and Imidacloprid 0.3ml/litre to cover the most common causes. Remove and destroy severely affected plant parts.');
  }
  html+='<div class="rs"><div class="note">'+T.d6+'</div></div>';
  out('dr',html);
}

// ══════════════════════════════════════
// MODULE 4 — PESTICIDE
// ══════════════════════════════════════
function doPest(){
  const rows=document.querySelectorAll('.srow');
  const chems=[];
  rows.forEach(r=>{
    const ins=r.querySelectorAll('input');
    if(ins[0].value.trim())chems.push({name:ins[0].value.trim(),dose:parseFloat(ins[1].value)||0,times:parseInt(ins[2].value)||0});
  });
  if(!chems.length){err('per','Please add at least one chemical to your spray log.');return;}
  const lang=gl('pe-l'),T=t(lang);
  const crop=document.getElementById('pe-c').value;
  const weeks=parseInt(document.getElementById('pe-w').value)||12;
  let score=0;
  const results=chems.map(c=>{
    const nl=c.name.toLowerCase();
    const banned=KB.pesticides.banned.some(b=>nl.includes(b));
    const lk=Object.keys(KB.pesticides.limits).find(k=>nl.includes(k));
    const lim=lk?KB.pesticides.limits[lk]:null;
    let st,tc,det;
    if(banned){
      st='BANNED';tc='tdn';score+=4;
      det='This chemical is banned or severely restricted by the Central Insecticides Board (CIB). Stop use immediately and do not use remaining stock.';
    } else if(lim&&c.times>lim.max){
      st='Overused';tc='twn';score+=2;
      det='Safe limit is '+lim.max+' '+lim.unit+'. You used it '+c.times+' times — '+(c.times-lim.max)+' over the limit. This causes residue buildup, pest resistance, and health risks.';
    } else if(lim&&c.dose>lim.dose*1.3){
      st='High dose';tc='twn';score+=1;
      det='Dose is higher than recommended ('+lim.dose+' ml/L). Reduce to safe level immediately.';
    } else {
      st='Safe';tc='tok';
      det=lim?'Within safe limits (max '+lim.max+' '+lim.unit+').':'No violations detected. Continue monitoring.';
    }
    return{...c,st,tc,det};
  });
  const rl=score===0?'Low':score<=2?'Medium':score<=5?'High':'Critical';
  const rc=score===0?'tok':score<=2?'twn':'tdn';
  let html='';
  html+=sec(T.p1,'<span class="tag '+rc+'" style="font-size:13px;padding:3px 12px">'+rl+'</span><br/><br/>Risk score: '+Math.min(score,10)+'/10 &nbsp;·&nbsp; '+chems.length+' chemical(s) &nbsp;·&nbsp; '+weeks+'-week season on '+crop+'.');
  html+='<div class="rs"><div class="rsh">'+T.p2+'</div><ul class="rul">';
  results.forEach(c=>{
    html+='<li><b>'+c.name+'</b> ('+c.dose+'ml/L, '+c.times+'x used) <span class="tag '+c.tc+'">'+c.st+'</span><br/><span style="color:var(--mut);font-size:12px">'+c.det+'</span></li>';
  });
  html+='</ul></div>';
  html+=sec(T.p3,score>3?'Prolonged exposure to overused chemicals can cause neurological damage, hormonal disruption, and chronic respiratory issues. Always wear gloves, mask, and eye protection when spraying.':'Current pattern poses low immediate health risk. Continue using protective equipment as a standard precaution.');
  html+=sec(T.p4,score>2?'Repeated overuse is building toxic residues in your soil, harming beneficial microbes, earthworms, and natural fungi. This reduces soil fertility over 3-5 seasons.':'Soil impact appears manageable. Avoid increasing doses or frequency going forward.');
  html+=secL(T.p5,KB.pesticides.ipm.slice(0,5));
  html+=sec(T.p6,'For a '+weeks+'-week season: space sprays at least 10-15 days apart. Never exceed 3 sprays of any single chemical per season. Always alternate between chemical classes to prevent resistance.');
  html+='<div class="rs"><div class="note">'+T.p7+'</div></div>';
  out('per',html);
}

// ══════════════════════════════════════
// MODULE 5 — HARVEST
// ══════════════════════════════════════
function doHarv(){
  const lang=gl('hv-l'),T=t(lang);
  const crop=document.getElementById('h-c').value;
  const qty=parseFloat(document.getElementById('h-q').value)||10;
  const temp=parseFloat(document.getElementById('h-t').value);
  const hum=parseFloat(document.getElementById('h-h').value);
  const dist=parseFloat(document.getElementById('h-d').value);
  const stor=document.getElementById('h-s').value;
  const trns=document.getElementById('h-tr').value;
  const base=KB.harvest.rates[crop]||KB.harvest.rates.Tomato;
  const sp=KB.harvest.stor[stor]||10;
  const tp=KB.harvest.trns[trns]||8;
  const te=Math.max(0,(temp-15)*base.tf);
  const he=hum>80?(hum-80)*base.hf:0;
  const de=dist>50?(dist-50)*0.05:0;
  let risk=Math.min(Math.round(base.base+sp+tp+te+he+de),95);
  const rl=risk<20?'Low':risk<40?'Medium':risk<65?'High':'Critical';
  const rc=risk<20?'#16a34a':risk<40?'#d97706':risk<65?'#dc2626':'#7f1d1d';
  const loss=Math.round(qty*risk/100*10)/10;
  const days=Math.max(1,Math.round(base.days*(1-risk/150)));
  const factors=[];
  if(sp>10)factors.push(stor+' adds significant spoilage risk (+'+sp+'%)');
  if(tp>5)factors.push(trns+' causes bruising and heat exposure (+'+tp+'%)');
  if(te>5)factors.push('Temperature '+temp+'C accelerates ripening and microbial growth');
  if(he>3)factors.push('Humidity '+hum+'% promotes mould and bacterial rot');
  if(de>2)factors.push('Distance of '+dist+'km increases transit time and vibration damage');
  if(!factors.length)factors.push('Conditions are reasonable. Main risk is ambient temperature.');
  const tips=[];
  if(stor==='Open ground / field')tips.push('Move to a shaded shed immediately — open ground is the single highest-risk storage method.');
  tips.push('Line crates with newspaper to absorb moisture. Never stack bags directly on bare ground.');
  tips.push('Maintain air gaps between stacks — air circulation slows fungal growth significantly.');
  if(temp>30)tips.push('A simple evaporative cool chamber (wet sand walls, bamboo frame) can reduce temperature by 8-10C at almost no cost.');
  tips.push('Keep batches of different harvest dates separate — mixing accelerates overall spoilage.');
  let html='';
  html+='<div class="rs"><div class="rsh">'+T.h1+'</div><div style="font-size:20px;font-weight:700;color:'+rc+';margin-bottom:6px">'+risk+'% estimated loss — '+rl+'</div><div class="rbar"><div class="rbarfill" style="width:'+risk+'%;background:'+rc+'"></div></div><div style="font-size:12.5px;color:var(--mut)">Estimated spoilage: <b>'+loss+' quintals</b> out of '+qty+' quintals</div></div>';
  html+=secL(T.h2,factors);
  html+=sec(T.h3,risk>50?'Move produce to shade immediately. Cover with wet gunny cloth to reduce heat. Sort and remove damaged or over-ripe units now — they accelerate rot in the rest.':'Produce is in acceptable condition. Keep away from direct sunlight and ensure ventilation around stored bags.');
  html+=sec(T.h4,'Sell within <b>'+days+' day'+(days>1?'s':'')+'</b>. Transport in early morning (5-8 AM) when ambient temperature is lowest. Afternoon transport of perishables increases spoilage by 15-20%.');
  html+=secL(T.h5,tips);
  html+=sec(T.h6,risk>50?'High spoilage risk — prioritise selling over price negotiation. Contact the nearest mandi or aggregator today. A 10% lower price is better than losing 50%+ of produce.':'You have '+days+' day'+(days>1?'s':'')+' to negotiate. Contact 2-3 mandis and compare prices. If prices are below cost, consider a farmer cooperative or direct-to-consumer sale for better returns.');
  out('hr',html);
}
