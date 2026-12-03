// src/config/productConfig.js
// ProductForm ar ProductDetailsPage duitai ei config use kore (ekta jaygay bodlalei duita jaygay update)

/* ---------------------------------------------------------
   Reusable option lists
--------------------------------------------------------- */
const YES_NO = ["Yes", "No"];
const RAM = ["2GB", "3GB", "4GB", "6GB", "8GB", "12GB", "16GB", "24GB", "32GB", "64GB"];
const STORAGE = ["32GB", "64GB", "128GB", "256GB", "512GB", "1TB", "2TB"];
const WIFI = ["Wi-Fi 4", "Wi-Fi 5", "Wi-Fi 6", "Wi-Fi 6E", "Wi-Fi 7"];
const BLUETOOTH = ["4.2", "5.0", "5.1", "5.2", "5.3", "5.4"];
const REFRESH = ["60Hz", "90Hz", "120Hz", "144Hz", "165Hz", "240Hz"];
const IP = ["None", "IPX4", "IPX5", "IP54", "IP67", "IP68", "IP69", "5ATM", "10ATM"];
const PANEL = ["AMOLED", "Super AMOLED", "LTPO OLED", "OLED", "IPS LCD", "TFT LCD", "Mini-LED", "Liquid Retina"];

/* ---------------------------------------------------------
   Common fields (shob category er jonno)
--------------------------------------------------------- */
export const CONDITIONS = ["New", "Used", "Refurbished"];
export const WARRANTY_TYPES = ["Official", "International", "Shop warranty", "No warranty"];

/* ---------------------------------------------------------
   Category config: notun category/field lagle shudhu ekhane add koro
   field type: text | number | select | multiselect
   groups = spec section gulo
--------------------------------------------------------- */
export const CATEGORIES = {
  /* ===================== PHONE ===================== */
  phone: {
    label: "Phone",
    brands: ["Apple", "Samsung", "Xiaomi", "Redmi", "Poco", "Realme", "Oppo", "Vivo", "OnePlus", "Google", "Infinix", "Tecno", "Motorola", "Nothing", "Symphony", "Walton", "Other"],
    groups: [
      {
        title: "General",
        fields: [
          { name: "releaseYear", label: "Release year", type: "number", placeholder: "2025" },
          { name: "os", label: "Operating system", type: "select", options: ["Android", "iOS", "HarmonyOS", "KaiOS", "Other"] },
          { name: "osVersion", label: "OS version", type: "text", placeholder: "Android 15 / iOS 18" },
          { name: "color", label: "Color", type: "text", placeholder: "Black, Titanium..." },
          { name: "network", label: "Network", type: "select", options: ["3G", "4G", "5G"] },
          { name: "sim", label: "SIM", type: "select", options: ["Single SIM", "Dual SIM", "Dual SIM + eSIM", "eSIM only"] },
        ],
      },
      {
        title: "Display",
        fields: [
          { name: "displaySize", label: "Screen size (inch)", type: "number", step: "0.01" },
          { name: "displayType", label: "Display type", type: "select", options: PANEL },
          { name: "resolution", label: "Resolution", type: "text", placeholder: "2400 x 1080" },
          { name: "refreshRate", label: "Refresh rate", type: "select", options: REFRESH },
          { name: "brightness", label: "Peak brightness (nits)", type: "number" },
          { name: "screenProtection", label: "Screen protection", type: "text", placeholder: "Gorilla Glass Victus 2" },
        ],
      },
      {
        title: "Performance",
        fields: [
          { name: "chipset", label: "Chipset", type: "text", placeholder: "Snapdragon 8 Gen 3 / A18" },
          { name: "cpu", label: "CPU", type: "text", placeholder: "Octa-core (1x3.3GHz + ...)" },
          { name: "gpu", label: "GPU", type: "text", placeholder: "Adreno 750" },
          { name: "ram", label: "RAM", type: "select", options: RAM },
          { name: "storage", label: "Internal storage", type: "select", options: STORAGE },
          { name: "storageType", label: "Storage type", type: "select", options: ["UFS 2.2", "UFS 3.1", "UFS 4.0", "NVMe", "eMMC"] },
          { name: "expandableStorage", label: "Memory card slot", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Camera",
        fields: [
          { name: "rearCamera", label: "Rear camera setup", type: "text", placeholder: "50MP + 12MP + 10MP" },
          { name: "mainCameraMP", label: "Main camera (MP)", type: "number" },
          { name: "frontCamera", label: "Front camera (MP)", type: "number" },
          { name: "videoRecording", label: "Video recording", type: "select", options: ["1080p@30fps", "1080p@60fps", "4K@30fps", "4K@60fps", "8K@30fps"] },
          { name: "ois", label: "OIS", type: "select", options: YES_NO },
          { name: "flash", label: "Flash", type: "select", options: ["LED", "Dual LED", "None"] },
        ],
      },
      {
        title: "Battery",
        fields: [
          { name: "battery", label: "Battery capacity (mAh)", type: "number" },
          { name: "chargingSpeed", label: "Wired charging (W)", type: "number" },
          { name: "wirelessCharging", label: "Wireless charging", type: "select", options: YES_NO },
          { name: "reverseCharging", label: "Reverse charging", type: "select", options: YES_NO },
          { name: "chargerInBox", label: "Charger in box", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Connectivity",
        fields: [
          { name: "wifi", label: "Wi-Fi", type: "select", options: WIFI },
          { name: "bluetooth", label: "Bluetooth", type: "select", options: BLUETOOTH },
          { name: "nfc", label: "NFC", type: "select", options: YES_NO },
          { name: "usb", label: "USB port", type: "select", options: ["USB-C", "Lightning", "micro-USB"] },
          { name: "headphoneJack", label: "3.5mm headphone jack", type: "select", options: YES_NO },
          { name: "gps", label: "GPS", type: "text", placeholder: "GPS, GLONASS, Galileo" },
        ],
      },
      {
        title: "Body & features",
        fields: [
          { name: "dimensions", label: "Dimensions (mm)", type: "text", placeholder: "160 x 75 x 8" },
          { name: "weight", label: "Weight (g)", type: "number" },
          { name: "buildMaterial", label: "Build", type: "text", placeholder: "Glass front, aluminium frame" },
          { name: "ipRating", label: "Water / dust resistance", type: "select", options: IP },
          { name: "fingerprint", label: "Fingerprint sensor", type: "select", options: ["None", "Side-mounted", "Under-display", "Rear-mounted", "Face ID only"] },
          { name: "sensors", label: "Sensors & extras", type: "multiselect", options: ["Face unlock", "Accelerometer", "Gyro", "Proximity", "Compass", "Barometer", "IR blaster", "Stereo speakers", "Dolby Atmos", "Fast charging", "Gaming mode"] },
        ],
      },
    ],
  },

  /* ===================== TABLET ===================== */
  tablet: {
    label: "Tablet",
    brands: ["Apple", "Samsung", "Xiaomi", "Lenovo", "Huawei", "Honor", "Realme", "Amazon", "Microsoft", "Other"],
    groups: [
      {
        title: "General",
        fields: [
          { name: "releaseYear", label: "Release year", type: "number" },
          { name: "os", label: "Operating system", type: "select", options: ["iPadOS", "Android", "Windows", "HarmonyOS", "Fire OS"] },
          { name: "osVersion", label: "OS version", type: "text" },
          { name: "color", label: "Color", type: "text" },
          { name: "connectivity", label: "Connectivity type", type: "select", options: ["Wi-Fi only", "Wi-Fi + Cellular"] },
          { name: "network", label: "Network (if cellular)", type: "select", options: ["None", "4G", "5G"] },
          { name: "sim", label: "SIM", type: "select", options: ["None", "Single SIM", "Nano SIM + eSIM"] },
        ],
      },
      {
        title: "Display",
        fields: [
          { name: "displaySize", label: "Screen size (inch)", type: "number", step: "0.1" },
          { name: "displayType", label: "Display type", type: "select", options: PANEL },
          { name: "resolution", label: "Resolution", type: "text", placeholder: "2800 x 1752" },
          { name: "refreshRate", label: "Refresh rate", type: "select", options: REFRESH },
          { name: "brightness", label: "Brightness (nits)", type: "number" },
          { name: "screenProtection", label: "Screen protection", type: "text" },
        ],
      },
      {
        title: "Performance",
        fields: [
          { name: "chipset", label: "Chipset", type: "text", placeholder: "Apple M2 / Snapdragon 8 Gen 2" },
          { name: "cpu", label: "CPU", type: "text" },
          { name: "gpu", label: "GPU", type: "text" },
          { name: "ram", label: "RAM", type: "select", options: RAM },
          { name: "storage", label: "Storage", type: "select", options: STORAGE },
          { name: "expandableStorage", label: "Memory card slot", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Camera & audio",
        fields: [
          { name: "rearCamera", label: "Rear camera", type: "text", placeholder: "13MP" },
          { name: "frontCamera", label: "Front camera", type: "text", placeholder: "8MP" },
          { name: "speakers", label: "Speakers", type: "select", options: ["Mono", "Stereo (2)", "Quad (4)", "Quad + Dolby Atmos"] },
          { name: "headphoneJack", label: "3.5mm headphone jack", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Battery",
        fields: [
          { name: "battery", label: "Battery (mAh)", type: "number" },
          { name: "batteryLife", label: "Battery life (hours)", type: "number" },
          { name: "chargingSpeed", label: "Charging (W)", type: "number" },
          { name: "chargerInBox", label: "Charger in box", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Connectivity & accessories",
        fields: [
          { name: "wifi", label: "Wi-Fi", type: "select", options: WIFI },
          { name: "bluetooth", label: "Bluetooth", type: "select", options: BLUETOOTH },
          { name: "usb", label: "Port", type: "select", options: ["USB-C", "Lightning", "micro-USB", "Thunderbolt / USB4"] },
          { name: "stylus", label: "Stylus support", type: "select", options: ["None", "Supported (sold separately)", "Included"] },
          { name: "keyboardSupport", label: "Keyboard support", type: "select", options: YES_NO },
          { name: "fingerprint", label: "Biometrics", type: "select", options: ["None", "Fingerprint", "Face ID", "Face unlock"] },
        ],
      },
      {
        title: "Body",
        fields: [
          { name: "dimensions", label: "Dimensions (mm)", type: "text" },
          { name: "weight", label: "Weight (g)", type: "number" },
          { name: "buildMaterial", label: "Build", type: "text", placeholder: "Aluminium" },
          { name: "ipRating", label: "Water resistance", type: "select", options: IP },
        ],
      },
    ],
  },

  /* ===================== LAPTOP ===================== */
  laptop: {
    label: "Laptop",
    brands: ["Apple", "HP", "Dell", "Lenovo", "Asus", "Acer", "MSI", "Microsoft", "Razer", "Gigabyte", "Walton", "Other"],
    groups: [
      {
        title: "General",
        fields: [
          { name: "series", label: "Series", type: "text", placeholder: "ThinkPad X1, ROG Strix, MacBook Air" },
          { name: "laptopType", label: "Type", type: "select", options: ["Ultrabook", "Gaming", "Business", "Student / Everyday", "2-in-1 Convertible", "Workstation", "Chromebook"] },
          { name: "releaseYear", label: "Release year", type: "number" },
          { name: "os", label: "Operating system", type: "select", options: ["Windows 11 Home", "Windows 11 Pro", "macOS", "Linux", "ChromeOS", "No OS / DOS"] },
          { name: "color", label: "Color", type: "text" },
        ],
      },
      {
        title: "Processor",
        fields: [
          { name: "processorBrand", label: "Processor brand", type: "select", options: ["Intel", "AMD", "Apple", "Qualcomm"] },
          { name: "processor", label: "Processor model", type: "text", placeholder: "Core i7-13700H / Ryzen 7 7840HS / M3" },
          { name: "generation", label: "Generation", type: "text", placeholder: "13th Gen" },
          { name: "cores", label: "Cores", type: "number" },
          { name: "threads", label: "Threads", type: "number" },
          { name: "baseClock", label: "Base clock (GHz)", type: "number", step: "0.1" },
          { name: "maxClock", label: "Max turbo (GHz)", type: "number", step: "0.1" },
          { name: "cache", label: "Cache (MB)", type: "number" },
        ],
      },
      {
        title: "Memory & storage",
        fields: [
          { name: "ram", label: "RAM", type: "select", options: RAM },
          { name: "ramType", label: "RAM type", type: "select", options: ["DDR4", "DDR5", "LPDDR4X", "LPDDR5", "LPDDR5X", "Unified memory"] },
          { name: "maxRam", label: "Max RAM supported", type: "select", options: ["8GB", "16GB", "32GB", "64GB", "128GB", "Not upgradable"] },
          { name: "storage", label: "Storage capacity", type: "select", options: ["128GB", "256GB", "512GB", "1TB", "2TB", "4TB"] },
          { name: "storageType", label: "Storage type", type: "select", options: ["SSD (NVMe)", "SSD (SATA)", "HDD", "SSD + HDD", "eMMC"] },
          { name: "extraStorageSlot", label: "Extra M.2 / HDD slot", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Graphics",
        fields: [
          { name: "gpuType", label: "Graphics type", type: "select", options: ["Integrated", "Dedicated"] },
          { name: "gpu", label: "Graphics card", type: "text", placeholder: "RTX 4060 / Intel Iris Xe" },
          { name: "vram", label: "VRAM (GB)", type: "number" },
          { name: "gpuPower", label: "GPU power (W)", type: "number" },
        ],
      },
      {
        title: "Display",
        fields: [
          { name: "displaySize", label: "Screen size (inch)", type: "number", step: "0.1" },
          { name: "resolution", label: "Resolution", type: "select", options: ["1366 x 768 (HD)", "1920 x 1080 (FHD)", "1920 x 1200 (WUXGA)", "2560 x 1440 (QHD)", "2560 x 1600 (WQXGA)", "2880 x 1800 (2.8K)", "3840 x 2160 (4K)", "Retina"] },
          { name: "displayType", label: "Panel", type: "select", options: ["IPS", "OLED", "TN", "VA", "Mini-LED", "Liquid Retina"] },
          { name: "refreshRate", label: "Refresh rate", type: "select", options: ["60Hz", "90Hz", "120Hz", "144Hz", "165Hz", "240Hz"] },
          { name: "brightness", label: "Brightness (nits)", type: "number" },
          { name: "touchscreen", label: "Touchscreen", type: "select", options: YES_NO },
          { name: "colorGamut", label: "Color gamut", type: "text", placeholder: "100% sRGB / 100% DCI-P3" },
        ],
      },
      {
        title: "Keyboard, ports & camera",
        fields: [
          { name: "backlitKeyboard", label: "Backlit keyboard", type: "select", options: ["No", "White backlit", "RGB backlit"] },
          { name: "numpad", label: "Numeric keypad", type: "select", options: YES_NO },
          { name: "fingerprint", label: "Fingerprint reader", type: "select", options: YES_NO },
          { name: "webcam", label: "Webcam", type: "select", options: ["720p HD", "1080p FHD", "IR (Windows Hello)", "No webcam"] },
          { name: "ports", label: "Ports", type: "multiselect", options: ["USB-A", "USB-C", "Thunderbolt 4", "Thunderbolt 3", "HDMI", "DisplayPort", "SD card reader", "MicroSD", "3.5mm audio", "Ethernet (RJ45)", "MagSafe"] },
          { name: "speakers", label: "Speakers", type: "text", placeholder: "Stereo, Dolby Atmos" },
        ],
      },
      {
        title: "Connectivity",
        fields: [
          { name: "wifi", label: "Wi-Fi", type: "select", options: WIFI },
          { name: "bluetooth", label: "Bluetooth", type: "select", options: BLUETOOTH },
          { name: "cellular", label: "4G/5G SIM support", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Battery & body",
        fields: [
          { name: "battery", label: "Battery (Wh)", type: "number" },
          { name: "batteryLife", label: "Battery life (hours)", type: "number" },
          { name: "charger", label: "Charger (W)", type: "number" },
          { name: "usbCharging", label: "USB-C charging", type: "select", options: YES_NO },
          { name: "weight", label: "Weight (kg)", type: "number", step: "0.01" },
          { name: "dimensions", label: "Dimensions (mm)", type: "text" },
          { name: "buildMaterial", label: "Build material", type: "select", options: ["Plastic", "Aluminium", "Magnesium alloy", "Carbon fiber", "Mixed"] },
        ],
      },
    ],
  },

  /* ===================== HEADPHONES ===================== */
  headphones: {
    label: "Headphones",
    brands: ["Sony", "JBL", "Apple", "Bose", "Sennheiser", "Anker (Soundcore)", "Samsung", "Xiaomi", "Realme", "Oppo", "Edifier", "Havit", "A4Tech", "Razer", "HyperX", "Other"],
    groups: [
      {
        title: "General",
        fields: [
          { name: "type", label: "Type", type: "select", options: ["Over-ear", "On-ear", "In-ear (wired)", "Earbuds (TWS)", "Neckband", "Gaming headset", "Bone conduction"] },
          { name: "connectivity", label: "Connectivity", type: "select", options: ["Wireless", "Wired", "Wireless + Wired"] },
          { name: "color", label: "Color", type: "text" },
          { name: "releaseYear", label: "Release year", type: "number" },
          { name: "usage", label: "Best for", type: "multiselect", options: ["Music", "Calls", "Gaming", "Sports / Gym", "Travel", "Studio / Monitoring"] },
        ],
      },
      {
        title: "Audio",
        fields: [
          { name: "driverSize", label: "Driver size (mm)", type: "number", step: "0.1" },
          { name: "driverType", label: "Driver type", type: "select", options: ["Dynamic", "Planar magnetic", "Balanced armature", "Hybrid"] },
          { name: "frequencyResponse", label: "Frequency response", type: "text", placeholder: "20Hz - 20kHz" },
          { name: "impedance", label: "Impedance (Ω)", type: "number" },
          { name: "sensitivity", label: "Sensitivity (dB)", type: "number" },
          { name: "codecs", label: "Audio codecs", type: "multiselect", options: ["SBC", "AAC", "aptX", "aptX HD", "aptX Adaptive", "LDAC", "LC3", "LHDC"] },
          { name: "surroundSound", label: "Surround / spatial audio", type: "select", options: ["None", "Virtual 7.1", "Spatial Audio", "Dolby Atmos"] },
        ],
      },
      {
        title: "Wireless",
        fields: [
          { name: "bluetooth", label: "Bluetooth version", type: "select", options: BLUETOOTH },
          { name: "range", label: "Wireless range (m)", type: "number" },
          { name: "multipoint", label: "Multipoint connection", type: "select", options: YES_NO },
          { name: "lowLatency", label: "Low latency / game mode", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Noise & microphone",
        fields: [
          { name: "anc", label: "Active noise cancellation", type: "select", options: ["None", "ANC", "Hybrid ANC", "Adaptive ANC"] },
          { name: "transparency", label: "Transparency / ambient mode", type: "select", options: YES_NO },
          { name: "microphone", label: "Microphone", type: "select", options: ["None", "Built-in", "ENC (Environmental noise cancelling)", "Detachable boom mic"] },
          { name: "voiceAssistant", label: "Voice assistant", type: "multiselect", options: ["Siri", "Google Assistant", "Alexa", "Bixby"] },
        ],
      },
      {
        title: "Battery",
        fields: [
          { name: "batteryLife", label: "Battery life (hours)", type: "number" },
          { name: "caseBatteryLife", label: "Total with case (hours)", type: "number" },
          { name: "chargingTime", label: "Charging time (hours)", type: "number", step: "0.1" },
          { name: "chargingPort", label: "Charging port", type: "select", options: ["USB-C", "micro-USB", "Lightning", "Wireless charging case", "Proprietary"] },
          { name: "fastCharge", label: "Fast charge", type: "text", placeholder: "10 min = 5 hours" },
        ],
      },
      {
        title: "Features & body",
        fields: [
          { name: "controls", label: "Controls", type: "select", options: ["Physical buttons", "Touch controls", "Both", "In-line remote"] },
          { name: "waterResistance", label: "Water / sweat resistance", type: "select", options: IP },
          { name: "foldable", label: "Foldable", type: "select", options: YES_NO },
          { name: "wearDetection", label: "Auto pause (wear detection)", type: "select", options: YES_NO },
          { name: "cableLength", label: "Cable length (m)", type: "number", step: "0.1" },
          { name: "jack", label: "Plug", type: "select", options: ["None", "3.5mm", "USB-C", "Lightning", "USB-A (gaming)"] },
          { name: "weight", label: "Weight (g)", type: "number", step: "0.1" },
          { name: "inTheBox", label: "In the box", type: "text", placeholder: "Case, USB-C cable, ear tips (S/M/L)" },
        ],
      },
    ],
  },

  /* ===================== SMARTWATCH ===================== */
  smartwatch: {
    label: "Smartwatch",
    brands: ["Apple", "Samsung", "Xiaomi", "Amazfit", "Garmin", "Huawei", "Fitbit", "Realme", "Oppo", "Haylou", "Kieslect", "Fire-Boltt", "Other"],
    groups: [
      {
        title: "General",
        fields: [
          { name: "releaseYear", label: "Release year", type: "number" },
          { name: "os", label: "Operating system", type: "select", options: ["watchOS", "Wear OS", "HarmonyOS", "Tizen", "Garmin OS", "Proprietary / RTOS"] },
          { name: "compatibility", label: "Compatible with", type: "select", options: ["Android", "iOS", "Android + iOS"] },
          { name: "color", label: "Color", type: "text" },
          { name: "watchType", label: "Type", type: "select", options: ["Smartwatch", "Fitness band", "Sports / outdoor watch", "Kids watch", "Hybrid"] },
        ],
      },
      {
        title: "Display",
        fields: [
          { name: "displaySize", label: "Display size (inch)", type: "number", step: "0.01" },
          { name: "displayType", label: "Display type", type: "select", options: ["AMOLED", "LTPO OLED", "TFT LCD", "LCD", "Transflective MIP"] },
          { name: "shape", label: "Shape", type: "select", options: ["Round", "Square / rectangular"] },
          { name: "resolution", label: "Resolution", type: "text", placeholder: "466 x 466" },
          { name: "brightness", label: "Brightness (nits)", type: "number" },
          { name: "alwaysOn", label: "Always-on display", type: "select", options: YES_NO },
          { name: "touchscreen", label: "Touchscreen", type: "select", options: YES_NO },
          { name: "glass", label: "Glass", type: "text", placeholder: "Sapphire / Gorilla Glass" },
        ],
      },
      {
        title: "Case & strap",
        fields: [
          { name: "caseSize", label: "Case size (mm)", type: "number" },
          { name: "caseMaterial", label: "Case material", type: "select", options: ["Plastic", "Aluminium", "Stainless steel", "Titanium", "Ceramic", "Fiber-reinforced polymer"] },
          { name: "strapMaterial", label: "Strap material", type: "select", options: ["Silicone", "Leather", "Metal", "Nylon", "Fluoroelastomer", "Fabric"] },
          { name: "strapChangeable", label: "Interchangeable strap", type: "select", options: YES_NO },
          { name: "strapWidth", label: "Strap width (mm)", type: "number" },
          { name: "weight", label: "Weight (g)", type: "number", step: "0.1" },
          { name: "waterResistance", label: "Water resistance", type: "select", options: IP },
        ],
      },
      {
        title: "Health & fitness",
        fields: [
          { name: "healthSensors", label: "Health sensors", type: "multiselect", options: ["Heart rate", "SpO2 (blood oxygen)", "ECG", "Blood pressure", "Skin temperature", "Stress monitor", "Sleep tracking", "Women's health", "Fall detection", "Body composition"] },
          { name: "fitnessFeatures", label: "Fitness features", type: "multiselect", options: ["Step counter", "Calorie tracking", "Swim tracking", "Running dynamics", "VO2 max", "Training load", "Auto workout detection", "Breathing exercise"] },
          { name: "sportsModes", label: "Sports modes (count)", type: "number" },
        ],
      },
      {
        title: "Connectivity",
        fields: [
          { name: "gps", label: "GPS", type: "select", options: ["Built-in GPS", "Dual-band GPS", "Connected GPS (phone)", "None"] },
          { name: "bluetooth", label: "Bluetooth", type: "select", options: BLUETOOTH },
          { name: "wifi", label: "Wi-Fi", type: "select", options: YES_NO },
          { name: "nfc", label: "NFC / contactless payment", type: "select", options: YES_NO },
          { name: "cellular", label: "LTE / eSIM", type: "select", options: YES_NO },
          { name: "calling", label: "Bluetooth calling", type: "select", options: YES_NO },
        ],
      },
      {
        title: "Battery",
        fields: [
          { name: "batteryLife", label: "Battery life (days)", type: "number", step: "0.5" },
          { name: "batteryCapacity", label: "Battery (mAh)", type: "number" },
          { name: "chargingType", label: "Charging type", type: "select", options: ["Magnetic cable", "Wireless dock", "Cradle / pin", "USB-C", "Solar"] },
          { name: "chargingTime", label: "Full charge time (hours)", type: "number", step: "0.1" },
        ],
      },
      {
        title: "Smart features",
        fields: [
          { name: "smartFeatures", label: "Features", type: "multiselect", options: ["Notifications", "Music control", "Voice assistant", "Built-in speaker & mic", "Compass", "Altimeter", "Barometer", "Gyroscope", "Flashlight", "Find my phone", "Remote camera", "Offline maps", "Weather", "Alarm / timer"] },
          { name: "storage", label: "Built-in storage (GB)", type: "number" },
          { name: "inTheBox", label: "In the box", type: "text", placeholder: "Watch, charging cable, manual" },
        ],
      },
    ],
  },
};