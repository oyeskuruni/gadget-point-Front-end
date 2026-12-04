// src/pages/productsPage/ProductFilter/categoryFilters.js
// Prottek category er alada filter. `name` ta ProductForm er spec name er sathe mile thakte hobe.
import {
    Grid2X2,
    Smartphone,
    Tablet,
    Laptop,
    Headphones,
    Watch,
} from "lucide-react";
const YES_NO = ["Yes", "No"];
const RAM = ["2GB", "3GB", "4GB", "6GB", "8GB", "12GB", "16GB", "24GB", "32GB", "64GB"];
const STORAGE = ["32GB", "64GB", "128GB", "256GB", "512GB", "1TB", "2TB"];
const PANEL = ["AMOLED", "Super AMOLED", "LTPO OLED", "OLED", "IPS LCD", "TFT LCD", "Mini-LED", "Liquid Retina"];
const REFRESH = ["60Hz", "90Hz", "120Hz", "144Hz", "165Hz", "240Hz"];
const IP = ["IPX4", "IPX5", "IP54", "IP67", "IP68", "IP69", "5ATM", "10ATM"];

export const CATEGORY_TABS = [
  { id: "all", label: "All" },
  { id: "phone", label: "Phone" },
  { id: "tablet", label: "Tablet" },
  { id: "laptop", label: "Laptop" },
  { id: "headphones", label: "Headphones" },
  { id: "smartwatch", label: "Smartwatch" },
];

export const CATEGORY_ICONS = {
    all: Grid2X2,
    phone: Smartphone,
    tablet: Tablet,
    laptop: Laptop,
    headphones: Headphones,
    smartwatch: Watch,
};


export const CATEGORY_FILTERS = {
  all: [],

  phone: [
    { name: "ram", label: "RAM", options: RAM.slice(2, 9) },
    { name: "storage", label: "Storage", options: STORAGE.slice(1, 6) },
    { name: "network", label: "Network", options: ["4G", "5G"] },
    { name: "os", label: "Operating system", options: ["Android", "iOS", "HarmonyOS"] },
    { name: "displayType", label: "Display type", options: PANEL },
    { name: "refreshRate", label: "Refresh rate", options: REFRESH },
    { name: "nfc", label: "NFC", options: YES_NO },
    { name: "wirelessCharging", label: "Wireless charging", options: YES_NO },
  ],

  tablet: [
    { name: "ram", label: "RAM", options: RAM.slice(1, 6) },
    { name: "storage", label: "Storage", options: STORAGE.slice(1, 6) },
    { name: "os", label: "Operating system", options: ["iPadOS", "Android", "Windows", "HarmonyOS"] },
    { name: "connectivity", label: "Connectivity", options: ["Wi-Fi only", "Wi-Fi + Cellular"] },
    { name: "displayType", label: "Display type", options: PANEL },
    { name: "stylus", label: "Stylus", options: ["Supported (sold separately)", "Included"] },
    { name: "keyboardSupport", label: "Keyboard support", options: YES_NO },
  ],

  laptop: [
    { name: "laptopType", label: "Type", options: ["Ultrabook", "Gaming", "Business", "Student / Everyday", "2-in-1 Convertible", "Workstation", "Chromebook"] },
    { name: "processorBrand", label: "Processor", options: ["Intel", "AMD", "Apple", "Qualcomm"] },
    { name: "ram", label: "RAM", options: ["4GB", "8GB", "16GB", "32GB", "64GB"] },
    { name: "storage", label: "Storage", options: ["128GB", "256GB", "512GB", "1TB", "2TB"] },
    { name: "gpuType", label: "Graphics", options: ["Integrated", "Dedicated"] },
    { name: "os", label: "Operating system", options: ["Windows 11 Home", "Windows 11 Pro", "macOS", "Linux", "No OS / DOS"] },
    { name: "refreshRate", label: "Refresh rate", options: ["60Hz", "120Hz", "144Hz", "165Hz", "240Hz"] },
    { name: "touchscreen", label: "Touchscreen", options: YES_NO },
  ],

  headphones: [
    { name: "type", label: "Type", options: ["Over-ear", "On-ear", "In-ear (wired)", "Earbuds (TWS)", "Neckband", "Gaming headset"] },
    { name: "connectivity", label: "Connectivity", options: ["Wireless", "Wired", "Wireless + Wired"] },
    { name: "anc", label: "Noise cancellation", options: ["ANC", "Hybrid ANC", "Adaptive ANC"] },
    { name: "usage", label: "Best for", options: ["Music", "Calls", "Gaming", "Sports / Gym", "Travel"] },
    { name: "microphone", label: "Microphone", options: ["Built-in", "ENC (Environmental noise cancelling)", "Detachable boom mic"] },
    { name: "waterResistance", label: "Water resistance", options: IP },
  ],

  smartwatch: [
    { name: "os", label: "Operating system", options: ["watchOS", "Wear OS", "HarmonyOS", "Proprietary / RTOS"] },
    { name: "compatibility", label: "Compatible with", options: ["Android", "iOS", "Android + iOS"] },
    { name: "watchType", label: "Type", options: ["Smartwatch", "Fitness band", "Sports / outdoor watch", "Kids watch"] },
    { name: "displayType", label: "Display type", options: ["AMOLED", "LTPO OLED", "TFT LCD", "LCD"] },
    { name: "gps", label: "GPS", options: ["Built-in GPS", "Dual-band GPS", "Connected GPS (phone)"] },
    { name: "calling", label: "Bluetooth calling", options: YES_NO },
    { name: "healthSensors", label: "Health sensors", options: ["Heart rate", "SpO2 (blood oxygen)", "ECG", "Blood pressure", "Sleep tracking"] },
    { name: "waterResistance", label: "Water resistance", options: IP },
  ],
};