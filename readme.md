# 🌍 ECOSPHERE - COMPLETE IMPLEMENTATION GUIDE FOR TRAE AI

**⚠️ IMPORTANT: This prompt is split into 4 parts due to length. Please read all parts sequentially before starting implementation.**

---

## PART 1: PROJECT OVERVIEW & ARCHITECTURE

### I. PROJECT VISION

Ecosphere is an **AI-powered environmental sustainability platform** that unifies carbon tracking, energy monitoring, and waste classification into a single, gamified ecosystem. It moves beyond simple tracking to foster **measurable behavior change** through integrated technology.

**Goal:** Build a full-stack proof-of-concept demonstrating complex data flows and third-party AI integration.

**Target Users:** Individuals and communities wanting to measure and reduce their environmental impact.

---

### II. TECHNICAL STACK & ARCHITECTURE

| Component | Technology | Role |
|-----------|-----------|------|
| **Frontend** | React.js, React Router, Tailwind CSS, Three.js, Recharts | User interface, forms, charts, 3D simulation |
| **Backend** | Node.js, Express.js, JWT, Bcrypt | API server, authentication, business logic, AI gateway |
| **Database** | MongoDB (Mongoose ODM) | User data, bills, lifestyle, waste, carbon aggregates, gamification |
| **AI Service** | Google Gemini 2.5 Flash API | Waste image classification (multimodal) |

**Architecture Pattern:**
```
React Frontend (Port 3000)
    ↓ HTTP/REST API
Express Backend (Port 5000)
    ↓ Mongoose ODM
MongoDB Atlas (Cloud)
    +
    ↓ HTTP API
Google Gemini API (External)
```

---

### III. CORE DATA FLOWS

#### **Flow 1: User Authentication** ✅
1. User fills `Login.jsx` or `Signup.jsx`
2. Backend validates credentials, hashes password (Bcrypt), issues JWT
3. Frontend stores token in localStorage
4. All subsequent requests include `Authorization: Bearer <token>` header

#### **Flow 2: Carbon Footprint Calculation** 🔥 (MOST COMPLEX)
This is the **heart of the application** - combines three data sources:

**Step 2A: Electricity Bills**
- User uploads bill via `UploadBill.jsx`
- **Two types:**
  - **Old Bill:** Total kWh only → User selects appliances → Backend uses NILM heuristics (`energyBreakdown.js`) to estimate per-appliance consumption
  - **Smart Bill:** Hourly kWh data → Backend analyzes patterns to detect high-consumption devices
- Backend calculates: `CO₂ = kWh × 0.82 kg` (India emission factor)
- Stores in `Bill` model

**Step 2B: Lifestyle Quiz**
- User completes multi-step quiz in `LifestyleQuiz.jsx` (modeled after footprintcalculator.org)
- Sections: Food, Mobility, Consumer Goods, Water Usage
- Backend (`carbonCalc.js`) converts activities to CO₂:
  - Transport: `km/day × emission_factor × 365`
  - Diet: Fixed annual values (vegan: 1500kg, meat: 2500kg)
  - Shopping, water: Frequency-based calculations
- Stores in `Lifestyle` model

**Step 2C: Waste Classification**
- User uploads waste image via `WasteClassifier.jsx`
- Backend sends image + prompt to **Gemini API**: _"Classify this waste as Recyclable, Compostable, or Landfill"_
- Gemini responds with category + confidence
- Backend calculates CO₂ impact (recyclable saves CO₂, landfill emits CO₂)
- Stores in `Waste` model
- Awards 5 eco-points to user

**Step 2D: Aggregation**
- User triggers `POST /api/carbon/calculate`
- Backend fetches all Bills + Lifestyle + Waste data
- Aggregates: `Total CO₂ = Energy + Transport + Lifestyle - Waste_Saved`
- Compares to national average (1900 kg/year)
- Generates 3 personalized recommendations
- Stores in `CarbonFootprint` model
- Returns breakdown to frontend for visualization

#### **Flow 3: Gamification & Engagement**
- Points awarded for actions (upload bill: 10pts, quiz: 20pts, waste: 5pts)
- Badges auto-assigned at thresholds (50pts, 100pts, 250pts, 500pts)
- Leaderboard ranks users by eco-points
- Eco-tips and Google Maps integration for recycling centers

---

### IV. PROJECT FOLDER STRUCTURE

```
Ecosphere/
│
├── backend/                      # Node.js + Express API
│   ├── server.js                 # Main entry point
│   ├── .env                      # Environment variables (NOT in git)
│   │
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   │
│   ├── models/                   # Mongoose schemas
│   │   ├── User.js               # { name, email, password, ecoPoints, badges, totalCO2Saved }
│   │   ├── Bill.js               # { user, billType, totalUnits, appliances, hourlyData, CO2 }
│   │   ├── Lifestyle.js          # { user, transport, diet, shopping, wasteHabits, waterUsage, CO2 }
│   │   ├── Waste.js              # { user, imageUrl, classification, co2Impact }
│   │   └── CarbonFootprint.js    # { user, totalCO2, breakdown, recommendations }
│   │
│   ├── controllers/              # Business logic
│   │   ├── authController.js     # signup, login, getMe
│   │   ├── billController.js     # uploadBill, getBills, getBillById, deleteBill
│   │   ├── lifestyleController.js # submitQuiz, getLifestyleData, getQuizQuestions
│   │   ├── wasteController.js    # classifyWaste (Gemini API), getWasteHistory, getStats
│   │   └── carbonController.js   # calculateFootprint, getFootprint, getHistory, getSimulation
│   │
│   ├── routes/                   # Express route definitions
│   │   ├── authRoutes.js         # /api/auth/signup, /api/auth/login, /api/auth/me
│   │   ├── billRoutes.js         # /api/bills (CRUD)
│   │   ├── lifestyleRoutes.js    # /api/lifestyle, /api/lifestyle/questions
│   │   ├── wasteRoutes.js        # /api/waste/classify, /api/waste, /api/waste/stats
│   │   └── carbonRoutes.js       # /api/carbon/calculate, /api/carbon, /api/carbon/simulation
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification (protect routes)
│   │   ├── uploadMiddleware.js   # Multer file upload config
│   │   └── errorHandler.js       # Global error handling
│   │
│   ├── utils/
│   │   ├── carbonCalc.js         # CO₂ calculation formulas & emission factors
│   │   └── energyBreakdown.js    # NILM appliance estimation algorithms
│   │
│   └── uploads/                  # Temporary image storage (create if missing)
│
├── frontend/                     # React application
│   ├── public/
│   │   └── index.html
│   │
│   └── src/
│       ├── assets/               # Images, icons, logos
│       │
│       ├── components/           # Reusable UI components
│       │   ├── Navbar.jsx        # Top nav with user menu + logout
│       │   ├── Sidebar.jsx       # Dashboard sidebar (optional)
│       │   ├── DashboardCard.jsx # Metric display card
│       │   ├── FileUpload.jsx    # Drag-drop image upload
│       │   ├── Loader.jsx        # Loading spinner
│       │   ├── ChartComponent.jsx # Recharts wrapper
│       │   ├── ProtectedRoute.jsx # Auth guard for private routes
│       │   └── Footer.jsx
│       │
│       ├── pages/                # Main application pages
│       │   ├── LandingPage.jsx   # Marketing page (hero, features, CTA)
│       │   ├── Login.jsx         # Email/password login form
│       │   ├── Signup.jsx        # Registration form
│       │   ├── Dashboard.jsx     # Overview: CO₂ total, bills, waste, quick actions
│       │   ├── UploadBill.jsx    # Old/Smart bill upload form
│       │   ├── WasteClassifier.jsx # Image upload → Gemini classification
│       │   ├── LifestyleQuiz.jsx # Multi-step quiz (transport, diet, shopping, waste, water)
│       │   ├── CarbonFootprint.jsx # Total CO₂ breakdown + recommendations
│       │   ├── Simulation.jsx    # 3D globe (THREE.JS - user will provide code)
│       │   ├── Analytics.jsx     # Charts: trends, history, comparisons
│       │   └── ResourcesTips.jsx # Static eco-tips and resources
│       │
│       ├── context/              # React Context API
│       │   ├── AuthContext.js    # User state, login/logout, token management
│       │   └── ThemeContext.js   # Dark/light mode (optional)
│       │
│       ├── utils/
│       │   ├── api.js            # Axios instance with base URL + interceptors
│       │   └── helpers.js        # Date formatting, number formatting
│       │
│       ├── App.js                # Main component with <Routes>
│       ├── index.js              # ReactDOM.render entry point
│       └── styles/
│           └── global.css        # Global styles + Tailwind imports
│
└── .gitignore                    # Exclude node_modules, .env, uploads/
```

---

### V. DEVELOPMENT PRIORITIES (CRITICAL ORDER)

**🔴 Phase 1: Foundation (DO THIS FIRST)**
1. Set up MongoDB connection (`config/db.js`)
2. Create all 5 database models (User, Bill, Lifestyle, Waste, CarbonFootprint)
3. Implement authentication (signup, login, JWT middleware)
4. Test auth endpoints with Postman

**🟡 Phase 2: Core Features (MAIN FOCUS)**
5. Build bill upload logic (old + smart bill types)
6. Implement lifestyle quiz backend + calculations
7. Integrate **Gemini API** for waste classification
8. Build carbon footprint aggregation endpoint
9. Create all frontend pages (Dashboard, Upload, Quiz, Waste, Footprint)
10. Connect frontend to backend APIs
11. Test complete data flow: Login → Upload Bill → Take Quiz → Classify Waste → View Footprint

**🟢 Phase 3: Visualization & Polish**
12. Build Analytics page with Recharts (line/bar/pie charts)
13. Implement gamification (points, badges, leaderboard)
14. Add error handling, loading states, notifications
15. **DEFER: Simulation.jsx** (3D globe with Three.js - user will provide code later)

---

### VI. KEY TECHNICAL DECISIONS

**Why Google Gemini API (not Flask ML)?**
- Gemini 2.5 Flash supports **multimodal inputs** (text + images)
- No need to train/host custom models
- Faster development for proof-of-concept
- Can upgrade to custom model later if needed

**Why NILM for Appliance Estimation?**
- Users often only have total kWh (old bills)
- NILM = Non-Intrusive Load Monitoring (estimates usage without smart meters)
- Uses appliance power ratings + user-reported hours to distribute total consumption

**Why NoSQL (MongoDB)?**
- Flexible schemas for evolving data models
- Nested documents (e.g., appliance arrays in Bill model)
- Easy aggregation for carbon calculations
- Scales well for future features (challenges, social feed)

---

**END OF PART 1**  
**➡️ CONTINUE TO PART 2: DATABASE SCHEMAS & MODELS**

# 🌍 ECOSPHERE - PART 2: DATABASE SCHEMAS & BACKEND LOGIC

**⚠️ READ PART 1 FIRST - This continues from the architecture overview**

---

## I. DATABASE MODELS (DETAILED SCHEMAS)

### 1. User Model (`models/User.js`)

**Purpose:** Store user credentials, gamification data, and profile

```javascript
{
  name: String (required, trim),
  email: String (required, unique, lowercase, validated),
  password: String (required, min 6 chars, hashed with bcrypt),
  
  // Gamification
  ecoPoints: Number (default: 0),
  badges: [{
    name: String,           // e.g., "Eco Warrior"
    icon: String,           // emoji or icon class
    earnedAt: Date
  }],
  totalCO2Saved: Number (default: 0), // kg CO₂ saved through recycling/composting
  
  createdAt: Date (default: Date.now)
}
```

**Key Features:**
- **Pre-save hook:** Automatically hashes password before saving
- **Instance method:** `matchPassword(enteredPassword)` → returns boolean
- **Password field:** `select: false` (excluded from queries by default)

**Point Rewards:**
- Upload bill: +10 points
- Complete quiz: +20 points
- Classify waste: +5 points

**Badge Thresholds:**
- 🌱 Green Beginner: 50 points
- ♻️ Recycling Champion: 100 points
- 🌟 Eco Warrior: 250 points
- 🏆 Planet Protector: 500 points

---

### 2. Bill Model (`models/Bill.js`)

**Purpose:** Store electricity bill data and calculated breakdowns

```javascript
{
  user: ObjectId (ref: 'User', required),
  
  billType: 'old' | 'smart' (required),
  totalUnits: Number (required), // kWh consumed
  billAmount: Number,            // optional, for cost analysis
  billingPeriod: {
    startDate: Date,
    endDate: Date
  },
  
  // FOR OLD BILLS (manual appliance entry)
  appliances: [{
    name: String,              // e.g., "AC", "Refrigerator"
    quantity: Number,          // how many of this appliance
    avgHoursPerDay: Number     // usage hours
  }],
  
  // FOR SMART BILLS (hourly consumption data)
  hourlyData: [{
    hour: Number (0-23),
    consumption: Number        // kWh for that hour
  }],
  
  // CALCULATED DATA (generated by backend)
  applianceBreakdown: [{
    appliance: String,         // e.g., "AC"
    estimatedUnits: Number,    // kWh
    percentage: Number,        // % of total
    estimatedCO2: Number       // kg CO₂
  }],
  
  totalCO2Emission: Number (default: 0), // kg CO₂
  uploadedAt: Date (default: Date.now)
}
```

**Calculation Logic:**

**For Old Bills:**
```javascript
// User provides: totalUnits=450, appliances=[{name:"AC", quantity:2, hours:8}, ...]
// Backend uses APPLIANCE_DATABASE (energyBreakdown.js):
//   AC: 1500W, default 8hrs
//   Refrigerator: 150W, default 24hrs
//   TV: 100W, default 5hrs
//
// Calculate theoretical consumption:
//   AC: (1500W × 8hrs × 2 units) / 1000 = 24 kWh/day × 30 = 720 kWh/month
//   Fridge: (150W × 24hrs × 1) / 1000 = 3.6 kWh/day × 30 = 108 kWh/month
//   TV: (100W × 5hrs × 2) / 1000 = 1 kWh/day × 30 = 30 kWh/month
//   Total theoretical: 858 kWh
//
// Scale to actual totalUnits:
//   Scale factor = 450 / 858 = 0.524
//   AC actual = 720 × 0.524 = 377 kWh (84%)
//   Fridge actual = 108 × 0.524 = 57 kWh (13%)
//   TV actual = 30 × 0.524 = 16 kWh (3%)
//
// CO₂ = 450 kWh × 0.82 = 369 kg CO₂
```

**For Smart Bills:**
```javascript
// User provides hourlyData: [{hour: 0, consumption: 1.2}, {hour: 1, consumption: 1.1}, ...]
// Backend analyzes patterns:
//   1. Base Load = minimum consumption (always-on devices: router, fridge)
//   2. Day vs Night = detect AC usage (higher during day)
//   3. Peaks = water heater, washing machine (spike hours)
//
// Example output:
//   - Always-On Devices: 50 kWh (11%)
//   - AC/Cooling: 300 kWh (67%)
//   - High Power Appliances: 100 kWh (22%)
```

---

### 3. Lifestyle Model (`models/Lifestyle.js`)

**Purpose:** Store lifestyle quiz responses and calculated CO₂

**Quiz Design:** Modeled after **footprintcalculator.org** with 5 sections

```javascript
{
  user: ObjectId (ref: 'User', required),
  
  // SECTION 1: TRANSPORT
  transport: {
    primaryMode: 'car' | 'bike' | 'public_transport' | 'walk' | 'cycle',
    kmPerDay: Number (required),
    fuelType: 'petrol' | 'diesel' | 'electric' | 'cng' | 'none'
  },
  
  // SECTION 2: DIET
  diet: {
    type: 'vegan' | 'vegetarian' | 'pescatarian' | 'meat_eater',
    mealsPerWeek: Number (optional, for future refinement)
  },
  
  // SECTION 3: SHOPPING
  shopping: {
    clothingFrequency: 'rarely' | 'monthly' | 'weekly' | 'daily',
    buyLocal: Boolean (default: false)
  },
  
  // SECTION 4: WASTE HABITS
  wasteHabits: {
    recyclesRegularly: Boolean (default: false),
    compostsWaste: Boolean (default: false),
    usesReusables: Boolean (default: false)
  },
  
  // SECTION 5: WATER USAGE
  waterUsage: {
    showerMinutes: Number,
    usesRainwater: Boolean (default: false)
  },
  
  // CALCULATED DATA
  totalCO2Emission: Number (default: 0), // kg CO₂ per year
  breakdown: {
    transport: Number,
    diet: Number,
    shopping: Number,
    water: Number
  },
  
  submittedAt: Date (default: Date.now)
}
```

**Calculation Formulas (in `utils/carbonCalc.js`):**

```javascript
// TRANSPORT (Annual)
car_petrol:    kmPerDay × 0.192 kg/km × 365 days
car_diesel:    kmPerDay × 0.171 kg/km × 365 days
car_electric:  kmPerDay × 0.053 kg/km × 365 days
bike_petrol:   kmPerDay × 0.084 kg/km × 365 days
public:        kmPerDay × 0.089 kg/km × 365 days
walk/cycle:    0 kg

// DIET (Annual - Fixed Values)
vegan:         1500 kg CO₂
vegetarian:    1700 kg CO₂
pescatarian:   1900 kg CO₂
meat_eater:    2500 kg CO₂

// SHOPPING (Annual)
rarely:        50 kg CO₂
monthly:       200 kg CO₂
weekly:        500 kg CO₂
daily:         1000 kg CO₂
// Reduce by 20% if buyLocal = true

// WATER (Annual)
showerMinutes × 0.5 kg/min × 365 days
// Reduce by 30% if usesRainwater = true

// TOTAL = transport + diet + shopping + water
```

---

### 4. Waste Model (`models/Waste.js`)

**Purpose:** Store waste classification results from Gemini API

```javascript
{
  user: ObjectId (ref: 'User', required),
  
  imageUrl: String (required), // Path to uploaded image
  
  classification: {
    category: 'recyclable' | 'compostable' | 'landfill' | 'hazardous',
    confidence: Number (0-1),  // From Gemini API
    specificType: String       // e.g., "plastic bottle", "food waste"
  },
  
  estimatedWeight: Number (default: 0.5 kg), // Assume 0.5kg per item
  
  co2Impact: Number, // Positive = saved, Negative = emitted
  // recyclable:  +0.5 kg CO₂ saved
  // compostable: +0.3 kg CO₂ saved
  // landfill:    -0.8 kg CO₂ emitted
  // hazardous:   -1.2 kg CO₂ emitted
  
  disposalTip: String, // Generated based on category
  
  classifiedAt: Date (default: Date.now)
}
```

**Disposal Tips (Hardcoded in Backend):**
```javascript
recyclable:  "Great! Place this in your blue recycling bin. Make sure it's clean and dry."
compostable: "Perfect for composting! Add it to your compost bin or garden."
landfill:    "This should go in the general waste bin. Consider reducing such items."
hazardous:   "⚠️ Requires special disposal. Contact your local waste facility."
```

---

### 5. CarbonFootprint Model (`models/CarbonFootprint.js`)

**Purpose:** Aggregate data from Bills, Lifestyle, and Waste into one score

```javascript
{
  user: ObjectId (ref: 'User', required),
  
  // REFERENCES (for data traceability)
  bills: [ObjectId] (ref: 'Bill'),
  lifestyle: ObjectId (ref: 'Lifestyle'),
  wasteEntries: [ObjectId] (ref: 'Waste'),
  
  // AGGREGATED TOTALS
  totalCO2: Number (required), // kg CO₂ per year
  breakdown: {
    energy: Number,    // From bills
    transport: Number, // From lifestyle
    lifestyle: Number, // Diet + shopping + water
    waste: Number      // CO₂ emitted (positive if landfill dominant)
  },
  
  // COMPARISON TO NATIONAL AVERAGE
  comparedToAverage: {
    percentage: Number, // e.g., +122% means 122% above average
    category: 'excellent' | 'good' | 'average' | 'needs_improvement' | 'critical'
  },
  
  // AUTO-GENERATED RECOMMENDATIONS
  recommendations: [{
    category: String,         // e.g., "Transport"
    action: String,           // e.g., "Carpool 2x/week"
    potentialSavings: Number  // kg CO₂ saved if action taken
  }],
  
  calculatedAt: Date (default: Date.now),
  periodStart: Date,
  periodEnd: Date
}
```

**Aggregation Logic (in `controllers/carbonController.js`):**

```javascript
// 1. Fetch all user's bills
const bills = await Bill.find({ user: userId });
const energyCO2 = bills.reduce((sum, bill) => sum + bill.totalCO2Emission, 0);

// 2. Fetch lifestyle data
const lifestyle = await Lifestyle.findOne({ user: userId });
const lifestyleCO2 = lifestyle ? lifestyle.totalCO2Emission : 0;
const transportCO2 = lifestyle?.breakdown?.transport || 0;

// 3. Fetch waste entries
const wasteEntries = await Waste.find({ user: userId });
const wasteCO2 = wasteEntries.reduce((sum, w) => sum + w.co2Impact, 0);

// 4. Calculate total
// Note: Positive waste impact = saved CO₂, so we SUBTRACT it
const totalCO2 = energyCO2 + lifestyleCO2 - wasteCO2;

// 5. Compare to average (India: 1900 kg/year)
const percentage = ((totalCO2 - 1900) / 1900) * 100;
let category;
if (percentage < -30) category = 'excellent';
else if (percentage < 0) category = 'good';
else if (percentage < 20) category = 'average';
else if (percentage < 50) category = 'needs_improvement';
else category = 'critical';

// 6. Generate recommendations
const recommendations = [];
if (energyCO2 > 500) {
  recommendations.push({
    category: 'Energy',
    action: 'Switch to LED bulbs and unplug devices when not in use',
    potentialSavings: 100
  });
}
if (transportCO2 > 1000) {
  recommendations.push({
    category: 'Transport',
    action: 'Try carpooling or public transport 2 days a week',
    potentialSavings: 200
  });
}

// 7. Save to CarbonFootprint model
```

---

## II. CARBON CALCULATION UTILITIES

### File: `utils/carbonCalc.js`

**Emission Factors (India-specific):**

```javascript
const EMISSION_FACTORS = {
  // Electricity: kg CO₂ per kWh
  electricity: 0.82,
  
  // Transport: kg CO₂ per km
  transport: {
    car_petrol: 0.192,
    car_diesel: 0.171,
    car_electric: 0.053,
    car_cng: 0.156,
    bike_petrol: 0.084,
    public_transport: 0.089,
    walk: 0,
    cycle: 0
  },
  
  // Diet: kg CO₂ per year
  diet: {
    vegan: 1500,
    vegetarian: 1700,
    pescatarian: 1900,
    meat_eater: 2500
  },
  
  // Waste: kg CO₂ saved/emitted per kg waste
  waste: {
    recyclable: 0.5,   // SAVED
    compostable: 0.3,  // SAVED
    landfill: 0.8,     // EMITTED
    hazardous: 1.2     // EMITTED
  },
  
  // Shopping: kg CO₂ per year
  shopping: {
    rarely: 50,
    monthly: 200,
    weekly: 500,
    daily: 1000
  }
};
```

**Key Functions:**

```javascript
// 1. Calculate electricity CO₂
calculateElectricityCO2(unitsKWh) {
  return unitsKWh * 0.82;
}

// 2. Calculate transport CO₂ (annual)
calculateTransportCO2(mode, kmPerDay, fuelType) {
  const key = mode === 'car' || mode === 'bike' 
    ? `${mode}_${fuelType}` 
    : mode;
  const dailyCO2 = EMISSION_FACTORS.transport[key] * kmPerDay;
  return dailyCO2 * 365;
}

// 3. Calculate lifestyle CO₂ (returns total + breakdown)
calculateLifestyleCO2(lifestyleData) {
  const breakdown = {
    transport: calculateTransportCO2(...),
    diet: EMISSION_FACTORS.diet[lifestyleData.diet.type],
    shopping: EMISSION_FACTORS.shopping[lifestyleData.shopping.frequency],
    water: lifestyleData.waterUsage.showerMinutes * 0.5 * 365
  };
  
  // Apply modifiers
  if (lifestyleData.shopping.buyLocal) breakdown.shopping *= 0.8;
  if (lifestyleData.waterUsage.usesRainwater) breakdown.water *= 0.7;
  
  const total = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
  return { total, breakdown };
}

// 4. Calculate waste CO₂ impact
calculateWasteCO2(category, weightKg) {
  if (category === 'recyclable' || category === 'compostable') {
    return weightKg * EMISSION_FACTORS.waste[category]; // Positive = saved
  } else {
    return -1 * weightKg * EMISSION_FACTORS.waste[category]; // Negative = emitted
  }
}
```

---

### File: `utils/energyBreakdown.js`

**NILM (Non-Intrusive Load Monitoring) Implementation**

**Appliance Database:**

```javascript
const APPLIANCE_DATABASE = {
  'AC': { watts: 1500, defaultHours: 8 },
  'Refrigerator': { watts: 150, defaultHours: 24 },
  'Washing Machine': { watts: 500, defaultHours: 1 },
  'TV': { watts: 100, defaultHours: 5 },
  'Fan': { watts: 75, defaultHours: 12 },
  'Light Bulbs': { watts: 60, defaultHours: 6 },
  'Water Heater': { watts: 2000, defaultHours: 2 },
  'Microwave': { watts: 1200, defaultHours: 0.5 },
  'Laptop': { watts: 50, defaultHours: 6 },
  'Desktop': { watts: 200, defaultHours: 6 },
  'Iron': { watts: 1000, defaultHours: 0.5 },
  'Router': { watts: 10, defaultHours: 24 }
};
```

**Algorithm for Old Bills:**

```javascript
estimateApplianceBreakdown(totalUnits, userAppliances) {
  // userAppliances = [{ name: 'AC', quantity: 2, avgHoursPerDay: 8 }, ...]
  
  let totalEstimated = 0;
  const estimates = [];
  
  // Step 1: Calculate theoretical consumption
  for (const app of userAppliances) {
    const appData = APPLIANCE_DATABASE[app.name];
    const hours = app.avgHoursPerDay || appData.defaultHours;
    const qty = app.quantity || 1;
    
    const dailyKWh = (appData.watts * hours * qty) / 1000;
    const monthlyKWh = dailyKWh * 30;
    
    estimates.push({
      appliance: app.name,
      estimatedUnits: monthlyKWh,
      watts: appData.watts,
      hoursPerDay: hours,
      quantity: qty
    });
    
    totalEstimated += monthlyKWh;
  }
  
  // Step 2: Normalize to actual totalUnits
  const scaleFactor = totalUnits / totalEstimated;
  
  const breakdown = estimates.map(item => ({
    appliance: item.appliance,
    estimatedUnits: item.estimatedUnits * scaleFactor,
    percentage: ((item.estimatedUnits * scaleFactor) / totalUnits) * 100,
    estimatedCO2: (item.estimatedUnits * scaleFactor) * 0.82
  }));
  
  return breakdown;
}
```

**Algorithm for Smart Bills:**

```javascript
analyzeSmartBill(hourlyData) {
  // hourlyData = [{ hour: 0, consumption: 1.2 }, { hour: 1, consumption: 1.1 }, ...]
  
  const breakdown = [];
  
  // Step 1: Find base load (always-on devices)
  const minConsumption = Math.min(...hourlyData.map(h => h.consumption));
  const baseLoad = minConsumption;
  
  breakdown.push({
    appliance: 'Always-On Devices (Router, Fridge)',
    estimatedUnits: baseLoad * 24,
    percentage: (baseLoad * 24 / hourlyData.reduce((sum, h) => sum + h.consumption, 0)) * 100,
    estimatedCO2: baseLoad * 24 * 0.82
  });
  
  // Step 2: Detect day vs night patterns (AC usage)
  const nightHours = hourlyData.filter(h => h.hour >= 22 || h.hour <= 6);
  const dayHours = hourlyData.filter(h => h.hour > 6 && h.hour < 22);
  
  const avgNight = nightHours.reduce((sum, h) => sum + h.consumption, 0) / nightHours.length;
  const avgDay = dayHours.reduce((sum, h) => sum + h.consumption, 0) / dayHours.length;
  
  if (avgDay > avgNight * 1.5) {
    const acUsage = (avgDay - avgNight) * 16; // 16 daytime hours
    breakdown.push({
      appliance: 'AC/Cooling',
      estimatedUnits: acUsage,
      percentage: (acUsage / hourlyData.reduce((sum, h) => sum + h.consumption, 0)) * 100,
      estimatedCO2: acUsage * 0.82
    });
  }
  
  // Step 3: Detect peaks (water heater, washing machine)
  const peakThreshold = avgDay * 1.3;
  const peakHours = hourlyData.filter(h => h.consumption > peakThreshold);
  
  if (peakHours.length > 0) {
    const peakUsage = peakHours.reduce((sum, h) => sum + (h.consumption - avgDay), 0);
    breakdown.push({
      appliance: 'High Power Appliances (Heater, Washer)',
      estimatedUnits: peakUsage,
      percentage: (peakUsage / hourlyData.reduce((sum, h) => sum + h.consumption, 0)) * 100,
      estimatedCO2: peakUsage * 0.82
    });
  }
  
  return breakdown;
}
```

---

**END OF PART 2**  
**➡️ CONTINUE TO PART 3: API ENDPOINTS & GEMINI INTEGRATION**

# 🌍 ECOSPHERE - PART 3: API ENDPOINTS & GEMINI INTEGRATION

**⚠️ READ PARTS 1 & 2 FIRST - This covers the complete API layer**

---

## I. COMPLETE API SPECIFICATION

### Authentication Routes (`/api/auth`)

#### 1. POST /api/auth/signup
```javascript
REQUEST:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepass123"
}

RESPONSE (201):
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "ecoPoints": 0,
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### 2. POST /api/auth/login
```javascript
REQUEST:
{
  "email": "john@example.com",
  "password": "securepass123"
}

RESPONSE (200):
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "ecoPoints": 150,
    "totalCO2Saved": 12.5,
    "badges": [{ "name": "Eco Warrior", "icon": "🌟" }],
    "token": "eyJhbGci..."
  }
}
```

#### 3. GET /api/auth/me (Protected)
**Headers:** `Authorization: Bearer <token>`

```javascript
RESPONSE (200):
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "ecoPoints": 150,
    "badges": [...],
    "totalCO2Saved": 12.5
  }
}
```

---

### Bill Routes (`/api/bills`)

#### 1. POST /api/bills (Protected)

**Old Bill Example:**
```javascript
REQUEST:
{
  "billType": "old",
  "totalUnits": 450,
  "billAmount": 3200,
  "billingPeriod": {
    "startDate": "2024-10-01",
    "endDate": "2024-10-31"
  },
  "appliances": [
    { "name": "AC", "quantity": 2, "avgHoursPerDay": 8 },
    { "name": "Refrigerator", "quantity": 1, "avgHoursPerDay": 24 },
    { "name": "TV", "quantity": 2, "avgHoursPerDay": 5 }
  ]
}

RESPONSE (201):
{
  "success": true,
  "data": {
    "bill": {
      "_id": "...",
      "totalUnits": 450,
      "totalCO2Emission": 369,
      "applianceBreakdown": [
        {
          "appliance": "AC",
          "estimatedUnits": 288,
          "percentage": 64,
          "estimatedCO2": 236.16
        },
        {
          "appliance": "Refrigerator",
          "estimatedUnits": 72,
          "percentage": 16,
          "estimatedCO2": 59.04
        }
      ]
    },
    "recommendations": [
      {
        "appliance": "AC",
        "tip": "Set AC to 24°C and use timer. Save up to 30% energy.",
        "potentialSavings": 86.4
      }
    ]
  }
}
```

**Smart Bill Example:**
```javascript
REQUEST:
{
  "billType": "smart",
  "totalUnits": 450,
  "hourlyData": [
    { "hour": 0, "consumption": 1.2 },
    { "hour": 1, "consumption": 1.1 },
    ...
    { "hour": 23, "consumption": 2.5 }
  ]
}

RESPONSE: Similar structure with analyzed breakdown
```

#### 2. GET /api/bills (Protected)
```javascript
RESPONSE (200):
{
  "success": true,
  "count": 3,
  "stats": {
    "totalUnitsConsumed": 1350,
    "totalCO2": 1107
  },
  "data": [ /* array of bill objects */ ]
}
```

#### 3. GET /api/bills/:id (Protected)
Returns single bill details

#### 4. DELETE /api/bills/:id (Protected)
Deletes a bill

---

### Lifestyle Routes (`/api/lifestyle`)

#### 1. GET /api/lifestyle/questions (Public)
```javascript
RESPONSE (200):
{
  "success": true,
  "data": {
    "transport": {
      "question": "What is your primary mode of transportation?",
      "options": [
        { "value": "car", "label": "Car" },
        { "value": "bike", "label": "Motorcycle" },
        { "value": "public_transport", "label": "Bus/Metro" },
        { "value": "walk", "label": "Walking" },
        { "value": "cycle", "label": "Bicycle" }
      ],
      "followUp": [...]
    },
    "diet": { /* questions */ },
    "shopping": { /* questions */ },
    "wasteHabits": { /* questions */ },
    "waterUsage": { /* questions */ }
  }
}
```

#### 2. POST /api/lifestyle (Protected)
```javascript
REQUEST:
{
  "transport": {
    "primaryMode": "car",
    "kmPerDay": 30,
    "fuelType": "petrol"
  },
  "diet": {
    "type": "vegetarian"
  },
  "shopping": {
    "clothingFrequency": "monthly",
    "buyLocal": true
  },
  "wasteHabits": {
    "recyclesRegularly": true,
    "compostsWaste": false,
    "usesReusables": true
  },
  "waterUsage": {
    "showerMinutes": 15,
    "usesRainwater": false
  }
}

RESPONSE (201):
{
  "success": true,
  "data": {
    "totalCO2Emission": 3842,
    "breakdown": {
      "transport": 2102.4,
      "diet": 1700,
      "shopping": 160,
      "water": 2737.5
    }
  },
  "message": "Lifestyle data saved. You earned 20 eco points!"
}
```

#### 3. GET /api/lifestyle (Protected)
Returns user's lifestyle data

---

### Waste Routes (`/api/waste`)

#### 1. POST /api/waste/classify (Protected)
**Content-Type:** `multimodal/form-data`  
**Field:** `wasteImage` (file)

```javascript
RESPONSE (201):
{
  "success": true,
  "data": {
    "_id": "...",
    "imageUrl": "/uploads/1699123456-waste.jpg",
    "classification": {
      "category": "recyclable",
      "confidence": 0.89,
      "specificType": "plastic bottle"
    },
    "estimatedWeight": 0.5,
    "co2Impact": 0.25,
    "disposalTip": "Great! Place this in your blue recycling bin. Make sure it's clean and dry."
  },
  "message": "Waste classified! You earned 5 eco points!"
}
```

#### 2. GET /api/waste (Protected)
```javascript
RESPONSE (200):
{
  "success": true,
  "stats": {
    "totalClassified": 12,
    "recyclable": 7,
    "compostable": 3,
    "landfill": 2,
    "hazardous": 0,
    "totalCO2Saved": 3.5
  },
  "count": 12,
  "data": [ /* array of waste objects */ ]
}
```

#### 3. GET /api/waste/stats (Protected)
Returns aggregated waste statistics

---

### Carbon Footprint Routes (`/api/carbon`)

#### 1. POST /api/carbon/calculate (Protected)
**No request body** - aggregates all existing data

```javascript
RESPONSE (200):
{
  "success": true,
  "data": {
    "totalCO2": 4211,
    "breakdown": {
      "energy": 369,
      "transport": 2102.4,
      "lifestyle": 1740,
      "waste": -0.25
    },
    "comparedToAverage": {
      "percentage": 122,
      "category": "needs_improvement"
    },
    "recommendations": [
      {
        "category": "Transport",
        "action": "Try carpooling or public transport 2 days a week",
        "potentialSavings": 200
      },
      {
        "category": "Energy",
        "action": "Switch to LED bulbs and unplug devices",
        "potentialSavings": 100
      },
      {
        "category": "Diet",
        "action": "Reduce meat consumption by 1 meal per week",
        "potentialSavings": 150
      }
    ]
  }
}
```

#### 2. GET /api/carbon (Protected)
Returns calculated carbon footprint

#### 3. GET /api/carbon/history (Protected)
```javascript
RESPONSE (200):
{
  "success": true,
  "data": [
    { "month": "Oct 2024", "totalUnits": 450, "totalCO2": 369, "billCount": 1 },
    { "month": "Nov 2024", "totalUnits": 420, "totalCO2": 344.4, "billCount": 1 }
  ]
}
```

#### 4. GET /api/carbon/simulation (Protected)
```javascript
RESPONSE (200):
{
  "success": true,
  "data": {
    "userCO2": 4211,
    "worldAverage": 1900,
    "impactRatio": 2.22,
    "scenarios": {
      "currentTrend": [
        { "year": 2025, "avgTemp": 1.2, "co2Level": 420, "seaLevel": 0.2 },
        { "year": 2030, "avgTemp": 1.4, "co2Level": 432.5, "seaLevel": 0.35 },
        { "year": 2040, "avgTemp": 1.8, "co2Level": 457.5, "seaLevel": 0.65 }
      ],
      "ifEveryoneLivedLikeYou": [
        { "year": 2025, "avgTemp": 1.2, "co2Level": 420, "seaLevel": 0.2 },
        { "year": 2030, "avgTemp": 1.69, "co2Level": 447.75, "seaLevel": 0.465 },
        { "year": 2040, "avgTemp": 2.28, "co2Level": 502.75, "seaLevel": 0.93 }
      ]
    }
  }
}
```

---

## II. GOOGLE GEMINI API INTEGRATION

### Setup in Backend

**1. Install Google AI SDK:**
```bash
npm install @google/generative-ai
```

**2. Add to `.env`:**
```
GEMINI_API_KEY=your_gemini_api_key_here
```

**3. Create Gemini Helper (`utils/geminiAI.js`):**

```javascript
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const classifyWasteImage = async (imagePath) => {
  try {
    // Initialize model
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
    
    // Read image file
    const fs = require('fs');
    const imageData = fs.readFileSync(imagePath);
    const base64Image = imageData.toString('base64');
    
    // Create prompt
    const prompt = `You are a waste classification expert. Analyze this image and classify the waste item into ONE of these categories:
    
    1. recyclable - Items that can be recycled (plastic bottles, paper, cardboard, metal cans, glass)
    2. compostable - Organic waste that can be composted (food scraps, plant material, biodegradable items)
    3. landfill - General waste that must go to landfill (mixed materials, dirty items, non-recyclable plastics)
    4. hazardous - Dangerous waste requiring special disposal (batteries, electronics, chemicals, medical waste)
    
    Respond ONLY in this JSON format:
    {
      "category": "recyclable",
      "confidence": 0.89,
      "specificType": "plastic water bottle",
      "reasoning": "Clear plastic bottle with recycling symbol"
    }`;
    
    // Generate content
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Image,
          mimeType: 'image/jpeg'
        }
      },
      prompt
    ]);
    
    const response = await result.response;
    const text = response.text();
    
    // Parse JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini');
    }
    
    const classification = JSON.parse(jsonMatch[0]);
    
    return {
      category: classification.category,
      confidence: classification.confidence,
      specificType: classification.specificType
    };
    
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to classify waste image');
  }
};

module.exports = { classifyWasteImage };
```

**4. Update Waste Controller:**

```javascript
const { classifyWasteImage } = require('../utils/geminiAI');

const classifyWaste = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image'
      });
    }
    
    const imageUrl = req.file.path;
    
    // Call Gemini API
    const classification = await classifyWasteImage(imageUrl);
    
    // Calculate CO₂ impact
    const co2Impact = calculateWasteCO2(classification.category, 0.5);
    
    // Get disposal tip
    const disposalTip = DISPOSAL_TIPS[classification.category];
    
    // Save to database
    const waste = await Waste.create({
      user: req.user._id,
      imageUrl,
      classification,
      estimatedWeight: 0.5,
      co2Impact,
      disposalTip
    });
    
    // Award points
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        ecoPoints: 5,
        totalCO2Saved: co2Impact > 0 ? co2Impact : 0
      }
    });
    
    res.status(201).json({
      success: true,
      data: waste,
      message: 'Waste classified successfully! You earned 5 eco points!'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
```

---

## III. MIDDLEWARE IMPLEMENTATION

### 1. Auth Middleware (`middleware/authMiddleware.js`)

```javascript
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found'
        });
      }
      
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token failed'
      });
    }
  }
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token'
    });
  }
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

module.exports = { protect, generateToken };
```

### 2. Upload Middleware (`middleware/uploadMiddleware.js`)

```javascript
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  
  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files (JPEG, JPG, PNG) are allowed!'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
});

module.exports = upload;
```

---

## IV. ERROR HANDLING & VALIDATION

### Backend Validation Examples:

```javascript
// In billController.js
if (billType === 'old') {
  if (!appliances || appliances.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Please select at least one appliance'
    });
  }
  
  for (const app of appliances) {
    if (app.avgHoursPerDay < 0 || app.avgHoursPerDay > 24) {
      return res.status(400).json({
        success: false,
        message: 'Hours per day must be between 0 and 24'
      });
    }
  }
}

if (billType === 'smart') {
  if (!hourlyData || hourlyData.length !== 24) {
    return res.status(400).json({
      success: false,
      message: 'Smart bills require 24 hourly values'
    });
  }
}
```

---

**END OF PART 3**  
**➡️ CONTINUE TO PART 4: FRONTEND IMPLEMENTATION & TESTING**

# 🌍 ECOSPHERE - PART 4: FRONTEND & FINAL CHECKLIST

**⚠️ FINAL PART - Frontend implementation, testing, and deployment guide**

---

## I. FRONTEND ARCHITECTURE

### React Context Setup

**File: `context/AuthContext.js`**

```javascript
import { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // Fetch user data
      api.get('/api/auth/me')
        .then(res => {
          setUser(res.data.data);
          setLoading(false);
        })
        .catch(() => {
          logout();
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [token]);
  
  const login = (token, userData) => {
    localStorage.setItem('token', token);
    setToken(token);
    setUser(userData);
  };
  
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated: !!token,
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
```

**File: `utils/api.js`**

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to all requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors globally
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

**File: `components/ProtectedRoute.jsx`**

```javascript
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
```

---

## II. KEY FRONTEND PAGES (IMPLEMENTATION)

### 1. Dashboard.jsx

```javascript
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import DashboardCard from '../components/DashboardCard';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [carbonData, setCarbonData] = useState(null);
  const [billCount, setBillCount] = useState(0);
  const [wasteCount, setWasteCount] = useState(0);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [carbon, bills, waste] = await Promise.all([
          api.get('/api/carbon'),
          api.get('/api/bills'),
          api.get('/api/waste/stats')
        ]);
        
        setCarbonData(carbon.data.data);
        setBillCount(bills.data.count);
        setWasteCount(waste.data.data.totalItems);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) return <div className="loader">Loading...</div>;
  
  return (
    <div className="dashboard p-6">
      <div className="header mb-8">
        <h1 className="text-3xl font-bold">Welcome back, {user?.name}! 🌱</h1>
        <div className="stats flex gap-4 mt-2">
          <span className="badge">Eco Points: {user?.ecoPoints}</span>
          <span className="badge">Badges: {user?.badges?.length || 0}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-6 mb-8">
        <DashboardCard 
          title="Total CO₂" 
          value={`${carbonData?.totalCO2 || 0} kg`}
          icon="🌍"
        />
        <DashboardCard 
          title="Bills Uploaded" 
          value={billCount}
          icon="📊"
        />
        <DashboardCard 
          title="Waste Items" 
          value={wasteCount}
          icon="♻️"
        />
        <DashboardCard 
          title="Rank" 
          value="#245"
          icon="🏆"
        />
      </div>
      
      <div className="quick-actions">
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          <button 
            className="action-btn"
            onClick={() => navigate('/upload-bill')}
          >
            📄 Upload Bill
          </button>
          <button 
            className="action-btn"
            onClick={() => navigate('/waste-classifier')}
          >
            ♻️ Classify Waste
          </button>
          <button 
            className="action-btn"
            onClick={() => navigate('/lifestyle-quiz')}
          >
            📝 Take Quiz
          </button>
          <button 
            className="action-btn"
            onClick={() => navigate('/analytics')}
          >
            📈 View Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
```

### 2. UploadBill.jsx

```javascript
import { useState } from 'react';
import api from '../utils/api';

const UploadBill = () => {
  const [billType, setBillType] = useState('old');
  const [totalUnits, setTotalUnits] = useState('');
  const [billAmount, setBillAmount] = useState('');
  const [appliances, setAppliances] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const applianceOptions = [
    'AC', 'Refrigerator', 'TV', 'Fan', 'Water Heater', 
    'Washing Machine', 'Microwave', 'Laptop', 'Desktop', 'Router'
  ];
  
  const addAppliance = () => {
    setAppliances([...appliances, { name: '', quantity: 1, avgHoursPerDay: 0 }]);
  };
  
  const updateAppliance = (index, field, value) => {
    const newAppliances = [...appliances];
    newAppliances[index][field] = value;
    setAppliances(newAppliances);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const payload = {
        billType,
        totalUnits: parseFloat(totalUnits),
        billAmount: parseFloat(billAmount) || undefined,
        billingPeriod: {
          startDate: new Date(),
          endDate: new Date()
        }
      };
      
      if (billType === 'old') {
        payload.appliances = appliances.filter(a => a.name);
      }
      
      const { data } = await api.post('/api/bills', payload);
      setResult(data.data);
      alert('Bill uploaded successfully! You earned 10 eco points!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to upload bill');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="upload-bill p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Upload Electricity Bill</h1>
      
      <div className="tabs mb-6">
        <button 
          className={`tab ${billType === 'old' ? 'active' : ''}`}
          onClick={() => setBillType('old')}
        >
          Old Bill (Manual)
        </button>
        <button 
          className={`tab ${billType === 'smart' ? 'active' : ''}`}
          onClick={() => setBillType('smart')}
        >
          Smart Bill (Hourly)
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="form-group">
          <label className="block mb-2 font-semibold">Total Units (kWh) *</label>
          <input 
            type="number" 
            value={totalUnits}
            onChange={(e) => setTotalUnits(e.target.value)}
            className="input"
            required
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <label className="block mb-2 font-semibold">Bill Amount (₹)</label>
          <input 
            type="number" 
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
            className="input"
            min="0"
          />
        </div>
        
        {billType === 'old' && (
          <div className="appliances-section">
            <h3 className="text-xl font-bold mb-4">Select Your Appliances</h3>
            {appliances.map((app, index) => (
              <div key={index} className="appliance-row flex gap-4 mb-3">
                <select 
                  value={app.name}
                  onChange={(e) => updateAppliance(index, 'name', e.target.value)}
                  className="input flex-1"
                >
                  <option value="">Select Appliance</option>
                  {applianceOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                
                <input 
                  type="number"
                  placeholder="Quantity"
                  value={app.quantity}
                  onChange={(e) => updateAppliance(index, 'quantity', parseInt(e.target.value))}
                  className="input w-24"
                  min="1"
                />
                
                <input 
                  type="number"
                  placeholder="Hours/Day"
                  value={app.avgHoursPerDay}
                  onChange={(e) => updateAppliance(index, 'avgHoursPerDay', parseInt(e.target.value))}
                  className="input w-32"
                  min="0"
                  max="24"
                />
              </div>
            ))}
            <button type="button" onClick={addAppliance} className="btn-secondary">
              + Add Appliance
            </button>
          </div>
        )}
        
        {billType === 'smart' && (
          <div className="smart-bill-section">
            <p className="text-gray-600">Upload CSV with hourly consumption data (24 values)</p>
            <input type="file" accept=".csv" className="mt-2" />
          </div>
        )}
        
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Uploading...' : 'Upload Bill'}
        </button>
      </form>
      
      {result && (
        <div className="result mt-8 p-6 bg-green-50 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Bill Analysis</h2>
          <p className="text-lg mb-4">Total CO₂: <strong>{result.bill.totalCO2Emission.toFixed(2)} kg</strong></p>
          
          <h3 className="text-xl font-semibold mb-2">Appliance Breakdown:</h3>
          <div className="space-y-2">
            {result.bill.applianceBreakdown.map((app, i) => (
              <div key={i} className="flex justify-between">
                <span>{app.appliance}</span>
                <span>{app.estimatedUnits.toFixed(2)} kWh ({app.percentage.toFixed(1)}%)</span>
              </div>
            ))}
          </div>
          
          {result.recommendations && result.recommendations.length > 0 && (
            <>
              <h3 className="text-xl font-semibold mt-6 mb-2">💡 Recommendations:</h3>
              {result.recommendations.map((rec, i) => (
                <div key={i} className="bg-white p-3 rounded mb-2">
                  <p><strong>{rec.appliance}:</strong> {rec.tip}</p>
                  <p className="text-sm text-green-600">Potential savings: {rec.potentialSavings.toFixed(2)} kWh</p>
                </div>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadBill;
```

### 3. WasteClassifier.jsx

```javascript
import { useState } from 'react';
import api from '../utils/api';

const WasteClassifier = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };
  
  const handleClassify = async () => {
    if (!image) {
      alert('Please upload an image');
      return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append('wasteImage', image);
    
    try {
      const { data } = await api.post('/api/waste/classify', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setResult(data.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Classification failed');
    } finally {
      setLoading(false);
    }
  };
  
  const reset = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
  };
  
  return (
    <div className="waste-classifier p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Waste Classifier</h1>
      
      {!result ? (
        <div className="upload-section">
          <div className="drop-zone border-4 border-dashed border-gray-300 rounded-lg p-12 text-center">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="waste-upload"
            />
            <label htmlFor="waste-upload" className="cursor-pointer">
              {preview ? (
                <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded" />
              ) : (
                <div>
                  <p className="text-xl mb-2">📸</p>
                  <p>Drag & Drop or Click to Upload</p>
                </div>
              )}
            </label>
          </div>
          
          <button 
            onClick={handleClassify} 
            disabled={loading || !image}
            className="btn-primary w-full mt-6"
          >
            {loading ? 'Classifying...' : 'Classify Waste'}
          </button>
        </div>
      ) : (
        <div className="result bg-green-50 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Classification Result</h2>
          <img src={preview} alt="Waste" className="max-h-64 mx-auto rounded mb-6" />
          
          <div className="details space-y-3">
            <div className="flex justify-between">
              <strong>Category:</strong>
              <span className="capitalize">{result.classification.category}</span>
            </div>
            <div className="flex justify-between">
              <strong>Confidence:</strong>
              <span>{(result.classification.confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <strong>Type:</strong>
              <span>{result.classification.specificType}</span>
            </div>
            <div className="flex justify-between">
              <strong>CO₂ Impact:</strong>
              <span className={result.co2Impact > 0 ? 'text-green-600' : 'text-red-600'}>
                {result.co2Impact > 0 ? '+' : ''}{result.co2Impact.toFixed(2)} kg
              </span>
            </div>
          </div>
          
          <div className="tip bg-white p-4 rounded mt-6">
            <h3 className="font-bold mb-2">💡 Disposal Tip</h3>
            <p>{result.disposalTip}</p>
          </div>
          
          <button onClick={reset} className="btn-secondary w-full mt-6">
            Classify Another
          </button>
        </div>
      )}
    </div>
  );
};

export default WasteClassifier;
```

### 4. CarbonFootprint.jsx

```javascript
import { useState, useEffect } from 'react';
import api from '../utils/api';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const CarbonFootprint = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        await api.post('/api/carbon/calculate');
        const { data } = await api.get('/api/carbon');
        setData(data.data);
      } catch (error) {
        console.error('Error fetching footprint:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) return <div className="loader">Loading...</div>;
  if (!data) return <div>No data available. Please upload bills and complete the lifestyle quiz.</div>;
  
  const chartData = [
    { name: 'Energy', value: data.breakdown.energy },
    { name: 'Transport', value: data.breakdown.transport },
    { name: 'Lifestyle', value: data.breakdown.lifestyle },
    { name: 'Waste', value: Math.abs(data.breakdown.waste) }
  ];
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  
  const getCategoryColor = (category) => {
    const colors = {
      excellent: 'green',
      good: 'blue',
      average: 'yellow',
      needs_improvement: 'orange',
      critical: 'red'
    };
    return colors[category] || 'gray';
  };
  
  return (
    <div className="carbon-footprint p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Carbon Footprint</h1>
      
      <div className="total text-center bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-lg mb-8">
        <h2 className="text-5xl font-bold mb-2">{data.totalCO2.toFixed(0)} kg</h2>
        <p className="text-xl mb-2">CO₂ per year</p>
        <p className="text-lg">
          You're <strong>{Math.abs(data.comparedToAverage.percentage)}%</strong> {' '}
          {data.comparedToAverage.percentage > 0 ? 'above' : 'below'} national average
        </p>
        <span 
          className={`inline-block mt-3 px-4 py-2 rounded-full text-white bg-${getCategoryColor(data.comparedToAverage.category)}-500`}
        >
          {data.comparedToAverage.category.replace('_', ' ').toUpperCase()}
        </span>
      </div>
      
      <div className="chart-section mb-8">
        <h3 className="text-2xl font-bold mb-4">Breakdown by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="recommendations">
        <h3 className="text-2xl font-bold mb-4">💡 Personalized Recommendations</h3>
        <div className="space-y-4">
          {data.recommendations.map((rec, i) => (
            <div key={i} className="recommendation bg-white border-l-4 border-green-500 p-4 rounded shadow">
              <h4 className="font-bold text-lg">{rec.category}</h4>
              <p className="mt-2">{rec.action}</p>
              <div className="mt-2 text-green-600 font-semibold">
                💰 Save {rec.potentialSavings} kg CO₂/year
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarbonFootprint;
```

---

## III. TESTING CHECKLIST

### Backend Testing (Use Postman)

**Authentication:**
- [ ] POST /api/auth/signup (create new user)
- [ ] POST /api/auth/login (get JWT token)
- [ ] GET /api/auth/me (with Bearer token)
- [ ] Test invalid credentials
- [ ] Test duplicate email signup

**Bills:**
- [ ] POST /api/bills (old bill with appliances)
- [ ] POST /api/bills (smart bill - if implemented)
- [ ] GET /api/bills (list all bills)
- [ ] GET /api/bills/:id (single bill)
- [ ] DELETE /api/bills/:id

**Lifestyle:**
- [ ] GET /api/lifestyle/questions
- [ ] POST /api/lifestyle (submit quiz)
- [ ] GET /api/lifestyle (retrieve data)

**Waste:**
- [ ] POST /api/waste/classify (image upload)
- [ ] GET /api/waste (history)
- [ ] GET /api/waste/stats

**Carbon:**
- [ ] POST /api/carbon/calculate
- [ ] GET /api/carbon
- [ ] GET /api/carbon/history
- [ ] GET /api/carbon/simulation

### Frontend Testing

**Authentication Flow:**
- [ ] Sign up new user
- [ ] Login redirects to dashboard
- [ ] Token stored in localStorage
- [ ] Protected routes redirect to login when not authenticated
- [ ] Logout clears token and redirects

**Dashboard:**
- [ ] Displays user name and points
- [ ] Shows carbon stats
- [ ] Quick action buttons navigate correctly

**Bill Upload:**
- [ ] Form validation works
- [ ] Old bill submission successful
- [ ] Breakdown displayed correctly
- [ ] Recommendations shown

**Waste Classifier:**
- [ ] Image upload works
- [ ] Gemini API returns classification
- [ ] Results displayed properly
- [ ] Disposal tips shown

**Carbon Footprint:**
- [ ] Total calculated correctly
- [ ] Chart renders
- [ ] Recommendations displayed

---

## IV. FINAL IMPLEMENTATION CHECKLIST FOR TRAE

**🔴 CRITICAL (Phase 1 - Backend Foundation):**
- [ ] MongoDB connection setup
- [ ] All 5 models created and tested
- [ ] Authentication (signup, login, JWT)
- [ ] Test all auth endpoints
- [ ] Create uploads/ folder

**🟡 CORE FEATURES (Phase 2):**
- [ ] Bill upload controller (old + smart)
- [ ] NILM algorithm implemented
- [ ] Lifestyle quiz backend
- [ ] CO₂ calculations (carbonCalc.js)
- [ ] Gemini API integration for waste
- [ ] Carbon footprint aggregation
- [ ] Test all API endpoints

**🟢 FRONTEND (Phase 3):**
- [ ] React app initialized
- [ ] AuthContext + api.js utility
- [ ] All 9 pages created
- [ ] Forms with validation
- [ ] API integration complete
- [ ] Error handling + loading states
- [ ] Styling with Tailwind

**🔵 POLISH:**
- [ ] Charts with Recharts
- [ ] Notifications/toasts
- [ ] Mobile responsive
- [ ] Badge system

**⚪ DEFER (User Provides):**
- [ ] Simulation.jsx (3D globe with Three.js)

---

## V. ENVIRONMENT SETUP

**Backend .env:**
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecosphere
JWT_SECRET=your_super_secret_key_min_32_chars
GEMINI_API_KEY=your_gemini_api_key_from_google_ai_studio
```

**Frontend .env:**
```
REACT_APP_API_URL=http://localhost:5000
```

---

## VI. CRITICAL REMINDERS FOR TRAE

1. **Start with Backend** - Get all APIs working with Postman before frontend
2. **Test Each Feature** - Don't move to next until current works
3. **Gemini API Key** - User must provide their own key
4. **Error Handling** - Wrap all async operations in try-catch
5. **Validation** - Both frontend and backend validation required
6. **Points System** - Auto-increment ecoPoints in User model
7. **Skip Simulation** - User will provide Three.js code later

---

**✅ END OF 4-PART GUIDE**  
**Trae now has EVERYTHING needed to build Ecosphere from scratch!**





Ecosphere Project: Comprehensive Technical Briefing for Trae
I. Project Vision and Scope
Ecosphere is an AI-powered environmental sustainability platform built to unify disparate ecological tracking methods into a single, cohesive, and motivational user experience. It aims to deliver personalized, actionable insights regarding carbon emissions, energy consumption, and waste disposal.

Goal: To move beyond simple tracking to foster measurable behavior change through integrated technology and gamified feedback.

Target: A proof-of-concept application (minor project) demonstrating full-stack data flow and complex third-party AI integration.

II. Technical Architecture and Interconnection
Ecosphere utilizes a MERN Stack (MongoDB, Express.js, React.js, Node.js) coupled with the Google Gemini API for external intelligence.

Component	Technology	Primary Role in the Ecosystem
Frontend (UI)	React.js, JavaScript, Three.js, CSS, React Router	Displays the Dashboard, handles user forms, and renders visualizations (charts, 3D simulation).
Backend (API)	Node.js, Express.js (OAuth/Bcrypt)	Serves as the middle layer that manages Authentication, validates all incoming data, executes complex calculations, and acts as the secure gateway to the Gemini API.
Database (DB)	MongoDB (NoSQL)	Provides flexible storage for user profiles, billing data, lifestyle history, carbon footprint aggregates, and gamification scores.
AI Service	Google Gemini 2.5 Flash API	Executes multimodal image classification based on natural language prompts and image inputs for the waste feature.

Export to Sheets

III. Core Functional Flows: Data Lifecycle
Flow 1: User Authentication (Foundation)
Frontend: User interacts with Login.jsx or Signup.jsx. The UI is centered and designed within a clean, professional aesthetic.

Backend & Database: Express handles the authentication endpoints, using Bcrypt.js for password hashing and JWT for secure session management. User data is stored in the MongoDB User Model.

Flow 2: Detailed Carbon Footprint Calculation (The Calculator Logic)
This is the central technical core, combining three data streams to get the final score.

Lifestyle Quiz Input: The user completes the LifestyleQuiz.jsx.

UI/UX: The interface is modeled after the professional Global Footprint Network Calculator (footprintcalculator.org), featuring clear, segmented sections (Food, Mobility, Consumer Goods) and dynamic input fields for questions.

Energy Data Input: User provides monthly electricity usage (kWh) via UploadBill.jsx.

NILM Estimation: The Node.js energyBreakdown.js utility implements a simplified Non-Intrusive Load Monitoring (NILM) heuristic. If the user supplies only total kWh, the system prompts for secondary appliance data input to estimate appliance-specific consumption.

CO₂ Calculation → Persistence: The Node.js carbonCalc.js utility runs the aggregation:

It converts Energy and Lifestyle activity units (e.g., miles driven, diet choice, kWh) to CO₂ emissions (kg CO₂e) using regional emission factors.

It combines this data with Waste CO₂ metrics (from Flow 3) to compute the user's definitive Total CO₂ emissions.

The composite CO₂ score is saved to the MongoDB CarbonFootprint Model.

Flow 3: AI Waste Classification (Gemini API Core)
This provides instant, actionable waste management advice using an external API:

Input: A user uploads an image of a waste item on the WasteClassifier.jsx page.

AI Query & Classification: The Node.js Backend securely transmits the image and a specific, constrained multimodal prompt (e.g., "Classify this image as Recyclable, Compostable, or Landfill.") to the Gemini API.

Reward & Record: The Backend uses the Gemini API's output (e.g., "Recyclable") to log the event in the Waste model, calculate the user's Waste CO₂ offset, and award Eco-points (stored in the Points model).

Output: The Frontend displays the instant result (e.g., "Compostable: Place the cup body in your compost bin.").

IV. Project Prioritization and Visualization
Development Focus Priority
Trae should first focus on implementing and stabilizing the core data flows (Flows 1, 2, and 3) and the MERN stack architecture. This includes setting up authentication, the database models, all form submissions, the CO₂ calculation logic, and the Gemini API integration.

Visualization and Future Development
Simulation Page (Simulation.jsx): The 3D visualization using Three.js should be deferred to the final stage. I will provide a working prototype code specifically for this page later, which Trae must then integrate into the existing data backend.

Engagement: The platform will utilize the Points Model to power Leaderboards and provide Eco-Tips and Google Maps integration for recycling locations.




there are a lot of irregularities right now for ex we have a ml service backend but acc to other ais using a gemini api key d be v easy and the right thing to do... this whole thing is so that you understand my project.. and everyrthing is clear to you ..