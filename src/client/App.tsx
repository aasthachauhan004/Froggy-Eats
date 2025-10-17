import { useState, useRef, useCallback, useEffect } from 'react';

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
  // For ladybird flying
  isFlying?: boolean; // Whether ladybird is currently flying
  flyTime?: number; // Time remaining in flight mode
}

interface Hitbox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface InsectHitbox extends Hitbox {
  insectId: number;
}

interface TongueHitbox extends Hitbox {
  distance: number; // Distance from tongue start
}

export const App = () => {
  const [tongueState, setTongueState] = useState<SwipeState | null>(null);
  const [mouthOpen, setMouthOpen] = useState(false);
  const [mouthClosing, setMouthClosing] = useState(false);
  const [insects, setInsects] = useState<Insect[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const frogRef = useRef<HTMLDivElement>(null);
  const mouthRef = useRef<HTMLDivElement>(null);
  const insectIdRef = useRef(0);

  // Insect types with emojis
  const insectTypes = ['🐛', '🦗', '🐜', '🪲', '🦟'];

  // Create munching sound effect
  const playMunchSound = useCallback(() => {
    // Create a simple audio context for the munching sound
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Create a "munch" sound with quick frequency changes
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.05);
      oscillator.frequency.setValueAtTime(100, audioContext.currentTime + 0.1);

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.15);
    } catch (error) {
      console.log('Audio not supported');
    }
  }, []);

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
        const insectType = insectTypes[Math.floor(Math.random() * insectTypes.length)] || '🐛';
        const startX = Math.random() * containerRect.width;

        const baseInsect = {
          id: insectIdRef.current++,
          x: startX,
          y: -20 - i * 30, // Spread them out vertically
          speed: 0.5 + Math.random() * 1.5,
          type: insectType,
          caught: false,
        };

        // Add type-specific properties
        let typeSpecificProps = {};

        switch (insectType) {
          case '🦟': // Mosquito - infinity track
            typeSpecificProps = {
              centerX: startX,
              time: 0,
            };
            break;
          case '🦗': // Grasshopper - jumping
            typeSpecificProps = {
              jumpPhase: 0,
              jumpDirection: Math.random() > 0.5 ? 1 : -1,
              isJumping: false,
            };
            break;
          case '🐜': // Ant - walking
            typeSpecificProps = {
              walkDirection: Math.random() > 0.5 ? 1 : -1,
            };
            break;
          case '🪲': // Ladybird - walking + flying
            typeSpecificProps = {
              walkDirection: Math.random() > 0.5 ? 1 : -1,
              isFlying: false,
              flyTime: 0,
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
  }, [insectTypes]);

  // Individual insect hitbox creation
  const createInsectHitbox = (insect: Insect): InsectHitbox => ({
    insectId: insect.id,
    x: insect.x - 12, // 24px wide hitbox centered on insect
    y: insect.y - 12, // 24px tall hitbox centered on insect
    width: 24,
    height: 24,
  });

  // Get all insect hitboxes
  const getAllInsectHitboxes = (): InsectHitbox[] => {
    return insects
      .filter((insect) => !insect.caught) // Only uncaught insects
      .map((insect) => createInsectHitbox(insect));
  };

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
  const checkHitboxCollision = (hitbox1: Hitbox, hitbox2: Hitbox): boolean => {
    return (
      hitbox1.x < hitbox2.x + hitbox2.width &&
      hitbox1.x + hitbox1.width > hitbox2.x &&
      hitbox1.y < hitbox2.y + hitbox2.height &&
      hitbox1.y + hitbox1.height > hitbox2.y
    );
  };

  // Find collision between specific insect and tongue hitboxes
  const findInsectTongueCollision = (
    insectHitbox: InsectHitbox,
    tongueHitboxes: TongueHitbox[]
  ) => {
    for (const tongueHitbox of tongueHitboxes) {
      if (checkHitboxCollision(insectHitbox, tongueHitbox)) {
        return tongueHitbox;
      }
    }
    return null;
  };

  // Enhanced collision detection with individual hitboxes
  const checkCollisions = useCallback(() => {
    if (!tongueState?.isActive) return;

    // Get all current hitboxes
    const insectHitboxes = getAllInsectHitboxes();
    const tongueHitboxes = createTongueHitboxes(tongueState);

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
      setInsects((prev) =>
        prev.map((insect) => {
          const collision = collisions.find((c) => c.insectId === insect.id);
          if (collision && !insect.caught) {
            playMunchSound();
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
  }, [tongueState, playMunchSound, insects]);

  // Update insect positions
  useEffect(() => {
    const interval = setInterval(() => {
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
                  return null;
                }
              } else {
                // Different movement patterns based on insect type
                switch (insect.type) {
                  case '🦟': // Mosquito - infinity track motion
                    if (insect.centerX !== undefined && insect.time !== undefined) {
                      const newTime = insect.time + 0.05;
                      const amplitude = 40;
                      const newX = insect.centerX + amplitude * Math.sin(newTime);
                      const horizontalBob = (amplitude / 3) * Math.sin(2 * newTime);

                      return {
                        ...insect,
                        x: newX + horizontalBob,
                        y: insect.y + insect.speed,
                        time: newTime,
                      };
                    }
                    break;

                  case '🦗': // Grasshopper - jumping motion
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

                  case '🐜': // Ant - walking motion
                    if (insect.walkDirection !== undefined) {
                      return {
                        ...insect,
                        x: insect.x + insect.walkDirection * 1.5, // Horizontal walking
                        y: insect.y + insect.speed,
                      };
                    }
                    break;

                  case '🪲': // Ladybird - walking + random flying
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

                  default: // 🐛 - Normal falling movement
                    return {
                      ...insect,
                      y: insect.y + insect.speed,
                    };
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
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [checkCollisions]);

  // Spawn insects continuously in batches
  useEffect(() => {
    // Spawn initial batch immediately
    spawnInsectBatch();

    const interval = setInterval(() => {
      spawnInsectBatch(); // Spawn 2-5 insects at random
    }, 3000); // Every 3 seconds

    return () => clearInterval(interval);
  }, [spawnInsectBatch]);

  const handleSwipeStart = useCallback((clientX: number, clientY: number) => {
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
  }, []);

  const handleSwipeMove = useCallback(
    (clientX: number, clientY: number) => {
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
    [tongueState]
  );

  const handleSwipeEnd = useCallback(() => {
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
        }, 400); // Start closing when tongue begins retracting

        // Hide tongue after full animation
        setTimeout(() => {
          setTongueState(null);
        }, 800);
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
  }, [tongueState]);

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

  return (
    <div
      ref={containerRef}
      className="flex relative flex-col justify-end items-center min-h-screen bg-gradient-to-b from-orange-100 to-orange-200 p-4 pb-8 overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Individual Insect Hitboxes (for debugging) */}
      {insects.map((insect) => {
        const hitbox = createInsectHitbox(insect);
        return (
          <div key={`hitbox-${insect.id}`}>
            {/* Insect hitbox visualization */}
            <div
              className="absolute pointer-events-none opacity-0 bg-orange-300 border border-orange-400 rounded"
              style={{
                left: hitbox.x,
                top: hitbox.y,
                width: hitbox.width,
                height: hitbox.height,
                zIndex: 5,
              }}
            />

            {/* Actual insect */}
            <div
              className={`absolute z-10 text-2xl pointer-events-none transition-all duration-100 ${
                insect.caught ? 'animate-insect-caught' : 'animate-insect-fall'
              }`}
              style={{
                left: insect.x,
                top: insect.y,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {insect.type}
            </div>
          </div>
        );
      })}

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

      {/* Tongue - appears when swiping */}
      {tongueState?.isActive && (
        <div
          className="absolute z-20 pointer-events-none"
          style={{
            left: tongueState.startX,
            top: tongueState.startY,
            transform: `rotate(${tongueState.angle}deg)`,
            transformOrigin: '0 50%',
          }}
        >
          <div
            className="bg-pink-400 rounded-full animate-tongue-extend"
            style={{
              width: `${tongueState.distance}px`,
              height: '8px',
              background: 'linear-gradient(90deg, #f472b6 0%, #ec4899 50%, #f472b6 100%)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              animation:
                'tongue-extend 0.3s ease-out forwards, tongue-retract 0.5s ease-in 0.3s forwards',
            }}
          >
            {/* Tongue tip */}
            <div
              className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-pink-500 rounded-full"
              style={{ right: '-6px' }}
            />
          </div>
        </div>
      )}

      {/* Chibi-style Frog - positioned at bottom */}
      <div ref={frogRef} className="relative frog-container">
        <div className="relative">
          {/* Big round eyes - brought forward and more prominent */}
          <div className="absolute -top-1 sm:-top-2 left-6 sm:left-8 w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 bg-white rounded-full border-2 border-green-600 flex items-center justify-center z-10">
            <div className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 bg-black rounded-full animate-frog-blink"></div>
          </div>
          <div className="absolute -top-1 sm:-top-2 right-6 sm:right-8 w-8 sm:w-9 md:w-10 h-8 sm:h-9 md:h-10 bg-white rounded-full border-2 border-green-600 flex items-center justify-center z-10">
            <div
              className="w-4 sm:w-5 md:w-6 h-4 sm:h-5 md:h-6 bg-black rounded-full animate-frog-blink"
              style={{ animationDelay: '0.5s' }}
            ></div>
          </div>

          {/* Main frog body - single blob with face features inside */}
          <div className="w-40 sm:w-48 md:w-56 h-36 sm:h-44 md:h-52 bg-green-300 rounded-full relative shadow-lg border-2 border-green-600">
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
          </div>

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
      </div>
    </div>
  );
};
