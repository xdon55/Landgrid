export const COMPANY = {
  name: "Landgrid Uganda Limited",
  shortName: "LANDGRID",
  tagline: "Precision Surveying. Smarter Mapping.",
  founded: 2012,
  coordinates: "N 0°21'55.2\"  E 32°34'12.8\"",
  location: "Kampala · Uganda",
  phone: "+256 781 423 708",
  phoneMobile: "+256 748 405 713",
  email: "info@landgrip.net",
  website: "landgrid.net",
  address: "Nansana Lule Complex, Kampala, Uganda",
};

export const STATS = [
  { value: 850, suffix: "+", label: "Projects Completed" },
  { value: 62, suffix: "", label: "Districts Served" },
  { value: 45, suffix: "+", label: "Professional Surveyors" },
  { value: 13, suffix: "", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Satisfied Clients" },
];

export const SERVICES = [
  {
    id: "cadastral",
    index: "01",
    title: "Cadastral & Boundary Surveys",
    description:
      "Land title surveys, boundary opening and re-establishment, subdivision, mutation surveys and lease documentation — fully compliant with the Ministry of Lands, Housing and Urban Development.",
    tags: ["Title Surveys", "Boundary Opening", "Subdivision"],
  },
  {
    id: "uav",
    index: "02",
    title: "UAV Mapping & LiDAR",
    description:
      "High-resolution drone photogrammetry, GreenValley LiDAR point clouds, orthomosaics, DSM/DTM terrain models and volumetric analysis for agriculture, mining and infrastructure corridors.",
    tags: ["Photogrammetry", "LiDAR", "Volumetrics"],
  },
  {
    id: "engineering",
    index: "03",
    title: "Engineering & Construction Surveys",
    description:
      "Topographic surveys, road and pipeline alignment, structural setting-out, as-built verification and deformation monitoring for contractors, engineers and government agencies.",
    tags: ["Topography", "Setting-Out", "As-Builts"],
  },
  {
    id: "gis",
    index: "04",
    title: "GIS & Remote Sensing",
    description:
      "Enterprise geospatial platforms, spatial databases, land-use analysis and custom web-mapping dashboards that turn raw field data into decision-ready intelligence.",
    tags: ["Web GIS", "Spatial Analysis", "Dashboards"],
  },
  {
    id: "greenvalley",
    index: "05",
    title: "GreenValley Equipment & Software",
    description:
      "Authorized distributor of GreenValley International products in Uganda — LiGrip handheld SLAM scanners, LiAir UAV LiDAR systems, LiMobile mobile laser scanning systems and LiDAR360 software, with local support and operator training.",
    tags: ["Authorized Distributor", "GreenValley", "LiDAR360"],
  },
];

export const VALUES = [
  {
    title: "Latest Technology",
    text: "Authorized GreenValley distributor supplying LiGrip SLAM scanners, LiAir UAV LiDAR, LiMobile MLS and LiDAR360 software with local support.",
  },
  {
    title: "Certified Professionals",
    text: "Registered surveyors, GIS specialists and engineers with decades of combined field experience across East Africa.",
  },
  {
    title: "Fast Delivery",
    text: "Streamlined workflows and dedicated project managers ensure on-time delivery, every single time.",
  },
  {
    title: "Accurate Results",
    text: "Sub-centimetre accuracy backed by rigorous quality control and industry-leading methodologies.",
  },
  {
    title: "Local Stock & Support",
    text: "GreenValley equipment, spares and software licences are available locally in Kampala, backed by our in-house technical team.",
  },
  {
    title: "Client Partnership",
    text: "Long-term relationships built on transparency, communication and exceptional service.",
  },
];

export const PROJECTS = [
  {
    id: "albertine",
    title: "Albertine Oil Fields Cadastral Programme",
    category: "Cadastral Survey",
    location: "Albertine Graben, Western Uganda",
    year: "2023",
    area: "5,200 ha",
    description:
      "Large-scale cadastral re-establishment and parcel mapping across the oil-rich Albertine Graben for a multinational energy consortium.",
    image:
      "https://images.pexels.com/photos/25301009/pexels-photo-25301009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: "kampala-gis",
    title: "Kampala Metro GIS Platform",
    category: "GIS & Remote Sensing",
    location: "Kampala Capital City",
    year: "2024",
    area: "3.8M records",
    description:
      "Enterprise geospatial platform integrating property, utility and transport layers for the metropolitan planning authority.",
    image:
      "https://images.pexels.com/photos/28146858/pexels-photo-28146858.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    id: "entebbe",
    title: "Entebbe Expressway Engineering Survey",
    category: "Engineering Survey",
    location: "Kampala – Entebbe Corridor",
    year: "2022",
    area: "51 km corridor",
    description:
      "Alignment surveys, setting-out control and as-built verification along Uganda's flagship expressway corridor.",
    image:
      "https://images.pexels.com/photos/6872325/pexels-photo-6872325.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Consultation",
    text: "We listen, understand your objectives and design a tailored methodology for your project.",
  },
  {
    step: "02",
    title: "Field Work",
    text: "Expert teams deploy with the latest equipment to collect precise field data.",
  },
  {
    step: "03",
    title: "Processing",
    text: "Data is processed using industry-standard software with rigorous quality control.",
  },
  {
    step: "04",
    title: "Delivery",
    text: "Final deliverables — maps, reports, models — presented with expert insights.",
  },
];

export const TESTIMONIAL = {
  quote:
    "Landgrid delivered a complex cadastral survey for our 5,000-hectare project two weeks ahead of schedule. Their precision and professionalism set a new standard for the industry in Uganda.",
  author: "Eng. Samuel Mukasa",
  role: "Director of Engineering · Uganda National Roads Authority",
};

export const LIBASE2 = {
  name: "LiBase2 RTK",
  subtitle: "Ready-to-Use Intelligent GNSS Receiver",
  image: "images/greenvalley/libase2-rtk.png",
  intro:
    "An intelligent GNSS receiver built for fast and reliable field surveying. Calibration-free inertial navigation enables tilt measurement up to 60° without bubble leveling — capture points instantly while maintaining centimetre-level accuracy.",
  specs: [
    { label: "Channels", value: "1408" },
    { label: "RTK Horizontal", value: "8 mm + 1 ppm" },
    { label: "RTK Vertical", value: "15 mm + 1 ppm" },
    { label: "Tilt Compensation", value: "Up to 60°" },
    { label: "GNSS Board", value: "UM980" },
    { label: "Update Rate", value: "10 / 20 / 50 Hz" },
    { label: "Battery", value: "8,000 mAh · 12 h" },
    { label: "Storage", value: "8 GB" },
    { label: "Rating", value: "IP68 · 1.5 m drop" },
    { label: "Weight", value: "0.8 kg" },
  ],
  features: [
    {
      title: "Full Constellation, Full Frequency",
      text: "Tracks GPS, GLONASS, BeiDou, Galileo, QZSS and SBAS with full BeiDou-3 support for rapid satellite lock in demanding environments.",
    },
    {
      title: "Calibration-Free Tilt Compensation",
      text: "Fourth-generation inertial navigation immune to electromagnetic interference — walk-and-measure workflows without bubble leveling.",
    },
    {
      title: "AR-Assisted Stakeout",
      text: "Satellite, inertial and visual fusion algorithms enable immersive AR stakeout on both controller and receiver for one-step completion.",
    },
    {
      title: "Built for Reliable Field Performance",
      text: "IP68 sealing, −25 °C to 65 °C operation, 6.0-inch sunlight-readable display and a 13 MP documentation camera with NFC.",
    },
  ],
  industries: ["Forestry", "HD Maps", "Mining", "Power Line", "Utilities", "Terrain"],
};

export const LIGRIP_O2_LITE = {
  name: "LiGrip O2 Lite",
  subtitle: "All-Scenario Handheld SLAM LiDAR Scanner",
  sku: "704009-005",
  intro:
    "The latest-generation handheld SLAM product from GreenValley International, utilizing MLF-SLAM (Multiple Localization Fusion-SLAM) multi-sensor fusion positioning technology. It overcomes mapping challenges in featureless environments such as airports, beaches and rivers, achieving centimetre-level data collection in all scenarios.",
  packageIncludes: "LiGrip O2 Lite (with GNSS Module) + LiDAR360MLS BP Module",
  specs: [
    { label: "Weight", value: "1.3 kg" },
    { label: "Absolute Accuracy", value: "< 3 cm" },
    { label: "LiDAR Scan Rate", value: "200,000 pts/s" },
    { label: "Max Detection Range", value: "70 m" },
    { label: "Panoramic Camera", value: "12 MP × 2" },
    { label: "VSLAM Camera", value: "1.3 MP × 2" },
    { label: "Storage", value: "512 GB SSD" },
    { label: "Horizontality", value: "< 0.025°" },
  ],
  features: [
    {
      title: "Featureless Data Acquisition",
      text: "MLF-SLAM algorithm overcomes mapping challenges in weak or featureless environments — airports, beaches, water surfaces — enabling high-precision data acquisition across all scenarios.",
    },
    {
      title: "Precision Data, Outstanding Performance",
      text: "3 cm absolute accuracy, high-fidelity point cloud with precise horizontal & vertical alignment, meeting surveying-grade standards and streamlining fieldwork.",
    },
    {
      title: "HD Panoramic + Visual SLAM Camera",
      text: "Dual 12 MP panoramic cameras with microsecond-level synchronisation. VSLAM & LiDAR-SLAM deep fusion enables precise mapping in complex environments.",
    },
    {
      title: "Real-time Processing & Colorization",
      text: "True-color point cloud mapping ready for instant export — supports earthwork calculation, tree segmentation and topographic mapping.",
    },
    {
      title: "Multi-dimensional Output",
      text: "One-time data collection outputs point clouds, images, 3DGS, MESH and more — boosting efficiency and cutting costs.",
    },
    {
      title: "RTK-SLAM Collection Mode",
      text: "Self-developed RTK-SLAM technology with telescopic pole enables full-range high-precision RTK data collection — < 5 cm accuracy in 1 minute, even without GNSS.",
    },
  ],
  collectionModes: ["Handheld", "Backpack", "Frontpack", "Telescopic Pole"],
  applications: [
    "Open Scene Measurement",
    "Topographic Surveying",
    "Stockpile Measurement",
    "Forestry Survey",
    "Underground Mapping",
    "Real Estate Surveying",
    "Construction Surveying",
  ],
  image: "images/greenvalley/ligrip-o2-lite-detail.png",
};

export const LIGRIP_O2 = {
  name: "LiGrip O2",
  subtitle: "Flagship Handheld SLAM LiDAR Scanner",
  sku: "704009-005",
  channelNote: "16-channel, 120 m",
  intro:
    "The next-generation flagship handheld SLAM LiDAR scanner developed by GreenValley International. This all-in-one device integrates LiDAR, panoramic cameras, visual SLAM cameras and a GNSS antenna, enabling high-precision, all-directional data acquisition without limitations of time or environment.",
  packageIncludes:
    "Main unit · Small antenna module ×1 · Frontpack Kit ×1 · Battery ×2 · LiDAR360MLS BP Module Perpetual Subscription ×1",
  specs: [
    { label: "Weight", value: "2.2 kg" },
    { label: "Absolute Accuracy", value: "< 3 cm" },
    { label: "Repeatability", value: "2 cm" },
    { label: "LiDAR Scan Rate", value: "640,000 pts/s" },
    { label: "Max Detection Range", value: "300 m" },
    { label: "Panoramic Camera", value: "12 MP × 3" },
    { label: "VSLAM Camera", value: "1.3 MP × 2" },
    { label: "FOV", value: "280° × 360°" },
    { label: "Storage", value: "512 GB SSD" },
    { label: "Point Cloud Spacing", value: "2 mm" },
  ],
  features: [
    {
      title: "MLF-SLAM — Featureless Environments",
      text: "Combines multiple localisation sources for centimetre-level absolute positioning on highways, beaches, bridges and open water where GNSS is weak or unavailable.",
    },
    {
      title: "Triple-Camera Panoramic Coverage",
      text: "Front, left and right 12 MP cameras offer full 3D coverage, simplifying capture and enhancing colourisation and 3DGS quality.",
    },
    {
      title: "Survey-Grade Accuracy",
      text: "Multi-sensor fusion SLAM ensures 3 cm absolute accuracy and 2 cm repeatability — regardless of operator, environment, path or time.",
    },
    {
      title: "Millimetre-Level Point Clouds",
      text: "2 mm point cloud spacing delivers results comparable to terrestrial laser scanning for high-fidelity reality capture.",
    },
    {
      title: "Multiple Positioning Modes",
      text: "RTK-SLAM for RTK areas, PPK-SLAM without RTK signal, MLF-SLAM for featureless zones and pure SLAM for GNSS-denied environments.",
    },
  ],
  collectionModes: [
    "Handheld",
    "Backpack Kit",
    "Frontpack Kit",
    "Telescopic Pole",
    "Vehicle-Mounted",
    "UAV-Mounted",
  ],
  applications: [
    "Forestry Investigation",
    "Utility Mapping",
    "Powerline Inspection",
    "Tunnel Surveying",
    "Topographic Survey",
    "Mining",
    "Real Estate Surveying",
  ],
  image: "images/greenvalley/ligrip-o2-detail.png",
};

export const GREENVALLEY_PRODUCTS = [
  {
    name: "LiMobile M2 Lite",
    category: "Mobile Laser Scanning",
    tagline: "Cost-Effective Mobile Laser Scanning System",
    image: "images/greenvalley/limobile-m2-lite.png",
    summary:
      "Entry-level mobile mapping system for efficient road, urban asset and corridor data capture.",
    technicalSpecs: [
      { label: "Weight", value: "6 kg" },
      { label: "LiDAR Range", value: "300 m" },
      { label: "Panoramic Camera", value: "30 MP" },
      { label: "Navigation", value: "Multi-sensor fusion + SLAM" },
      { label: "DMI", value: "Optional support" },
      { label: "Software", value: "LiDAR360MLS" },
    ],
  },
  {
    name: "LiGrip O2",
    category: "Handheld SLAM LiDAR",
    tagline: "Flagship Handheld SLAM LiDAR Scanner",
    image: "images/greenvalley/ligrip-o2.png",
    summary:
      "Flagship handheld SLAM scanner integrating LiDAR, panoramic cameras, VSLAM cameras and GNSS antenna.",
    technicalSpecs: [
      { label: "Weight", value: "2.2 kg" },
      { label: "Absolute Accuracy", value: "< 3 cm" },
      { label: "Scan Rate", value: "Up to 640,000 pts/s" },
      { label: "Max Range", value: "300 m" },
      { label: "Panoramic Camera", value: "12 MP × 3" },
      { label: "FOV", value: "280° × 360°" },
    ],
  },
  {
    name: "LiAir Xmini",
    category: "UAV LiDAR",
    tagline: "Close-range scenarios inspection solution",
    image: "images/greenvalley/liair-xmini.png",
    summary:
      "Compact UAV LiDAR for close-range inspection and rapid 3D data capture in confined scenarios.",
    technicalSpecs: [
      { label: "Total Weight", value: "405 g" },
      { label: "Point Rate", value: "200K pts/s" },
      { label: "FOV", value: "360° × 59°" },
      { label: "Accuracy (SLAM)", value: "< 1 cm relative / 5 cm absolute" },
      { label: "Power", value: "20 W low-power design" },
      { label: "Flight Time", value: "Up to 20 minutes" },
    ],
  },
  {
    name: "LiAir X4 Plus",
    category: "UAV LiDAR",
    tagline: "One System. Dual Platforms. Smarter Workflows.",
    image: "images/greenvalley/liair-x4-plus.png",
    summary:
      "Versatile UAV LiDAR system designed for flexible workflows across multiple collection platforms.",
    technicalSpecs: [
      { label: "LiDAR Sensor", value: "32-channel lightweight LiDAR" },
      { label: "Mapping Camera", value: "26 MP" },
      { label: "Panoramic Camera", value: "12 MP × 3" },
      { label: "Navigation", value: "High-precision INS" },
      { label: "Automation", value: "AirPilot autonomous flight" },
      { label: "SLAM Accuracy", value: "Better than 5 cm" },
    ],
  },
  {
    name: "LiAir H800",
    category: "UAV LiDAR",
    tagline: "UAV LiDAR System",
    image: "images/greenvalley/liair-h800.png",
    summary:
      "UAV LiDAR system for terrain, forestry, mining, utilities and corridor mapping applications.",
    technicalSpecs: [
      { label: "Weight", value: "2.2 kg" },
      { label: "Frequency", value: "2000 kHz" },
      { label: "Scanning Range", value: "1000 m" },
      { label: "Camera", value: "26 MP" },
      { label: "Coverage", value: "7 sq.km/hour" },
      { label: "Aircraft", value: "DJI M350 / M300 RTK" },
    ],
  },
  {
    name: "LiAir X3C-H",
    category: "Powerline Inspection",
    tagline: "Powerline Intelligent Inspection System",
    image: "images/greenvalley/liair-x3c-h.png",
    summary:
      "Intelligent UAV LiDAR solution purpose-built for powerline inspection and vegetation clearance analysis.",
    technicalSpecs: [
      { label: "Weight", value: "1.12 kg" },
      { label: "Camera", value: "26 MP" },
      { label: "FOV", value: "360°(H) × 40.3°(V)" },
      { label: "Accuracy", value: "±5 cm" },
      { label: "Design", value: "Integrated system" },
      { label: "Operation", value: "GreenValley Flight Assistant" },
    ],
  },
  {
    name: "LiGrip O2 Lite",
    category: "Handheld SLAM LiDAR",
    tagline: "All-Scenario Handheld SLAM LiDAR Scanner",
    image: "images/greenvalley/ligrip-o2-lite.png",
    summary:
      "Compact all-scenario handheld SLAM scanner for featureless environments and centimeter-level mapping.",
    technicalSpecs: [
      { label: "Weight", value: "1.3 kg" },
      { label: "Absolute Accuracy", value: "< 3 cm" },
      { label: "Scan Rate", value: "200,000 pts/s" },
      { label: "Max Range", value: "70 m" },
      { label: "Panoramic Camera", value: "12 MP × 2" },
      { label: "Storage", value: "512 GB SSD" },
    ],
  },
  {
    name: "LiMobile M2 Pro",
    category: "Mobile Laser Scanning",
    tagline: "Surveying-Grade Mobile Laser Scanning System",
    image: "images/greenvalley/limobile-m2-pro.png",
    summary:
      "Survey-grade mobile laser scanning system for large road networks, HD maps and urban asset inventory.",
    technicalSpecs: [
      { label: "Range", value: "300 m" },
      { label: "Pulse Rate", value: "Up to 1000 kHz" },
      { label: "LiDAR Precision", value: "1 mm" },
      { label: "Absolute Accuracy", value: "≤ 3 cm" },
      { label: "Camera Options", value: "30 MP / 72 MP" },
      { label: "Mounting", value: "7 predefined angles" },
    ],
  },
];

export const GREENVALLEY_SOFTWARE = [
  {
    name: "LiDAR360",
    tagline: "Professional grade LiDAR point cloud processing platform",
  },
  {
    name: "LiDAR360 MLS",
    tagline: "Point cloud feature intelligent extraction and analysis software",
  },
  {
    name: "LiPowerline",
    tagline: "Point cloud processing software for power line inspection and analysis",
  },
];

export const GREENVALLEY_APPLICATIONS = ["Forestry", "Power Line", "Terrain", "Mining", "Utilities", "HD Maps"];

