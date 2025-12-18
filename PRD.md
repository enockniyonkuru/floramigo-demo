# Floramigo Core MVP Application

A smart plant companion that combines plant care intelligence, emotional wellness, and real-time sensor data into a conversational AI experience.

**Experience Qualities**:
1. **Nurturing** - Every interaction feels like guidance from a knowledgeable, caring friend who genuinely wants your plants to thrive
2. **Calming** - The interface evokes the peaceful feeling of being surrounded by nature, reducing stress through soft visuals and gentle interactions
3. **Intelligent** - Responses are grounded in real plant science, making users feel confident in the advice they receive

**Complexity Level**: Light Application (multiple features with basic state)
- Multiple integrated modules (chat, plant database, sensor monitoring, wellness) with shared state and contextual awareness

## Essential Features

### 1. AI Plant Care Chat
- **Functionality**: Conversational interface for plant care questions, powered by LLM with plant knowledge grounding
- **Purpose**: Provides personalized, contextual plant care advice
- **Trigger**: User types or clicks chat input
- **Progression**: User asks question → AI retrieves relevant plant data → Generates grounded response → Displays with typing animation
- **Success criteria**: Responses reference specific plant care parameters; feels natural and helpful

### 2. Plant Database Browser
- **Functionality**: Searchable catalog of 100+ indoor plants with care profiles, difficulty ratings, and watering schedules
- **Purpose**: Authoritative reference for plant care thresholds, difficulty assessment, and watering recommendations
- **Trigger**: User navigates to Plants tab or searches
- **Progression**: View plant grid → See difficulty badges and watering frequency → Click plant card → See detailed care profile with full watering schedule → Add to "My Plants"
- **Success criteria**: Fast search, comprehensive care data with difficulty ratings (Easy/Moderate/Challenging/Expert) and watering schedules, easy to scan

### 3. Live Sensor Dashboard
- **Functionality**: Real-time display of plant health metrics (moisture, light, temp, humidity)
- **Purpose**: At-a-glance understanding of plant conditions with smart alerts
- **Trigger**: Automatic on dashboard view; alerts when thresholds crossed
- **Progression**: View current readings → See status indicators → Receive care suggestions → Ask AI for help
- **Success criteria**: Clear visual hierarchy; obvious when action needed

### 4. Wellness Mode
- **Functionality**: CBT-inspired mindful moments with plant-themed reflections
- **Purpose**: Emotional support layer for stress relief and mindfulness
- **Trigger**: User enters wellness mode or system detects stress keywords
- **Progression**: Select mood → Receive grounding prompt → Optional journaling → Gentle plant care reminder
- **Success criteria**: Feels distinct from care mode; genuinely calming

### 5. Plant Vision Analysis
- **Functionality**: Upload plant photo for AI-powered health assessment
- **Purpose**: Visual diagnosis of plant health issues
- **Trigger**: User uploads or captures photo
- **Progression**: Upload image → AI analyzes → Shows health indicators → Provides recommendations
- **Success criteria**: Specific, actionable feedback tied to visible conditions

## Edge Case Handling
- **Unknown plant**: Suggest similar plants or offer to add custom entry
- **Conflicting sensor data**: Flag anomaly, suggest recalibration
- **Empty state**: Onboarding prompts to add first plant
- **Network issues**: Graceful degradation with cached plant data

## Design Direction
The design should feel like a modern greenhouse app - fresh, organic, and alive. Think botanical illustration meets clean digital product. Users should feel like they're entering a calm, green sanctuary.

**Logo**: Custom Floramigo logo (`src/assets/images/Floramigo_Black_PNG.png`) featuring a stylized plant with three leaves emerging from an eye-shaped pot, with a friendly smile beneath the wordmark. Used in the header with a gentle floating animation.

## Color Selection
- **Primary Color**: `oklch(0.55 0.15 145)` - Forest Green - Represents growth, nature, and plant vitality
- **Secondary Colors**: `oklch(0.85 0.08 95)` - Warm Sand - Earthy, grounding, represents soil and natural materials
- **Accent Color**: `oklch(0.75 0.12 180)` - Teal Mist - Fresh, calming, represents water and wellness
- **Background**: `oklch(0.98 0.01 145)` - Soft sage tint for organic warmth
- **Foreground/Background Pairings**:
  - Background (Soft Sage): Forest Green text - Ratio 4.8:1 ✓
  - Primary (Forest Green): White text (#FFFFFF) - Ratio 5.2:1 ✓
  - Card (White): Foreground (Deep Green) - Ratio 12:1 ✓
  - Accent (Teal): White text - Ratio 4.6:1 ✓

## Font Selection
Typography should feel organic yet modern - readable for care instructions while maintaining botanical elegance.

- **Primary Font**: DM Sans - Clean, friendly, excellent readability for care data
- **Display Font**: Fraunces - Soft serif with organic curves for headings and brand moments

**Typographic Hierarchy**:
- H1 (Page Title): Fraunces SemiBold/32px/tight
- H2 (Section): DM Sans Bold/24px/normal
- H3 (Card Title): DM Sans SemiBold/18px/normal
- Body: DM Sans Regular/16px/1.5 line-height
- Caption: DM Sans Regular/14px/muted color
- Data Values: DM Sans Medium/20px/tabular numbers

## Animations
Animations should feel organic and growth-inspired - subtle breathing effects, gentle fades, and smooth transitions that mirror the patience of plant care. Avoid jarring movements; everything should unfold naturally like a leaf uncurling.

## Component Selection
- **Components**: 
  - Card (plant cards, sensor displays, chat bubbles)
  - Input + Button (chat interface)
  - Tabs (navigation between modes)
  - Dialog (plant detail modal)
  - Progress (sensor gauges)
  - Badge (status indicators, alerts)
  - ScrollArea (chat history, plant list)
  - Avatar (plant images, AI avatar)
- **Customizations**: 
  - Custom gauge component for circular sensor readings
  - Mood selector for wellness mode
  - Plant health indicator with leaf iconography
- **States**: 
  - Buttons: Soft shadow lift on hover, gentle press on active
  - Cards: Subtle border glow on hover
  - Inputs: Organic green focus ring
- **Icon Selection**: Phosphor icons - Plant, Drop, Sun, Thermometer, CloudRain, Heart, ChatCircle, Camera
- **Spacing**: Base unit 4px; cards use p-6, gaps use gap-4/gap-6
- **Mobile**: Single column layout, bottom navigation, swipeable plant cards
