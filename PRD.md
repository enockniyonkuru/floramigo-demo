# Floramigo Core MVP Application

A smart plant companion that combines plant care intelligence, emotional wellness, and real-time sensor data into a conversational AI experience.

**Experience Qualities**:
1. **Nurturing** - Every interaction feels like guidance from a knowledgeable, caring friend who genuinely wants your plants to thrive
2. **Calming** - The interface evokes the peaceful feeling of being surrounded by nature, reducing stress through soft visuals and gentle interactions
3. **Intelligent** - Responses are grounded in real plant science, making users feel confident in the advice they receive

**Complexity Level**: Light Application (multiple features with basic state)
- Multiple integrated modules (chat, plant database, sensor monitoring, wellness, voice interaction) with shared state and contextual awareness

## Essential Features

### 1. AI Plant Care Chat with Voice
- **Functionality**: Conversational interface supporting both text and voice input/output, powered by LLM with plant knowledge grounding
- **Purpose**: Provides personalized, contextual plant care advice through natural conversation like talking to Alexa
- **Trigger**: User types, taps microphone, or speaks
- **Progression**: User speaks/types question → Speech-to-text (if voice) → AI retrieves plant data → Generates response → Text-to-speech output
- **Success criteria**: Seamless voice conversation; responses reference specific plant care parameters; natural and helpful

### 1.5. Hands-Free Voice Commands
- **Functionality**: Wake word detection ("Hey Floramigo") enables continuous listening mode for hands-free operation with voice commands for navigation and control
- **Purpose**: Enables completely hands-free plant care interaction while gardening or when hands are dirty
- **Trigger**: User toggles hands-free mode and says "Hey Floramigo" to activate listening
- **Progression**: Enable hands-free mode → System listens passively → User says wake word → System acknowledges → User speaks command or question → System responds and stays awake for 10 seconds → Returns to passive listening
- **Success criteria**: Reliable wake word detection; voice commands navigate between tabs; maintains conversational context; clear visual/audio feedback for listening states
- **Voice Commands Supported**:
  - "Go to chat/plants/monitor/wellness/vision" - Navigation
  - "Help" / "What can you do" - Show available commands  
  - "Mute" / "Unmute" - Control voice responses
  - "Stop" - Stop listening and speaking
  - Any other speech treated as chat message

### 2. Plant Database Browser
- **Functionality**: Searchable catalog of 100 indoor plants with care profiles, difficulty ratings, and watering schedules
- **Purpose**: Authoritative reference for plant care thresholds, difficulty assessment, and watering recommendations
- **Trigger**: User navigates to Plants tab or searches
- **Progression**: View plant grid → See difficulty badges and watering frequency → Click plant card → See detailed care profile → Add to "My Plants"
- **Success criteria**: Fast search, comprehensive care data with difficulty ratings (Easy/Moderate/Challenging/Expert) and watering schedules

### 3. Live Sensor Dashboard with LCD & Phone Preview
- **Functionality**: Real-time display of plant health metrics (moisture, light, temp, humidity) with LCD pot display preview and phone app interface
- **Purpose**: At-a-glance understanding of plant conditions with smart alerts; preview of hardware display
- **Trigger**: Automatic on dashboard view; alerts when thresholds crossed
- **Progression**: View current readings → See status indicators → Switch between Dashboard/LCD/Phone views → Receive care suggestions
- **Success criteria**: Clear visual hierarchy; obvious when action needed; realistic LCD and phone previews

### 4. JSON Sensor Data Integration
- **Functionality**: Structured JSON file (`src/lib/sensorData.json`) that live sensors can update
- **Purpose**: Enable hardware integration with real sensor data
- **Trigger**: External sensors update the JSON file via API endpoint
- **Progression**: Sensor hardware writes data → JSON file updates → App reads and displays current values
- **Success criteria**: Valid JSON schema; real-time data reflection; documented API format

### 5. Push Notification Reminders
- **Functionality**: Browser push notifications for watering schedules and plant care reminders
- **Purpose**: Proactive plant care management even when app is not open
- **Trigger**: User enables notifications; scheduled based on plant watering frequency
- **Progression**: Enable notifications → System calculates next watering → Push notification sent → User marks complete
- **Success criteria**: Timely reminders; easy dismiss/complete actions; persistent reminder storage

### 6. Wellness Mode
- **Functionality**: CBT-inspired mindful moments with plant-themed reflections
- **Purpose**: Emotional support layer for stress relief and mindfulness
- **Trigger**: User enters wellness mode or system detects stress keywords
- **Progression**: Select mood → Receive grounding prompt → Optional journaling → Gentle plant care reminder
- **Success criteria**: Feels distinct from care mode; genuinely calming

### 7. Plant Vision Analysis
- **Functionality**: Upload plant photo for AI-powered health assessment
- **Purpose**: Visual diagnosis of plant health issues
- **Trigger**: User uploads or captures photo
- **Progression**: Upload image → AI analyzes → Shows health indicators → Provides recommendations
- **Success criteria**: Specific, actionable feedback tied to visible conditions

## Edge Case Handling
- **Voice not supported**: Graceful fallback to text-only with notification
- **Unknown plant**: Suggest similar plants or offer to add custom entry
- **Conflicting sensor data**: Flag anomaly, suggest recalibration
- **Empty state**: Onboarding prompts to add first plant
- **Network issues**: Graceful degradation with cached plant data
- **Notification denied**: Show in-app reminders as alternative

## Design Direction
The design should feel like a modern greenhouse app - fresh, organic, and alive. Think botanical illustration meets clean digital product. Users should feel like they're entering a calm, green sanctuary.

**Logo**: Custom Floramigo logo (`src/assets/images/Floramigo_Black_PNG.png`) featuring a stylized plant with three leaves emerging from an eye-shaped pot, with a friendly smile beneath the wordmark. Displayed prominently in header at h-16 with a gentle floating animation.

## Color Selection
- **Primary Color**: `oklch(0.55 0.15 145)` - Forest Green - Represents growth, nature, and plant vitality
- **Secondary Colors**: `oklch(0.85 0.08 95)` - Warm Sand - Earthy, grounding, represents soil and natural materials
- **Accent Color**: `oklch(0.75 0.12 180)` - Teal Mist - Fresh, calming, represents water and wellness
- **Background**: `oklch(0.98 0.01 145)` - Soft sage tint for organic warmth
- **LCD Display**: Dark theme (`bg-gray-900`) with green text (`text-green-400`) for authentic retro display feel
- **Foreground/Background Pairings**:
  - Background (Soft Sage): Forest Green text - Ratio 4.8:1 ✓
  - Primary (Forest Green): White text (#FFFFFF) - Ratio 5.2:1 ✓
  - Card (White): Foreground (Deep Green) - Ratio 12:1 ✓
  - Accent (Teal): White text - Ratio 4.6:1 ✓

## Font Selection
Typography should feel organic yet modern - readable for care instructions while maintaining botanical elegance.

- **Primary Font**: DM Sans - Clean, friendly, excellent readability for care data
- **Display Font**: Fraunces - Soft serif with organic curves for headings and brand moments
- **LCD Font**: Monospace for authentic digital display aesthetic

**Typographic Hierarchy**:
- H1 (Page Title): Fraunces SemiBold/32px/tight
- H2 (Section): DM Sans Bold/24px/normal
- H3 (Card Title): DM Sans SemiBold/18px/normal
- Body: DM Sans Regular/16px/1.5 line-height
- Caption: DM Sans Regular/14px/muted color
- Data Values: DM Sans Medium/20px/tabular numbers
- LCD Text: Monospace/small for device display

## Animations
Animations should feel organic and growth-inspired - subtle breathing effects, gentle fades, and smooth transitions that mirror the patience of plant care.

- **Voice waveform**: Animated bars during listening with staggered delays
- **Hands-free indicator**: Pulsing headset icon when in passive listening; active bars when awake
- **Logo float**: Gentle up-down motion
- **Message fade-in**: Slide up animation for chat messages
- **LCD pulse**: Subtle dot animation for status
- **Help panel**: Smooth height transition for voice commands guide

## Component Selection
- **Components**: 
  - Card (plant cards, sensor displays, chat bubbles, LCD preview)
  - Input + Button (chat interface)
  - Tabs (navigation between modes and display views)
  - Dialog (plant detail modal)
  - Progress (sensor gauges)
  - Badge (status indicators, alerts)
  - ScrollArea (chat history, plant list)
  - Avatar (plant images, AI avatar)
  - Switch (notification toggle)
  - Select (plant dropdown)
- **Customizations**: 
  - Custom gauge component for circular sensor readings
  - LCD Display component for pot preview
  - Phone App component for mobile preview
  - Voice waveform visualizer
  - Mood selector for wellness mode
- **States**: 
  - Buttons: Soft shadow lift on hover, gentle press on active
  - Cards: Subtle border glow on hover
  - Inputs: Organic green focus ring
  - Microphone: Red when listening, outline when idle
- **Icon Selection**: Phosphor icons - Plant, Drop, Sun, Thermometer, CloudRain, Heart, ChatCircle, Camera, Microphone, Bell, DeviceMobile
- **Spacing**: Base unit 4px; cards use p-6, gaps use gap-4/gap-6
- **Mobile**: Single column layout, bottom navigation, swipeable plant cards

## Data Files
- **sensorData.json**: Located at `src/lib/sensorData.json` - Contains device sensor readings that external hardware can update
- **plants.ts**: Located at `src/lib/plants.ts` - Contains 100 plant entries with full care profiles
- **notifications.ts**: Located at `src/lib/notifications.ts` - Handles push notification logic and watering reminders
