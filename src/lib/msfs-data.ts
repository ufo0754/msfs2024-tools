export interface AircraftPreset {
  id: string;
  name: string;
  company: string;
  price: number;
  grossPerHour: number;
  maintPerHour: number;
  fuelPerHour: number;
  note: string;
}

export const AIRCRAFT_PRESETS: AircraftPreset[] = [
  {
    id: "c172-starter",
    name: "Cessna 172 Skyhawk (First-Purchase Discount)",
    company: "Flightseeing / Light Cargo",
    price: 25950,
    grossPerHour: 28000,
    maintPerHour: 4000,
    fuelPerHour: 1200,
    note: "Approximate heavily discounted starter aircraft. Do not sell it.",
  },
  {
    id: "c172-new",
    name: "Cessna 172 Skyhawk (Brand New)",
    company: "Flightseeing / VIP / Light Cargo",
    price: 499800,
    grossPerHour: 35000,
    maintPerHour: 5500,
    fuelPerHour: 1500,
    note: "Low-risk passive income earner with affordable maintenance.",
  },
  {
    id: "vision-jet",
    name: "Cirrus Vision Jet G2 (SF50)",
    company: "VIP / Charter Transport",
    price: 710000,
    grossPerHour: 95000,
    maintPerHour: 22000,
    fuelPerHour: 6500,
    note: "Faster single-pilot jet; watch higher maintenance & jet fuel costs.",
  },
  {
    id: "pc12-ngx",
    name: "Pilatus PC-12 NGX",
    company: "Medium Cargo / VIP / Charter",
    price: 4794000,
    grossPerHour: 380000,
    maintPerHour: 65000,
    fuelPerHour: 18000,
    note: "Widely favored mid-to-late-game workhorse for strong hourly ROI.",
  },
];

export const VRAM_REFERENCE_ROWS = [
  { vram: "8 GB", flat1080: "Medium / High (TLOD 75–100)", flat1440: "Medium (TLOD 50–75)", vr: "Low–Medium (DLSS Balanced)" },
  { vram: "12 GB", flat1080: "High / Ultra (TLOD 125–150)", flat1440: "High (TLOD 100–125)", vr: "Medium (DLSS Quality)" },
  { vram: "16 GB", flat1080: "Ultra (TLOD 150–200)", flat1440: "High–Ultra (TLOD 125–175)", vr: "Medium–High (DLSS Quality)" },
  { vram: "24 GB+", flat1080: "Ultra (TLOD 200+)", flat1440: "Ultra (TLOD 200+)", vr: "High–Ultra (Native / Quality)" },
] as const;
