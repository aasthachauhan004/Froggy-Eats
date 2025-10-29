import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBars,
  faPlay,
  faPause,
  faRotateRight,
  faHome,
  faTimes,
} from '@fortawesome/free-solid-svg-icons';

interface SwipeState {
  isActive: boolean;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  angle: number;
  distance: number;
}

interface Insect {
  id: number;
  x: number;
  y: number;
  speed: number;
  type: string;
  caught: boolean;
  caughtAt?: number;
  tongueAttachmentDistance?: number; // Distance along tongue where insect is attached
  // For infinity motion (mosquitoes)
  centerX?: number; // Center X position for infinity track
  time?: number; // Time parameter for infinity motion
  // For jumping motion (grasshoppers)
  jumpPhase?: number; // Current phase of jump (0-1)
  jumpDirection?: number; // Horizontal jump direction (-1 or 1)
  isJumping?: boolean; // Whether currently in a jump
  // For walking motion (ants, ladybirds)
  walkDirection?: number; // Walking direction (-1 or 1)
  // For caterpillar horizontal motion
  horizontalDirection?: number; // Horizontal movement direction (-1 or 1)
  horizontalSpeed?: number; // Speed of horizontal movement
  // For ladybird flying
  isFlying?: boolean; // Whether ladybird is currently flying
  flyTime?: number; // Time remaining in flight mode
}

interface InsectHitbox {
  insectId: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface TongueHitbox {
  distance: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export const App = () => {
  const [tongueState, setTongueState] = useState<SwipeState | null>(null);
  const [mouthOpen, setMouthOpen] = useState(false);
  const [mouthClosing, setMouthClosing] = useState(false);
  const [insects, setInsects] = useState<Insect[]>([]);
  const [score, setScore] = useState(0);
  const [scorePopups, setScorePopups] = useState<
    { id: number; points: number; x: number; y: number }[]
  >([]);
  const [isPaused, setIsPaused] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [gameState, setGameState] = useState<'home' | 'playing' | 'gameOver'>('home');
  const [lives, setLives] = useState(3);
  const [gameTime, setGameTime] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const frogRef = useRef<HTMLDivElement>(null);
  const mouthRef = useRef<HTMLDivElement>(null);
  const insectIdRef = useRef(0);
  const popupIdRef = useRef(0);

  // Sound system with audio files
  const soundRefs = useRef({
    buttonClick: null as HTMLAudioElement | null,
    frogEating: null as HTMLAudioElement | null,
    tongueAttack: null as HTMLAudioElement | null,
    gameOver: null as HTMLAudioElement | null,
  });

  // Initialize sound files
  useEffect(() => {
    try {
      soundRefs.current.buttonClick = new Audio(
        new URL('./assets/frog-sounds/ButtonClick.mp3', import.meta.url).href
      );
      soundRefs.current.frogEating = new Audio(
        new URL('./assets/frog-sounds/FrogEating.mp3', import.meta.url).href
      );
      soundRefs.current.tongueAttack = new Audio(
        new URL('./assets/frog-sounds/TongueAttack.mp3', import.meta.url).href
      );
      soundRefs.current.gameOver = new Audio(
        new URL('./assets/frog-sounds/GameOver.mp3', import.meta.url).href
      );

      // Set volume levels
      if (soundRefs.current.buttonClick) soundRefs.current.buttonClick.volume = 0.6;
      if (soundRefs.current.frogEating) soundRefs.current.frogEating.volume = 0.7;
      if (soundRefs.current.tongueAttack) soundRefs.current.tongueAttack.volume = 0.5;
      if (soundRefs.current.gameOver) soundRefs.current.gameOver.volume = 0.8;
    } catch (error) {
      console.log('Audio files not loaded:', error);
    }
  }, []);

  // Sound playing functions
  const playButtonClickSound = useCallback(() => {
    try {
      if (soundRefs.current.buttonClick) {
        soundRefs.current.buttonClick.currentTime = 0;
        soundRefs.current.buttonClick.play().catch(() => {
          console.log('Button click sound failed to play');
        });
      }
    } catch (error) {
      console.log('Button click sound error:', error);
    }
  }, []);

  const playFrogEatingSound = useCallback(() => {
    try {
      if (soundRefs.current.frogEating) {
        soundRefs.current.frogEating.currentTime = 0;
        soundRefs.current.frogEating.play().catch(() => {
          console.log('Frog eating sound failed to play');
        });
      }
    } catch (error) {
      console.log('Frog eating sound error:', error);
    }
  }, []);

  const playTongueAttackSound = useCallback(() => {
    try {
      if (soundRefs.current.tongueAttack) {
        soundRefs.current.tongueAttack.currentTime = 0;
        soundRefs.current.tongueAttack.play().catch(() => {
          console.log('Tongue attack sound failed to play');
        });
      }
    } catch (error) {
      console.log('Tongue attack sound error:', error);
    }
  }, []);

  const playGameOverSound = useCallback(() => {
    try {
      if (soundRefs.current.gameOver) {
        soundRefs.current.gameOver.currentTime = 0;
        soundRefs.current.gameOver.play().catch(() => {
          console.log('Game over sound failed to play');
        });
      }
    } catch (error) {
      console.log('Game over sound error:', error);
    }
  }, []);

  // Insect types with icons - using GIF icons for animations
  const insectTypes = useMemo(
    () => ['butterfly', 'cricket', 'moth', 'ladybug', 'mosquito', 'bee'],
    []
  );

  // Icon mapping for insect types (using GIF for animations)
  const insectIcons = {
    butterfly: new URL('./assets/insects/butterfly.gif', import.meta.url).href,
    cricket: new URL('./assets/insects/cricket.gif', import.meta.url).href,
    moth: new URL('./assets/insects/moth.gif', import.meta.url).href,
    ladybug: new URL('./assets/insects/ladybug.gif', import.meta.url).href,
    mosquito: new URL('./assets/insects/fly.gif', import.meta.url).href, // Using fly as mosquito substitute
    bee: new URL('./assets/insects/bee.gif', import.meta.url).href,
  };

  // Point values for each insect type
  const getInsectPoints = (insectType: string): number => {
    switch (insectType) {
      case 'butterfly':
        return 1; // Butterfly
      case 'moth':
        return 3; // Moth
      case 'ladybug':
        return 6; // Ladybug
      case 'cricket':
        return 8; // Cricket
      case 'mosquito':
        return 10; // Mosquito
      case 'bee':
        return -5; // Wild bee (penalty)
      default:
        return 1;
    }
  };

  // Menu handler functions
  const handlePause = useCallback(() => {
    playButtonClickSound();
    setIsPaused(!isPaused);
    setShowMenu(false);
  }, [isPaused, playButtonClickSound]);

  const handleRestart = useCallback(() => {
    playButtonClickSound();
    setScore(0);
    setInsects([]);
    setScorePopups([]);
    setIsPaused(false);
    setShowMenu(false);
    setLives(3);
    setGameTime(0);
    insectIdRef.current = 0;
    popupIdRef.current = 0;
  }, [playButtonClickSound]);

  const handleHome = useCallback(() => {
    playButtonClickSound();
    setGameState('home');
    setIsPaused(false);
    setShowMenu(false);
    handleRestart();
  }, [handleRestart, playButtonClickSound]);

  const handlePlay = useCallback(() => {
    playButtonClickSound();
    setGameState('playing');
    handleRestart();
  }, [handleRestart, playButtonClickSound]);

  const handleGiveUp = useCallback(() => {
    playButtonClickSound();
    playGameOverSound();
    setGameState('gameOver');
    setIsPaused(false);
    setShowMenu(false);
  }, [playButtonClickSound, playGameOverSound]);

  const toggleMenu = useCallback(() => {
    playButtonClickSound();
    setShowMenu(!showMenu);
  }, [showMenu, playButtonClickSound]);

  // Spawn multiple insects (2-5 at random, but respect the 10 insect limit)
  const spawnInsectBatch = useCallback(() => {
    setInsects((prev) => {
      // Check how many insects we can spawn without exceeding 10
      const currentCount = prev.length;
      const maxNewInsects = Math.max(0, 10 - currentCount);

      if (maxNewInsects === 0) return prev; // Already at limit

      const desiredInsects = Math.floor(Math.random() * 4) + 2; // Random number between 2-5
      const actualInsects = Math.min(desiredInsects, maxNewInsects);

      const newInsects: Insect[] = [];
      const containerRect = containerRef.current?.getBoundingClientRect();

      if (!containerRect) return prev;

      for (let i = 0; i < actualInsects; i++) {
        // Progressive difficulty: increase bee probability over time
        const difficultyLevel = Math.floor(gameTime / 30); // Increase difficulty every 30 seconds
        const beeChance = Math.min(0.1 + difficultyLevel * 0.05, 0.4); // Start at 10%, max 40%

        let insectType;
        if (Math.random() < beeChance) {
          insectType = 'bee'; // Force bee based on difficulty
        } else {
          // Choose from other insects (excluding bee)
          const otherInsects = insectTypes.filter((type) => type !== 'bee');
          insectType = otherInsects[Math.floor(Math.random() * otherInsects.length)] || 'butterfly';
        }

        const startX = Math.random() * containerRect.width;

        // Progressive speed increase for all insects
        const baseSpeed = 0.5 + Math.random() * 1.5;
        const speedMultiplier = 1 + difficultyLevel * 0.15; // Increase speed by 15% every 30 seconds

        const baseInsect = {
          id: insectIdRef.current++,
          x: startX,
          y: -20 - i * 30, // Spread them out vertically
          speed: baseSpeed * speedMultiplier,
          type: insectType,
          caught: false,
        };

        // Add type-specific properties
        let typeSpecificProps = {};

        switch (insectType) {
          case 'mosquito': // Mosquito - flying with hovering motion
            typeSpecificProps = {
              centerX: startX,
              time: 0,
              isFlying: true,
              flyTime: 999, // Always flying
            };
            break;
          case 'cricket': // Cricket - jumping
            typeSpecificProps = {
              jumpPhase: 0,
              jumpDirection: Math.random() > 0.5 ? 1 : -1,
              isJumping: false,
            };
            break;
          case 'moth': {
            // Moth - erratic flying with varying speeds
            const mothBaseSpeed =
              Math.random() > 0.5 ? 0.3 + Math.random() * 0.7 : 1.5 + Math.random() * 2;
            typeSpecificProps = {
              speed: mothBaseSpeed * speedMultiplier,
              isFlying: true,
              flyTime: 999, // Always flying
              horizontalDirection: Math.random() > 0.5 ? 1 : -1,
            };
            break;
          }
          case 'ladybug': // Ladybug - walking + flying
            typeSpecificProps = {
              walkDirection: Math.random() > 0.5 ? 1 : -1,
              isFlying: false,
              flyTime: 0,
            };
            break;
          case 'butterfly': {
            // Butterfly - graceful floating motion
            typeSpecificProps = {
              horizontalDirection: Math.random() > 0.5 ? 1 : -1,
              horizontalSpeed: (0.8 + Math.random() * 1.2) * speedMultiplier, // Slower, graceful movement
              isFlying: true,
              flyTime: 999, // Always flying
              time: 0,
            };
            break;
          }
          case 'bee': // Wild bee - fast erratic movement with progressive speed
            typeSpecificProps = {
              horizontalDirection: Math.random() > 0.5 ? 1 : -1,
              horizontalSpeed: (2 + Math.random() * 2) * speedMultiplier, // Progressive speed increase
              time: 0, // For erratic movement timing
            };
            break;
        }

        newInsects.push({
          ...baseInsect,
          ...typeSpecificProps,
        });
      }

      return [...prev, ...newInsects];
    });
  }, [insectTypes, gameTime]);

  // Individual insect hitbox creation
  const createInsectHitbox = (insect: Insect): InsectHitbox => ({
    insectId: insect.id,
    x: insect.x - 20, // 40px wide hitbox centered on insect (matches larger circular size)
    y: insect.y - 20, // 40px tall hitbox centered on insect
    width: 40,
    height: 40,
  });

  // Tongue hitbox creation (multiple segments along tongue length)
  const createTongueHitboxes = (tongueState: SwipeState): TongueHitbox[] => {
    const hitboxes: TongueHitbox[] = [];
    const segments = Math.max(1, Math.floor(tongueState.distance / 10)); // One hitbox every 10px

    for (let i = 0; i <= segments; i++) {
      const progress = i / segments;
      const distance = tongueState.distance * progress;
      const x = tongueState.startX + Math.cos((tongueState.angle * Math.PI) / 180) * distance;
      const y = tongueState.startY + Math.sin((tongueState.angle * Math.PI) / 180) * distance;

      hitboxes.push({
        distance,
        x: x - 8, // 16px wide hitbox for tongue segment
        y: y - 8, // 16px tall hitbox for tongue segment
        width: 16,
        height: 16,
      });
    }

    return hitboxes;
  };

  // Enhanced collision detection
  const checkHitboxCollision = (
    hitbox1: InsectHitbox | TongueHitbox,
    hitbox2: InsectHitbox | TongueHitbox
  ): boolean => {
    return (
      hitbox1.x < hitbox2.x + hitbox2.width &&
      hitbox1.x + hitbox1.width > hitbox2.x &&
      hitbox1.y < hitbox2.y + hitbox2.height &&
      hitbox1.y + hitbox1.height > hitbox2.y
    );
  };

  // Find collision between specific insect and tongue hitboxes
  const findInsectTongueCollision = useCallback(
    (insectHitbox: InsectHitbox, tongueHitboxes: TongueHitbox[]) => {
      for (const tongueHitbox of tongueHitboxes) {
        if (checkHitboxCollision(insectHitbox, tongueHitbox)) {
          return tongueHitbox;
        }
      }
      return null;
    },
    []
  );

  // Optimized collision detection with memoized hitboxes
  const insectHitboxes = useMemo(() => {
    return insects
      .filter((insect) => !insect.caught) // Only uncaught insects
      .map((insect) => createInsectHitbox(insect));
  }, [insects]);

  const tongueHitboxes = useMemo(() => {
    return tongueState ? createTongueHitboxes(tongueState) : [];
  }, [tongueState]);

  const checkCollisions = useCallback(() => {
    if (!tongueState?.isActive) return;

    // Check each insect against all tongue segments
    const collisions: { insectId: number; tongueDistance: number }[] = [];

    insectHitboxes.forEach((insectHitbox) => {
      const collision = findInsectTongueCollision(insectHitbox, tongueHitboxes);
      if (collision) {
        collisions.push({
          insectId: insectHitbox.insectId,
          tongueDistance: collision.distance,
        });
      }
    });

    // Apply collisions to insects
    if (collisions.length > 0) {
      // Play tongue attack sound when collision happens
      playTongueAttackSound();

      setInsects((prev) =>
        prev.map((insect) => {
          const collision = collisions.find((c) => c.insectId === insect.id);
          if (collision && !insect.caught) {
            // Add points and create score popup
            const points = getInsectPoints(insect.type);
            setScore((currentScore) => currentScore + points);

            // Check if it's a bee and reduce lives
            if (insect.type === 'bee') {
              setLives((currentLives) => Math.max(0, currentLives - 1));
            }

            // Create score popup at insect position
            setScorePopups((currentPopups) => [
              ...currentPopups,
              {
                id: popupIdRef.current++,
                points,
                x: insect.x,
                y: insect.y,
              },
            ]);

            return {
              ...insect,
              caught: true,
              caughtAt: Date.now(),
              tongueAttachmentDistance: collision.tongueDistance,
            };
          }
          return insect;
        })
      );
    }
  }, [
    tongueState,
    playTongueAttackSound,
    insectHitboxes,
    tongueHitboxes,
    findInsectTongueCollision,
  ]);

  // Optimized insect position updates with requestAnimationFrame for 60fps
  useEffect(() => {
    if (gameState !== 'playing' || isPaused || lives <= 0) return;

    let animationId: number;
    let lastTime = 0;

    const updatePositions = (currentTime: number) => {
      // Throttle to 60fps (16.67ms)
      if (currentTime - lastTime >= 16) {
        lastTime = currentTime;
        setInsects(
          (prev) =>
            prev
              .map((insect) => {
                if (insect.caught) {
                  if (tongueState) {
                    // Insect is stuck to tongue - always follow tongue tip position
                    const tongueTipX =
                      tongueState.startX +
                      Math.cos((tongueState.angle * Math.PI) / 180) * tongueState.distance;
                    const tongueTipY =
                      tongueState.startY +
                      Math.sin((tongueState.angle * Math.PI) / 180) * tongueState.distance;

                    return {
                      ...insect,
                      x: tongueTipX,
                      y: tongueTipY,
                    };
                  } else {
                    // Tongue is gone - insects should be removed (eaten by frog)
                    // Play frog eating sound when insect returns to mouth
                    playFrogEatingSound();
                    return null;
                  }
                } else {
                  // Different movement patterns based on insect type
                  switch (insect.type) {
                    case 'mosquito': // Mosquito - flying with hovering motion
                      if (insect.centerX !== undefined && insect.time !== undefined) {
                        const newTime = insect.time + 0.025; // Even slower wing beat (reduced from 0.04)
                        const amplitude = 15; // Even smaller hovering area (reduced from 20)
                        const newX = insect.centerX + amplitude * Math.sin(newTime);
                        const verticalHover = 6 * Math.sin(newTime * 1.0); // Much slower vertical hovering
                        const horizontalBob = (amplitude / 8) * Math.sin(1.2 * newTime); // Much slower horizontal bob

                        return {
                          ...insect,
                          x: newX + horizontalBob,
                          y: insect.y + insect.speed * 0.1 + verticalHover, // Even slower falling (reduced from 0.15)
                          time: newTime,
                        };
                      }
                      break;

                    case 'cricket': // Cricket - jumping motion
                      if (
                        insect.jumpPhase !== undefined &&
                        insect.jumpDirection !== undefined &&
                        insect.isJumping !== undefined
                      ) {
                        let newJumpPhase = insect.jumpPhase;
                        let newIsJumping = insect.isJumping;
                        let newX = insect.x;
                        let newY = insect.y;

                        if (!newIsJumping && Math.random() < 0.02) {
                          // 2% chance to start jumping each frame
                          newIsJumping = true;
                          newJumpPhase = 0;
                        }

                        if (newIsJumping) {
                          newJumpPhase += 0.08; // Jump speed
                          const jumpProgress = Math.sin(newJumpPhase * Math.PI); // Parabolic jump

                          // Horizontal movement during jump
                          newX += insect.jumpDirection * 2;
                          // Vertical jump (negative Y is up)
                          newY += insect.speed - jumpProgress * 3; // Jump up while still falling slowly

                          if (newJumpPhase >= 1) {
                            newIsJumping = false;
                            newJumpPhase = 0;
                          }
                        } else {
                          // Normal falling when not jumping
                          newY += insect.speed;
                        }

                        return {
                          ...insect,
                          x: newX,
                          y: newY,
                          jumpPhase: newJumpPhase,
                          isJumping: newIsJumping,
                        };
                      }
                      break;

                    case 'moth': // Moth - erratic flying motion
                      return {
                        ...insect,
                        y: insect.y + insect.speed, // Just straight falling, speed varies per ant
                      };

                    case 'ladybug': // Ladybug - walking + random flying
                      if (
                        insect.walkDirection !== undefined &&
                        insect.isFlying !== undefined &&
                        insect.flyTime !== undefined
                      ) {
                        let newIsFlying = insect.isFlying;
                        let newFlyTime = insect.flyTime;
                        let newX = insect.x;
                        let newY = insect.y;

                        // Random chance to start/stop flying
                        if (!newIsFlying && Math.random() < 0.01) {
                          // 1% chance to start flying
                          newIsFlying = true;
                          newFlyTime = 60 + Math.random() * 120; // Fly for 1-3 seconds at 60fps
                        }

                        if (newIsFlying) {
                          newFlyTime--;
                          // Flying motion - slower falling, more horizontal movement
                          newX += insect.walkDirection * 2.5;
                          newY += insect.speed * 0.3; // Much slower falling when flying

                          // Add slight vertical bobbing while flying
                          newY += Math.sin(Date.now() * 0.01) * 0.5;

                          if (newFlyTime <= 0) {
                            newIsFlying = false;
                          }
                        } else {
                          // Walking motion
                          newX += insect.walkDirection * 1;
                          newY += insect.speed;
                        }

                        return {
                          ...insect,
                          x: newX,
                          y: newY,
                          isFlying: newIsFlying,
                          flyTime: newFlyTime,
                        };
                      }
                      break;

                    case 'butterfly': {
                      // Butterfly - graceful floating motion
                      if (
                        insect.horizontalDirection === undefined ||
                        insect.horizontalSpeed === undefined
                      ) {
                        // Initialize horizontal movement properties if not set
                        return {
                          ...insect,
                          horizontalDirection: Math.random() > 0.5 ? 1 : -1,
                          horizontalSpeed: 1 + Math.random() * 1.5, // Random speed between 1-2.5
                          y: insect.y + insect.speed,
                        };
                      }

                      let newHorizontalDirection = insect.horizontalDirection;
                      const containerWidth =
                        containerRef.current?.getBoundingClientRect().width || 400;

                      // Check boundaries and reverse direction if needed
                      if (insect.x <= 20 && newHorizontalDirection === -1) {
                        newHorizontalDirection = 1;
                      } else if (insect.x >= containerWidth - 20 && newHorizontalDirection === 1) {
                        newHorizontalDirection = -1;
                      }

                      return {
                        ...insect,
                        x: insect.x + newHorizontalDirection * insect.horizontalSpeed,
                        y: insect.y + insect.speed,
                        horizontalDirection: newHorizontalDirection,
                      };
                    }

                    case 'bee': {
                      // Wild bee - fast erratic movement
                      if (
                        insect.horizontalDirection === undefined ||
                        insect.horizontalSpeed === undefined ||
                        insect.time === undefined
                      ) {
                        // Initialize wild insect properties if not set
                        return {
                          ...insect,
                          horizontalDirection: Math.random() > 0.5 ? 1 : -1,
                          horizontalSpeed: 2 + Math.random() * 2, // Fast speed between 2-4
                          time: 0,
                          y: insect.y + insect.speed,
                        };
                      }

                      let newWildDirection = insect.horizontalDirection;
                      const newWildTime = insect.time + 0.2; // Fast timing
                      const wildContainerWidth =
                        containerRef.current?.getBoundingClientRect().width || 400;

                      // Frequent random direction changes (20% chance each frame for very erratic movement)
                      if (Math.random() < 0.2) {
                        newWildDirection = Math.random() > 0.5 ? 1 : -1;
                      }

                      // Check boundaries and reverse direction if needed
                      if (insect.x <= 20 && newWildDirection === -1) {
                        newWildDirection = 1;
                      } else if (insect.x >= wildContainerWidth - 20 && newWildDirection === 1) {
                        newWildDirection = -1;
                      }

                      // Fast erratic movement with aggressive zigzag
                      const wildBob = Math.sin(newWildTime * 10) * 2; // Aggressive vertical movement
                      const horizontalMovement = newWildDirection * insect.horizontalSpeed;

                      // Add aggressive jitter for unpredictable movement
                      const wildJitterX = (Math.random() - 0.5) * 3; // Strong horizontal jitter
                      const wildJitterY = (Math.random() - 0.5) * 2; // Strong vertical jitter

                      return {
                        ...insect,
                        x: insect.x + horizontalMovement + wildJitterX,
                        y: insect.y + insect.speed + wildBob + wildJitterY,
                        horizontalDirection: newWildDirection,
                        time: newWildTime,
                      };
                    }
                  }

                  // Fallback to normal movement if type-specific properties are missing
                  return {
                    ...insect,
                    y: insect.y + insect.speed,
                  };
                }
              })
              .filter((insect): insect is Insect => insect !== null)
              .filter((insect) => insect.y < window.innerHeight + 50) // Remove insects that fell off screen
        );

        checkCollisions();
      }

      animationId = requestAnimationFrame(updatePositions);
    };

    animationId = requestAnimationFrame(updatePositions);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [checkCollisions, isPaused, gameState, lives, tongueState, playFrogEatingSound]);

  // Spawn insects continuously in batches
  useEffect(() => {
    if (gameState !== 'playing' || isPaused || lives <= 0) return; // Don't spawn when not playing, paused, or game over

    // Spawn initial batch immediately
    spawnInsectBatch();

    const interval = setInterval(() => {
      spawnInsectBatch(); // Spawn 2-5 insects at random
    }, 3000); // Every 3 seconds

    return () => clearInterval(interval);
  }, [spawnInsectBatch, isPaused, gameState, lives]);

  // Clean up score popups after animation
  useEffect(() => {
    if (scorePopups.length > 0) {
      const timeout = setTimeout(() => {
        setScorePopups((prev) => prev.slice(1)); // Remove the oldest popup
      }, 1000); // Remove after 1 second

      return () => clearTimeout(timeout);
    }
  }, [scorePopups]);

  // Track game time for progressive difficulty
  useEffect(() => {
    if (gameState === 'playing' && !isPaused && lives > 0) {
      const interval = setInterval(() => {
        setGameTime((prevTime) => prevTime + 1);
      }, 1000); // Increment every second

      return () => clearInterval(interval);
    }
  }, [gameState, isPaused, lives]);

  // Check for game over when lives reach 0
  useEffect(() => {
    if (lives <= 0 && gameState === 'playing') {
      playGameOverSound();
      setGameState('gameOver');
      setIsPaused(true);
    }
  }, [lives, gameState, playGameOverSound]);

  const handleSwipeStart = useCallback(
    (clientX: number, clientY: number) => {
      if (gameState !== 'playing' || isPaused || lives <= 0) return; // Don't allow interactions when not playing, paused, or game over
      if (!frogRef.current || !containerRef.current || !mouthRef.current) return;

      const frogRect = frogRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();
      const mouthRect = mouthRef.current.getBoundingClientRect();

      // Check if swipe starts from frog area
      const frogCenterX = frogRect.left + frogRect.width / 2;
      const frogCenterY = frogRect.top + frogRect.height / 2;

      const distanceFromFrog = Math.sqrt(
        Math.pow(clientX - frogCenterX, 2) + Math.pow(clientY - frogCenterY, 2)
      );

      // Only start swipe if within frog area (within 100px of center)
      if (distanceFromFrog <= 100) {
        // Position tongue to start from actual mouth element position
        const mouthX = mouthRect.left + mouthRect.width / 2 - containerRect.left;
        const mouthY = mouthRect.top + mouthRect.height / 2 - containerRect.top;

        setTongueState({
          isActive: false,
          startX: mouthX,
          startY: mouthY,
          endX: mouthX, // Start with mouth position
          endY: mouthY,
          angle: 0,
          distance: 0,
        });
      }
    },
    [isPaused, gameState, lives]
  );

  const handleSwipeMove = useCallback(
    (clientX: number, clientY: number) => {
      if (gameState !== 'playing' || isPaused || lives <= 0) return; // Don't allow interactions when not playing, paused, or game over
      if (!tongueState || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const currentX = clientX - containerRect.left;
      const currentY = clientY - containerRect.top;

      setTongueState((prev) =>
        prev
          ? {
              ...prev,
              endX: currentX,
              endY: currentY,
            }
          : null
      );
    },
    [tongueState, isPaused, gameState, lives]
  );

  const handleSwipeEnd = useCallback(() => {
    if (gameState !== 'playing' || isPaused || lives <= 0) return; // Don't allow interactions when not playing, paused, or game over
    if (!tongueState || !mouthRef.current || !containerRef.current) return;

    // Calculate trajectory from actual mouth position to swipe end point
    const mouthRect = mouthRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    // Actual mouth position from the mouth element
    const mouthX = mouthRect.left + mouthRect.width / 2 - containerRect.left;
    const mouthY = mouthRect.top + mouthRect.height / 2 - containerRect.top;

    // Calculate distance from mouth to swipe end point
    const deltaX = tongueState.endX - mouthX;
    const deltaY = tongueState.endY - mouthY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Only trigger tongue if swipe is long enough (minimum 50px)
    if (distance > 50) {
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

      // Add delay before tongue appears (200ms)
      setTimeout(() => {
        // Open mouth when tongue starts
        setMouthOpen(true);

        setTongueState((prev) =>
          prev
            ? {
                ...prev,
                isActive: true,
                startX: mouthX, // Ensure tongue starts from actual mouth center
                startY: mouthY,
                angle,
                distance, // Use full distance without capping
              }
            : null
        );

        // Start mouth closing when tongue begins retracting (after extension completes)
        setTimeout(() => {
          // Trigger closing animation when tongue starts returning
          setMouthClosing(true);
          // Start closing animation, then set mouth closed
          setTimeout(() => {
            setMouthOpen(false);
            setMouthClosing(false);
          }, 300); // Match animation duration
        }, 300); // Start closing when tongue begins retracting (after 0.3s extension)

        // Hide tongue after full animation (0.3s extend + 0.4s retract = 0.7s total)
        setTimeout(() => {
          setTongueState(null);
        }, 700);
      }, 200);
    } else {
      // Also close mouth for short distance actions
      setTongueState(null);
      setMouthClosing(true);
      setTimeout(() => {
        setMouthOpen(false);
        setMouthClosing(false);
      }, 300);
    }
  }, [tongueState, isPaused, gameState, lives]);

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    handleSwipeStart(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleSwipeMove(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    handleSwipeEnd();
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (touch) {
      handleSwipeStart(touch.clientX, touch.clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (touch) {
      handleSwipeMove(touch.clientX, touch.clientY);
    }
  };

  const handleTouchEnd = () => {
    handleSwipeEnd();
  };

  // Enhanced Game Over Screen with Smooth Animations
  if (gameState === 'gameOver') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center justify-center min-h-screen pond-background p-4"
      >
        {/* Game Over Message */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-red-800 mb-2 game-over-text">Game Over!</h1>
          <p className="text-xl text-yellow-500 mb-4 game-over-text-yellow">
            You caught too many bees!
          </p>
          <div className="text-2xl font-bold text-green-600 game-over-text-green">
            Final Score: {score}
          </div>
        </div>

        {/* Menu Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handlePlay}
            className="pond-button bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 text-lg flex items-center justify-center gap-2 button-font"
          >
            <FontAwesomeIcon icon={faPlay} className="text-white" />
            Play Again
          </button>
          <button
            onClick={() => setGameState('home')}
            className="pond-button bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200 text-lg flex items-center justify-center gap-2 button-font"
          >
            <FontAwesomeIcon icon={faHome} className="text-white" />
            Home
          </button>
        </div>
      </motion.div>
    );
  }

  // Enhanced Home Screen with Smooth Animations
  if (gameState === 'home') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center justify-center min-h-screen pond-background p-4"
      >
        {/* Game Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <h1 className="text-5xl font-bold text-green-600 text-center game-title button-font">
            Froggy Eats
          </h1>
        </motion.div>

        {/* Frog Art */}
        <div className="mb-8 relative">
          <div className="relative">
            {/* Big round eyes */}
            <div className="absolute -top-1 left-6 w-8 h-8 bg-white rounded-full border-2 border-green-600 flex items-center justify-center z-10">
              <div className="w-5 h-5 bg-black rounded-full animate-frog-blink"></div>
            </div>
            <div className="absolute -top-1 right-6 w-8 h-8 bg-white rounded-full border-2 border-green-600 flex items-center justify-center z-10">
              <div
                className="w-5 h-5 bg-black rounded-full animate-frog-blink"
                style={{ animationDelay: '0.5s' }}
              ></div>
            </div>

            {/* Main frog body */}
            <div className="w-48 h-40 bg-green-300 rounded-full relative shadow-lg border-2 border-green-600">
              {/* White belly */}
              <div
                className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-28 h-20 bg-gradient-to-b from-white via-green-50 to-green-100 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, white 60%, rgba(34, 197, 94, 0.1) 80%, rgba(34, 197, 94, 0.2) 100%)',
                }}
              ></div>

              {/* Pink cheeks */}
              <div className="absolute top-6 left-6 w-4 h-3 bg-pink-300 rounded-full"></div>
              <div className="absolute top-6 right-6 w-4 h-3 bg-pink-300 rounded-full"></div>

              {/* Smiling mouth */}
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-12 h-6 bg-pink-400 rounded-full"></div>
            </div>

            {/* Front legs */}
            <div
              className="absolute top-16 left-6 w-4 h-6 bg-green-300 rounded-full border border-green-600"
              style={{ transform: 'rotate(15deg)' }}
            ></div>
            <div
              className="absolute top-16 right-6 w-4 h-6 bg-green-300 rounded-full border border-green-600"
              style={{ transform: 'rotate(-15deg)' }}
            ></div>

            {/* Feet */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-3">
              <div className="w-6 h-4 bg-green-300 rounded-full border border-green-600"></div>
              <div className="w-6 h-4 bg-green-300 rounded-full border border-green-600"></div>
            </div>
          </div>
        </div>

        {/* Enhanced Animated Menu Buttons */}
        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.button
            onClick={handlePlay}
            className="pond-button bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg text-lg flex items-center justify-center gap-3 button-font"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
              transition: { duration: 0.2 },
            }}
            whileTap={{
              scale: 0.95,
              transition: { duration: 0.1 },
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <FontAwesomeIcon icon={faPlay} className="text-white" />
            Play
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="flex relative flex-col justify-end items-center min-h-screen pond-background p-4 pb-8 overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={(e) => {
        // Close menu when clicking outside
        if (showMenu && !(e.target as Element).closest('.hamburger-menu')) {
          setShowMenu(false);
        }
      }}
    >
      {/* Pond Water Ripples */}
      <div className="absolute inset-0 pond-ripples opacity-30"></div>

      {/* Floating Lily Pads (background decoration) */}
      <div className="absolute top-20 left-10 lily-pad-small opacity-60"></div>
      <div className="absolute top-32 right-16 lily-pad-small opacity-50"></div>
      <div className="absolute top-60 left-20 lily-pad-small opacity-40"></div>
      {/* Hamburger Menu */}
      <div className="absolute top-4 left-4 z-30 hamburger-menu">
        <button
          onClick={toggleMenu}
          className="pond-button bg-gradient-to-br from-green-100 to-green-200 backdrop-blur-sm rounded-lg px-2 py-1 shadow-md border border-green-400 hover:from-green-200 hover:to-green-300 transition-all duration-200 relative overflow-hidden"
        >
          {/* Hamburger icon */}
          <FontAwesomeIcon icon={faBars} className="text-green-700 text-base" />
        </button>

        {/* Menu Dropdown */}
        {showMenu && (
          <div className="absolute top-16 left-0 bg-green-50/95 backdrop-blur-sm rounded-xl shadow-lg border-2 border-green-300 overflow-hidden animate-menu-slide">
            <button
              onClick={handlePause}
              className="w-full px-4 py-3 text-left pond-button bg-red-50 hover:bg-red-100 transition-colors duration-200 border-b border-green-200 flex items-center gap-3 button-font"
            >
              <FontAwesomeIcon icon={isPaused ? faPlay : faPause} className="text-red-700" />
              <span className="font-medium text-red-700">{isPaused ? 'Resume' : 'Pause'}</span>
            </button>
            <button
              onClick={handleRestart}
              className="w-full px-4 py-3 text-left pond-button bg-blue-50 hover:bg-blue-100 transition-colors duration-200 border-b border-green-200 flex items-center gap-3 button-font"
            >
              <FontAwesomeIcon icon={faRotateRight} className="text-blue-700" />
              <span className="font-medium text-blue-700">Restart</span>
            </button>
            <button
              onClick={handleHome}
              className="w-full px-4 py-3 text-left pond-button bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center gap-3 button-font"
            >
              <FontAwesomeIcon icon={faHome} className="text-gray-700" />
              <span className="font-medium text-gray-700">Home</span>
            </button>
          </div>
        )}
      </div>

      {/* Lives Display - Vertical arrangement below scoreboard */}
      <div className="absolute top-16 right-4 z-30 flex flex-col items-center gap-0.5">
        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="text-xl drop-shadow-lg"
            style={{
              filter: index < lives ? 'none' : 'grayscale(100%)',
              opacity: index < lives ? 1 : 0.5,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Compact Score Display - Pond theme */}
      <div className="absolute top-4 right-4 z-30">
        <div className="pond-button bg-gradient-to-br from-blue-50 to-blue-100 backdrop-blur-sm rounded-lg px-2 py-1 shadow-md border border-blue-400 relative overflow-hidden">
          {/* Decorative background pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200/20 to-teal-200/20 rounded-lg"></div>

          {/* Score content */}
          <div className="relative flex items-center gap-1">
            <div className="text-lg">🏆</div>
            <div className="flex flex-col">
              <div className="text-xs font-medium text-blue-600 uppercase tracking-wide">Score</div>
              <div className="text-lg font-bold text-blue-800 leading-none animate-score-glow">
                {score}
              </div>
            </div>
          </div>

          {/* Subtle shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shine"></div>
        </div>
      </div>

      {/* Enhanced Animated Score Popups */}
      <AnimatePresence>
        {scorePopups.map((popup) => {
          // Color based on point value
          const getPopupColor = (points: number) => {
            if (points < 0) return 'text-red-800'; // Wild bee - penalty
            if (points >= 10) return 'text-purple-600'; // Mosquito - 10 points
            if (points >= 8) return 'text-orange-600'; // Cricket - 8 points
            if (points >= 6) return 'text-blue-600'; // Ladybug - 6 points
            if (points >= 3) return 'text-green-600'; // Moth - 3 points
            return 'text-green-600'; // Butterfly - 1 point
          };

          return (
            <motion.div
              key={popup.id}
              initial={{
                scale: 0,
                opacity: 0,
                y: 0,
                rotate: -10,
              }}
              animate={{
                scale: [0, 1.3, 1],
                opacity: [0, 1, 1, 0],
                y: -50,
                rotate: [0, 5, -5, 0],
              }}
              exit={{
                scale: 0,
                opacity: 0,
                y: -80,
                transition: { duration: 0.2 },
              }}
              transition={{
                duration: 1,
                ease: 'easeOut',
                scale: { duration: 0.4 },
                rotate: { duration: 0.6 },
              }}
              className="absolute z-20 pointer-events-none"
              style={{
                left: popup.x,
                top: popup.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <motion.div
                className={`text-3xl font-bold ${getPopupColor(popup.points)} drop-shadow-lg`}
                animate={{
                  textShadow: [
                    '0 0 0px rgba(0,0,0,0.5)',
                    '0 0 10px rgba(255,255,255,0.8)',
                    '0 0 0px rgba(0,0,0,0.5)',
                  ],
                }}
                transition={{
                  repeat: 2,
                  duration: 0.3,
                }}
              >
                {popup.points > 0 ? '+' : ''}
                {popup.points}
              </motion.div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Pause Overlay */}
      {isPaused && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl px-8 py-6 shadow-2xl border-2 border-gray-300 text-center">
            <div className="text-6xl mb-4">⏸️</div>
            <div className="text-2xl font-bold text-gray-800 mb-4">Game Paused</div>
            <div className="flex flex-col gap-3">
              <button
                onClick={handlePause}
                className="pond-button bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 button-font"
              >
                <FontAwesomeIcon icon={faPlay} className="text-white" />
                Resume
              </button>
              <button
                onClick={handleGiveUp}
                className="pond-button bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2 button-font"
              >
                <FontAwesomeIcon icon={faTimes} className="text-white" />
                Give Up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Smooth Animated Insects with Framer Motion */}
      <AnimatePresence>
        {insects.map((insect) => {
          const hitbox = createInsectHitbox(insect);
          return (
            <motion.div
              key={insect.id}
              initial={{ scale: 0, opacity: 0, y: -50 }}
              animate={{
                scale: insect.caught ? 1.3 : 1,
                opacity: 1,
                y: 0,
                rotate: insect.caught ? [0, 10, -10, 0] : [-2, 2, -2],
              }}
              exit={{
                scale: 0,
                opacity: 0,
                y: -20,
                transition: { duration: 0.3 },
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
                rotate: {
                  repeat: Infinity,
                  duration: insect.caught ? 0.5 : 3,
                  ease: 'easeInOut',
                },
              }}
              className="absolute z-10 pointer-events-none"
              style={{
                left: insect.x,
                top: insect.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {/* Insect hitbox visualization */}
              <div
                className="absolute pointer-events-none opacity-0 bg-orange-300 border border-orange-400 rounded"
                style={{
                  left: hitbox.x - insect.x,
                  top: hitbox.y - insect.y,
                  width: hitbox.width,
                  height: hitbox.height,
                  zIndex: -1,
                }}
              />

              {/* Animated insect without background */}
              <motion.div
                animate={{
                  scale: insect.caught ? [1, 1.2, 1] : [1, 1.05, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: insect.caught ? 0.3 : 2,
                  ease: 'easeInOut',
                }}
              >
                <img
                  src={insectIcons[insect.type as keyof typeof insectIcons]}
                  alt={insect.type}
                  className="w-12 h-12 object-contain"
                  style={{ imageRendering: 'pixelated' }}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Tongue Hitboxes (for debugging) */}
      {tongueState?.isActive &&
        createTongueHitboxes(tongueState).map((hitbox, index) => (
          <div
            key={`tongue-hitbox-${index}`}
            className="absolute pointer-events-none opacity-0 bg-orange-200 border border-orange-300 rounded"
            style={{
              left: hitbox.x,
              top: hitbox.y,
              width: hitbox.width,
              height: hitbox.height,
              zIndex: 15,
            }}
          />
        ))}

      {/* Enhanced Smooth Tongue Animation with Framer Motion */}
      <AnimatePresence>
        {tongueState?.isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute z-20 pointer-events-none"
            style={{
              left: tongueState.startX,
              top: tongueState.startY,
              transform: `rotate(${tongueState.angle}deg)`,
              transformOrigin: '0 50%',
            }}
          >
            {/* Smooth Tongue Body Animation */}
            <motion.div
              initial={{ scaleX: 0, scaleY: 0.5 }}
              animate={{
                scaleX: 1,
                scaleY: [0.5, 1.2, 1],
              }}
              exit={{
                scaleX: 0,
                scaleY: 0.5,
                transition: { duration: 0.2 },
              }}
              transition={{
                scaleX: { duration: 0.3, ease: 'easeOut' },
                scaleY: { duration: 0.4, ease: 'easeInOut' },
              }}
              className="relative rounded-full"
              style={{
                width: `${tongueState.distance}px`,
                height: '8px',
                background: 'linear-gradient(90deg, #f472b6 0%, #ec4899 50%, #f472b6 100%)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2), inset 0 1px 2px rgba(255,255,255,0.2)',
                transformOrigin: 'left center',
              }}
            >
              {/* Enhanced Rolling Texture */}
              <motion.div
                className="absolute inset-0 rounded-full opacity-30"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%'],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                  ease: 'linear',
                }}
                style={{
                  background: `repeating-linear-gradient(
                  90deg,
                  transparent 0px,
                  rgba(236, 72, 153, 0.3) 2px,
                  transparent 4px,
                  transparent 6px
                )`,
                }}
              />

              {/* Enhanced Animated Tongue Tip */}
              <motion.div
                className="absolute right-0 top-1/2 w-4 h-4 bg-pink-500 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  ease: 'easeInOut',
                }}
                style={{
                  right: '-8px',
                  transform: 'translateY(-50%)',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              >
                {/* Enhanced Caught Insects with Smooth Animations */}
                <AnimatePresence>
                  {insects
                    .filter((insect) => insect.caught)
                    .map((insect, index) => (
                      <motion.div
                        key={insect.id}
                        initial={{ scale: 0, y: 20, opacity: 0 }}
                        animate={{
                          scale: [1, 1.3, 1],
                          y: 0,
                          opacity: 1,
                          rotate: [0, 15, -15, 0],
                        }}
                        exit={{
                          scale: 0,
                          opacity: 0,
                          y: -20,
                          transition: { duration: 0.3 },
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 25,
                          rotate: {
                            repeat: Infinity,
                            duration: 0.6,
                            ease: 'easeInOut',
                          },
                        }}
                        className="absolute pointer-events-none"
                        style={{
                          left: `${-20 - index * 16}px`,
                          top: '-12px',
                          transform: 'translateX(-50%)',
                          zIndex: 10,
                        }}
                      >
                        <img
                          src={insectIcons[insect.type as keyof typeof insectIcons]}
                          alt={insect.type}
                          className="w-8 h-8 object-contain"
                          style={{ imageRendering: 'pixelated' }}
                        />
                      </motion.div>
                    ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lily Pad for Frog */}
      <motion.div
        className="absolute bottom-4 lily-pad-main"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.2 }}
      >
        {/* Main lily pad */}
        <div className="relative w-72 h-48 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-full shadow-lg">
          {/* Lily pad notch */}
          <div className="absolute top-0 right-1/3 w-8 h-16 bg-gradient-to-b from-green-100 to-green-200 transform rotate-12 rounded-b-full"></div>

          {/* Lily pad veins */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-1/2 left-1/2 w-48 h-0.5 bg-green-700 transform -translate-x-1/2 -translate-y-1/2 rotate-12"></div>
            <div className="absolute top-1/2 left-1/2 w-40 h-0.5 bg-green-700 transform -translate-x-1/2 -translate-y-1/2 -rotate-12"></div>
            <div className="absolute top-1/2 left-1/2 w-36 h-0.5 bg-green-700 transform -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
            <div className="absolute top-1/2 left-1/2 w-32 h-0.5 bg-green-700 transform -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>
          </div>

          {/* Water droplets on lily pad */}
          <div className="absolute top-6 left-12 w-2 h-2 bg-blue-200 rounded-full opacity-70 animate-pulse"></div>
          <div
            className="absolute top-12 right-16 w-1.5 h-1.5 bg-blue-200 rounded-full opacity-60 animate-pulse"
            style={{ animationDelay: '1s' }}
          ></div>
          <div
            className="absolute bottom-8 left-20 w-1 h-1 bg-blue-200 rounded-full opacity-50 animate-pulse"
            style={{ animationDelay: '2s' }}
          ></div>
        </div>
      </motion.div>

      {/* Enhanced Animated Frog with Framer Motion */}
      <motion.div
        ref={frogRef}
        className="relative frog-container z-10"
        initial={{ scale: 0, y: 100 }}
        animate={{
          scale: 1,
          y: 0,
          rotate: mouthOpen ? [-1, 1, -1] : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 20,
          delay: 0.4,
          rotate: {
            repeat: mouthOpen ? Infinity : 0,
            duration: 0.5,
            ease: 'easeInOut',
          },
        }}
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.2 },
        }}
        whileTap={{
          scale: 0.95,
          transition: { duration: 0.1 },
        }}
      >
        <div className="relative">
          {/* Enhanced Animated Eyes */}
          <motion.div
            className="absolute -top-1 sm:-top-2 left-6 sm:left-8 w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 bg-white rounded-full border-2 border-green-600 flex items-center justify-center z-10"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: 'easeInOut',
            }}
          >
            <motion.div
              className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 bg-black rounded-full"
              animate={{
                scaleY: [1, 0.1, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: 'easeInOut',
                times: [0, 0.1, 1],
              }}
            />
          </motion.div>
          <motion.div
            className="absolute -top-1 sm:-top-2 right-6 sm:right-8 w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 bg-white rounded-full border-2 border-green-600 flex items-center justify-center z-10"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, -2, 2, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: 'easeInOut',
              delay: 0.5,
            }}
          >
            <motion.div
              className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 bg-black rounded-full"
              animate={{
                scaleY: [1, 0.1, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: 'easeInOut',
                times: [0, 0.1, 1],
                delay: 1.5,
              }}
            />
          </motion.div>

          {/* Enhanced Animated Frog Body */}
          <motion.div
            className="w-40 sm:w-48 md:w-56 h-36 sm:h-44 md:h-52 bg-green-300 rounded-full relative shadow-lg border-2 border-green-600"
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'easeInOut',
            }}
          >
            {/* Large white belly with gradient boundary */}
            <div
              className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-24 sm:w-28 md:w-32 h-16 sm:h-20 md:h-24 bg-gradient-to-b from-white via-green-50 to-green-100 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse at center, white 60%, rgba(34, 197, 94, 0.1) 80%, rgba(34, 197, 94, 0.2) 100%)',
              }}
            ></div>

            {/* Pink cheeks - moved closer to boundary */}
            <div className="absolute top-6 sm:top-7 left-6 sm:left-7 w-3 sm:w-4 md:w-5 h-2 sm:h-3 md:h-4 bg-pink-300 rounded-full"></div>
            <div className="absolute top-6 sm:top-7 right-6 sm:right-7 w-3 sm:w-4 md:w-5 h-2 sm:h-3 md:h-4 bg-pink-300 rounded-full"></div>

            {/* Animated mouth - positioned for optimal tongue origin */}
            <div
              ref={mouthRef}
              className={`absolute top-10 sm:top-12 left-1/2 bg-pink-400 rounded-full transition-all duration-300 ${
                mouthClosing
                  ? 'w-8 sm:w-10 h-8 sm:h-10 animate-mouth-close'
                  : mouthOpen
                    ? 'w-8 sm:w-10 h-8 sm:h-10 animate-mouth-open'
                    : 'w-2 sm:w-3 h-1 sm:h-2 transform -translate-x-1/2'
              }`}
            ></div>
          </motion.div>

          {/* Front legs - stubby nubs like the reference */}
          <div
            className="absolute top-16 sm:top-18 left-6 sm:left-7 w-3 sm:w-4 md:w-5 h-4 sm:h-5 md:h-6 bg-green-300 rounded-full border border-green-600"
            style={{
              transform: 'rotate(15deg)',
              borderRadius: '50%',
            }}
          ></div>
          <div
            className="absolute top-16 sm:top-18 right-6 sm:right-7 w-3 sm:w-4 md:w-5 h-4 sm:h-5 md:h-6 bg-green-300 rounded-full border border-green-600"
            style={{
              transform: 'rotate(-15deg)',
              borderRadius: '50%',
            }}
          ></div>

          {/* Cute little feet at the bottom - like the reference image */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-2 sm:gap-3">
            {/* Left foot */}
            <div className="relative">
              <div className="w-4 sm:w-5 md:w-6 h-3 sm:h-4 md:h-5 bg-green-300 rounded-full border border-green-600"></div>
            </div>

            {/* Right foot */}
            <div className="relative">
              <div className="w-4 sm:w-5 md:w-6 h-3 sm:h-4 md:h-5 bg-green-300 rounded-full border border-green-600"></div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
