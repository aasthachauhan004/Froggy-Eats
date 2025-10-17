## 🐸 Froggy Eats

A delightful insect-catching game featuring an adorable chibi-style frog! Built for Reddit using Devvit, this engaging game combines precision tongue mechanics with falling insect gameplay. Swipe from the frog to extend its tongue and catch insects as they fall from the sky, complete with satisfying sound effects and charming animations.

### What is Froggy Eats?

Froggy Eats is a complete insect-catching game where players control an animated chibi-style frog to catch falling insects using precise tongue mechanics. Five different types of insects (🐛🦗🐜🪲🦟) continuously spawn and fall from the sky in batches of 2-5 every 3 seconds. Players must swipe from the frog area to extend its pink tongue toward falling insects. When the tongue touches an insect anywhere along its length, it gets caught and instantly disappears (eaten by the frog), accompanied by satisfying "munch" sound effects generated using the Web Audio API. The game features a pure CSS-crafted frog character with lifelike blinking animations, enhanced mouth opening and closing animations with improved timing synchronization, responsive design, and unlimited tongue range for dramatic long-distance catches.

### What Makes This Game Innovative?

- **Complete Insect-Catching Gameplay**: Full game loop with falling insects and advanced collision detection:

  - Five different insect types (🐛🦗🐜🪲🦟) spawn continuously every 3 seconds in batches of 2-5
  - Realistic falling physics with varied speeds (0.5-2px per frame) for each insect
  - Multi-segment tongue collision detection with 24px insect hitboxes and 16px tongue segment hitboxes for accurate targeting
  - Caught insects are instantly consumed by the frog for immediate satisfaction
  - Satisfying "munch" sound effects generated using Web Audio API with oscillator frequency sweeps (200Hz to 100Hz)
  - Insects that fall off-screen are automatically cleaned up for performance optimization
  - Smart spawning system with 10 insect maximum limit to maintain smooth 60fps performance
  - Advanced insect state management with caught/uncaught tracking and instant removal upon catch
  - Multiple tongue segment collision detection with distance-based attachment for precise catch mechanics
  - Enhanced mouth closing logic with improved timing coordination prevents animation conflicts and ensures smooth state transitions

- **Precision Tongue Physics**: Advanced swipe-to-tongue system featuring:

  - Tongue originates precisely from the frog's mouth element (calculated using getBoundingClientRect positioning)
  - Dynamic tongue direction calculated from mouth position to swipe endpoint using Math.atan2 for perfect angle calculations
  - Unlimited tongue extension distance for dramatic long-range swipes across the entire screen
  - Minimum swipe threshold (50px) prevents accidental activations and ensures intentional gameplay
  - Smooth 800ms tongue animation with automatic retraction using CSS keyframes (tongue-extend and tongue-retract)
  - 200ms delay before tongue appears for realistic anticipation and mouth opening synchronization
  - Pink gradient tongue (#f472b6 to #ec4899) with rounded tip, shadow effects, and 8px height for visual appeal
  - Real-time tongue preview during swipe gestures with live angle and distance calculations
  - Multiple collision segments along tongue length (one hitbox every 10px) for comprehensive collision detection
  - Advanced collision system with distance-based attachment points for realistic catch mechanics

- **Adorable Chibi Art Style**: Meticulously crafted pure-CSS frog character featuring:

  - Oversized round eyes (32-40px) with white sclera, black pupils, and green borders positioned prominently above the body
  - Pink rosy cheeks (12-20px) strategically placed for maximum cuteness factor
  - Stubby little front legs (12-20px) positioned naturally on the sides with 15° rotation for authentic pose
  - Tiny webbed feet (16-24px) at the bottom for authentic frog anatomy and grounding
  - Prominent white belly with sophisticated radial gradient shading creating realistic 3D depth effect
  - Green body (green-300) with proper border styling (green-600) and shadow effects for depth
  - Animated pink mouth (pink-400) that dynamically opens during tongue actions with smooth CSS transitions
  - Responsive sizing (160-224px width, 144-208px height) with 1:1 aspect ratio that scales perfectly across all devices
  - Advanced responsive design with breakpoint-specific scaling (0.8x for <320px screens, optimized for 1024px+ displays)

- **Lifelike Eye Animations**: Realistic blinking system with:

  - Independent eye blinks using CSS keyframes (frog-blink) with precise scaleY transforms
  - 3-second animation cycle with natural timing variations (85% open at scaleY(1), 5% closed at scaleY(0.05))
  - Smooth scaleY transitions that perfectly mimic real blinking behavior with ease-in-out timing
  - Staggered animation delays (0.5s offset) creating natural asymmetry between left and right eyes
  - Eyes positioned as separate z-10 elements above the main body for maximum prominence and depth
  - Continuous blinking throughout gameplay maintaining character liveliness during all game states

- **Enhanced Mouth Animation**: Revolutionary uniform inside-out opening and closing effects featuring:

  - Dynamic scaling animation that starts from tiny (0.1x scale) and grows to full size (1.5x uniform scale)
  - Multi-stage animation with natural movement progression through 30%, 70%, and 100% keyframes
  - Vertical positioning adjustment that moves the mouth upward during opening for realistic jaw mechanics
  - Smooth CSS transitions with ease-out timing for natural biological movement
  - Perfect synchronization with tongue extension timing for seamless gameplay flow
  - Uniform scaling (scale instead of separate scaleX/scaleY) for more natural circular mouth opening
  - Complementary mouth-close animation that reverses the opening sequence for complete mouth lifecycle
  - Seamless transition between open and closed states maintaining visual continuity
  - Simplified state management with reliable closing animation that triggers consistently after tongue actions
  - Improved timing coordination with 400ms delay before mouth closing begins and 300ms smooth closing duration for natural mouth lifecycle
  - Enhanced animation sequencing that separates tongue retraction from mouth closing for more realistic biological behavior

- **Cross-Platform Input Mastery**: Seamless interaction across devices:

  - Mouse drag controls (onMouseDown, onMouseMove, onMouseUp) for precise desktop interaction
  - Touch swipe gestures (onTouchStart, onTouchMove, onTouchEnd) optimized for mobile with proper touch array access
  - Intelligent hit detection within 100px radius of frog center using distance calculations
  - Unified event handling with clientX/clientY coordinate tracking and container-relative positioning
  - Mouse leave detection (onMouseLeave) to handle edge cases when cursor exits game area
  - Proper touch event handling with e.touches[0] access for multi-touch device compatibility
  - Real-time coordinate conversion from screen space to game container space using getBoundingClientRect

- **Reddit-Native Gaming**: Built specifically for Reddit's ecosystem:

  - Seamless integration within Reddit posts using Devvit Web platform with custom splash screen
  - Express server with comprehensive /api endpoints (/api/init, /api/increment, /api/decrement) for scoring features
  - Redis persistence layer for game state, user data, and counter management with atomic operations
  - Automatic Reddit user authentication via reddit.getCurrentUsername() with no additional login required
  - Advanced post creation system with moderator menu actions and automatic app installation triggers
  - Custom splash screen configuration with "Tap to Start" button, background image, and app branding
  - No external downloads, account creation, or additional setup required - instant play within Reddit

- **Responsive Excellence**: Adaptive design for all screen sizes:

  - Mobile-first approach with viewport meta tag (user-scalable=no, maximum-scale=1.0) preventing zoom issues
  - Adaptive scaling from 320px phones (0.8x scale) to ultra-wide monitors (400px max on 1024px+ screens)
  - Portrait and landscape orientation support with optimized heights (50vh for portrait, 60vh default)
  - 1:1 aspect ratio frog container (.frog-container) with max-width/height constraints and flexbox centering
  - Special handling for ultra-wide screens (21:9 aspect ratio) with 60vw max-width optimization
  - Responsive text sizing (text-2xl for insects) and spacing adjustments across all breakpoints
  - Advanced CSS media queries for precise control across device categories and orientations

- **Pure CSS Artistry**: Entire frog created using only CSS and HTML:
  - No image assets required for lightning-fast loading and instant gameplay
  - Scalable vector-like quality at any resolution using CSS transforms and relative units
  - Comprehensive CSS keyframe animations (frog-blink, tongue-extend, tongue-retract, mouth-open, mouth-close, insect-fall, insect-caught)
  - Beautiful gradient backgrounds (orange-100 to orange-200) and sophisticated shadow effects for visual depth
  - Transform-based positioning and rotation for natural character poses and realistic movement
  - Hardware-accelerated animations with transform-origin optimization for smooth 60fps performance
  - Advanced CSS techniques including radial gradients, border-radius, and z-index layering for professional visual quality

### How to Play Froggy Eats

1. **Access the Game**:

   - Look for a Froggy Eats post in a subreddit where the app is installed
   - Click the custom splash screen with "Tap to Start" button to launch the game in full screen
   - The game loads instantly within the Reddit post interface with no downloads required
   - Your Reddit username is automatically recognized for seamless integration

2. **Meet Your Frog**:

   - Your adorable chibi frog sits at the bottom of the screen on a beautiful orange gradient background
   - Notice the oversized round eyes with white sclera and green borders that blink independently every 3 seconds
   - Observe the peaceful expression with pink rosy cheeks positioned for maximum cuteness
   - The prominent white belly features sophisticated radial gradient shading for realistic 3D depth
   - Stubby front legs and tiny webbed feet complete the authentic frog anatomy
   - The frog scales responsively with 1:1 aspect ratio across all devices

3. **Watch the Insects Fall**:

   - Five different insect types (🐛🦗🐜🪲🦟) continuously fall from the top of the screen
   - New insect batches (2-5 insects) spawn every 3 seconds with randomized positions across screen width
   - Each insect falls at varied speeds creating dynamic gameplay challenges
   - Insects gently sway side-to-side as they fall with smooth CSS animations
   - Smart spawning system maintains maximum of 10 insects on screen for optimal performance
   - Insects that reach the bottom are automatically cleaned up to prevent memory issues

4. **Master the Tongue Controls**:

   - **Desktop**: Click and drag from the frog area (within 100px of center) using mouse controls
   - **Mobile**: Touch and swipe from the frog area using finger gestures with full touch support
   - **Activation Zone**: Must start swipe within 100px radius of frog center to trigger tongue action
   - **Minimum Distance**: Swipe at least 50px to activate tongue (prevents accidental triggers)
   - **Real-time Preview**: See tongue direction and distance calculated in real-time during swipe
   - **Cross-Platform**: Unified event handling works seamlessly on desktop and mobile devices

5. **Catch the Insects**:

   - **Precise Aiming**: Swipe toward falling insects to extend tongue in that exact direction
   - **Multi-Segment Collision**: Tongue creates multiple hitboxes along its length for comprehensive collision detection
   - **Instant Consumption**: Successfully caught insects are immediately eaten by the frog and disappear
   - **Audio Feedback**: Each catch triggers satisfying "munch" sound using Web Audio API
   - **Visual Feedback**: Caught insects highlight with special animation effects before disappearing
   - **Distance-Based Attachment**: Insects attach at the collision point along the tongue for realistic mechanics

6. **Understand the Advanced Mechanics**:

   - **Tongue Origin**: Tongue starts precisely from frog's mouth center using accurate positioning calculations
   - **Unlimited Range**: Longer swipes create longer tongue extensions with no maximum distance limit
   - **Animation Timing**: 200ms delay before tongue appears, then smooth extension/retraction cycle with improved timing coordination
   - **Mouth Synchronization**: Frog's mouth opens during tongue actions with inside-out scaling animation and closes smoothly with enhanced timing (400ms delay before closing begins)
   - **Multi-Point Collision**: Multiple collision segments along tongue length enable catches anywhere along the tongue
   - **Instant Gratification**: Caught insects disappear immediately for satisfying gameplay feedback

7. **Experience the Visual Polish**:

   - **Smooth Animations**: Hardware-accelerated CSS keyframes for 60fps performance
   - **Tongue Design**: Pink gradient with rounded tip, proper height, and shadow effects
   - **Eye Blinking**: Independent eye animations with natural timing variations
   - **Enhanced Mouth Animation**: Uniform inside-out opening and closing effects with natural circular scaling, smooth transitions, and improved timing synchronization for realistic biological behavior
   - **Responsive Scaling**: Adaptive design from mobile phones to ultra-wide monitors
   - **Performance Optimization**: Efficient game loop with collision detection and cleanup
   - **Clean Visual Design**: Polished appearance with attention to visual details

8. **Master Advanced Techniques**:
   - **Predictive Aiming**: Lead your shots by calculating where insects will be during tongue travel time
   - **Quick Reflexes**: Use fast, short swipes for nearby insects about to escape off-screen
   - **Long-Range Catches**: Utilize unlimited tongue range for dramatic catches of high-altitude insects
   - **Batch Strategy**: Target multiple insects from the same spawn batch
   - **Timing Mastery**: Perfect the tongue timing cycle for maximum efficiency
   - **Multi-Segment Strategy**: Use the tongue's collision segments to catch insects along its entire length

### Current Features

- **Complete Insect-Catching Game**: Fully functional gameplay with continuous insect spawning, multi-segment collision detection, and instant consumption mechanics
- **Five Insect Types**: Diverse insects (🐛🦗🐜🪲🦟) with randomized spawning, varied falling speeds, and unique movement patterns
- **Advanced Spawning System**: Intelligent batch spawning with performance optimization and automatic cleanup
- **Precision Tongue Physics**: Mouth-to-target trajectory calculation with unlimited range and accurate positioning
- **Multi-Segment Collision System**: Advanced collision detection with multiple hitboxes along tongue length for comprehensive coverage
- **Web Audio Integration**: Dynamic munch sound generation using Web Audio API with frequency sweeps and gain control
- **Advanced Animation System**: CSS keyframe-based animations with hardware acceleration for smooth 60fps performance
- **Enhanced Mouth Animation**: Uniform inside-out opening and closing effects with improved timing synchronization, simplified state management for reliable animations, and enhanced animation sequencing for natural biological behavior
- **Cross-Platform Input Mastery**: Unified mouse and touch event handling with proper coordinate conversion
- **Visual Excellence**: Pink gradient tongue with rounded tip, shadow effects, and optimized transforms
- **Lifelike Character Design**: Independent eye blinking, enhanced mouth opening/closing synchronization, and continuous animations
- **Pure CSS Artistry**: Entire frog character built without image assets for instant loading and scalability
- **Performance Optimization**: Efficient game loop with collision detection, automatic cleanup, and memory management
- **Clean Visual Design**: Polished appearance with attention to visual details and smooth animations
- **Mobile Excellence**: Touch-friendly controls, viewport optimization, responsive scaling, and proper touch handling
- **Responsive Architecture**: Adaptive design from phones to ultra-wide monitors with breakpoint optimizations
- **Reddit Native Integration**: Seamless Devvit Web platform with custom splash screen and automatic post creation
- **Robust Backend Infrastructure**: Express server with API endpoints, Redis persistence, and Reddit authentication
- **TypeScript Excellence**: Shared type definitions, strict type checking, and full client-server type safety

### Development Notes

The app is a complete, production-ready insect-catching game with robust backend infrastructure:

- **Complete Game Implementation**: Fully functional insect spawning system, multi-segment collision detection, instant consumption mechanics, and Web Audio API sound effects
- **Advanced State Management**: Comprehensive insect lifecycle with spawn, movement, collision detection, instant removal upon catch, automatic cleanup, and enhanced mouth animation state management with simplified timing coordination
- **Robust API Architecture**: Production-ready REST endpoints with proper error handling, JSON middleware, and TypeScript integration
- **Redis Integration**: Persistent data storage with atomic operations for game state and user progress tracking
- **Authentication System**: Seamless Reddit user context and username retrieval with automatic session management
- **Post Management System**: Advanced post creation with custom splash screen configuration and moderator menu actions
- **Express Server Infrastructure**: Full REST API with comprehensive error handling and middleware stack
- **Type Safety**: Shared type definitions between client and server ensuring compile-time safety
- **Performance Engineering**: Optimized game loop with efficient collision detection and automatic cleanup
- **Advanced Animation System**: Hardware-accelerated CSS keyframes with transform optimization, reliable animation sequencing, and enhanced timing synchronization for natural biological animations
- **Responsive Architecture**: Mobile-first design with comprehensive viewport optimization and cross-platform input handling
- **Build System**: Vite-powered build pipeline with TypeScript project references and optimized production bundles

The game is fully production-ready with all core mechanics implemented and tested. The backend infrastructure supports immediate deployment and is architected for future enhancements like scoring systems, leaderboards, and multiplayer features.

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
