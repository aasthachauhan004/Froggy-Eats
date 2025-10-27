## 🐸 Froggy Eats

A delightful insect-catching game featuring an adorable chibi-style frog! Built for Reddit using Devvit, this engaging game combines precision tongue mechanics with falling insect gameplay. Swipe from the frog to extend its tongue and catch insects as they fall from the sky, complete with satisfying sound effects and charming animations.

### What is Froggy Eats?

Froggy Eats is a complete insect-catching game where players control an animated chibi-style frog to catch falling insects using precise tongue mechanics. The game features three distinct states: a beautiful home screen with a meticulously crafted pure-CSS frog character that has lifelike blinking animations, active gameplay where six different types of insects continuously spawn and fall from the sky, and a game over screen when all lives are lost.

During gameplay, insects (🐛🦗🐜🪲🦟🦂) spawn in batches of 2-5 every 3 seconds, each with unique movement patterns and point values. Players swipe from the frog area to extend its pink tongue toward falling insects, with advanced multi-segment collision detection ensuring accurate catches along the entire tongue length. When the tongue touches an insect anywhere along its path, it gets caught and visually attaches to the tongue tip, then disappears when the tongue retracts (eaten by the frog), accompanied by satisfying "munch" sound effects generated using the Web Audio API.

The game includes a comprehensive hamburger menu system with pause/resume, restart, and home navigation, plus animated score popups and a polished UI with responsive design optimized for both desktop and mobile play. The frog character features oversized round eyes with independent blinking animations, pink rosy cheeks, a white gradient belly, and an animated mouth that opens and closes during tongue actions. All artwork is created using pure CSS without any image assets, ensuring instant loading and scalable quality across all devices.

The game includes a lives system where players start with 3 lives (displayed as heart icons) and lose one each time they catch a dangerous scorpion (🦂). When all lives are lost, the game transitions to a game over screen showing the final score with options to play again or return home.

**Progressive Difficulty System**: The game features an intelligent difficulty scaling system that increases challenge over time. Every 30 seconds of gameplay, the difficulty level increases, making insects move 15% faster and increasing the probability of dangerous scorpions spawning from 10% to a maximum of 40%. This ensures the game remains engaging and challenging as players improve their skills.

### What Makes This Game Innovative and Unique?

Froggy Eats stands out as a revolutionary insect-catching game that combines cutting-edge web technologies with charming gameplay mechanics:

**🧠 Advanced Insect AI System**: Six different insect types with mathematically-driven movement patterns:

- 🐛 **Caterpillar (1 point)**: Horizontal back-and-forth motion with edge bouncing and variable speeds (1-2.5px/frame)
- 🐜 **Ant (3 points)**: Straight falling with dual-speed variants - some slow (0.3-1.0), some fast (1.5-3.5)
- 🪲 **Ladybird (6 points)**: Walking motion with 1% chance random flight mode featuring slower falling and vertical bobbing
- 🦗 **Grasshopper (8 points)**: Parabolic jumping mechanics (2% chance per frame) with horizontal movement during jumps
- 🦟 **Mosquito (10 points)**: Complex infinity-track motion using sine waves with 40px amplitude and horizontal bobbing
- 🦂 **Scorpion (-5 points & -1 life)**: Penalty insect with fast erratic movement, aggressive zigzag patterns, and random jitter

**🎯 Revolutionary Tongue Physics**: Multi-segment collision system with precision targeting:

- Tongue originates from actual frog mouth element using getBoundingClientRect positioning
- Unlimited extension range with Math.atan2 trajectory calculations for pixel-perfect accuracy
- Multi-segment collision detection (one hitbox every 10px) along entire tongue length
- 24px insect hitboxes and 16px tongue segment hitboxes for comprehensive collision coverage
- **Visual Insect Attachment**: Caught insects visually attach to the tongue tip and move with it during retraction
- Minimum 50px swipe threshold prevents accidental activations
- Enhanced tongue animations with rolling texture effects and progressive extension/retraction

**🎨 Pure CSS Artistry**: Entire frog character created without image assets:

- Oversized round eyes (32-40px) with independent blinking animations using CSS keyframes
- Pink rosy cheeks, white radial gradient belly, and stubby limbs for authentic chibi aesthetic
- Lifelike blinking system with 3-second cycles and 0.5s staggered delays between eyes
- Animated mouth with uniform scale-based opening/closing and precise timing coordination
- Hardware-accelerated animations with transform-origin optimization for smooth 60fps performance
- Pond-themed background with water ripples, lily pads, and gradient effects

**🎮 Advanced Game Systems**: Sophisticated gameplay mechanics:

- Smart spawning system with 10 insect maximum limit maintaining smooth performance
- Dynamic scoring with animated popups showing points earned/lost at catch locations
- Comprehensive state management for game states, pause system, and menu navigation
- Automatic off-screen cleanup and memory optimization for sustained gameplay
- Lives system (3 hearts) with game over detection and state transitions
- **Progressive Difficulty Scaling**: Every 30 seconds, insects move 15% faster and scorpion spawn rate increases from 10% to 40%

**🔊 Web Audio Integration**: Real-time sound generation:

- Oscillator-based "munch" sounds using Web Audio API with frequency sweeps (200Hz→150Hz→100Hz)
- 0.15s duration with exponential gain ramping for satisfying audio feedback
- No external audio files required - all sounds generated programmatically

**📱 Cross-Platform Excellence**: Unified input system for all devices:

- Mouse drag controls (onMouseDown/Move/Up) for precise desktop interaction
- Touch swipe gestures (onTouchStart/Move/End) optimized for mobile devices
- Intelligent hit detection within 100px radius of frog center
- Real-time coordinate conversion from screen space to game container space
- Responsive design with mobile-first approach and viewport optimization

**🌐 Reddit Integration**: Native platform features:

- Built with Devvit Web framework for seamless Reddit post integration
- Express server backend with REST API endpoints for potential scoring features
- Automatic Reddit user authentication and context integration
- Moderator menu actions for effortless post creation and app installation

### How to Play Froggy Eats

#### Getting Started

1. **Launch the Game**:

   - Look for a Froggy Eats post in a subreddit where the app is installed
   - Click the custom splash screen with "Tap to Start" button to launch the game
   - The game loads instantly within the Reddit post interface with no downloads required
   - Your Reddit username is automatically recognized for seamless integration

2. **Home Screen Navigation**:
   - You'll see a beautiful home screen featuring a large, animated pure-CSS frog character
   - The frog has oversized round eyes that blink independently with natural timing (3-second cycles)
   - Pink rosy cheeks, a white gradient belly, and stubby legs create an adorable chibi aesthetic
   - Click the "Play" button to start the game, or "Exit" to close

#### Understanding the Game

3. **Meet Your Frog**:

   - Your chibi frog sits at the bottom of the screen on an orange gradient background
   - The frog features lifelike blinking animations and responsive mouth movements
   - Notice the precise mouth positioning that serves as the origin point for tongue attacks
   - The frog scales perfectly across all devices with responsive 1:1 aspect ratio

4. **Know Your Targets** - Six different insect types with unique behaviors:

   - **🐛 Caterpillar (1 point)**: Moves horizontally back and forth while falling, bouncing off screen edges
   - **🐜 Ant (3 points)**: Falls straight down with varying speeds - some slow (0.3-1.0), some fast (1.5-3.5)
   - **🪲 Ladybird (6 points)**: Walks horizontally and randomly enters flight mode with slower falling and vertical bobbing
   - **🦗 Grasshopper (8 points)**: Performs parabolic jumps with horizontal movement while still falling slowly
   - **🦟 Mosquito (10 points)**: Follows complex infinity-track motion with amplitude variations and horizontal bobbing
   - **🦂 Scorpion (-5 points & -1 life)**: **AVOID!** This dangerous penalty insect costs you points AND a life when caught

5. **Lives System**:

   - You start with 3 lives, displayed as heart icons in the top-right corner
   - Each time you catch a scorpion (🦂), you lose 1 life AND 5 points
   - When you lose all 3 lives, the game ends and shows your final score
   - Lives are shown with red hearts - filled hearts indicate remaining lives, grayed-out hearts show lost lives

6. **Spawning System**:
   - New batches of 2-5 insects spawn every 3 seconds from the top of the screen
   - Maximum of 10 insects on screen at once for optimal 60fps performance
   - Insects automatically disappear when they fall off the bottom of the screen

#### Mastering the Controls

7. **Input Methods**:

   - **Desktop**: Click and drag from the frog area using your mouse
   - **Mobile**: Touch and swipe from the frog area using finger gestures
   - **Activation Zone**: Must start within 100px radius of the frog's center
   - **Minimum Distance**: Swipe at least 50px to activate the tongue (prevents accidental activations)
   - **Unlimited Range**: Tongue can extend across the entire screen for long-distance catches

8. **Tongue Mechanics**:
   - Swipe toward falling insects to extend the pink tongue in that direction
   - The tongue has multiple collision segments (one every 10px) along its entire length
   - When the tongue touches an insect anywhere along its path, it gets caught and visually attaches to the tongue tip
   - Caught insects follow the tongue tip during retraction, creating realistic catch mechanics
   - When the tongue fully retracts, caught insects disappear (eaten by the frog)
   - Each successful catch triggers a satisfying "munch" sound effect (200Hz to 100Hz frequency sweep)
   - Color-coded score popups appear at the catch location showing points earned or lost

#### Game Features & Interface

9. **User Interface**:

   - **Lives Display**: Heart icons showing remaining lives (top-right corner)
   - **Score Display**: Real-time score tracking in the top-right with animated glow effects and trophy icon
   - **Hamburger Menu**: Access pause, restart, and home options via the 3-line menu (top-left corner)
   - **Pause System**: Freeze all game action and insect spawning with full-screen overlay
   - **Responsive Design**: Optimized for both desktop and mobile with touch-friendly controls

10. **Game States**:

    - **Home Screen**: Animated frog with Play/Exit buttons
    - **Playing**: Active gameplay with falling insects and tongue mechanics
    - **Paused**: Overlay screen with resume option and menu access
    - **Game Over**: Final score display with Play Again/Home options when all lives are lost

11. **Visual & Audio Polish**:
    - Smooth 60fps animations with hardware-accelerated CSS keyframes
    - Lifelike frog animations including independent eye blinking and mouth opening/closing
    - Web Audio API-generated sound effects with no external audio files required
    - Pure CSS artwork with no image assets for instant loading

#### Advanced Strategies

12. **Pro Tips for High Scores**:
    - **Predictive Aiming**: Lead your shots for moving insects, especially jumping grasshoppers
    - **Priority Targeting**: Focus on high-value mosquitoes (10 pts) and grasshoppers (8 pts) first
    - **Penalty Avoidance**: Stay away from scorpions (🦂) as they cost you 5 points AND a life!
    - **Pattern Recognition**: Learn each insect's unique movement behavior for better timing
    - **Quick Reflexes**: Use fast swipes for insects about to escape off-screen
    - **Long-Range Mastery**: Utilize unlimited tongue range for dramatic cross-screen catches
    - **Batch Management**: Watch for new spawns and prioritize clearing high-value targets quickly
    - **Life Conservation**: Avoid scorpions at all costs - losing lives ends the game permanently
    - **Difficulty Awareness**: Every 30 seconds the game gets harder - insects move 15% faster and more scorpions spawn
    - **Time Management**: Plan your strategy around the progressive difficulty increases

### Current Features

**🎮 Complete Game Experience**

- **Home Screen**: Beautiful animated frog character with pure-CSS artwork and menu navigation
- **Game States**: Seamless transitions between home ('home'), gameplay ('playing'), and game over ('gameOver') states
- **Menu System**: Comprehensive hamburger menu (3-line icon) with pause/resume, restart, and home navigation
- **Dual Engine Support**: Choose between custom React engine or professional Phaser.js implementation
- **Lives System**: Player starts with 3 lives displayed as heart icons, loses lives when catching scorpions

**🐸 Adorable Frog Character**

- **Pure CSS Art**: Entire frog crafted using only CSS and HTML for instant loading (no image assets)
- **Chibi Style**: Oversized eyes (32-40px), pink cheeks, white radial gradient belly, and stubby limbs
- **Lifelike Animations**: Independent eye blinking with 3-second cycles and 0.5s staggered delay
- **Enhanced Mouth**: Uniform scale-based opening/closing with precise timing coordination
- **Responsive Design**: Perfect 1:1 aspect ratio scaling with breakpoint-specific optimizations
- **Pond Environment**: Sits on a detailed lily pad with water ripples and decorative elements

**🦗 Six Unique Insect Types**

- **🐛 Caterpillar (1 point)**: Horizontal back-and-forth movement (1-2.5px/frame) with edge bouncing
- **🐜 Ant (3 points)**: Straight falling with variable speeds (0.3-1.0 slow, 1.5-3.5 fast variants)
- **🪲 Ladybird (6 points)**: Walking motion with 1% chance random flight mode and vertical bobbing
- **🦗 Grasshopper (8 points)**: Parabolic jumping (2% chance per frame) with horizontal movement
- **🦟 Mosquito (10 points)**: Complex infinity-track motion with 40px amplitude and horizontal bobbing
- **🦂 Scorpion (-5 points & -1 life)**: Penalty insect with fast erratic movement, aggressive zigzag, and random jitter

**🎯 Advanced Gameplay Mechanics**

- **Precision Tongue Physics**: Math.atan2 trajectory calculation from mouth center with unlimited range
- **Multi-Segment Collision**: 24px insect hitboxes and 16px tongue segment hitboxes (one every 10px)
- **Dynamic Spawning**: Intelligent batch spawning (2-5 insects every 3 seconds, 10 max limit)
- **Visual Insect Attachment**: Caught insects attach to tongue tip and follow it during retraction
- **Web Audio Integration**: Oscillator-based "munch" sounds (200Hz→150Hz→100Hz frequency sweep)
- **Lives System**: 3 lives displayed as hearts, lose one for each scorpion caught

**📱 Cross-Platform Excellence**

- **Unified Input**: Mouse (onMouseDown/Move/Up) and touch (onTouchStart/Move/End) event handling
- **Mobile Optimization**: Viewport meta tag with user-scalable=no and maximum-scale=1.0
- **Responsive Scaling**: 0.8x scale for <320px, optimized for 1024px+ with 400px max container
- **Performance**: Hardware-accelerated CSS animations with transform-origin optimization

**🏆 Scoring & Feedback**

- **Dynamic Scoring**: Point-based system (1/3/6/8/10/-5) with animated popups at catch locations
- **Real-time Display**: Score tracking with animated glow effects and trophy icon (top-right)
- **Visual Feedback**: Color-coded score popups (red for penalties, green/blue/orange/purple by point value)
- **Audio Feedback**: Web Audio API munch sounds with 0.15s duration and exponential gain ramp
- **Progressive Difficulty**: Every 30 seconds, all insects move 15% faster and scorpion spawn rate increases

**🌐 Reddit Integration**

- **Devvit Platform**: Built with Devvit Web framework and Express server backend
- **Automatic Posts**: Server creates posts when app is installed in subreddits
- **User Context**: Reddit username integration via reddit.getCurrentUsername()
- **Express Backend**: REST API endpoints (/api/init, /api/increment, /api/decrement) with Redis persistence
- **Moderator Tools**: Built-in menu actions for post creation and app management

### Development Notes

Froggy Eats is a complete, production-ready insect-catching game built with modern web technologies:

**🏗️ Architecture**

- **Client-Server Split**: React 19.1.0 frontend with Express 5.1.0 backend, connected via REST API
- **Type Safety**: Shared TypeScript definitions in src/shared/types/api.ts
- **Build System**: Vite 6.2.4 pipeline with project references and optimized bundles
- **State Management**: React hooks (useState, useRef, useCallback, useEffect) for comprehensive game state management

**🎮 React Game Engine Implementation**

- **Custom 60fps Game Loop**: Using requestAnimationFrame with 16ms throttling for smooth performance
- **Pure React Hooks**: State management for game states, insects, scoring, and UI components
- **Advanced Physics**: Math-based insect movement patterns and Math.atan2 tongue trajectory calculations
- **Multi-segment Collision**: 24px insect hitboxes and 16px tongue segments (every 10px) for precise detection
- **Framer Motion Integration**: Smooth animations for insects, tongue, frog, and UI elements

**🎨 Visual System**

- **Pure CSS Art**: Entire frog character crafted with CSS transforms, gradients, and border-radius - no image assets required
- **Hardware Acceleration**: CSS keyframe animations (@keyframes) with transform-origin optimization for smooth 60fps performance
- **Responsive Design**: Mobile-first approach with Tailwind CSS 4.1.6 and comprehensive media queries for all screen sizes
- **Advanced Animation Pipeline**: Complex timing coordination (200ms delays, 300ms durations) for seamless mouth/tongue synchronization

**🌐 Reddit Integration**

- **Devvit Platform**: @devvit/web 0.12.1 with automatic post creation and custom splash screens
- **Seamless Authentication**: reddit.getCurrentUsername() and context.postId integration for instant user recognition
- **Custom Splash Screen**: Engaging "Tap to Start" interface with background assets for maximum user engagement
- **Moderator Tools**: Built-in menu actions (/internal/menu/post-create) for effortless post creation and app installation triggers

**🔧 Technical Implementation**

- **Express Server**: RESTful API with comprehensive middleware (express.json(), express.urlencoded(), express.text())
- **Redis Integration**: redis.get(), redis.incrBy() for persistent backend data storage and counter management
- **Web Audio API**: Real-time AudioContext with oscillator frequency sweeps (200Hz→150Hz→100Hz) and exponential gain ramping
- **Cross-Platform Input**: Unified mouse/touch event handling with precise getBoundingClientRect() coordinate conversion for seamless desktop and mobile interaction
- **Performance Optimization**: Smart spawning limits (10 max insects), automatic off-screen cleanup, and efficient memory management
- **Responsive Design**: Mobile-first approach with Tailwind CSS 4.1.6 and comprehensive media queries

The game is fully production-ready with all core mechanics implemented and tested. The React-based architecture provides a solid foundation for future enhancements like persistent high scores, leaderboards, and additional game modes.

### Technical Stack

- **[Devvit](https://developers.reddit.com/)**: Reddit's developer platform for building immersive apps
- **[React](https://react.dev/)**: Frontend UI framework with TypeScript
- **[Vite](https://vite.dev/)**: Fast build tool and development server
- **[Express](https://expressjs.com/)**: Backend API server
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework for styling
- **[TypeScript](https://www.typescriptlang.org/)**: Type-safe development

## Getting Started

> Make sure you have Node 22 downloaded on your machine before running!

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
