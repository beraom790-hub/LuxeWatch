export interface Watch {
  id: string;
  _id?: string;
  name: string;
  brand: string;
  price: number;
  discount?: number;
  category: string;
  image: string;
  description: string;
  specs: {
    caseSize: string;
    movement: string;
    waterResistance: string;
    material: string;
  };
  rating: number;
  reviews: number;
  stock: number;
}

const baseWatches: Watch[] = [
  {
    id: "w1",
    name: "Submariner Date",
    brand: "Rolex",
    price: 10250,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800",
    description: "The Oyster Perpetual Submariner Date in Oystersteel with a Cerachrom bezel insert in black ceramic and a black dial with large luminescent hour markers.",
    specs: {
      caseSize: "41mm",
      movement: "Perpetual, mechanical, self-winding",
      waterResistance: "300m",
      material: "Oystersteel"
    },
    rating: 4.9,
    reviews: 128,
    stock: 5
  },
  {
    id: "w2",
    name: "Speedmaster Professional",
    brand: "Omega",
    price: 6400,
    category: "Sport",
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800",
    description: "The OMEGA Speedmaster is one of OMEGA's most iconic timepieces. Having been a part of all six lunar missions, the legendary Speedmaster is an impressive representation of the brand's adventurous pioneering spirit.",
    specs: {
      caseSize: "42mm",
      movement: "Manual-winding chronograph",
      waterResistance: "50m",
      material: "Steel"
    },
    rating: 4.8,
    reviews: 256,
    stock: 12
  },
  {
    id: "w3",
    name: "Royal Oak Selfwinding",
    brand: "Audemars Piguet",
    price: 25000,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1548171915-e7afaca00c8c?auto=format&fit=crop&q=80&w=800",
    description: "Stainless steel case, glareproofed sapphire crystal and caseback, screw-locked crown. Blue dial with 'Grande Tapisserie' pattern.",
    specs: {
      caseSize: "41mm",
      movement: "Selfwinding",
      waterResistance: "50m",
      material: "Stainless Steel"
    },
    rating: 5.0,
    reviews: 45,
    stock: 2
  },
  {
    id: "w4",
    name: "Nautilus",
    brand: "Patek Philippe",
    price: 35000,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1587836374828-cb4387df3eb7?auto=format&fit=crop&q=80&w=800",
    description: "With the rounded octagonal shape of its bezel, the ingenious porthole construction of its case, and its horizontally embossed dial, the Nautilus has epitomized the elegant sports watch since 1976.",
    specs: {
      caseSize: "40mm",
      movement: "Mechanical self-winding",
      waterResistance: "120m",
      material: "Steel"
    },
    rating: 4.9,
    reviews: 89,
    stock: 0
  },
  {
    id: "w5",
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    price: 799,
    category: "Smartwatch",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=800",
    description: "The most rugged and capable Apple Watch pushes the limits again. Featuring the all-new S9 SiP. A magical new way to use your watch without touching the screen.",
    specs: {
      caseSize: "49mm",
      movement: "Smart",
      waterResistance: "100m",
      material: "Titanium"
    },
    rating: 4.7,
    reviews: 1024,
    stock: 50
  },
  {
    id: "w6",
    name: "Carrera Chronograph",
    brand: "TAG Heuer",
    price: 5200,
    category: "Sport",
    image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&q=80&w=800",
    description: "A signature design, the TAG Heuer Carrera is a classic yet contemporary sports watch inspired by motor racing.",
    specs: {
      caseSize: "44mm",
      movement: "Automatic Chronograph",
      waterResistance: "100m",
      material: "Steel & Ceramic"
    },
    rating: 4.6,
    reviews: 112,
    stock: 8
  },
  {
    id: "w7",
    name: "Tank Must",
    brand: "Cartier",
    price: 3100,
    category: "Classic",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800",
    description: "Tank Must watch, large model, quartz movement. Steel case, beaded crown set with a synthetic cabochon-shaped spinel, silvered opaline dial.",
    specs: {
      caseSize: "33.7mm x 25.5mm",
      movement: "Quartz",
      waterResistance: "30m",
      material: "Steel"
    },
    rating: 4.8,
    reviews: 210,
    stock: 15
  },
  {
    id: "w8",
    name: "Seamaster Diver 300M",
    brand: "Omega",
    price: 5900,
    category: "Sport",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800",
    description: "Since 1993, the Seamaster Professional Diver 300M has enjoyed a legendary following. Today's modern collection has embraced that famous ocean heritage.",
    specs: {
      caseSize: "42mm",
      movement: "Automatic",
      waterResistance: "300m",
      material: "Steel"
    },
    rating: 4.9,
    reviews: 340,
    stock: 20
  },
  {
    id: "w9",
    name: "Master Control Date",
    brand: "Jaeger-LeCoultre",
    price: 8500,
    category: "Professional",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
    description: "The Master Control Date offers a refined aesthetic with its silvered sunray-brushed dial and dauphine hands, perfect for the professional environment.",
    specs: {
      caseSize: "40mm",
      movement: "Automatic",
      waterResistance: "50m",
      material: "Steel"
    },
    rating: 4.8,
    reviews: 150,
    stock: 10
  }
];

const categories = ['Luxury', 'Sport', 'Smartwatch', 'Classic', 'Professional'];
const brands = ["Rolex", "Omega", "TAG Heuer", "Cartier", "Seiko", "Casio", "Apple", "Garmin", "Tissot", "Patek Philippe"];
const images = [
  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1548171915-e7afaca00c8c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1587836374828-cb4387df3eb7?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800"
];

let idCounter = 11;
const generatedWatches: Watch[] = [];

categories.forEach(category => {
  const existingCount = baseWatches.filter(w => w.category === category).length;
  const needed = 10 - existingCount;
  
  for (let i = 0; i < needed; i++) {
    generatedWatches.push({
      id: `w${idCounter++}`,
      name: `${category} Model ${i + 1}`,
      brand: brands[Math.floor(Math.random() * brands.length)],
      price: Math.floor(Math.random() * 5000) + 200,
      category: category,
      image: images[Math.floor(Math.random() * images.length)],
      description: `A beautiful ${category.toLowerCase()} timepiece designed for excellence and precision.`,
      specs: {
        caseSize: "40mm",
        movement: "Automatic",
        waterResistance: "50m",
        material: "Stainless Steel"
      },
      rating: Number((Math.random() * 1 + 4).toFixed(1)),
      reviews: Math.floor(Math.random() * 500) + 10,
      stock: Math.floor(Math.random() * 50) + 5
    });
  }
});

export const dummyWatches: Watch[] = [...baseWatches, ...generatedWatches];

export const dummyOrders = [
  { id: "ORD-001", customer: "John Doe", date: "2026-03-01", total: 102500, status: "Delivered" },
  { id: "ORD-002", customer: "Jane Smith", date: "2026-03-02", total: 64000, status: "Processing" },
  { id: "ORD-003", customer: "Robert Johnson", date: "2026-03-03", total: 7990, status: "Shipped" },
  { id: "ORD-004", customer: "Emily Davis", date: "2026-03-04", total: 250000, status: "Pending" },
  { id: "ORD-005", customer: "Michael Wilson", date: "2026-03-05", total: 52000, status: "Delivered" },
  { id: "ORD-006", customer: "Sarah Brown", date: "2026-03-06", total: 125000, status: "Delivered" },
  { id: "ORD-007", customer: "David Miller", date: "2026-03-07", total: 89000, status: "Processing" },
  { id: "ORD-008", customer: "Lisa Taylor", date: "2026-03-08", total: 45000, status: "Shipped" },
  { id: "ORD-009", customer: "James Anderson", date: "2026-03-09", total: 320000, status: "Delivered" },
  { id: "ORD-010", customer: "William Thomas", date: "2026-03-10", total: 15000, status: "Pending" },
  { id: "ORD-011", customer: "Ashley Jackson", date: "2026-03-11", total: 75000, status: "Delivered" },
  { id: "ORD-012", customer: "Brian White", date: "2026-03-12", total: 210000, status: "Processing" },
  { id: "ORD-013", customer: "Megan Harris", date: "2026-03-13", total: 54000, status: "Shipped" },
  { id: "ORD-014", customer: "Kevin Martin", date: "2026-03-14", total: 98000, status: "Delivered" },
  { id: "ORD-015", customer: "Amanda Thompson", date: "2026-03-15", total: 110000, status: "Pending" },
  { id: "ORD-016", customer: "Justin Garcia", date: "2026-03-16", total: 45000, status: "Delivered" },
  { id: "ORD-017", customer: "Rachel Martinez", date: "2026-03-17", total: 210000, status: "Processing" },
  { id: "ORD-018", customer: "Brandon Robinson", date: "2026-03-18", total: 155000, status: "Shipped" },
  { id: "ORD-019", customer: "Stephanie Clark", date: "2026-03-19", total: 89000, status: "Delivered" },
  { id: "ORD-020", customer: "Tyler Rodriguez", date: "2026-03-20", total: 320000, status: "Pending" },
  { id: "ORD-021", customer: "Jessica Lewis", date: "2026-03-21", total: 75000, status: "Delivered" },
  { id: "ORD-022", customer: "Christopher Lee", date: "2026-03-22", total: 125000, status: "Processing" },
  { id: "ORD-023", customer: "Melissa Walker", date: "2026-03-23", total: 42000, status: "Shipped" },
  { id: "ORD-024", customer: "Daniel Hall", date: "2026-03-24", total: 198000, status: "Delivered" },
  { id: "ORD-025", customer: "Samantha Allen", date: "2026-03-25", total: 67000, status: "Pending" },
  { id: "ORD-026", customer: "Matthew Young", date: "2026-03-26", total: 280000, status: "Delivered" },
  { id: "ORD-027", customer: "Lauren Hernandez", date: "2026-03-27", total: 95000, status: "Processing" },
  { id: "ORD-028", customer: "Andrew King", date: "2026-03-28", total: 145000, status: "Shipped" },
  { id: "ORD-029", customer: "Brittany Wright", date: "2026-03-29", total: 56000, status: "Delivered" },
  { id: "ORD-030", customer: "Joshua Lopez", date: "2026-03-30", total: 310000, status: "Pending" },
];

export const dummyUsers = [
  { id: "U001", name: "John Doe", email: "john@example.com", registered: "2025-01-15", orders: 2, role: "user" },
  { id: "U002", name: "Jane Smith", email: "jane@example.com", registered: "2025-02-20", orders: 1, role: "user" },
  { id: "U003", name: "Robert Johnson", email: "robert@example.com", registered: "2025-05-10", orders: 5, role: "user" },
  { id: "U004", name: "Emily Davis", email: "emily@example.com", registered: "2025-08-05", orders: 0, role: "user" },
  { id: "U005", name: "Michael Wilson", email: "michael@example.com", registered: "2025-11-22", orders: 3, role: "user" },
  { id: "U006", name: "Sarah Brown", email: "sarah.b@example.com", registered: "2025-12-01", orders: 4, role: "user" },
  { id: "U007", name: "David Miller", email: "david.m@example.com", registered: "2026-01-10", orders: 2, role: "user" },
  { id: "U008", name: "Lisa Taylor", email: "lisa.t@example.com", registered: "2026-01-15", orders: 1, role: "user" },
  { id: "U009", name: "James Anderson", email: "james.a@example.com", registered: "2026-01-20", orders: 6, role: "user" },
  { id: "U010", name: "William Thomas", email: "william.t@example.com", registered: "2026-02-05", orders: 1, role: "user" },
  { id: "U011", name: "Ashley Jackson", email: "ashley.j@example.com", registered: "2026-02-10", orders: 3, role: "user" },
  { id: "U012", name: "Brian White", email: "brian.w@example.com", registered: "2026-02-15", orders: 2, role: "user" },
  { id: "U013", name: "Megan Harris", email: "megan.h@example.com", registered: "2026-02-20", orders: 1, role: "user" },
  { id: "U014", name: "Kevin Martin", email: "kevin.m@example.com", registered: "2026-02-25", orders: 4, role: "user" },
  { id: "U015", name: "Amanda Thompson", email: "amanda.t@example.com", registered: "2026-03-01", orders: 2, role: "user" },
  { id: "U016", name: "Justin Garcia", email: "justin.g@example.com", registered: "2026-03-05", orders: 0, role: "user" },
  { id: "U017", name: "Rachel Martinez", email: "rachel.m@example.com", registered: "2026-03-10", orders: 1, role: "user" },
  { id: "U018", name: "Brandon Robinson", email: "brandon.r@example.com", registered: "2026-03-15", orders: 3, role: "user" },
  { id: "U019", name: "Stephanie Clark", email: "stephanie.c@example.com", registered: "2026-03-20", orders: 2, role: "user" },
  { id: "U020", name: "Tyler Rodriguez", email: "tyler.r@example.com", registered: "2026-03-25", orders: 5, role: "user" },
  { id: "U021", name: "Jessica Lewis", email: "jessica.l@example.com", registered: "2026-03-28", orders: 1, role: "user" },
  { id: "U022", name: "Christopher Lee", email: "chris.l@example.com", registered: "2026-03-30", orders: 0, role: "user" },
  { id: "U023", name: "Melissa Walker", email: "melissa.w@example.com", registered: "2026-04-01", orders: 2, role: "user" },
  { id: "U024", name: "Daniel Hall", email: "daniel.h@example.com", registered: "2026-04-02", orders: 1, role: "user" },
  { id: "U025", name: "Samantha Allen", email: "samantha.a@example.com", registered: "2026-04-02", orders: 3, role: "user" },
  { id: "U026", name: "Matthew Young", email: "matthew.y@example.com", registered: "2026-04-03", orders: 0, role: "user" },
  { id: "U027", name: "Lauren Hernandez", email: "lauren.h@example.com", registered: "2026-04-03", orders: 4, role: "user" },
  { id: "U028", name: "Andrew King", email: "andrew.k@example.com", registered: "2026-04-04", orders: 2, role: "user" },
  { id: "U029", name: "Brittany Wright", email: "brittany.w@example.com", registered: "2026-04-05", orders: 1, role: "user" },
  { id: "U030", name: "Joshua Lopez", email: "joshua.l@example.com", registered: "2026-04-06", orders: 5, role: "user" },
  { id: "U031", name: "Nicole Hill", email: "nicole.h@example.com", registered: "2026-04-07", orders: 0, role: "user" },
  { id: "U032", name: "Ryan Scott", email: "ryan.s@example.com", registered: "2026-04-08", orders: 2, role: "user" },
  { id: "U033", name: "Christina Green", email: "christina.g@example.com", registered: "2026-04-09", orders: 3, role: "user" },
  { id: "U034", name: "Nicholas Adams", email: "nicholas.a@example.com", registered: "2026-04-10", orders: 1, role: "user" },
  { id: "U035", name: "Victoria Baker", email: "victoria.b@example.com", registered: "2026-04-11", orders: 4, role: "user" },
  { id: "U036", name: "Anthony Gonzalez", email: "anthony.g@example.com", registered: "2026-04-12", orders: 2, role: "user" },
  { id: "U037", name: "Elizabeth Nelson", email: "elizabeth.n@example.com", registered: "2026-04-13", orders: 0, role: "user" },
  { id: "U038", name: "Jonathan Carter", email: "jonathan.c@example.com", registered: "2026-04-14", orders: 3, role: "user" },
  { id: "U039", name: "Rebecca Mitchell", email: "rebecca.m@example.com", registered: "2026-04-15", orders: 1, role: "user" },
  { id: "U040", name: "Christian Perez", email: "christian.p@example.com", registered: "2026-04-16", orders: 5, role: "user" },
  { id: "U041", name: "Katherine Roberts", email: "katherine.r@example.com", registered: "2026-04-17", orders: 2, role: "user" },
  { id: "U042", name: "Samuel Turner", email: "samuel.t@example.com", registered: "2026-04-18", orders: 0, role: "user" },
  { id: "U043", name: "Olivia Phillips", email: "olivia.p@example.com", registered: "2026-04-19", orders: 4, role: "user" },
  { id: "U044", name: "Benjamin Campbell", email: "benjamin.c@example.com", registered: "2026-04-20", orders: 1, role: "user" },
  { id: "U045", name: "Grace Parker", email: "grace.p@example.com", registered: "2026-04-21", orders: 3, role: "user" },
];
