const projects = [
  {
    "title": "FIRST Robotics Competition",
    "category": "Robotics",
    "date": "2022–2026",
    "status": "Competition",
    "lead": "Four seasons of competitive robot programming and leadership.",
    "tools": [
      "Java",
      "WPILib",
      "PathPlanner",
      "Fusion 360"
    ],
    "problem": "Build reliable autonomous and driver-controlled systems while integrating mechanical, electrical and software constraints.",
    "approach": "Led programming, developed autonomous routines, integrated field-tag vision and gyroscope data for position estimation, and supported CAD iteration. Served as scout captain and driver.",
    "outcome": "Qualified for the 2024 FIRST Robotics World Championship; earned three team silver medals. Also qualified for the Lehigh district championship.",
    "feature": true,
    "metric": "World Championship",
    "meta": "2024 qualifier",
    "id": "first-robotics-competition",
    "photos": [
      {
        "src": "assets/frc-robot.webp",
        "caption": "DJ RuMbA · Team 219, 2024"
      },
      {
        "src": "assets/frc-controller.webp",
        "caption": "Competition driver station"
      },
      {
        "src": "assets/frc-cad.webp",
        "caption": "Robot CAD documentation"
      }
    ],
    "source": {
      "name": "Team 219 · 2024 Crescendo",
      "url": "https://www.team219.org/seasons/2024-crescendo"
    }
  },
  {
    "title": "Manta Ray",
    "category": "Engineering",
    "date": "October 2026",
    "status": "Pitch competition",
    "lead": "An under-dock marina-cleanup robot concept.",
    "tools": [
      "Product design",
      "Market analysis",
      "Robotics"
    ],
    "problem": "Marinas accumulate debris in difficult-to-access spaces beneath docks.",
    "approach": "Co-developed a robot concept and evaluated the competitive landscape, market size and go-to-market strategy. Presented the concept to judges and investors.",
    "outcome": "Placed third at Rutgers TechStart and earned a $500 team prize. The project was a concept pitch, not a claim of deployed hardware.",
    "feature": true,
    "metric": "3rd place",
    "meta": "Rutgers TechStart · $500 team prize",
    "id": "manta-ray",
    "photos": [
      {
        "src": "assets/manta-render.webp",
        "caption": "Manta Ray concept render"
      },
      {
        "src": "assets/manta-assembly.webp",
        "caption": "Exploded assembly · Manta Ray V1"
      },
      {
        "src": "assets/manta-team.webp",
        "caption": "Rutgers TechStart team photo"
      },
      {
        "src": "assets/manta-pitch.webp",
        "caption": "Pitch presentation"
      },
      {
        "src": "assets/manta-pitch-2.webp",
        "caption": "Pitch presentation"
      }
    ],
    "source": {
      "name": "Project media supplied by David Carvalho"
    },
    "videos": [
      {
        "src": "assets/manta-motion.mp4",
        "caption": "Fin motion · concept animation",
        "poster": "assets/manta-render.webp"
      }
    ]
  },
  {
    "title": "CodeWarrior",
    "category": "Software",
    "date": "2026–Present",
    "status": "In development",
    "lead": "A gamified browser-based AP Computer Science learning platform.",
    "tools": [
      "Web development",
      "Product design",
      "Education"
    ],
    "problem": "Students need accessible, engaging programming practice and teachers need visibility into classroom progress.",
    "approach": "Co-develop seven themed worlds and progressive AP Computer Science challenges, with teacher oversight and student participation features.",
    "outcome": "Currently piloted by a high-school teacher; continuing to iterate based on classroom use.",
    "feature": true,
    "metric": "7 worlds",
    "meta": "Interactive CS learning platform",
    "link": "https://github.com/danielcoutinhohome-source/codewarrior",
    "id": "codewarrior",
    "photos": [
      {
        "src": "assets/codewarrior-world.webp",
        "caption": "Syntax Shore · gameplay overview"
      },
      {
        "src": "assets/codewarrior-landing.webp",
        "caption": "CodeWarrior landing page"
      }
    ],
    "source": {
      "name": "Project media supplied by David Carvalho"
    },
    "videos": [
      {
        "src": "assets/codewarrior-battle.mp4",
        "caption": "Battle mechanics · gameplay excerpt",
        "poster": "assets/codewarrior-world.webp"
      },
      {
        "src": "assets/codewarrior-features.mp4",
        "caption": "Study tools and customization · demo excerpt",
        "poster": "assets/codewarrior-landing.webp"
      }
    ]
  },
  {
    "title": "Garden State Capture the Flag",
    "category": "Software",
    "date": "2025–2026",
    "status": "Competition",
    "lead": "Statewide competitive cybersecurity problem-solving.",
    "tools": [
      "Linux",
      "Cryptography",
      "Networking",
      "Digital forensics"
    ],
    "problem": "Solve varied technical security puzzles under competition time constraints.",
    "approach": "Worked with a team across Linux, cryptography, networking and digital forensics challenges, leading team scoring.",
    "outcome": "1st place among 200+ teams at the 2025 statewide competition.",
    "id": "garden-state-capture-the-flag",
    "photos": []
  },
  {
    "title": "Universal Design Light-Up Toy",
    "category": "Engineering",
    "date": "Fall 2026",
    "status": "Prototype",
    "lead": "A telescoping light-up toy designed for children ages 3–9.",
    "tools": [
      "Fusion 360",
      "3D printing",
      "LED circuit",
      "Testing"
    ],
    "problem": "Meet an envelope of 4 × 4 × 6 inches while integrating two mechanical features and an electrical feature.",
    "approach": "Iterated telescoping rod diameters and lengths after early print and fit failures; developed a handheld prototype with a button-toggled LED and mounted spinner.",
    "outcome": "Final prototype measured approximately 4 inches wide and 5 inches tall when retracted. Tested extension, retraction and assembly fit against the theoretical envelope.",
    "id": "universal-design-light-up-toy",
    "photos": []
  },
  {
    "title": "Smile-Reinforcement AI",
    "category": "Software",
    "date": "2025–2026",
    "status": "Working prototype",
    "lead": "A feedback-driven media recommendation experiment based on detected smiles.",
    "tools": [
      "Python",
      "MediaPipe",
      "Computer vision",
      "Epsilon-greedy"
    ],
    "problem": "Build a responsive system that selects images and sounds based on user smile feedback without getting stuck repeating one reward.",
    "approach": "Tuned facial blendshape thresholds, debugged slow video/media integration, implemented epsilon-greedy exploration and built a media collection utility.",
    "outcome": "A functional program that adapts content selection using smile feedback. Learned the importance of threshold tuning, reward timing, and independently testing components.",
    "id": "smile-reinforcement-ai",
    "photos": [
      {
        "src": "assets/school25-6.webp",
        "caption": "Media recommendation experiment · video content"
      }
    ],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  },
  {
    "title": "Zero-Shot Image Segmentation",
    "category": "Software",
    "date": "2024–2025",
    "status": "Working prototype",
    "lead": "A Raspberry Pi 5 camera pipeline for image segmentation.",
    "tools": [
      "Raspberry Pi 5",
      "CLIPSeg",
      "Python",
      "Computer vision"
    ],
    "problem": "A pretrained model rejected camera inputs because of channel and resolution mismatches.",
    "approach": "Converted images to RGB, reshaped and resized inputs, and corrected a preprocessor configuration from 352 × 352 to the model's 224 × 224 input size.",
    "outcome": "Succeeded in running the segmentation model after resolving input-shape issues. The team pivoted from its original face-filter idea.",
    "id": "zero-shot-image-segmentation",
    "photos": [],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "Autonomous Obstacle-Avoiding Car",
    "category": "Robotics",
    "date": "2025–2026",
    "status": "Working prototype",
    "lead": "An Arduino-based car that detects obstacles and changes direction.",
    "tools": [
      "Arduino Uno",
      "C++",
      "Ultrasonic sensors",
      "Motor control"
    ],
    "problem": "The intended Adafruit M4 board was not recognized and incorrect wiring/pin assignments prevented sensor and motor operation.",
    "approach": "Switched to Arduino Uno and debugged individual wires, digital pin mappings, motor control and sensor readings.",
    "outcome": "Both sensors operated and the car turned automatically when obstacles were detected.",
    "id": "autonomous-obstacle-avoiding-car",
    "photos": [
      {
        "src": "assets/school25-3.webp",
        "caption": "Obstacle-avoiding car prototype"
      }
    ],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  },
  {
    "title": "3D Scanning & Reverse Engineering",
    "category": "Engineering",
    "date": "Oct–Nov 2025",
    "status": "Prototype",
    "lead": "A complete workflow from physical scans to printable meshes.",
    "tools": [
      "Revopoint",
      "Fusion 360",
      "STL",
      "3D printing"
    ],
    "problem": "Handheld scanning produced inconsistent results, and the scanner did not fit its original holder.",
    "approach": "Built a rotating base, designed and iterated a custom printed mount, and practiced scanning, repairing and editing meshes.",
    "outcome": "Prepared multiple models for 3D printing and gained practical experience with scan quality, mesh cleanup and fit-up.",
    "id": "3d-scanning-reverse-engineering",
    "photos": [],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  },
  {
    "title": "Bluetooth-Controlled Roomba",
    "category": "Robotics",
    "date": "November 2024",
    "status": "Working prototype",
    "lead": "A repurposed cleaning robot controlled from a custom Bluetooth app.",
    "tools": [
      "Arduino",
      "C++",
      "Bluetooth",
      "Hardware modification",
      "MIT App Inventor"
    ],
    "problem": "Rapid command transmission overwhelmed the Arduino, while autonomous-navigation sensor integration exceeded the project timeline.",
    "approach": "Changed the embedded code to process one character at a time and pivoted from full autonomy to reliable app-based remote control.",
    "outcome": "The robot responded to forward, reverse and turn commands. Full autonomous delivery remained a future goal.",
    "id": "bluetooth-controlled-roomba",
    "photos": [
      {
        "src": "assets/school24-4.webp",
        "caption": "Roomba controller and wiring"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "Mini FTC Task Robot",
    "category": "Robotics",
    "date": "2024–2025",
    "status": "Working prototype",
    "lead": "A tracked, claw-equipped robot paired with custom 3D-printed task fixtures.",
    "tools": [
      "Makeblock",
      "Bluetooth",
      "Motor control",
      "CAD",
      "3D printing"
    ],
    "problem": "Track alignment caused drive failures, and print defects and filament shortages affected the task fixtures.",
    "approach": "Used Makeblock app motor controls for driving and moving an articulated claw. Adjusted code and wheel spacers, refined print settings, and designed a plug-like joint to recover a short printed pillar.",
    "outcome": "Completed a functional remote-controlled robot and printed task fixtures, practicing rapid mechanical and production troubleshooting.",
    "id": "mini-ftc-task-robot",
    "photos": [
      {
        "src": "assets/school24-6.webp",
        "caption": "Tracked robot and claw"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "PIR-Triggered Light-Switch Automation",
    "category": "Robotics",
    "date": "2025–2026",
    "status": "Working prototype",
    "lead": "A sensor-triggered servo mechanism housed in a custom enclosure.",
    "tools": [
      "ESP32",
      "Arduino",
      "PIR sensor",
      "Servo"
    ],
    "problem": "Wii remote and Bluetooth module pairing attempts were unreliable.",
    "approach": "Pivoted to a passive infrared sensor, refined activation thresholds and servo timing, and iterated the light-switch mechanism.",
    "outcome": "A sensor-controlled servo system in a custom enclosure; the original Wii integration was not completed.",
    "id": "pir-triggered-light-switch-automation",
    "photos": [
      {
        "src": "assets/school25-2.webp",
        "caption": "Arduino, sensor and servo assembly"
      }
    ],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  },
  {
    "title": "Pulse-signal Visualization",
    "category": "Software",
    "date": "2025–2026",
    "status": "Experimental prototype",
    "lead": "An Arduino-to-Python workflow for visualizing pulse-sensor readings.",
    "tools": [
      "Arduino",
      "Python",
      "Matplotlib",
      "Serial data"
    ],
    "problem": "Multiple pulse sensors returned unreliable readings, making the initial rhythm-classification goal difficult.",
    "approach": "Tested alternative sensors and developed a Matplotlib graph for the raw signal readings received from the Arduino.",
    "outcome": "Achieved some successful visualization of sensor values. Accurate BPM and clinical classification were not validated; this was a learning prototype, not a medical device.",
    "id": "pulse-signal-visualization",
    "photos": [
      {
        "src": "assets/school25-5.webp",
        "caption": "Pulse signal visualization"
      }
    ],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  },
  {
    "title": "C / SDL3 Side-Scroller",
    "category": "Software",
    "date": "Feb–Mar 2025",
    "status": "Working prototype",
    "lead": "An original side-scrolling game developed while learning C.",
    "tools": [
      "C",
      "SDL3",
      "Game logic",
      "Memory management"
    ],
    "problem": "SDL2 tutorials differed from SDL3, and dependency, syntax and memory issues complicated development.",
    "approach": "Implemented game logic, randomized enemy movement and collision/life mechanics while troubleshooting imports, directories and memory behavior.",
    "outcome": "Built a basic game with 400 randomly spawned enemies, three lives, a secret screen and a win screen. Audio remained a future improvement.",
    "id": "c-sdl3-side-scroller",
    "photos": [
      {
        "src": "assets/school24-7.webp",
        "caption": "SDL game screenshot"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "DVCG Digital Card Game",
    "category": "Software",
    "date": "Apr–May 2025",
    "status": "Prototype",
    "lead": "A Swift card-battle game with original mechanics and AI-assisted card art.",
    "tools": [
      "Swift",
      "SwiftUI",
      "Xcode",
      "Game design",
      "Animation"
    ],
    "problem": "Multiplayer development and distribution constraints made the initial networked plan impractical.",
    "approach": "Pivoted to player-versus-environment gameplay, created cards and battle mechanics, and tested the interface in a mobile emulator.",
    "outcome": "A playable PvE-oriented prototype with animations and a custom card system. Multiplayer remained a future goal.",
    "id": "dvcg-digital-card-game",
    "photos": [
      {
        "src": "assets/school24-8.webp",
        "caption": "Original digital card artwork"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "Soldering & Circuit Repair — Speaker",
    "category": "Engineering",
    "date": "2025–2026",
    "status": "Workshop",
    "lead": "Hands-on soldering practice and PCB continuity repair.",
    "tools": [
      "Soldering",
      "Circuit boards",
      "Troubleshooting"
    ],
    "problem": "A lifted copper pad interrupted the speaker circuit even though the board still lit up.",
    "approach": "Re-established electrical continuity with a solder bridge to the remaining copper connection.",
    "outcome": "Restored speaker power and learned controlled soldering technique, circuit components and fault isolation.",
    "id": "soldering-circuit-repair-speaker",
    "photos": [
      {
        "src": "assets/school25-1.webp",
        "caption": "Speaker circuit and PCB"
      }
    ],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  },
  {
    "title": "Soldering & Circuit Repair — PCB",
    "category": "Engineering",
    "date": "2024–2025",
    "status": "Workshop",
    "lead": "A separate circuit repair exercise focused on soldering accuracy.",
    "tools": [
      "Soldering",
      "Circuits",
      "PCB repair"
    ],
    "problem": "An unevenly heated soldering iron lifted copper from the board and broke continuity.",
    "approach": "Worked with a partner to establish a solder connection to the remaining copper.",
    "outcome": "Restored the broken circuit and strengthened practical troubleshooting and safe soldering technique.",
    "id": "soldering-circuit-repair-pcb",
    "photos": [
      {
        "src": "assets/school24-1.webp",
        "caption": "PCB repair workshop"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "Arduino Sensors & LED Controls",
    "category": "Engineering",
    "date": "2024–2025",
    "status": "Learning module",
    "lead": "Microcontroller and breadboard experiments with motion and distance sensors.",
    "tools": [
      "Arduino",
      "Breadboard",
      "LEDs",
      "Sensors"
    ],
    "problem": "Develop an understanding of microcontroller I/O, circuitry and sensor-triggered behavior.",
    "approach": "Built LED blinking and distance-triggered circuits, then combined motion and distance sensors.",
    "outcome": "Completed multiple functioning control experiments. A distance-sensor graph remained unfinished due to time constraints.",
    "id": "arduino-sensors-led-controls",
    "photos": [
      {
        "src": "assets/school24-2.webp",
        "caption": "Arduino Uno used in the module"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "Unity Game Development",
    "category": "Software",
    "date": "2024–2025",
    "status": "Learning module",
    "lead": "A 15-day introduction to game development and scripting in Unity.",
    "tools": [
      "Unity",
      "C#",
      "3D objects",
      "Game scripting"
    ],
    "problem": "Learn to work with the Unity editor and create interactive gameplay.",
    "approach": "Practiced working with terrain and 3D game objects, then scripted movement, interactions and behaviors in C#.",
    "outcome": "Gained practical familiarity with Unity's environment and game-programming workflow.",
    "id": "unity-game-development",
    "photos": [
      {
        "src": "assets/school24-5.webp",
        "caption": "Unity development environment logo"
      }
    ],
    "source": {
      "name": "Warren Hills · 2024–25 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202425/david-c?authuser=0"
    }
  },
  {
    "title": "AI-Assisted Game Prototyping",
    "category": "Software",
    "date": "2025–2026",
    "status": "Exploratory module",
    "lead": "A short experiment developing a roguelite and a cooperative volleyball game.",
    "tools": [
      "HTML",
      "JavaScript",
      "AI-assisted development",
      "Game design"
    ],
    "problem": "Translate game concepts into interactive prototypes in a three-day learning module.",
    "approach": "Used generative AI tools to plan gameplay requirements, write and refine code, and assemble browser-based prototypes.",
    "outcome": "Explored a rapid AI-assisted workflow for original game ideas, requirements and implementation.",
    "id": "ai-assisted-game-prototyping",
    "photos": [
      {
        "src": "assets/school25-7.webp",
        "caption": "AI-assisted game prototype"
      }
    ],
    "source": {
      "name": "Warren Hills · 2025–26 project archive",
      "url": "https://sites.google.com/warrenhills.org/advancedtopicsincs/students-projects/202526/david-c?authuser=0"
    }
  }
];
