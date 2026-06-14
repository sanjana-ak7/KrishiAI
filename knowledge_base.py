"""
Knowledge base for Krishi AI.

All data here is derived from publicly available government guidelines:
ICAR (Indian Council of Agricultural Research), FAO (Food and Agriculture
Organization), NHB (National Horticulture Board), and CIB (Central
Insecticides Board).

This module has no framework dependencies — it is pure data and pure
functions, so it can be tested or reused independently of Flask.
"""

# ---------------------------------------------------------------------------
# SOIL
# ---------------------------------------------------------------------------

SOIL_PH_RANGES = {
    "sa": (0, 5.5, "Strongly Acidic",
           "Apply agricultural lime at 2-4 tonnes/ha. Avoid Ammonium Sulphate fertiliser."),
    "ma": (5.5, 6.5, "Moderately Acidic",
           "Apply lime at 1-2 tonnes/ha if pH is below 6.0. Most crops tolerate this range."),
    "ok": (6.5, 7.5, "Ideal",
           "No pH correction needed. This is the best range for most Indian crops."),
    "al": (7.5, 8.5, "Moderately Alkaline",
           "Apply gypsum at 2-3 tonnes/ha. Use urea or ammonium sulphate as nitrogen source."),
    "va": (8.5, 14, "Strongly Alkaline",
           "Apply gypsum at 4-5 tonnes/ha plus sulphur at 200 kg/ha. Consult KVK for sodic land treatment."),
}

SOIL_NUTRIENT_RANGES = {
    "n": {
        "low": (0, 150, "Low", "Apply 120 kg N/ha in 3 splits."),
        "med": (150, 280, "Medium", "Apply 90 kg N/ha in 2 splits."),
        "hi":  (280, 999, "High", "Reduce N to 60 kg/ha. Watch for lodging."),
    },
    "p": {
        "low": (0, 15, "Low", "Apply 60 kg P2O5/ha as DAP or SSP."),
        "med": (15, 30, "Medium", "Apply 40 kg P2O5/ha."),
        "hi":  (30, 999, "High", "No extra phosphorus needed this season."),
    },
    "k": {
        "low": (0, 150, "Low", "Apply 60 kg K2O/ha as MOP."),
        "med": (150, 300, "Medium", "Apply 40 kg K2O/ha."),
        "hi":  (300, 999, "High", "No extra potassium needed."),
    },
}

SOIL_CROPS_BY_REGION = {
    "Karnataka": ["Finger Millet", "Groundnut", "Tomato", "Sorghum", "Sunflower", "Cotton"],
    "Maharashtra": ["Soybean", "Cotton", "Jowar", "Tur Dal", "Onion", "Sugarcane"],
    "Punjab": ["Wheat", "Rice", "Maize", "Potato", "Sugarcane", "Sunflower"],
    "Uttar Pradesh": ["Wheat", "Potato", "Sugarcane", "Mustard", "Rice", "Lentil"],
    "Tamil Nadu": ["Rice", "Banana", "Groundnut", "Sugarcane", "Tapioca", "Turmeric"],
    "Andhra Pradesh": ["Rice", "Cotton", "Chilli", "Groundnut", "Maize", "Tobacco"],
    "Madhya Pradesh": ["Soybean", "Wheat", "Gram", "Maize", "Linseed", "Sesame"],
    "Rajasthan": ["Mustard", "Wheat", "Bajra", "Guar", "Moong", "Clusterbean"],
    "Gujarat": ["Groundnut", "Cotton", "Castor", "Wheat", "Bajra", "Sesame"],
    "West Bengal": ["Rice", "Jute", "Potato", "Mustard", "Wheat", "Vegetables"],
    "Bihar": ["Wheat", "Rice", "Maize", "Lentil", "Mustard", "Potato"],
    "Haryana": ["Wheat", "Rice", "Sugarcane", "Cotton", "Mustard", "Barley"],
}


# ---------------------------------------------------------------------------
# DISEASES
# ---------------------------------------------------------------------------
# Each entry: name, keywords (used for matching against the farmer's
# description), confidence, immediate action, treatment, prevention.

DISEASES = {
    "Tomato": {
        "Leaves": [
            {
                "name": "Early Blight (Alternaria solani)",
                "kw": ["yellow", "brown", "spot", "circle", "dark", "border", "ring", "lower"],
                "conf": "High",
                "imm": "Remove all infected lower leaves now. Do not compost them - burn or bury.",
                "treat": "Spray Mancozeb 75% WP at 2g/litre or Chlorothalonil 75% WP at 2g/litre. Repeat every 7-10 days for 3 sprays.",
                "prev": "Maintain 60cm plant spacing. Use drip irrigation, not overhead. Rotate with non-solanaceous crops next season.",
            },
            {
                "name": "Late Blight (Phytophthora infestans)",
                "kw": ["water", "soak", "dark", "white", "fuzzy", "mould", "mold", "humid", "wet", "edge"],
                "conf": "High",
                "imm": "Spray Metalaxyl + Mancozeb (Ridomil Gold) at 2.5g/litre immediately. Remove heavily infected plants.",
                "treat": "Apply Cymoxanil + Mancozeb at 2g/litre. Repeat every 5-7 days during humid periods.",
                "prev": "Improve field drainage. Avoid evening irrigation. Plant resistant varieties.",
            },
            {
                "name": "Leaf Curl Virus (TLCV)",
                "kw": ["curl", "mosaic", "small", "crinkle", "twist", "whitefly", "yellow", "vein"],
                "conf": "Medium",
                "imm": "Remove infected plants. Control whitefly with Imidacloprid 17.8 SL at 0.3ml/litre.",
                "treat": "No cure for viral disease. Control the whitefly vector with Thiamethoxam 25 WG at 0.2g/litre and neem oil 0.5%.",
                "prev": "Use certified virus-free seedlings. Install yellow sticky traps. Grow resistant varieties.",
            },
        ],
        "Stem": [
            {
                "name": "Stem Canker / Damping Off",
                "kw": ["rot", "collapse", "base", "black", "soft", "wilting", "brown", "stem"],
                "conf": "High",
                "imm": "Remove affected plants. Drench soil with Copper Oxychloride 3g/litre around remaining plants.",
                "treat": "Apply Metalaxyl + Mancozeb as a soil drench at 2.5g/litre. Avoid overwatering.",
                "prev": "Use well-drained soil. Treat seeds with Thiram 3g/kg before sowing. Avoid dense planting.",
            },
        ],
    },
    "Rice": {
        "Leaves": [
            {
                "name": "Blast (Pyricularia oryzae)",
                "kw": ["lesion", "spindle", "grey", "white", "centre", "diamond", "brown", "border", "spot"],
                "conf": "High",
                "imm": "Drain the field immediately. Spray Tricyclazole 75% WP at 0.6g/litre within 24 hours.",
                "treat": "Apply Isoprothiolane 40 EC at 1.5ml/litre. Repeat after 10 days if disease continues.",
                "prev": "Use resistant varieties (IR 64, Pusa Basmati 1121). Apply balanced potash. Avoid excess nitrogen.",
            },
            {
                "name": "Brown Plant Hopper (BPH)",
                "kw": ["yellow", "hop", "burn", "dead", "whorl", "centre"],
                "conf": "Medium",
                "imm": "Drain the field. Spray Buprofezin 25 SC at 1ml/litre at plant base.",
                "treat": "Apply Imidacloprid 17.8 SL at 0.25ml/litre or Thiamethoxam 25 WG at 0.3g/litre.",
                "prev": "Avoid excess nitrogen. Maintain wider spacing. Grow BPH-resistant varieties (MTU 7029).",
            },
        ],
    },
    "Wheat": {
        "Leaves": [
            {
                "name": "Yellow Rust (Puccinia striiformis)",
                "kw": ["yellow", "stripe", "rust", "powder", "strip"],
                "conf": "High",
                "imm": "Spray Propiconazole 25 EC at 1ml/litre as soon as spotted.",
                "treat": "Apply Tebuconazole 25.9 EC at 1ml/litre. Repeat after 15 days if needed.",
                "prev": "Sow resistant varieties (HD 2967, GW 322). Timely sowing in November in North India.",
            },
            {
                "name": "Powdery Mildew (Erysiphe graminis)",
                "kw": ["white", "powder", "powdery", "fluffy", "coat", "surface"],
                "conf": "High",
                "imm": "Spray Sulphur 80 WP at 2.5g/litre.",
                "treat": "Apply Triadimefon 25 WP at 0.1% twice at 15-day intervals.",
                "prev": "Avoid dense sowing. Use resistant varieties. Ensure good field ventilation.",
            },
        ],
    },
    "Maize": {
        "Leaves": [
            {
                "name": "Turcicum Leaf Blight (Exserohilum turcicum)",
                "kw": ["long", "grey", "tan", "lesion", "cigar", "elliptical", "blight"],
                "conf": "High",
                "imm": "Spray Mancozeb 75% WP at 2g/litre. Remove severely infected leaves.",
                "treat": "Apply Propiconazole 25 EC at 0.1% at 10-14 day intervals for 2-3 sprays.",
                "prev": "Use resistant hybrids. Crop rotation with non-grasses. Destroy crop debris after harvest.",
            },
        ],
    },
    "Potato": {
        "Leaves": [
            {
                "name": "Late Blight (Phytophthora infestans)",
                "kw": ["water", "dark", "soak", "brown", "white", "edge", "wet", "humid"],
                "conf": "High",
                "imm": "Apply Metalaxyl + Mancozeb at 2.5g/litre urgently.",
                "treat": "Repeat sprays every 5-7 days. Alternate with Cymoxanil + Mancozeb.",
                "prev": "Plant certified disease-free seed. Earth up to protect tubers. Destroy crop debris after harvest.",
            },
        ],
    },
    "Cotton": {
        "Leaves": [
            {
                "name": "Cotton Leaf Curl Virus (CLCuV)",
                "kw": ["curl", "thick", "vein", "yellow", "leaf", "distort", "wrinkle"],
                "conf": "High",
                "imm": "Remove and destroy infected plants. Control whitefly with Imidacloprid at 0.3ml/litre.",
                "treat": "Spray Acetamiprid 20 SP at 0.3g/litre for whitefly control. Repeat weekly.",
                "prev": "Sow Bt cotton varieties with CLCuV tolerance. Use reflective silver mulches.",
            },
        ],
    },
    "Chilli": {
        "Leaves": [
            {
                "name": "Anthracnose / Dieback (Colletotrichum)",
                "kw": ["dark", "spot", "sunken", "tip", "die", "black", "lesion"],
                "conf": "High",
                "imm": "Spray Carbendazim 50 WP at 1g/litre immediately.",
                "treat": "Apply Mancozeb 75 WP at 2g/litre alternating with Carbendazim every 10 days.",
                "prev": "Use certified seed treated with Thiram 75 WP at 3g/kg.",
            },
        ],
    },
    "Groundnut": {
        "Leaves": [
            {
                "name": "Early Leaf Spot (Cercospora arachidicola)",
                "kw": ["spot", "circle", "brown", "yellow", "halo", "dark", "dot"],
                "conf": "High",
                "imm": "Spray Chlorothalonil 75 WP at 2g/litre.",
                "treat": "Apply Propiconazole 25 EC at 0.5ml/litre. Repeat every 10-15 days.",
                "prev": "Crop rotation with cereals. Remove and burn infected debris after harvest.",
            },
        ],
    },
    "Brinjal": {
        "Leaves": [
            {
                "name": "Phomopsis Blight (Phomopsis vexans)",
                "kw": ["brown", "spot", "pale", "irregular", "lesion", "circular"],
                "conf": "Medium",
                "imm": "Remove infected leaves and spray Mancozeb 75% WP at 2g/litre.",
                "treat": "Apply Chlorothalonil 75 WP at 2g/litre every 10 days for 3 sprays.",
                "prev": "Use disease-free seed. Avoid overhead irrigation. Maintain field sanitation.",
            },
        ],
    },
    "Onion": {
        "Leaves": [
            {
                "name": "Purple Blotch (Alternaria porri)",
                "kw": ["purple", "blotch", "spot", "lesion", "water", "tip", "soak"],
                "conf": "High",
                "imm": "Spray Iprodione 50 WP at 1g/litre or Mancozeb 75 WP at 2g/litre.",
                "treat": "Apply Propiconazole 25 EC at 1ml/litre at 10-14 day intervals.",
                "prev": "Avoid overhead irrigation. Maintain proper spacing. Practice crop rotation.",
            },
        ],
    },
}


# ---------------------------------------------------------------------------
# PESTICIDES
# ---------------------------------------------------------------------------

BANNED_PESTICIDES = [
    "monocrotophos", "endosulfan", "methyl parathion", "triazophos",
    "dichlorvos", "phosphamidon", "aldicarb", "carbofuran",
]

PESTICIDE_LIMITS = {
    "chlorpyrifos":          {"max": 3, "dose": 2.0, "unit": "sprays/season"},
    "cypermethrin":          {"max": 3, "dose": 1.0, "unit": "sprays/season"},
    "imidacloprid":          {"max": 2, "dose": 0.3, "unit": "sprays/season"},
    "profenofos":            {"max": 3, "dose": 2.0, "unit": "sprays/season"},
    "acephate":              {"max": 3, "dose": 1.5, "unit": "sprays/season"},
    "thiamethoxam":          {"max": 2, "dose": 0.3, "unit": "sprays/season"},
    "carbendazim":           {"max": 3, "dose": 1.0, "unit": "sprays/season"},
    "mancozeb":              {"max": 4, "dose": 2.5, "unit": "sprays/season"},
    "metalaxyl":             {"max": 2, "dose": 2.5, "unit": "sprays/season"},
    "propiconazole":         {"max": 3, "dose": 1.0, "unit": "sprays/season"},
    "lambda-cyhalothrin":    {"max": 2, "dose": 0.6, "unit": "sprays/season"},
    "dimethoate":            {"max": 2, "dose": 2.0, "unit": "sprays/season"},
}

IPM_ALTERNATIVES = [
    "Neem oil (0.5%) - broad-spectrum sucking pest control",
    "Beauveria bassiana - biological agent for borers and whitefly",
    "Trichoderma viride - soil-borne fungal disease prevention",
    "Pheromone traps - moth monitoring and mass trapping",
    "Yellow sticky traps - whitefly, aphid, and thrip monitoring",
    "NSKE 5% (Neem Seed Kernel Extract) - general pest deterrent",
    "Pseudomonas fluorescens - wilt and blast biological control",
]


# ---------------------------------------------------------------------------
# POST-HARVEST
# ---------------------------------------------------------------------------

HARVEST_RATES = {
    "Tomato":        {"base": 32, "tf": 2.0, "hf": 0.7, "days": 3},
    "Potato":        {"base": 10, "tf": 0.7, "hf": 0.5, "days": 21},
    "Onion":         {"base": 16, "tf": 0.8, "hf": 1.1, "days": 14},
    "Mango":         {"base": 24, "tf": 1.7, "hf": 0.6, "days": 5},
    "Banana":        {"base": 26, "tf": 1.8, "hf": 0.5, "days": 4},
    "Rice (paddy)":  {"base": 5,  "tf": 0.2, "hf": 0.7, "days": 60},
    "Wheat":         {"base": 3,  "tf": 0.1, "hf": 0.5, "days": 90},
    "Maize":         {"base": 7,  "tf": 0.3, "hf": 0.6, "days": 30},
    "Chilli":        {"base": 20, "tf": 1.1, "hf": 0.8, "days": 7},
    "Grapes":        {"base": 22, "tf": 1.4, "hf": 0.7, "days": 5},
}

STORAGE_PENALTY = {
    "Open ground / field": 24,
    "Jute sacks in shed": 11,
    "Ventilated warehouse": 4,
    "Cold storage": -14,
    "Plastic crates": 3,
}

TRANSPORT_PENALTY = {
    "Open tractor-trolley": 14,
    "Covered truck": 4,
    "Refrigerated van": -9,
    "Local auto/tempo": 7,
}


# ---------------------------------------------------------------------------
# WEEKLY PLANNER
# ---------------------------------------------------------------------------

PLANNER_STAGES = {
    "Seed / Pre-sowing": {
        "tasks": [
            "Plough field to 15-20 cm and leave to dry for 7-10 days to kill soil pests.",
            "Apply well-decomposed FYM at 10 tonnes/ha and mix into soil.",
            "Correct soil pH if needed - apply lime or gypsum as per your soil test result.",
            "Procure certified disease-free seeds. Treat with Thiram 3g/kg before sowing.",
            "Level field. Make ridges and furrows for proper drainage.",
            "Check irrigation source and repair drip or sprinkler systems.",
            "Apply basal fertiliser dose - DAP and MOP as per soil test recommendation.",
        ],
        "mkt": "Pre-sowing period. Monitor commodity prices to pick the most profitable crop this season.",
        "risk": "Waterlogging during field preparation compacts soil and delays sowing - check drainage first.",
    },
    "Germination (0-2 weeks)": {
        "tasks": [
            "Give light irrigation if soil feels dry. Avoid heavy watering.",
            "Check germination rate - re-sow gaps if less than 70% germinated.",
            "Apply pre-emergence herbicide (Pendimethalin 30 EC at 1 kg a.i./ha) if weeds are expected.",
            "Watch for damping-off (seedlings collapsing). Apply Copper Oxychloride 3g/litre.",
            "Check for cutworm damage (seedlings cut at base). Apply Chlorpyrifos granules at 10 kg/ha.",
            "Remove all dead plant material that could harbour fungal spores.",
            "Note germination date - needed to track stages accurately.",
        ],
        "mkt": "Seeds just in the ground. Focus on cost. No market action needed yet.",
        "risk": "Heavy rain or waterlogging at germination causes damping-off and poor stand.",
    },
    "Vegetative (3-6 weeks)": {
        "tasks": [
            "Apply first top-dress nitrogen - Urea at 50 kg/ha.",
            "First weeding by hand or hoe. Remove all weeds competing for nutrients.",
            "Scout for aphids, jassids, and thrips on leaf undersides. Apply neem oil 0.5% if found.",
            "Irrigate based on crop need - Tomato and Chilli every 4-5 days.",
            "Check for nutrient deficiency - yellow leaves mean nitrogen shortage, purple tinge means phosphorus shortage.",
            "Install stakes or supports for climbing crops (tomato, cucumber).",
            "Track weather forecast. Prepare protective spray if rain is expected within 3 days.",
        ],
        "mkt": "Crop establishing. Begin tracking weekly mandi prices for your commodity.",
        "risk": "Aphid and jassid attack during vegetative stage reduces plant vigour significantly. Scout every 3 days.",
    },
    "Flowering": {
        "tasks": [
            "Apply second nitrogen split. Add boron at 1g/litre as foliar spray to improve flower set.",
            "Scout daily for flower drop and borer damage on buds.",
            "Avoid all pesticide sprays between 6-10 AM to protect pollinators during peak flowering.",
            "Spray potassium sulphate at 2g/litre to improve flower quality and fruit set.",
            "Check irrigation carefully - drought stress during flowering drops yield by 20-35%.",
            "Install pheromone traps for fruit borer. If more than 8 moths per trap per week, spray is needed.",
            "Keep field weed-free - competition during flowering reduces fruit set significantly.",
        ],
        "mkt": "Flowering stage. 4-6 weeks to harvest. Watch mandi price trends closely now.",
        "risk": "High humidity during flowering promotes fungal infection and poor fruit set.",
    },
    "Fruiting / Grain filling": {
        "tasks": [
            "Apply potassium at MOP 25 kg/ha to improve fruit and grain quality.",
            "Monitor daily for fruit borer, mite, and aphid damage. Scout early mornings.",
            "Reduce irrigation slightly - excess water dilutes sugar in fruits.",
            "Spray Calcium Nitrate at 2g/litre to prevent blossom-end rot in tomato and chilli.",
            "Scout for fungal diseases - apply preventive fungicide if weather is humid or wet.",
            "Begin contacting aggregators, cooperatives, and mandi agents for price comparison.",
            "Arrange packaging material - crates, gunny bags, or cartons as needed.",
        ],
        "mkt": "Harvest approaching. Begin price negotiation now. Check if cold storage is available nearby.",
        "risk": "Excessive rain during fruit fill causes splitting and invites fungal rots. Ensure drainage.",
    },
    "Maturity / Pre-harvest": {
        "tasks": [
            "Check maturity indicators - colour change, firmness, grain hardness.",
            "Stop irrigation 7-10 days before harvest to improve keeping quality.",
            "Apply pre-harvest Carbendazim spray at 1g/litre to prevent post-harvest rots.",
            "Book harvesting labour, crates, and transport vehicles in advance.",
            "Harvest during early morning (5-8 AM) to reduce field heat stress.",
            "Grade produce on-farm - remove damaged and over-ripe units before transport.",
            "Contact multiple mandis and compare prices before deciding where to sell.",
        ],
        "mkt": "Harvest imminent. Lock in a buyer or mandi before cutting to avoid distress selling.",
        "risk": "Delayed harvest causes over-maturity, cracking, and rapid quality loss. Do not wait.",
    },
}


# ---------------------------------------------------------------------------
# TRANSLATIONS
# ---------------------------------------------------------------------------

TRANSLATIONS = {
    "English": {
        "s1": "Soil Health Summary", "s2": "Suitable Crops", "s3": "Fertiliser Plan",
        "s4": "3-Season Improvement Plan",
        "s5": "Consult your local Krishi Vigyan Kendra (KVK) for detailed guidance.",
        "d1": "Diagnosis", "d2": "Why This Diagnosis", "d3": "Immediate Action (24-48 hours)",
        "d4": "Treatment Plan", "d5": "Prevention Next Season",
        "d6": "For confirmation, contact your local agriculture extension officer.",
        "p1": "Overall Risk", "p2": "Chemical Analysis", "p3": "Health Risks",
        "p4": "Soil and Environment", "p5": "Safer IPM Alternatives", "p6": "Recommended Schedule",
        "p7": "Contact your nearest KVK for a full IPM plan.",
        "h1": "Spoilage Risk", "h2": "Top Risk Factors", "h3": "Immediate Actions",
        "h4": "Optimal Sell Window", "h5": "Storage Improvements", "h6": "Price Strategy",
        "w1": "Your 7-Day Plan", "w2": "Weather Advisory", "w3": "Market Watch", "w4": "Key Risk This Week",
        "w5": "General guidance based on ICAR guidelines. Local conditions may vary.",
        "ph": "pH", "nit": "Nitrogen", "pho": "Phosphorus", "pot": "Potassium",
        "om": "Organic Matter", "conf": "Confidence",
    },
    "Hindi": {
        "s1": "मिट्टी स्वास्थ्य सारांश", "s2": "उपयुक्त फसलें", "s3": "उर्वरक योजना",
        "s4": "3-मौसम सुधार योजना",
        "s5": "विस्तृत मार्गदर्शन के लिए अपने KVK से संपर्क करें।",
        "d1": "निदान", "d2": "यह निदान क्यों", "d3": "तुरंत कदम (24-48 घंटे)",
        "d4": "उपचार योजना", "d5": "अगले मौसम में रोकथाम",
        "d6": "पुष्टि के लिए अपने कृषि विस्तार अधिकारी से संपर्क करें।",
        "p1": "कुल जोखिम", "p2": "रासायनिक विश्लेषण", "p3": "स्वास्थ्य जोखिम",
        "p4": "मिट्टी व पर्यावरण", "p5": "सुरक्षित IPM विकल्प", "p6": "अनुशंसित कार्यक्रम",
        "p7": "पूर्ण IPM योजना के लिए निकटतम KVK से संपर्क करें।",
        "h1": "नुकसान का जोखिम", "h2": "मुख्य जोखिम", "h3": "तुरंत कदम",
        "h4": "बेचने का सही समय", "h5": "भंडारण सुधार", "h6": "मूल्य रणनीति",
        "w1": "आपकी 7-दिन की योजना", "w2": "मौसम सलाह", "w3": "बाजार जानकारी", "w4": "इस सप्ताह मुख्य जोखिम",
        "w5": "ICAR दिशानिर्देशों पर आधारित सामान्य मार्गदर्शन।",
        "ph": "pH", "nit": "नाइट्रोजन", "pho": "फास्फोरस", "pot": "पोटेशियम",
        "om": "जैव पदार्थ", "conf": "विश्वास स्तर",
    },
    "Kannada": {
        "s1": "ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಸಾರಾಂಶ", "s2": "ಸೂಕ್ತ ಬೆಳೆಗಳು", "s3": "ಗೊಬ್ಬರ ಯೋಜನೆ",
        "s4": "3-ಋತು ಸುಧಾರಣಾ ಯೋಜನೆ",
        "s5": "ವಿವರವಾದ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ನಿಮ್ಮ KVK ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        "d1": "ರೋಗ ನಿರ್ಧಾರಣೆ", "d2": "ಈ ನಿರ್ಧಾರಣೆ ಏಕೆ", "d3": "ತಕ್ಷಣದ ಕ್ರಮ (24-48 ಗಂ)",
        "d4": "ಚಿಕಿತ್ಸಾ ಯೋಜನೆ", "d5": "ಮುಂದಿನ ಋತು ತಡೆಗಟ್ಟುವಿಕೆ",
        "d6": "ದೃಢೀಕರಣಕ್ಕಾಗಿ ನಿಮ್ಮ ಕೃಷಿ ವಿಸ್ತರಣಾ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        "p1": "ಒಟ್ಟಾರೆ ಅಪಾಯ", "p2": "ರಾಸಾಯನಿಕ ವಿಶ್ಲೇಷಣೆ", "p3": "ಆರೋಗ್ಯ ಅಪಾಯ",
        "p4": "ಮಣ್ಣು ಮತ್ತು ಪರಿಸರ", "p5": "ಸುರಕ್ಷಿತ IPM ಪರ್ಯಾಯ", "p6": "ಶಿಫಾರಸು ವೇಳಾಪಟ್ಟಿ",
        "p7": "ಸಂಪೂರ್ಣ IPM ಯೋಜನೆಗಾಗಿ ನಿಕಟ KVK ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        "h1": "ಹಾಳಾಗುವ ಅಪಾಯ", "h2": "ಮುಖ್ಯ ಅಪಾಯ ಅಂಶ", "h3": "ತಕ್ಷಣದ ಕ್ರಮ",
        "h4": "ಮಾರಾಟದ ಸರಿಯಾದ ಸಮಯ", "h5": "ಸಂಗ್ರಹ ಸುಧಾರಣೆ", "h6": "ಬೆಲೆ ತಂತ್ರ",
        "w1": "ನಿಮ್ಮ 7-ದಿನದ ಯೋಜನೆ", "w2": "ಹವಾಮಾನ ಸಲಹೆ", "w3": "ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ", "w4": "ಈ ವಾರ ಮುಖ್ಯ ಅಪಾಯ",
        "w5": "ICAR ಮಾರ್ಗದರ್ಶಿ ಸೂತ್ರಗಳ ಆಧಾರದ ಸಾಮಾನ್ಯ ಸಲಹೆ.",
        "ph": "pH", "nit": "ಸಾರಜನಕ", "pho": "ರಂಜಕ", "pot": "ಪೊಟ್ಯಾಷಿಯಂ",
        "om": "ಸಾವಯವ ಪದಾರ್ಥ", "conf": "ವಿಶ್ವಾಸ ಮಟ್ಟ",
    },
    "Tamil": {
        "s1": "மண் ஆரோக்கிய சுருக்கம்", "s2": "பொருத்தமான பயிர்கள்", "s3": "உர திட்டம்",
        "s4": "3-சீசன் மேம்பாட்டு திட்டம்",
        "s5": "விரிவான வழிகாட்டுதலுக்கு உங்கள் KVK ஐ தொடர்பு கொள்ளவும்.",
        "d1": "நோய் கண்டறிதல்", "d2": "இந்த கண்டறிதல் ஏன்", "d3": "உடனடி நடவடிக்கை (24-48 மணி)",
        "d4": "சிகிச்சை திட்டம்", "d5": "அடுத்த சீசன் தடுப்பு",
        "d6": "உறுதிப்படுத்தலுக்கு உங்கள் விரிவாக்க அதிகாரியை தொடர்பு கொள்ளவும்.",
        "p1": "மொத்த அபாயம்", "p2": "இரசாயன பகுப்பாய்வு", "p3": "சுகாதார அபாயம்",
        "p4": "மண் மற்றும் சுற்றுச்சூழல்", "p5": "பாதுகாப்பான IPM மாற்றுகள்", "p6": "பரிந்துரைக்கப்பட்ட அட்டவணை",
        "p7": "முழு IPM திட்டத்திற்கு அருகிலுள்ள KVK ஐ தொடர்பு கொள்ளவும்.",
        "h1": "கேடு அபாயம்", "h2": "முக்கிய அபாய காரணிகள்", "h3": "உடனடி நடவடிக்கைகள்",
        "h4": "சிறந்த விற்பனை நேரம்", "h5": "சேமிப்பு மேம்பாடுகள்", "h6": "விலை மூலோபாயம்",
        "w1": "உங்கள் 7-நாள் திட்டம்", "w2": "வானிலை ஆலோசனை", "w3": "சந்தை தகவல்", "w4": "இந்த வாரம் முக்கிய அபாயம்",
        "w5": "ICAR வழிகாட்டுதல்களின் பொதுவான ஆலோசனை.",
        "ph": "pH", "nit": "நைட்ரஜன்", "pho": "பாஸ்பரஸ்", "pot": "பொட்டாசியம்",
        "om": "கரிம பொருள்", "conf": "நம்பிக்கை நிலை",
    },
}


def get_translation(lang: str) -> dict:
    """Return the translation dict for a language code, defaulting to English."""
    return TRANSLATIONS.get(lang, TRANSLATIONS["English"])


def find_in_range(value: float, ranges: dict):
    """Given a value and a dict of (low, high, label, advice) tuples, return
    the matching tuple, or None if no range matches."""
    for r in ranges.values():
        low, high = r[0], r[1]
        if low <= value < high:
            return r
    return None
