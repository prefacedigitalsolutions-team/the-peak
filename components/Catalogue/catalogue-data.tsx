export type Product = {
  name: string;
  slug: string;
  brand: string;
  category: string;
  img?: string;
  text: string;
  specs: [string, string][];
};

const AVAY = "Avay Biosciences";
const FLIM = "FLIM LABS";

export const products: Product[] = [
  { name: "MPX multiphoton microscope", slug: "mpx-multiphoton-microscope", brand: "Prospective Instruments", category: "Multiphoton microscopy", img: "mpx-system.jpg", text: "Turnkey, compact and fully integrated multiphoton microscope.", specs: [["Modalities", "2P, SHG, THG, FLIM"], ["Configuration", "Upright and inverted"], ["Samples", "Single cells to living animals"]] },
  { name: "FSX femtosecond lasers", slug: "fsx-femtosecond-lasers", brand: "Prospective Instruments", category: "Femtosecond lasers", img: "fsx.jpg", text: "Ultra-low-noise, wavelength-tunable femtosecond lasers.", specs: [["Noise", "Ultra-low"], ["Wavelength", "Tunable"]] },
  { name: "Constant Fraction Discriminator", slug: "constant-fraction-discriminator", brand: FLIM, category: "FLIM components", img: "flimlabs-cfd.png", text: "Turns fast detector pulses into precise digital timing signals.", specs: [["Timing jitter", "< 15 ps"], ["Time walk", "± 100 ps"], ["Input threshold", "≥ 100 mV"]] },
  { name: "Active Splitter", slug: "active-splitter", brand: FLIM, category: "FLIM components", img: "flimlabs-splitter.png", text: "USB-powered splitter giving two copies of one detector signal.", specs: [["Timing jitter", "< 1 ps"], ["Signal loss", "0 dB"], ["Impedance", "50 Ω"]] },
  { name: "DigiBuffer (falling edge)", slug: "digibuffer-falling-edge", brand: FLIM, category: "FLIM components", img: "flimlabs-digibuffer.png", text: "Signal component for fluorescence lifetime imaging setups.", specs: [] },
  { name: "FLIM-Phasors Calibration Kit", slug: "flim-phasors-calibration-kit", brand: FLIM, category: "FLIM components", img: "flimlabs-calibration-kit.jpg", text: "Calibration kit for FLIM phasor measurements.", specs: [] },
  { name: "Flow NanoAnalyzer", slug: "flow-nanoanalyzer", brand: "NanoFCM", category: "Nano flow cytometry", img: "nanoanalyzer-hero.jpg", text: "Multiparameter analysis of nanoparticles in scatter and fluorescence.", specs: [["Size range", "7 to 1000 nm"], ["Detection", "Scatter and fluorescence"], ["Resolution", "Single particle"]] },
  { name: "Single-Molecule NanoAnalyzer", slug: "single-molecule-nanoanalyzer", brand: "NanoFCM", category: "Nano flow cytometry", img: "nanoanalyzer.jpg", text: "Nano flow cytometry platform for single-molecule work.", specs: [] },
  { name: "SENSOCELL optical tweezers", slug: "sensocell-optical-tweezers", brand: "Impetux", category: "Optical tweezers", img: "sensocell.jpg", text: "Calibration-free force measurement inside living cells and tissues.", specs: [["Optical traps", "Up to 256"], ["Sampling rate", "25 kHz"], ["Force sensor", "Calibration-free"]] },
  { name: "Mito Basic", slug: "mito-basic", brand: AVAY, category: "3D bioprinters", img: "mito-basic.png", text: "Entry point to bioprinting for teaching and research labs.", specs: [["Layer resolution", "100 µm"], ["Mechanism", "Pneumatic extrusion"], ["Pressure", "0.1 to 4 bar"]] },
  { name: "Mito Plus", slug: "mito-plus", brand: AVAY, category: "3D bioprinters", img: "mito-plus.webp", text: "Finer layers and a wider pressure range for demanding bioinks.", specs: [["Layer resolution", "50 µm"], ["Mechanism", "Pneumatic extrusion"], ["Pressure", "0.1 to 8 bar"]] },
  { name: "Mito Pro", slug: "mito-pro", brand: AVAY, category: "3D bioprinters", img: "mito-pro.jpg", text: "New launch in the Mito bioprinter range.", specs: [] },
  { name: "LiquidXpert Lite", slug: "liquidxpert-lite", brand: AVAY, category: "Lab automation", img: "liquidxpert.webp", text: "Compact single-channel automated liquid handling.", specs: [["Channels", "Single"], ["Channel volumes", "3 options"], ["Format", "Compact benchtop"]] },
  { name: "LiquidCraft", slug: "liquidcraft", brand: AVAY, category: "Specialty 3D printers", img: "liquidcraft.jpg", text: "Conductive ink printer for testing PCB designs early.", specs: [["Printheads", "Dual"], ["Layers", "Conductive and insulating"]] },
  { name: "Char-Z PEEK printer", slug: "char-z-peek-printer", brand: AVAY, category: "Specialty 3D printers", img: "char-z.webp", text: "High-temperature PEEK printing for orthopaedic implants.", specs: [["Material", "PEEK"], ["Chamber", "Enclosed, heated"], ["Process", "FDM"]] },
  { name: "Gelatin methacryloyl (GelMA)", slug: "gelma", brand: AVAY, category: "Biomaterials", img: "biomaterials.png", text: "Print scaffolds capable of supporting liver and bone cells.", specs: [["Source", "Porcine or bovine"], ["Supports", "Liver and bone cells"]] },
  { name: "Sodium alginate", slug: "sodium-alginate", brand: AVAY, category: "Biomaterials", img: "biomaterials.png", text: "Biomaterial for bioprinting work.", specs: [] },
  { name: "Gelatin Type A", slug: "gelatin-type-a", brand: AVAY, category: "Biomaterials", img: "biomaterials.png", text: "Biomaterial for bioprinting work.", specs: [] },
  { name: "Pluronic F127", slug: "pluronic-f127", brand: AVAY, category: "Biomaterials", img: "biomaterials.png", text: "Biomaterial for bioprinting work.", specs: [] },
  { name: "Process chillers", slug: "process-chillers", brand: "Industrial", category: "Industrial cooling", text: "Reliable temperature control for processes and lab equipment.", specs: [["Use", "Process and lab cooling"]] },
  { name: "Cooling towers", slug: "cooling-towers", brand: "Industrial", category: "Industrial cooling", text: "Cooling solutions for industrial sites.", specs: [] },
  { name: "UPS systems", slug: "ups-systems", brand: "Industrial", category: "Power solutions", text: "Power backup solutions for labs and industry.", specs: [] },
  { name: "Rapiscan X-ray systems", slug: "rapiscan-x-ray-systems", brand: "Rapiscan", category: "Security screening", text: "X-ray screening systems.", specs: [] },
];