export const categories = [
  { id: "laptops", name: "Laptops", count: 24, description: "Refurbished and spare-part laptops" },
  { id: "phones", name: "Phones & Tablets", count: 41, description: "Smartphones, tablets and accessories" },
  { id: "components", name: "Components", count: 67, description: "RAM, drives, boards and power supplies" },
  { id: "peripherals", name: "Peripherals", count: 18, description: "Keyboards, mice, monitors and printers" },
  { id: "cables", name: "Cables & Chargers", count: 53, description: "Adapters, cords and charging bricks" },
  { id: "audio", name: "Audio Gear", count: 12, description: "Headphones, speakers and microphones" },
];

export const marketplaceItems = [
  { id: "m1", title: "ThinkPad T480 (i5, 16GB)", category: "Laptops", condition: "Refurbished", price: 180, seller: "GreenLoop Depot" },
  { id: "m2", title: "iPhone 11 — screen cracked", category: "Phones & Tablets", condition: "For parts", price: 45, seller: "CircuitCycle" },
  { id: "m3", title: "8GB DDR4 SODIMM (x4)", category: "Components", condition: "Tested working", price: 30, seller: "ReBoot Hub" },
  { id: "m4", title: "27\" IPS Monitor", category: "Peripherals", condition: "Good", price: 75, seller: "GreenLoop Depot" },
  { id: "m5", title: "USB-C charger lot (10 pcs)", category: "Cables & Chargers", condition: "Mixed", price: 25, seller: "Amp Salvage" },
  { id: "m6", title: "Studio headphones", category: "Audio Gear", condition: "Like new", price: 60, seller: "CircuitCycle" },
];

export const inventoryItems = [
  { id: "i1", name: "Dell Latitude E7470", category: "Laptops", status: "Listed", quantity: 1 },
  { id: "i2", name: "Assorted HDMI cables", category: "Cables & Chargers", status: "In storage", quantity: 14 },
  { id: "i3", name: "Samsung Galaxy Tab S6", category: "Phones & Tablets", status: "Under repair", quantity: 1 },
  { id: "i4", name: "Logitech keyboard & mouse set", category: "Peripherals", status: "Listed", quantity: 3 },
  { id: "i5", name: "256GB SATA SSDs", category: "Components", status: "In storage", quantity: 8 },
];

export const projects = [
  { id: "p1", name: "Community laptop refurb drive", status: "Active", itemsUsed: 12, goal: "Refurbish 20 laptops for local schools" },
  { id: "p2", name: "E-waste collection weekend", status: "Planning", itemsUsed: 0, goal: "Collect 500kg of electronics from the neighborhood" },
  { id: "p3", name: "Makerspace parts donation", status: "Completed", itemsUsed: 34, goal: "Donate usable components to the city makerspace" },
];
