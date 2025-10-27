## 🐸 Froggy Eats

A delightful insect-catching game featuring an adorable chibi-style frog! Built for Reddit using Devvit, this engaging game combines precision tongue mechanics with falling insect gameplay.

## Features

**🎮 Complete Game Experience**

- Home screen with animated pure-CSS frog character
- Lives system (3 hearts) - lose one for each scorpion caught
- Progressive difficulty - insects get faster every 30 seconds
- Pause/resume, restart, and menu navigation

**🦗 Six Unique Insect Types**

- 🐛 **Caterpillar (1 point)**: Horizontal back-and-forth movement
- 🐜 **Ant (3 points)**: Straight falling with variable speeds
- 🪲 **Ladybird (6 points)**: Walking with random flight mode
- 🦗 **Grasshopper (8 points)**: Parabolic jumping mechanics
- 🦟 **Mosquito (10 points)**: Complex infinity-track motion
- 🦂 **Scorpion (-5 points & -1 life)**: Dangerous penalty insect - AVOID!

**🎯 Advanced Gameplay**

- Precision tongue physics with unlimited range
- Multi-segment collision detection
- Visual insect attachment to tongue tip
- Web Audio API generated "munch" sounds
- Animated score popups with color coding

**📱 Cross-Platform**

- Mouse controls for desktop
- Touch gestures for mobile
- Responsive design optimized for all devices
- Pure CSS artwork (no image assets)

**🌐 Reddit Integration**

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

- **[Devvit](https://developers.reddit.com/)**: Reddit's developer platform
- **[React](https://react.dev/)**: Frontend with TypeScript
- **[Vite](https://vite.dev/)**: Build tool and dev server
- **[Express](https://expressjs.com/)**: Backend API server
- **[Tailwind CSS](https://tailwindcss.com/)**: Styling framework
