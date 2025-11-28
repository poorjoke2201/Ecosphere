# 🌍 ECOSPHERE - PRODUCT REQUIREMENTS DOCUMENT

## 1. PRODUCT OVERVIEW

Ecosphere is an AI-powered environmental sustainability platform that helps users track their carbon footprint, analyze energy consumption, and make eco-friendly decisions through waste classification.

**Core Purpose**: Empower individuals to understand and reduce their environmental impact through data-driven insights and AI assistance.

**Target Users**: Students and individuals interested in environmental sustainability and personal carbon tracking.

**Market Value**: Educational tool for environmental awareness with practical actionable insights.

## 2. CORE FEATURES

### 2.1 User Authentication
**Registration Method**: Email-based signup with password
**Login Method**: Email/password authentication
**Session Management**: JWT tokens with 30-day expiration

| Feature | Description |
|---------|-------------|
| User Registration | Create account with name, email, password |
| User Login | Secure authentication with bcrypt |
| Session Persistence | JWT tokens stored in localStorage |
| Protected Routes | Authentication required for app features |

### 2.2 Feature Module

Our sustainability platform consists of the following main pages:

1. **Landing Page**: Hero section, feature overview, call-to-action
2. **Login Page**: Email/password form, link to signup
3. **Signup Page**: Registration form, validation, success redirect
4. **Dashboard**: Overview of carbon footprint, quick actions, stats
5. **Upload Bill**: Electricity bill upload and analysis
6. **Lifestyle Quiz**: Multi-step carbon footprint questionnaire
7. **Waste Classifier**: AI-powered waste image classification
8. **Carbon Results**: Detailed footprint breakdown and recommendations
9. **Analytics**: Charts showing trends and progress over time

### 2.3 Page Details

| Page Name | Module Name | Feature Description |
|-----------|-------------|---------------------|
| Landing | Hero Section | Eye-catching environmental imagery with clear value proposition |
| Landing | Features Grid | Three key features: Carbon Tracking, AI Waste Classification, Energy Analysis |
| Landing | CTA Section | Prominent buttons for Get Started leading to signup |
| Login | Login Form | Email and password inputs with validation and error handling |
| Login | Forgot Password | Link to password recovery (mock for demo) |
| Signup | Registration Form | Name, email, password with real-time validation |
| Signup | Terms Agreement | Checkbox for terms acceptance |
| Dashboard | User Welcome | Personalized greeting with user's name |
| Dashboard | Carbon Summary | Total CO₂ emissions with comparison to average |
| Dashboard | Quick Actions | Four main actions: Upload Bill, Take Quiz, Classify Waste, View Analytics |
| Dashboard | Achievement Stats | Eco points, badges earned, waste items classified |
| Upload Bill | Bill Type Selection | Toggle between old bill (manual entry) and smart bill (CSV upload) |
| Upload Bill | Manual Entry Form | Total units, billing period, appliance selection with hours |
| Upload Bill | Appliance Breakdown | Dynamic form to add multiple appliances with usage hours |
| Upload Bill | Results Display | CO₂ calculation and appliance-wise breakdown |
| Upload Bill | Recommendations | Personalized energy-saving tips based on usage |
| Lifestyle Quiz | Quiz Introduction | Explanation of quiz purpose and estimated time |
| Lifestyle Quiz | Transport Section | Primary mode, daily distance, fuel type selection |
| Lifestyle Quiz | Diet Section | Dietary preferences (vegan, vegetarian, meat-eater) |
| Lifestyle Quiz | Shopping Section | Shopping frequency, local buying habits |
| Lifestyle Quiz | Waste Habits | Recycling, composting, reusable usage |
| Lifestyle Quiz | Water Usage | Shower duration, rainwater harvesting |
| Lifestyle Quiz | Results Summary | Total lifestyle CO₂ with category breakdown |
| Waste Classifier | Image Upload | Drag-and-drop or click to upload waste images |
| Waste Classifier | AI Processing | Real-time classification with loading state |
| Waste Classifier | Classification Result | Category, confidence, specific type identification |
| Waste Classifier | Disposal Instructions | Step-by-step guidance for proper disposal |
| Waste Classifier | Environmental Impact | CO₂ impact calculation and eco-points reward |
| Carbon Results | Total Footprint | Combined carbon footprint from all sources |
| Carbon Results | Breakdown Chart | Pie chart showing energy, transport, lifestyle, waste |
| Carbon Results | Comparison | User vs national average with visual indicator |
| Carbon Results | Recommendations | Three personalized action items with impact estimates |
| Carbon Results | Achievement Badge | Milestone recognition for footprint levels |
| Analytics | Historical Charts | Line charts for carbon footprint over time |
| Analytics | Category Breakdown | Bar charts for different emission sources |
| Analytics | Progress Tracking | Monthly/quarterly trend analysis |
| Analytics | Goals Setting | Target setting for carbon reduction |

## 3. CORE PROCESS

### User Registration Flow
```mermaid
graph TD
    A[Landing Page] --> B[Click Get Started]
    B --> C[Signup Page]
    C --> D[Fill Registration Form]
    D --> E[Validation Check]
    E -->|Valid| F[Create Account]
    E -->|Invalid| G[Show Errors]
    G --> D
    F --> H[Auto Login]
    H --> I[Redirect to Dashboard]
```

### Carbon Footprint Calculation Flow
```mermaid
graph TD
    A[User Dashboard] --> B{Choose Action}
    B -->|Upload Bill| C[Bill Upload Page]
    B -->|Take Quiz| D[Lifestyle Quiz]
    B -->|Classify Waste| E[Waste Classifier]
    
    C --> F[Enter Bill Data]
    F --> G[Calculate Energy CO₂]
    
    D --> H[Complete Quiz]
    H --> I[Calculate Lifestyle CO₂]
    
    E --> J[Upload Waste Image]
    J --> K[AI Classification]
    K --> L[Calculate Waste Impact]
    
    G --> M[Aggregate Data]
    I --> M
    L --> M
    
    M --> N[Generate Total Footprint]
    N --> O[Create Recommendations]
    O --> P[Display Results]
```

### Waste Classification Process
```mermaid
graph TD
    A[Upload Waste Image] --> B[Validate Image]
    B -->|Valid| C[Send to Gemini API]
    B -->|Invalid| D[Show Error]
    
    C --> E[AI Analysis]
    E --> F[Return Classification]
    
    F --> G{Category Check}
    G -->|Recyclable| H[+0.5kg CO₂ Saved]
    G -->|Compostable| I[+0.3kg CO₂ Saved]
    G -->|Landfill| J[-0.8kg CO₂ Emitted]
    G -->|Hazardous| K[-1.2kg CO₂ Emitted]
    
    H --> L[Update User Stats]
    I --> L
    J --> L
    K --> L
    
    L --> M[Award Eco Points]
    M --> N[Show Results + Tips]
```

## 4. USER INTERFACE DESIGN

### 4.1 Design Style

**Primary Colors**:
- Emerald Green: #10B981 (primary actions, environmental theme)
- Forest Green: #059669 (dark accents, depth)
- Mint Green: #6EE7B7 (light backgrounds, success states)

**Secondary Colors**:
- Sky Blue: #0EA5E9 (technology, trust)
- Slate Gray: #64748B (text, borders)
- Orange: #F59E0B (warnings, highlights)

**Button Styles**:
- Primary: Rounded corners (8px), emerald background, white text
- Secondary: Outlined with emerald border, transparent background
- Danger: Orange background for destructive actions

**Typography**:
- Headings: Inter font, bold weight (600-700)
- Body: Inter font, regular (400)
- Font sizes: 14px base, scaling with Tailwind scale

**Layout Style**:
- Card-based design with subtle shadows
- Generous whitespace (p-6, gap-4 minimum)
- Responsive grid layouts
- Smooth transitions (duration-200)

**Icon Style**:
- Lucide React icons throughout
- Consistent 20px base size
- Color-coded by function (green for eco, blue for info)

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Landing | Hero Section | Full-width hero image with environmental theme, centered headline "Track Your Carbon Footprint", subheading text, prominent CTA button |
| Landing | Features | Three cards in grid layout, each with icon, title, description, green accent colors |
| Login | Form Card | Centered card with logo, form inputs with icons, primary button, link to signup |
| Signup | Form Card | Similar to login but with additional name field, password confirmation, terms checkbox |
| Dashboard | Header | User greeting with name, eco points badge, navigation menu |
| Dashboard | Stats Grid | Four cards showing key metrics with icons and numbers |
| Dashboard | Actions Grid | Four large buttons with icons for main actions |
| Upload Bill | Form Container | White card with green accents, form inputs with labels, file upload area |
| Upload Bill | Results | Green success card with breakdown table and recommendations list |
| Lifestyle Quiz | Progress Bar | Top progress indicator showing current step |
| Lifestyle Quiz | Question Card | Clean card with question text, option buttons/radio inputs |
| Waste Classifier | Upload Area | Large dashed border drop zone with upload icon and text |
| Waste Classifier | Results Card | Classification result with confidence score, disposal instructions |
| Carbon Results | Total Display | Large number display with background gradient |
| Carbon Results | Chart | Recharts pie chart with legend and tooltips |
| Carbon Results | Recommendations | Card list with green borders and action items |
| Analytics | Charts Grid | Multiple chart components with different visualizations |

### 4.3 Responsiveness

**Desktop-First Design** with mobile optimization:
- Base layout: 1280px max-width container
- Tablet: 768px breakpoint (grid changes to 2 columns)
- Mobile: 640px breakpoint (single column stack)
- Touch-friendly: Minimum 44px tap targets
- Readable text: 16px minimum on mobile

**Responsive Patterns**:
- Navigation: Hamburger menu on mobile
- Forms: Full-width inputs on mobile
- Cards: Stack vertically on small screens
- Charts: Responsive containers with touch gestures

## 5. TECHNICAL SPECIFICATIONS

### Performance Requirements
- Page load time: <3 seconds on 3G
- API response time: <500ms for most endpoints
- Image upload: Progress indication for files >1MB
- Smooth animations: 60fps for all transitions

### Browser Support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Mobile: iOS Safari 14+, Chrome Android 90+

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Alt text for all images

This comprehensive specification ensures Ecosphere delivers a complete, user-friendly experience that effectively demonstrates environmental impact tracking through modern web technologies.