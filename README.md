## 🐸 Froggy Eats

A delightful insect-catching game featuring an adorable chibi-style frog! Built for Reddit using Devvit, this engaging game combines precision tongue mechanics with falling insect gameplay. Swipe from the frog to extend its tongue and catch insects as they fall from the sky, complete with satisfying sound effects and charming animations.

**🎮 Play directly on Reddit!** This game runs natively within Reddit posts - no downloads or external sites required. Simply find a Froggy Eats post in a subreddit where the app is installed and start playing instantly.

### What is Froggy Eats?

Froggy Eats is a complete insect-catching game where players control an animated chibi-style frog to catch falling insects using precise tongue mechanics. The game features three distinct game states:

**🏠 Home Screen**: A beautiful welcome screen featuring a meticulously crafted pure-CSS frog character with lifelike blinking animations, sitting on a detailed lily pad in a pond-themed environment with animated water ripples and floating lily pads. Players can click "Play Game" to start or "Exit" to close.

**🎮 Active Gameplay**: Six different types of animated insects (using GIF assets) continuously spawn and fall from the sky in batches of 2-5 every 3 seconds. Players swipe from the frog area to extend its pink tongue toward falling insects, with advanced multi-segment collision detection ensuring accurate catches along the entire tongue length.

**💀 Game Over**: When all lives are lost, the game transitions to a stylized game over screen with custom GameOverFont typography, showing the final score and offering options to play again or return home.

#### Core Gameplay Mechanics

- **Precision Tongue Physics**: Swipe from the frog to extend its tongue with unlimited range across the screen
- **Multi-Segment Collision**: Advanced collision detection with 40px insect hitboxes and 16px tongue segments every 10px along the tongue length
- **Visual Feedback**: Caught insects visually attach to the tongue tip and follow during the retraction animation with Framer Motion spring physics
- **Web Audio Integration**: Real-time "munch" sound effects generated using Web Audio API with frequency sweeps (200Hz→150Hz→100Hz)
- **Lives System**: Start with 3 lives (displayed as heart emoji icons ❤️) and lose one each time you catch a dangerous bee

#### Progressive Difficulty System

The game features an intelligent difficulty scaling system that increases challenge over time:

- **Every 30 seconds**: Difficulty level increases automatically
- **Speed Scaling**: All insects move 15% faster each level
- **Bee Frequency**: Dangerous bees spawn more often (10% → 40% maximum)
- **Smart Spawning**: Maximum of 10 insects on screen at once for optimal 60fps performance

### What Makes This Game Innovative and Unique?

Froggy Eats stands out as a revolutionary insect-catching game that combines cutting-edge web technologies with charming gameplay mechanics. Built entirely with React 19.1.0, Framer Motion 12.23.24, and pure CSS artistry, it delivers a premium gaming experience that runs natively within Reddit posts:

#### 🎯 Revolutionary Tongue Physics System

The game features an advanced tongue mechanics system that sets it apart from traditional catching games:

- **Unlimited Range Extension**: The frog's tongue can extend across the entire screen with pixel-perfect accuracy using Math.atan2 trajectory calculations
- **Multi-Segment Collision Detection**: Advanced collision system with 40px insect hitboxes and 16px tongue segments placed every 10px along the tongue length for precise catching
- **Visual Attachment System**: Caught insects visually attach to the tongue tip and follow during the retraction animation with smooth Framer Motion spring physics
- **Smart Activation Zone**: 100px activation radius around the frog center prevents accidental shots, with a minimum 50px swipe distance required
- **Realistic Physics**: Tongue originates from the actual frog mouth element position using getBoundingClientRect() for authentic targeting

#### 🦗 Advanced AI-Driven Insect Behavior

Six unique insect types with mathematically-driven movement patterns and distinct personalities:

- **🦋 Butterfly (1 point)**: Graceful floating motion with horizontal back-and-forth movement, edge bouncing, and gentle sine-wave patterns
- **🦋 Moth (3 points)**: Erratic flying with varying speeds - some slow (0.3-1.0), some fast (1.5-3.5), creating unpredictable movement patterns
- **🐞 Ladybug (6 points)**: Walking motion with 1% chance per frame to enter flight mode featuring slower falling, horizontal movement, and vertical bobbing
- **🦗 Cricket (8 points)**: Parabolic jumping mechanics (2% chance per frame) with horizontal movement during jumps using Math.sin for realistic jump arcs
- **🦟 Mosquito (10 points)**: Complex infinity-track motion using sine waves with hovering effects, amplitude-based movement, and subtle vertical oscillations
- **🐝 Bee (-5 points & -1 life)**: Penalty insect with fast erratic movement, aggressive zigzag patterns, random jitter (20% direction changes per frame), and unpredictable flight paths

#### 🎨 Pure CSS Artistry & Visual Excellence

Beautiful visual presentation combining CSS artistry with animated assets:

- **Pure CSS Frog Character**: Entire frog crafted using only CSS transforms, gradients, and border-radius - no image files needed for the frog itself
- **Animated GIF Insects**: Six unique insect types (bee.gif, butterfly.gif, cricket.gif, fly.gif, ladybug.gif, moth.gif) displayed at 48x48px with pixelated rendering for crisp visuals
- **Lifelike Eye Animations**: Independent blinking animations with 3-4 second cycles, staggered timing using CSS keyframes, and realistic scaleY transforms
- **Chibi Aesthetic**: Oversized responsive eyes (32-40px), pink rosy cheeks, white radial gradient belly, stubby rounded limbs, and adorable proportions
- **Pond Environment**: Animated water ripples, floating lily pads with detailed veins and water droplets, gradient pond backgrounds, and decorative elements
- **Hardware Acceleration**: 60fps performance with GPU-optimized transforms, requestAnimationFrame throttling, and Framer Motion spring physics

#### 🎮 Advanced Progressive Difficulty System

Intelligent difficulty scaling that keeps players engaged:

- **Time-Based Progression**: Every 30 seconds, difficulty level increases automatically
- **Speed Scaling**: All insects move 15% faster each difficulty level for escalating challenge
- **Dynamic Bee Frequency**: Dangerous bee spawn rate increases from 10% to 40% maximum over time
- **Smart Spawning Logic**: Batches of 2-5 insects spawn every 3 seconds with a maximum of 10 on-screen for optimal 60fps performance
- **Lives System**: Start with 3 lives (displayed as heart emoji icons ❤️) and lose one each time you catch a dangerous bee

#### 🔊 Web Audio Integration & Sound Design

Real-time sound generation without external audio files:

- **Oscillator-Based Audio**: "Munch" sounds using Web Audio API with oscillator frequency sweeps for authentic audio feedback
- **Dynamic Sound Generation**: 200Hz→150Hz→100Hz frequency progression with exponential gain ramping for realistic sound effects
- **Instant Audio Feedback**: 0.15s duration sounds triggered on each successful catch with proper audio context handling
- **Cross-Browser Compatibility**: Fallback handling for browsers that don't support Web Audio API

#### 📱 Cross-Platform Excellence & Performance

Unified input system optimized for all devices:

- **Universal Input Handling**: Mouse (onMouseDown/Move/Up) and touch (onTouchStart/Move/End) with precise coordinate conversion via getBoundingClientRect()
- **Mobile Optimization**: Viewport meta tag with user-scalable=no, maximum-scale=1.0, and mobile-first responsive design approach
- **Responsive Scaling**: CSS media queries, responsive design with frog-container aspect ratio optimization, and adaptive scaling for different screen sizes
- **60fps Performance**: Custom requestAnimationFrame engine with 16ms throttling, hardware-accelerated CSS transforms, and GPU-optimized animations
- **Smart Resource Management**: Automatic cleanup of off-screen insects, optimized collision detection with memoized hitboxes, and efficient state management

#### 🏆 Dynamic Scoring & Feedback Systems

Comprehensive feedback system that enhances player engagement:

- **Point-Based Scoring**: Strategic point values (1/3/6/8/10/-5) encouraging risk vs. reward gameplay decisions
- **Animated Score Popups**: Framer Motion animated popups appearing at exact catch locations with spring physics, color-coded by point value
- **Real-Time Display**: Score tracking with animated glow effects, trophy emoji (🏆), pond-themed styling with shine effects
- **Visual Feedback Systems**: Color-coded score popups (green for positive, red for negative) with rotation, scale, and textShadow animations
- **Lives Visualization**: Heart emoji display (❤️) with grayscale filter and opacity changes when lives are lost, arranged vertically for clear status indication

#### 📱 Cross-Platform Excellence

Unified input system for all devices with precise coordinate handling:

- **Desktop**: Mouse drag controls (onMouseDown/Move/Up) with getBoundingClientRect() coordinate conversion for pixel-perfect accuracy
- **Mobile**: Touch swipe gestures (onTouchStart/Move/End) with viewport meta tag optimization and user-scalable=no for consistent experience
- **Smart Detection**: 100px activation radius around frog center for precise targeting without accidental triggers
- **Responsive Design**: Mobile-first approach with CSS media queries, aspect ratio optimization, and frog-container scaling
- **Performance**: Hardware-accelerated CSS transforms, Tailwind CSS 4.1.6 styling, and optimized touch handling

#### 🌐 Reddit Native Integration

Built specifically for the Reddit platform:

- **Devvit Framework**: Runs natively within Reddit posts using @devvit/web
- **No Downloads**: Play instantly within Reddit - no external sites or installations
- **Moderator Tools**: Built-in menu actions for easy post creation and app management
- **Auto-Installation**: Creates posts automatically when app is installed in subreddits

### How to Play Froggy Eats

#### 🚀 Getting Started

1. **Find the Game**: Look for a Froggy Eats post in a subreddit where the app is installed
2. **Launch**: Click the "Play Game" button on the home screen featuring the animated pure-CSS frog with blinking eyes
3. **Play Instantly**: The game loads within the Reddit post - no downloads or external sites required!

#### 🎯 Basic Controls & Mechanics

**Desktop Controls**: Click and drag from the frog to extend the tongue  
**Mobile Controls**: Touch and swipe from the frog area to shoot the tongue

**Control Details:**

- **Activation Zone**: Start your swipe within 100px of the frog's center for precise control
- **Minimum Distance**: Swipe at least 50px to trigger tongue extension
- **Unlimited Range**: Tongue can extend across the entire screen with precise Math.atan2 trajectory calculation
- **Visual Feedback**: Frog's mouth opens during tongue extension with smooth CSS animations and spring physics
- **Multi-Segment Detection**: Advanced collision system detects catches along the entire tongue length with 16px segments every 10px

#### 🦗 Know Your Targets - Insect Guide

Each insect has unique AI-driven movement patterns and strategic point values:

**🦋 Butterfly (1 point)**

- **Movement**: Graceful floating motion with horizontal back-and-forth movement and edge bouncing
- **Strategy**: Easy to catch, low value - good for beginners and building score safely

**🦋 Moth (3 points)**

- **Movement**: Erratic flying with varying speeds - some slow (0.3-1.0), some fast (1.5-3.5)
- **Strategy**: Moderate value with unpredictable movement - requires timing and prediction

**🐞 Ladybug (6 points)**

- **Movement**: Walking motion with 1% chance per frame to enter flight mode (slower falling + vertical bobbing + horizontal movement)
- **Strategy**: Good value target that alternates between predictable walking and challenging flight patterns

**🦗 Cricket (8 points)**

- **Movement**: Parabolic jumping mechanics (2% chance per frame) using realistic Math.sin jump physics with horizontal movement
- **Strategy**: High-value target with jumping behavior - time your shots when they're in predictable falling motion

**🦟 Mosquito (10 points)**

- **Movement**: Complex infinity-track motion using sine waves with hovering effects and vertical oscillations
- **Strategy**: Highest value target with challenging hovering patterns - requires patience and precise timing

**🐝 Bee (-5 points & -1 life) - AVOID!**

- **Movement**: Fast erratic movement with aggressive zigzag patterns, random jitter (20% direction changes), and unpredictable flight paths
- **Strategy**: Dangerous penalty insect - learn to recognize their erratic movement and avoid at all costs!

#### ❤️ Lives & Scoring System

**Lives Management:**

- **Start with 3 lives** displayed as heart emoji icons (❤️) in vertical arrangement in the top-right corner
- **Lose a life** each time you catch a bee (plus lose 5 points) - hearts become grayscale and semi-transparent when lost
- **Game Over** when all lives are lost, showing stylized game over screen with custom GameOverFont typography and final score

**Scoring Mechanics:**

- **Score Popups** appear at exact catch locations with color-coded points and Framer Motion spring animations
- **Color Coding**: Green for positive points, red for negative (bee penalty) with rotation and scale effects
- **Strategic Gameplay**: Balance risk vs. reward - high-value insects are often harder to catch

#### ⚡ Progressive Difficulty & Challenge

**Automatic Difficulty Scaling:**

- **Every 30 seconds**: Difficulty level increases automatically
- **Speed Boost**: All insects move 15% faster each difficulty level
- **Increased Danger**: Bee spawn rate increases from 10% to 40% maximum over time
- **Smart Spawning**: 2-5 insects spawn every 3 seconds with a maximum of 10 on-screen for optimal performance

**Survival Strategy:**

- **Early Game**: Focus on learning insect patterns and building score safely
- **Mid Game**: Balance high-value targets with bee avoidance as speed increases
- **Late Game**: Precision becomes critical as insects move faster and more bees appear

#### 🎮 Game Interface & Controls

**Menu System:**

- **Hamburger Menu** (top-left): FontAwesome hamburger icon with animated dropdown containing:
  - **Pause/Resume**: Pause the game and resume when ready
  - **Restart**: Reset the game with fresh lives and score
  - **Home**: Return to the main menu screen

**HUD Elements:**

- **Lives Display** (top-right): Vertical arrangement of 3 heart emoji icons (❤️) with visual feedback when lost
- **Score Display** (top-right): Pond-themed design with trophy emoji (🏆), animated glow effects, and shine animation
- **Pause Overlay**: Full-screen backdrop with blur effect and resume functionality when game is paused

**Visual Feedback:**

- **Score Popups**: Framer Motion animated popups with color-coded points, spring physics, and rotation effects appearing at exact catch locations
- **Sound Effects**: Web Audio API generated "munch" sounds with oscillator frequency sweeps (200Hz→150Hz→100Hz, 0.15s duration)
- **Smooth Animations**: 60fps performance with requestAnimationFrame throttling, Framer Motion spring physics, and GPU acceleration

#### 🏆 Pro Tips & Advanced Strategies

**Targeting Strategy:**

1. **Prioritize High-Value Targets**: Focus on mosquitoes (10pts) and crickets (8pts) for maximum score efficiency
2. **Avoid Bees at All Costs**: They cost points AND lives - learn to recognize their erratic zigzag movement patterns
3. **Master Movement Patterns**: Each insect has predictable AI behavior you can learn and exploit for consistent catches

**Advanced Techniques:** 4. **Multi-Catch Strategy**: Extend tongue through multiple insects in one swipe for combo catches and score multipliers 5. **Use Full Screen Range**: Take advantage of unlimited tongue extension for long-distance catches across the entire play area 6. **Timing Adaptation**: Every 30 seconds brings faster insects - adjust your prediction and timing accordingly 7. **Risk Management**: Balance high-value targets with safe catches as bee frequency increases over time

**Survival Tips:** 8. **Early Game Focus**: Build a solid score foundation with safe butterfly and moth catches 9. **Mid Game Balance**: Start targeting higher-value insects while maintaining bee awareness 10. **Late Game Precision**: Focus on survival and precise shots as speed and bee frequency peak

#### 🎵 Audio & Visual Excellence

**Sound Design:**

- **Web Audio Integration**: Real-time "munch" sounds using AudioContext with oscillator frequency sweeps (200Hz→150Hz→100Hz, 0.15s duration)
- **Dynamic Audio**: Sounds generated in real-time without external audio files for instant feedback

**Visual Artistry:**

- **Pure CSS Frog**: Character crafted entirely with CSS transforms, gradients, and border-radius (no image files needed for the frog)
- **Animated GIF Insects**: Six unique assets (bee.gif, butterfly.gif, cricket.gif, fly.gif, ladybug.gif, moth.gif) with pixelated rendering for crisp visuals
- **Pond Environment**: Animated water ripples, floating lily pads with detailed veins and water droplets, gradient pond backgrounds

**Performance:**

- **60fps Gameplay**: RequestAnimationFrame throttling (16ms), Framer Motion spring physics, and GPU acceleration
- **Smooth Animations**: Hardware-accelerated CSS transforms and optimized collision detection for buttery smooth performance

## 🎯 Core Gameplay Mechanics

### Tongue Physics System

- **Unlimited Range**: Extend tongue across entire screen with pixel-perfect accuracy
- **Multi-Segment Collision**: Detection every 10px along tongue length (40px insect hitboxes, 16px tongue segments)
- **Visual Attachment**: Caught insects stick to tongue tip and follow during 0.7s retraction
- **Smart Activation**: 50px minimum swipe prevents accidental shots, 100px activation zone around frog

### Six Unique Insect Types

1. **🦋 Butterfly (1 pt)**: Graceful floating with horizontal movement and edge bouncing
2. **🦋 Moth (3 pts)**: Erratic flying with variable speeds (0.3-1.0 slow, 1.5-3.5 fast)
3. **🐞 Ladybug (6 pts)**: Walking motion with 1% chance flight mode (vertical bobbing)
4. **🦗 Cricket (8 pts)**: Parabolic jumping (2% chance per frame) with horizontal movement
5. **🦟 Mosquito (10 pts)**: Complex infinity-track motion using sine waves
6. **🐝 Bee (-5 pts, -1 life)**: Fast erratic zigzag movement with random jitter - **AVOID!**

### Progressive Difficulty

- **Every 30 seconds**: Speed increases 15%, bee spawn rate rises (10% → 40%)
- **Smart Spawning**: 2-5 insects every 3 seconds, 10 max on-screen for 60fps performance
- **Lives System**: 3 hearts, lose one per bee caught, game over when all lost

### Current Game Features

Based on the latest implementation, Froggy Eats includes the following features:

**Latest Implementation**: The game features a complete three-state system (home, playing, gameOver) with seamless Framer Motion transitions. The streamlined hamburger menu now includes Pause/Resume, Restart, and Home options (the "Give Up" option was removed for better UX). The game over screen uses custom GameOverFont typography with glowing text effects. All insects are displayed as clean animated GIF assets at 48x48px size for optimal visual clarity.
A delightful insect-catching game featuring an adorable chibi-style frog! Built for Reddit using Devvit, this engaging game combines precision tongue mechanics with falling insect gameplay.

## Features

**🎮 Complete Game Experience**

- **Home Screen**: Beautiful animated frog character with pure-CSS artwork featuring independent eye blinking, pond-themed background, and "Play Game"/"Exit" buttons
- **Game States**: Seamless Framer Motion transitions between home ('home'), gameplay ('playing'), and game over ('gameOver') states with smooth animations
- **Streamlined Menu System**: FontAwesome hamburger menu icon (faBars) with animated dropdown containing Pause/Resume, Restart, and Home navigation options (Give Up removed for better UX)
- **React-Based Engine**: Custom 60fps game engine built with React 19.1.0, Framer Motion 12.23.24, and requestAnimationFrame optimization with 16ms throttling
- **Lives System**: Player starts with 3 lives displayed as heart emoji icons (❤️) in vertical arrangement, loses lives when catching bees with grayscale visual feedback

**🐸 Adorable Frog Character**

- **Pure CSS Art**: Entire frog crafted using only CSS transforms, gradients, and border-radius (zero image dependencies for the frog itself)
- **Chibi Style**: Oversized responsive eyes (32-40px), pink rosy cheeks, white radial gradient belly, stubby rounded limbs, and adorable proportions
- **Lifelike Animations**: Independent eye blinking with CSS keyframes, staggered timing delays (3-4 second cycles), and realistic scaleY transforms
- **Enhanced Mouth**: Animated mouth element with scale-based opening/closing animations, positioned as precise tongue origin point using getBoundingClientRect()
- **Interactive Feedback**: Framer Motion hover scale effects (1.05x), tap animations (0.95x), and subtle body rotation during tongue actions
- **Pond Environment**: Sits on detailed lily pad with veins, water droplets, notch details, floating decorative lily pads, and animated water ripples
- Home screen with animated pure-CSS frog character
- Lives system (3 hearts) - lose one for each scorpion caught
- Progressive difficulty - insects get faster every 30 seconds
- Pause/resume, restart, and menu navigation

**🦗 Animated Insect Assets**

- **High-Quality GIFs**: Six unique animated GIF files (bee.gif, butterfly.gif, cricket.gif, fly.gif, ladybug.gif, moth.gif) stored in src/client/assets/insects/
- **Clean Display**: Insects are rendered without background overlays, showcasing the natural GIF animations at 48x48px size with pixelated rendering for crisp, retro-style visuals
- **Lifelike Movement**: Each insect features smooth looping animations that perfectly complement their mathematically-driven AI movement patterns
- **Visual Personality**: Distinct visual characteristics for each insect type enhancing gameplay recognition, immersion, and strategic decision-making

**🦗 Six Unique Insect Types with AI-Driven Movement**

- **🦋 Butterfly (1 point)**: Graceful floating motion with horizontal back-and-forth movement and progressive speed scaling
- **🦗 Cricket (8 points)**: Parabolic jumping mechanics (2% chance per frame) using Math.sin for realistic jump arcs
- **🦋 Moth (3 points)**: Erratic flying with varying speeds - some slow (0.3-1.0), some fast (1.5-3.5), all affected by progressive difficulty
- **🐞 Ladybug (6 points)**: Walking motion with 1% chance per frame to enter flight mode (slower falling, vertical bobbing)
- **🦟 Mosquito (10 points)**: Complex infinity-track motion using sine waves with hovering and vertical bobbing effects
- **🐝 Bee (-5 points & -1 life)**: Penalty insect with fast erratic movement, aggressive zigzag patterns, and random jitter
- 🐛 **Caterpillar (1 point)**: Horizontal back-and-forth movement
- 🐜 **Ant (3 points)**: Straight falling with variable speeds
- 🪲 **Ladybird (6 points)**: Walking with random flight mode
- 🦗 **Grasshopper (8 points)**: Parabolic jumping mechanics
- 🦟 **Mosquito (10 points)**: Complex infinity-track motion
- 🦂 **Scorpion (-5 points & -1 life)**: Dangerous penalty insect - AVOID!

**🎯 Advanced Gameplay**

- **Precision Tongue Physics**: Math.atan2 trajectory calculation from actual mouth element position using getBoundingClientRect() with unlimited screen range
- **Multi-Segment Collision**: 40px insect hitboxes and 16px tongue segment hitboxes (one every 10px along tongue length) for pixel-perfect detection
- **Dynamic Spawning**: Intelligent batch spawning (2-5 insects every 3 seconds, 10 max on-screen limit for optimal 60fps performance)
- **Visual Insect Attachment**: Caught insects attach to tongue tip and follow during 0.7s retraction animation with smooth Framer Motion spring physics
- **Web Audio Integration**: Real-time AudioContext with oscillator-based "munch" sounds (200Hz→150Hz→100Hz frequency sweep, 0.15s duration, exponential gain ramping)
- **Progressive Difficulty**: Every 30 seconds increases insect speed by 15% and bee spawn rate from 10% to 40% for escalating challenge
- Precision tongue physics with unlimited range
- Multi-segment collision detection
- Visual insect attachment to tongue tip
- Web Audio API generated "munch" sounds
- Animated score popups with color coding

**📱 Cross-Platform**

- **Unified Input System**: Mouse (onMouseDown/Move/Up) and touch (onTouchStart/Move/End) with precise coordinate conversion via getBoundingClientRect()
- **Mobile Optimization**: Viewport meta tag with user-scalable=no, maximum-scale=1.0, and mobile-first responsive design approach
- **Responsive Scaling**: CSS media queries, responsive design with frog-container aspect ratio optimization, and adaptive scaling for different screen sizes
- **Performance Optimization**: Hardware-accelerated CSS transforms, requestAnimationFrame throttling (16ms), Framer Motion spring physics, and GPU-optimized animations

**🏆 Scoring & Feedback Systems**

- **Dynamic Scoring**: Point-based system (1/3/6/8/10/-5) with Framer Motion animated popups appearing at exact catch locations with spring physics
- **Real-time Display**: Score tracking with animated glow effects, trophy emoji (🏆), pond-themed styling with shine effects, and backdrop blur
- **Visual Feedback**: Color-coded score popups - green for positive points, red for negative (bee penalty) with rotation, scale, and textShadow animations
- **Audio Feedback**: Web Audio API munch sounds with oscillator frequency sweeps (200Hz→150Hz→100Hz) and exponential gain ramping (0.15s duration)
- **Lives Feedback**: Heart emoji display (❤️) with grayscale filter and opacity changes when lives are lost, arranged vertically
- Mouse controls for desktop
- Touch gestures for mobile
- Responsive design optimized for all devices
- Pure CSS artwork (no image assets)

**🌐 Reddit Integration & Platform Features**

- **Devvit Platform**: Built with @devvit/web framework (v0.12.1) and Express server backend (v5.1.0) for native Reddit integration
- **Custom Splash Screen**: Automatic post creation with custom splash screen, app branding, and seamless Reddit hosting
- **User Context**: Seamless Reddit integration with automatic user authentication and context handling
- **Express Backend**: RESTful API endpoints with Redis data persistence for game state and user data management
- **Moderator Tools**: Built-in menu actions for post creation (/internal/menu/post-create) and onAppInstall triggers for easy deployment
- **Development Environment**: Configured for r/froggy_eats_dev subreddit with live playtest integration and hot reloading

### Development Notes

Froggy Eats is a complete, production-ready insect-catching game built with modern web technologies:

**🏗️ Architecture & Tech Stack**

- **Client-Server Split**: React 19.1.0 frontend (src/client/) with Express 5.1.0 backend (src/server/), connected via REST API endpoints
- **Type Safety**: Shared TypeScript definitions in src/shared/types/api.ts for consistent data structures across client and server
- **Build System**: Vite 6.2.4 pipeline with separate client/server builds, TypeScript project references, and concurrent development workflow
- **State Management**: React hooks (useState, useRef, useCallback, useEffect, useMemo) for comprehensive game state management and performance optimization
- **Animation Framework**: Framer Motion 12.23.24 for smooth UI transitions, spring physics, game element animations, and seamless state transitions

**🎮 React Game Engine Implementation**

- **Entry Point**: main.tsx renders App component using React 19.1.0 StrictMode with createRoot API for modern React features
- **Custom 60fps Game Loop**: requestAnimationFrame with 16ms throttling, automatic cleanup, and performance optimization for smooth gameplay
- **Pure React Hooks**: Comprehensive state management using useState, useRef, useCallback, useEffect, and useMemo for optimal performance
- **Advanced Physics**: Math-based insect AI patterns (sine waves for mosquitoes, parabolic jumps for crickets) and Math.atan2 tongue trajectory calculations
- **Multi-segment Collision**: 40px insect hitboxes and 16px tongue segments (every 10px) with optimized memoized collision detection for accuracy
- **Framer Motion Integration**: Spring physics animations (stiffness: 300, damping: 25) for insects, tongue extension/retraction, and seamless UI transitions

**🎨 Visual System & Styling**

- **Pure CSS Art**: Entire frog character crafted with CSS transforms, radial gradients, and border-radius - zero image dependencies for the frog
- **Animated GIF Assets**: Six insect types (bee.gif, butterfly.gif, cricket.gif, fly.gif, ladybug.gif, moth.gif) at 48x48px with pixelated rendering for crisp visuals
- **Hardware Acceleration**: CSS keyframe animations (@keyframes frog-blink, mouth-open, score-glow, game-over-glow) with GPU-accelerated transforms
- **Responsive Design**: Mobile-first approach with Tailwind CSS 4.1.6, comprehensive media queries, and viewport meta tag optimization
- **Advanced Animation Pipeline**: Complex timing coordination for mouth/tongue synchronization using Framer Motion spring physics and CSS animations
- **Custom Font Support**: @font-face declaration for GameOverFont (Game-over-font.ttf) with enhanced typography for game over screens

> **Asset Configuration**: The game uses animated GIF assets (bee.gif, butterfly.gif, cricket.gif, fly.gif, ladybug.gif, moth.gif) located in `src/client/assets/insects/` directory. Insects are displayed at 48x48px size without background overlays to showcase their natural animations with pixelated rendering for crisp visuals. The game also includes a custom Game-over-font.ttf file in `src/client/assets/fonts/` for enhanced typography.

**🌐 Reddit Platform Integration**

- **Devvit Platform**: @devvit/web 0.12.1 with automatic post creation, custom splash screens, and native Reddit hosting
- **Seamless Authentication**: Automatic Reddit user authentication and context handling for instant user recognition
- **Redis Persistence**: Backend data management using Redis for persistent game state and user data storage
- **Moderator Tools**: Built-in menu actions (/internal/menu/post-create) and onAppInstall triggers for effortless deployment and management
- **Development Testing**: Configured playtest environment with r/froggy_eats_dev subreddit and live Reddit integration for testing
- **Custom Assets**: Automatic post creation with custom splash screen and app branding using assets from the assets/ directory

**🔧 Technical Implementation Details**

- **Express Server**: RESTful API with comprehensive middleware and error handling for robust backend functionality
- **Redis Integration**: Persistent backend storage for game state and user data management using Redis operations
- **Web Audio API**: Real-time AudioContext with oscillator frequency sweeps (200Hz→150Hz→100Hz) and exponential gain ramping (0.15s duration)
- **Cross-Platform Input**: Unified mouse/touch event handling with precise getBoundingClientRect() coordinate conversion and 100px activation zones
- **Performance Optimization**: Smart spawning limits (10 max insects), requestAnimationFrame throttling (16ms), automatic off-screen cleanup for 60fps
- **FontAwesome Integration**: @fortawesome/react-fontawesome 3.1.0 with solid icons (faBars, faPlay, faPause, faRotateRight, faHome, faTimes)
- **Asset Management**: Vite 6.2.4 build system with TypeScript module declarations for PNG/JPG/GIF/TTF imports and proper asset handling

**📁 Project Structure**

```
src/
├── client/                 # React frontend application
│   ├── assets/
│   │   ├── insects/        # Animated GIF assets (bee.gif, butterfly.gif, cricket.gif, fly.gif, ladybug.gif, moth.gif)
│   │   └── fonts/          # Custom fonts (Game-over-font.ttf)
│   ├── App.tsx            # Main game component (1640+ lines) with complete game logic
│   ├── main.tsx           # React 19.1.0 entry point with StrictMode
│   ├── index.html         # HTML template with viewport meta tag optimization
│   ├── index.css          # Tailwind CSS 4.1.6 + custom animations + GameOverFont + pond theme
│   ├── module.d.ts        # TypeScript declarations for asset imports (PNG/JPG/GIF/TTF)
│   └── vite.config.ts     # Vite build configuration for client
├── server/                # Express 5.1.0 backend
│   ├── core/post.ts       # Post creation logic and Reddit integration
│   ├── index.ts           # Express server with API endpoints and Redis integration
│   └── vite.config.ts     # Server build configuration (SSR, CommonJS)
└── shared/                # Shared TypeScript types
    └── types/api.ts       # API response interfaces for client-server communication
```

**🚀 Production Readiness**

The game is fully production-ready with all core mechanics implemented and tested. The React-based architecture with Framer Motion animations provides a solid foundation for future enhancements like persistent high scores, leaderboards, power-ups, and additional game modes. The modular TypeScript structure, comprehensive error handling, and optimized performance ensure maintainability, scalability, and smooth gameplay across all devices.

### Technical Stack

- Built with Devvit Web framework
- Express server backend with Redis
- Automatic post creation
- Reddit user authentication

## How to Play

1. **Launch**: Click the splash screen in a Reddit post
2. **Controls**: Swipe from the frog to extend its tongue toward insects
3. **Scoring**: Catch insects for points, avoid scorpions (they cost lives!)
4. **Lives**: Start with 3 lives, game ends when all are lost
5. **Strategy**: Focus on high-value insects, learn movement patterns

## Technical Stack

- **[Devvit 0.12.1](https://developers.reddit.com/)**: Reddit's developer platform for native Reddit integration
- **[React 19.1.0](https://react.dev/)**: Frontend framework with hooks-based state management
- **[Vite 6.2.4](https://vite.dev/)**: Fast build tool with client/server project references
- **[Express 5.1.0](https://expressjs.com/)**: Backend server with REST API endpoints and Redis integration
- **[Tailwind CSS 4.1.6](https://tailwindcss.com/)**: Utility-first CSS framework with @tailwindcss/vite plugin
- **[Framer Motion 12.23.24](https://www.framer.com/motion/)**: Animation library for spring physics and UI transitions
- **[FontAwesome 7.1.0](https://fontawesome.com/)**: Icon library with React integration for UI elements
- **[TypeScript 5.8.2](https://www.typescriptlang.org/)**: Type-safe development with strict checking
- **Web Audio API**: Real-time sound generation with oscillator-based effects

## Getting Started

> Make sure you have Node 22 downloaded on your machine before running!

### For Development

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. The game will be available for testing at the provided Devvit playtest URL

### For New Projects

1. Run `npm create devvit@latest --template=react`
2. Go through the installation wizard. You will need to create a Reddit account and connect it to Reddit developers
3. Copy the command on the success page into your terminal

## Commands

- `npm run dev`: Starts a development server where you can develop your application live on Reddit.
- `npm run build`: Builds your client and server projects
- `npm run deploy`: Uploads a new version of your app
- `npm run launch`: Publishes your app for review
- `npm run login`: Logs your CLI into Reddit
- `npm run check`: Type checks, lints, and prettifies your app

## Cursor Integration

This template comes with a pre-configured cursor environment. To get started, [download cursor](https://www.cursor.com/downloads) and enable the `devvit-mcp` when prompted.

- **[Devvit](https://developers.reddit.com/)**: Reddit's developer platform
- **[React](https://react.dev/)**: Frontend with TypeScript
- **[Vite](https://vite.dev/)**: Build tool and dev server
- **[Express](https://expressjs.com/)**: Backend API server
- **[Tailwind CSS](https://tailwindcss.com/)**: Styling framework
