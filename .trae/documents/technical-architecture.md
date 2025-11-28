# 🌍 ECOSPHERE - TECHNICAL ARCHITECTURE (REBUILD)

## PROJECT OVERVIEW

**Ecosphere** is an AI-powered environmental sustainability platform that tracks carbon footprints, analyzes energy consumption, and classifies waste using Google Gemini API. Built as a modern full-stack application with clean architecture and beautiful UI.

**Goal**: Create a fully functional student project that demonstrates modern web development practices and AI integration.

**Tech Stack**: React + Node.js + Express + MongoDB + Google Gemini API

## ARCHITECTURE DESIGN

```mermaid
graph TD
    A[User Browser] --> B[React Frontend]
    B --> C[Express Backend]
    C --> D[MongoDB]
    C --> E[Google Gemini API]
    
    subgraph "Frontend Layer"
        B
    end
    
    subgraph "Backend Layer"
        C
    end
    
    subgraph "Data Layer"
        D
    end
    
    subgraph "AI Service"
        E
    end
```

## CLEAN FILE STRUCTURE

```
Ecosphere/
├── backend/                      # Node.js + Express API
│   ├── server.js                 # Main entry point
│   ├── .env                      # Environment variables
│   │
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   │
│   ├── models/                   # MongoDB schemas
│   │   ├── User.js               # User authentication
│   │   ├── Bill.js               # Electricity bills
│   │   ├── Lifestyle.js          # Quiz responses
│   │   ├── Waste.js              # Waste classifications
│   │   └── CarbonFootprint.js    # Aggregated data
│   │
│   ├── controllers/              # Business logic
│   │   ├── authController.js     # Authentication
│   │   ├── billController.js     # Bill processing
│   │   ├── lifestyleController.js  # Quiz handling
│   │   ├── wasteController.js      # Gemini API integration
│   │   └── carbonController.js     # Carbon calculations
│   │
│   ├── routes/                   # API endpoints
│   │   ├── authRoutes.js
│   │   ├── billRoutes.js
│   │   ├── lifestyleRoutes.js
│   │   ├── wasteRoutes.js
│   │   └── carbonRoutes.js
│   │
│   ├── middleware/
   │   ├── auth.js                 # JWT verification
│   │   ├── upload.js             # File upload handling
│   │   └── error.js              # Global error handling
│   │
│   ├── utils/
│   │   ├── gemini.js             # Gemini API wrapper
│   │   ├── calculations.js       # CO₂ calculations
│   │   └── helpers.js            # Utility functions
│   │
│   └── uploads/                  # Temporary file storage
│
├── frontend/                     # React application
│   ├── index.html
│   ├── vite.config.js
│   │
│   └── src/
│       ├── main.jsx              # React entry point
│       ├── App.jsx               # Main app component
│       │
│       ├── pages/                # Application pages
│   │   │   ├── Landing.jsx       # Homepage
│   │   │   ├── Login.jsx         # User login
│   │   │   ├── Signup.jsx        # User registration
│   │   │   ├── Dashboard.jsx     # User dashboard
│   │   │   ├── UploadBill.jsx    # Bill upload
│   │   │   ├── LifestyleQuiz.jsx # Carbon quiz
│   │   │   ├── WasteClassifier.jsx # AI waste classification
│   │   │   ├── CarbonFootprint.jsx # Results display
│   │   │   └── Analytics.jsx     # Charts and trends
│   │   │
│       ├── components/           # Reusable components
│       │   ├── Navbar.jsx          # Navigation
│       │   ├── Footer.jsx          # Footer
│       │   ├── Card.jsx            # Display cards
│       │   ├── Button.jsx          # Custom buttons
│       │   ├── Input.jsx           # Form inputs
│       │   ├── Loader.jsx          # Loading states
│       │   └── Chart.jsx           # Data visualization
│       │
│       ├── context/                # React context
│       │   └── AuthContext.jsx     # Authentication state
│       │
│       ├── utils/
│       │   ├── api.js              # API client
│       │   └── helpers.js          # Frontend utilities
│       │
│       └── styles/                 # Global styles
│           └── globals.css
│
└── .gitignore                      # Git ignore rules
```

## TECHNOLOGY STACK

### Backend Dependencies
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.5.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "multer": "^1.4.5",
    "@google/generative-ai": "^0.1.3",
    "express-validator": "^7.0.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### Frontend Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.15.0",
    "axios": "^1.5.0",
    "recharts": "^2.8.0",
    "lucide-react": "^0.279.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.4",
    "vite": "^4.4.9",
    "tailwindcss": "^3.3.3",
    "autoprefixer": "^10.4.15",
    "postcss": "^8.4.29"
  }
}
```

## DATA MODELS

### User Model
```javascript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  ecoPoints: { type: Number, default: 0 },
  badges: [{ name: String, icon: String, earnedAt: Date }],
  totalCO2Saved: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}
```

### Bill Model
```javascript
{
  user: { type: ObjectId, ref: 'User', required: true },
  billType: { type: String, enum: ['old', 'smart'], required: true },
  totalUnits: { type: Number, required: true },
  billingPeriod: {
    startDate: Date,
    endDate: Date
  },
  appliances: [{
    name: String,
    quantity: Number,
    avgHoursPerDay: Number
  }],
  totalCO2Emission: { type: Number, default: 0 },
  uploadedAt: { type: Date, default: Date.now }
}
```

### Waste Model
```javascript
{
  user: { type: ObjectId, ref: 'User', required: true },
  imageUrl: { type: String, required: true },
  classification: {
    category: { type: String, enum: ['recyclable', 'compostable', 'landfill', 'hazardous'] },
    confidence: Number,
    specificType: String
  },
  co2Impact: Number,
  disposalTip: String,
  classifiedAt: { type: Date, default: Date.now }
}
```

## API ENDPOINTS

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | User login |
| GET | /api/auth/me | Get current user |

### Bills
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/bills | Upload bill |
| GET | /api/bills | Get user bills |
| DELETE | /api/bills/:id | Delete bill |

### Lifestyle
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/lifestyle/questions | Get quiz questions |
| POST | /api/lifestyle | Submit quiz |
| GET | /api/lifestyle | Get user lifestyle data |

### Waste
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/waste/classify | Classify waste image |
| GET | /api/waste | Get waste history |
| GET | /api/waste/stats | Get waste statistics |

### Carbon
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/carbon/calculate | Calculate total footprint |
| GET | /api/carbon | Get footprint data |
| GET | /api/carbon/history | Get historical data |

## GEMINI API INTEGRATION

### Waste Classification Service
```javascript
// utils/gemini.js
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const classifyWasteImage = async (imagePath) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // Read and convert image
    const fs = require('fs');
    const imageData = fs.readFileSync(imagePath);
    const base64Image = imageData.toString('base64');
    
    // Create classification prompt
    const prompt = `Analyze this waste image and classify it into ONE category:
    
    Categories:
    1. recyclable (plastic, paper, metal, glass)
    2. compostable (food, organic matter)
    3. landfill (mixed materials, non-recyclable)
    4. hazardous (batteries, electronics, chemicals)
    
    Respond in JSON format:
    {
      "category": "recyclable",
      "confidence": 0.89,
      "specificType": "plastic bottle",
      "reasoning": "Clear plastic with recycling symbol"
    }`;
    
    const result = await model.generateContent([
      { inlineData: { data: base64Image, mimeType: 'image/jpeg' }},
      prompt
    ]);
    
    const response = await result.response;
    const text = response.text();
    
    // Parse JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid Gemini response');
    
    return JSON.parse(jsonMatch[0]);
    
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to classify waste image');
  }
};

module.exports = { classifyWasteImage };
```

## DEVELOPMENT WORKFLOW

### Phase 1: Backend Foundation (Day 1-2)
1. Set up Express server with basic middleware
2. Configure MongoDB connection
3. Create all database models
4. Implement authentication system
5. Set up basic error handling

### Phase 2: Core Features (Day 3-5)
1. Build bill upload and processing
2. Implement lifestyle quiz system
3. Create carbon calculation utilities
4. Integrate Gemini API for waste classification
5. Build carbon footprint aggregation

### Phase 3: Frontend Foundation (Day 6-8)
1. Set up React with Vite
2. Configure Tailwind CSS
3. Create authentication context
4. Build landing and auth pages
5. Set up routing

### Phase 4: Frontend Features (Day 9-12)
1. Build dashboard with data display
2. Create bill upload interface
3. Implement lifestyle quiz UI
4. Build waste classifier with image upload
5. Create carbon footprint results page

### Phase 5: Polish & Integration (Day 13-15)
1. Connect frontend to backend APIs
2. Add loading states and error handling
3. Implement responsive design
4. Add charts and visualizations
5. Final testing and bug fixes

## ENVIRONMENT VARIABLES

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecosphere
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_google_gemini_api_key
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## UI/UX DESIGN PRINCIPLES

### Color Palette
- Primary: Green (#10B981) - Environmental theme
- Secondary: Blue (#3B82F6) - Trust and technology
- Accent: Orange (#F59E0B) - CTAs and highlights
- Neutral: Gray scale for text and backgrounds

### Design System
- Clean, modern interface with plenty of whitespace
- Card-based layout for information display
- Consistent spacing using Tailwind's scale
- Smooth transitions and hover effects
- Mobile-first responsive design

### Component Philosophy
- Reusable components with clear props interface
- Consistent styling patterns
- Accessible design with proper ARIA labels
- Loading states for all async operations
- Error boundaries for graceful failure handling

## TESTING STRATEGY

### Backend Testing
- Test all API endpoints with Postman
- Verify authentication flow
- Test file upload functionality
- Validate Gemini API integration
- Check error handling scenarios

### Frontend Testing
- Test all user interactions
- Verify form validations
- Check responsive design
- Test API integration
- Validate error states

## DEPLOYMENT CONSIDERATIONS

### Development
- Local MongoDB instance
- Local file storage for uploads
- Development Gemini API key

### Production (Optional)
- MongoDB Atlas for database
- Cloud storage for file uploads
- Environment-specific API keys
- Basic rate limiting
- Error monitoring

## SUCCESS CRITERIA

### Functionality
- [ ] User can register and login
- [ ] User can upload electricity bills
- [ ] User can complete lifestyle quiz
- [ ] User can classify waste with AI
- [ ] User can view carbon footprint results
- [ ] All data persists correctly
- [ ] UI is responsive and polished

### Technical
- [ ] All APIs work without errors
- [ ] Gemini API integration successful
- [ ] Proper error handling throughout
- [ ] Clean, maintainable code structure
- [ ] Good performance and user experience

This architecture provides a solid foundation for building Ecosphere as a modern, functional application that demonstrates full-stack development skills and AI integration capabilities.