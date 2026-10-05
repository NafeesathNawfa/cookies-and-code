export type Component = {
  id: string;
  name: string;
  category: string;
  condition: "Like new" | "Good" | "Used";
  qty: number;
  weightG: number;
};

export type Project = {
  id: string;
  name: string;
  summary: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  hours: number;
  required: string[];
  steps: string[];
  kgDiverted: number;
  co2Kg: number;
};

export type Listing = {
  id: string;
  part: string;
  seller: string;
  condition: string;
  price: number;
  location: string;
};

export const demoUser = {
  name: "Janani",
  campus: "Anna University, Chennai",
  year: "3rd year, ECE",
};

export const categories = [
  { id: "micro", name: "Microcontrollers", description: "Arduino, ESP32, Raspberry Pi boards" },
  { id: "sensors", name: "Sensors", description: "Ultrasonic, IR, temperature, motion" },
  { id: "actuators", name: "Motors & Actuators", description: "Servos, DC motors, drivers" },
  { id: "output", name: "Lights & Sound", description: "LEDs, buzzers, displays" },
  { id: "power", name: "Power", description: "Batteries, regulators, chargers" },
  { id: "wiring", name: "Wiring & Boards", description: "Jumpers, breadboards, connectors" },
];

export const componentCategories = categories.map((c) => c.name);

export const starterInventory: Component[] = [
  {
    id: "c1",
    name: "Arduino UNO",
    category: "Microcontrollers",
    condition: "Good",
    qty: 1,
    weightG: 25,
  },
  {
    id: "c2",
    name: "Ultrasonic Sensor",
    category: "Sensors",
    condition: "Like new",
    qty: 1,
    weightG: 9,
  },
  {
    id: "c3",
    name: "Servo Motor",
    category: "Motors & Actuators",
    condition: "Good",
    qty: 1,
    weightG: 12,
  },
  { id: "c4", name: "LED", category: "Lights & Sound", condition: "Like new", qty: 6, weightG: 1 },
  { id: "c5", name: "Buzzer", category: "Lights & Sound", condition: "Used", qty: 1, weightG: 3 },
];

export const projects: Project[] = [
  {
    id: "smart-dustbin",
    name: "Smart Touchless Dustbin",
    summary: "Lid opens automatically when a hand comes near — great for hostel common rooms.",
    difficulty: "Beginner",
    hours: 3,
    required: ["Arduino UNO", "Ultrasonic Sensor", "Servo Motor"],
    steps: [
      "Wire the ultrasonic sensor",
      "Mount the servo on the lid",
      "Upload the distance sketch",
      "Test and calibrate range",
    ],
    kgDiverted: 0.4,
    co2Kg: 2.1,
  },
  {
    id: "parking-assist",
    name: "Parking Distance Alarm",
    summary: "Beeps faster and lights up as an object gets closer. Useful for the cycle shed.",
    difficulty: "Beginner",
    hours: 2,
    required: ["Arduino UNO", "Ultrasonic Sensor", "LED", "Buzzer"],
    steps: [
      "Connect the sensor and buzzer",
      "Add three LEDs as distance bands",
      "Upload the alarm sketch",
      "Fit into an enclosure",
    ],
    kgDiverted: 0.3,
    co2Kg: 1.6,
  },
  {
    id: "obstacle-robot",
    name: "Obstacle Avoiding Robot",
    summary: "A small rover that scans with a servo-mounted sensor and steers around walls.",
    difficulty: "Intermediate",
    hours: 6,
    required: ["Arduino UNO", "Ultrasonic Sensor", "Servo Motor", "L298N Motor Driver", "DC Motor"],
    steps: [
      "Assemble the chassis",
      "Wire motors through the driver",
      "Mount the scanning servo",
      "Upload navigation code",
      "Tune turning logic",
    ],
    kgDiverted: 0.9,
    co2Kg: 4.8,
  },
  {
    id: "plant-monitor",
    name: "Hostel Plant Monitor",
    summary: "Alerts you with a buzzer when your desk plant needs watering.",
    difficulty: "Beginner",
    hours: 2,
    required: ["Arduino UNO", "Soil Moisture Sensor", "Buzzer", "LED"],
    steps: [
      "Insert moisture probe",
      "Wire buzzer and LED",
      "Set dryness threshold",
      "Place near the plant",
    ],
    kgDiverted: 0.2,
    co2Kg: 1.1,
  },
  {
    id: "weather-station",
    name: "Mini Weather Station",
    summary: "Shows temperature and humidity on a small display for your lab bench.",
    difficulty: "Intermediate",
    hours: 4,
    required: ["Arduino UNO", "DHT11 Sensor", "16x2 LCD Display"],
    steps: ["Wire the DHT11", "Connect the LCD", "Upload the display sketch", "Log readings"],
    kgDiverted: 0.5,
    co2Kg: 2.6,
  },
];

export const listings: Listing[] = [
  {
    id: "l1",
    part: "L298N Motor Driver",
    seller: "Arjun K.",
    condition: "Tested working",
    price: 120,
    location: "EEE Block",
  },
  {
    id: "l2",
    part: "DC Motor",
    seller: "Priya S.",
    condition: "Good (pair)",
    price: 80,
    location: "Hostel B",
  },
  {
    id: "l3",
    part: "Soil Moisture Sensor",
    seller: "Rahul M.",
    condition: "Like new",
    price: 0,
    location: "Library steps",
  },
  {
    id: "l4",
    part: "DHT11 Sensor",
    seller: "Sneha R.",
    condition: "Good",
    price: 60,
    location: "Robotics Club",
  },
  {
    id: "l5",
    part: "16x2 LCD Display",
    seller: "Vikram T.",
    condition: "Minor scratches",
    price: 150,
    location: "ECE Lab 2",
  },
  {
    id: "l6",
    part: "Breadboard",
    seller: "Meera J.",
    condition: "Used",
    price: 0,
    location: "Canteen",
  },
  {
    id: "l7",
    part: "ESP32 Board",
    seller: "Karthik N.",
    condition: "Like new",
    price: 300,
    location: "Hostel A",
  },
  {
    id: "l8",
    part: "DC Motor",
    seller: "Divya P.",
    condition: "Used",
    price: 40,
    location: "Mech Workshop",
  },
];

export const ideaPool: Omit<Project, "id">[] = [
  {
    name: "Desk Intruder Alarm",
    summary: "Buzzer sounds and LED flashes if someone reaches for your desk drawer.",
    difficulty: "Beginner",
    hours: 2,
    required: ["Arduino UNO", "Ultrasonic Sensor", "Buzzer", "LED"],
    steps: [
      "Aim sensor at the drawer",
      "Wire buzzer and LED",
      "Set trigger distance",
      "Add an arm/disarm delay",
    ],
    kgDiverted: 0.3,
    co2Kg: 1.5,
  },
  {
    name: "Servo Sweep Night Light",
    summary: "A soft LED lamp that slowly sweeps light across the room.",
    difficulty: "Beginner",
    hours: 1,
    required: ["Arduino UNO", "Servo Motor", "LED"],
    steps: ["Mount LEDs on the servo horn", "Write a slow sweep", "Add a fade effect"],
    kgDiverted: 0.2,
    co2Kg: 0.9,
  },
  {
    name: "Reaction Time Game",
    summary: "LED lights at random; wave your hand at the sensor as fast as you can.",
    difficulty: "Beginner",
    hours: 2,
    required: ["Arduino UNO", "Ultrasonic Sensor", "LED", "Buzzer"],
    steps: [
      "Random LED timer",
      "Detect hand wave",
      "Score with buzzer tones",
      "Show best time over serial",
    ],
    kgDiverted: 0.3,
    co2Kg: 1.4,
  },
];

export const journey = [
  "E-Waste",
  "Project Match",
  "Missing Part",
  "Marketplace",
  "Completion",
  "Impact",
];
