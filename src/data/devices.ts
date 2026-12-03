export type DeviceCategory = 'input' | 'output';

export interface DeviceVariant {
  label: string;
  value: string;
}

export interface DeviceSpec {
  label: string;
  value: string;
}

export interface DeviceReview {
  author: string;
  role: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
}

export interface DeviceItem {
  id: string;
  name: string;
  brand: string;
  category: DeviceCategory;
  deviceType: string;
  ioDirection: string;
  price: number;
  listPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  imageAlt: string;
  deliveryText: string;
  availability: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  variantLabel: string;
  variants: DeviceVariant[];
  specs: DeviceSpec[];
  reviews: DeviceReview[];
  amazonUrl: string;
}

export const DEVICES: DeviceItem[] = [
  {
    id: 'keychron-q1-pro',
    name: 'Keychron Q1 Pro Wireless Mechanical Keyboard',
    brand: 'Keychron',
    category: 'input',
    deviceType: 'Mechanical Keyboard',
    ioDirection: 'Human to Computer · Tactile Keystroke Input',
    price: 199.0,
    listPrice: 219.0,
    rating: 4.9,
    reviewCount: 3420,
    image: '/src/assets/images/input_mechanical_keyboard_1796254652246.jpg',
    imageAlt: 'CNC aluminum wireless mechanical keyboard with charcoal and cream keycaps on neutral stone',
    deliveryText: 'FREE delivery Friday, Dec 4',
    availability: 'In Stock',
    shortDescription: 'CNC aluminum 75% gasket-mounted keyboard with QMK/VIA programmability and Bluetooth 5.1.',
    fullDescription:
      'Engineered from 6063 CNC-machined aluminum with a double-gasket design and hot-swappable PCB, the Keychron Q1 Pro delivers crisp, low-latency keystroke input across macOS, Windows, and Linux workstations over Bluetooth 5.1 or braided USB-C.',
    highlights: [
      'Full CNC-machined 6063 aluminum chassis with acoustic silicone dampening',
      'Double-gasket mount with OSA-profile double-shot PBT keycaps',
      'Multi-host Bluetooth 5.1 pairing for 3 devices plus 1000 Hz wired USB-C polling',
      'Hot-swappable sockets and full QMK / VIA keymap customization',
    ],
    variantLabel: 'Switch Type',
    variants: [
      { label: 'K Pro Brown (Tactile)', value: 'brown-tactile' },
      { label: 'K Pro Red (Linear)', value: 'red-linear' },
      { label: 'K Pro Banana (Early Tactile)', value: 'banana-tactile' },
    ],
    specs: [
      { label: 'Input Signal Type', value: 'Digital Matrix Scan (NKRO)' },
      { label: 'Connectivity', value: 'Bluetooth 5.1 / USB-C Wired' },
      { label: 'Polling Rate', value: '1000 Hz (Wired) / 90 Hz (BT)' },
      { label: 'Battery Capacity', value: '4000 mAh (Up to 300 hrs)' },
      { label: 'Chassis Material', value: '6063 CNC Anodized Aluminum' },
      { label: 'Dimensions & Weight', value: '327.5 × 145 mm · 1,736 g' },
    ],
    reviews: [
      {
        author: 'Marcus Vance',
        role: 'Systems Engineer',
        rating: 5,
        date: 'November 14, 2026',
        title: 'Solid aluminum heft and zero input latency',
        comment:
          'Switched between my Linux workstation and MacBook Pro all week without a single dropped keystroke. The gasket mount keeps typing fatigue low during long coding sessions.',
      },
      {
        author: 'Elena Rostova',
        role: 'Technical Writer',
        rating: 5,
        date: 'October 28, 2026',
        title: 'PBT keycaps feel crisp out of the box',
        comment:
          'Quiet enough for studio calls with the Brown switches and built like lab equipment. VIA remapping took under two minutes.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Keychron+Q1+Pro+Wireless+Mechanical+Keyboard',
  },
  {
    id: 'logitech-mx-master-3s',
    name: 'Logitech MX Master 3S Wireless Ergonomic Mouse',
    brand: 'Logitech',
    category: 'input',
    deviceType: 'Optical Pointer Mouse',
    ioDirection: 'Human to Computer · Spatial Coordinate & Scroll Input',
    price: 99.99,
    listPrice: 119.99,
    rating: 4.8,
    reviewCount: 18450,
    image: '/src/assets/images/input_ergonomic_mouse_1796254652175.jpg',
    imageAlt: 'Sculpted graphite ergonomic wireless mouse with machined metal scroll wheel',
    deliveryText: 'FREE delivery Tomorrow, Dec 3',
    availability: 'In Stock',
    shortDescription: '8,000 DPI Darkfield optical tracking on glass, Quiet Click switches, and MagSpeed wheel.',
    fullDescription:
      'Designed for high-precision CAD, timeline editing, and multi-monitor navigation, the MX Master 3S pairs an 8,000 DPI optical sensor that tracks even on clear glass with a machined steel MagSpeed electromagnetic scroll wheel capable of 1,000 lines per second.',
    highlights: [
      '8,000 DPI Darkfield optical sensor tracks accurately on glass and polished wood',
      'MagSpeed electromagnetic wheel shifts smoothly between ratchet and free-spin',
      '90% quieter tactile microswitches for distraction-free studio environments',
      'Dedicated horizontal thumb wheel and customizable app-specific side buttons',
    ],
    variantLabel: 'Finish',
    variants: [
      { label: 'Graphite Black', value: 'graphite' },
      { label: 'Pale Gray', value: 'pale-gray' },
    ],
    specs: [
      { label: 'Input Sensor', value: 'Darkfield High-Precision Optical' },
      { label: 'Sensitivity Range', value: '200 – 8,000 DPI (50 DPI steps)' },
      { label: 'Connectivity', value: 'Logi Bolt USB-C / Bluetooth LE' },
      { label: 'Battery Life', value: 'Up to 70 days (USB-C fast charge)' },
      { label: 'Programmable Buttons', value: '7 Buttons + Thumb Wheel' },
      { label: 'Dimensions & Weight', value: '124.9 × 84.3 × 51 mm · 141 g' },
    ],
    reviews: [
      {
        author: 'David Chen',
        role: 'Product Designer',
        rating: 5,
        date: 'November 22, 2026',
        title: 'The horizontal thumb wheel saves hours in Figma',
        comment:
          'Quiet clicks are a genuine upgrade over the older 3 model, and tracking directly on my glass conference table works every time.',
      },
      {
        author: 'Hannah Abbott',
        role: 'Financial Analyst',
        rating: 5,
        date: 'November 2, 2026',
        title: 'MagSpeed scrolling makes 50,000-row sheets effortless',
        comment:
          'Instant transition between line-by-line precision and rapid scroll. Battery easily lasts two months per charge.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Logitech+MX+Master+3S+Wireless+Mouse',
  },
  {
    id: 'shure-mv7-plus',
    name: 'Shure MV7+ Dynamic USB-C & XLR Microphone',
    brand: 'Shure',
    category: 'input',
    deviceType: 'Broadcast Microphone',
    ioDirection: 'Human to Computer · Acoustic Voice & Audio Input',
    price: 279.0,
    listPrice: 299.0,
    rating: 4.8,
    reviewCount: 4190,
    image: '/src/assets/images/input_studio_microphone_1796254652888.jpg',
    imageAlt: 'Matte black dynamic USB-C studio microphone on weighted brushed steel desk stand',
    deliveryText: 'FREE delivery Friday, Dec 4',
    availability: 'In Stock',
    shortDescription: 'Dual USB-C and XLR dynamic capsule with onboard DSP denoiser and voice isolation.',
    fullDescription:
      'Built for clear vocal capture in untreated rooms, the Shure MV7+ pairs a directional cardioid dynamic capsule with hybrid USB-C digital and XLR analog outputs. Built-in real-time denoising and auto-level gain keep speech balanced from whisper to broadcast.',
    highlights: [
      'Voice Isolation Technology focuses on vocal frequencies and rejects room echo',
      'Simultaneous USB-C (24-bit / 48 kHz) digital and balanced XLR analog outputs',
      'Onboard real-time DSP with digital popper stopper and 3-band EQ',
      'Zero-latency 3.5 mm headphone monitor jack built into rear housing',
    ],
    variantLabel: 'Bundle',
    variants: [
      { label: 'Microphone + Weighted Desk Stand', value: 'desk-stand' },
      { label: 'Microphone + Boom Arm Kit', value: 'boom-arm' },
    ],
    specs: [
      { label: 'Transducer Type', value: 'Dynamic (Moving Coil)' },
      { label: 'Polar Pattern', value: 'Unidirectional (Cardioid)' },
      { label: 'Frequency Response', value: '50 Hz – 16,000 Hz' },
      { label: 'A/D Converter', value: '24-bit / 48 kHz Digital USB-C' },
      { label: 'Max SPL', value: '128 dB SPL' },
      { label: 'Weight', value: '573.5 g (Mic Only)' },
    ],
    reviews: [
      {
        author: 'Jordan Patel',
        role: 'Podcast Producer',
        rating: 5,
        date: 'November 19, 2026',
        title: 'Clean studio vocal presence without acoustic foam',
        comment:
          'Even in a hardwood office with HVAC noise, the cardioid pickup and onboard denoiser isolate voice cleanly over USB-C.',
      },
      {
        author: 'Claire Moreau',
        role: 'Software Architect',
        rating: 5,
        date: 'October 11, 2026',
        title: 'Plug-and-play clarity on both Mac and Linux',
        comment:
          'Zero driver headaches over USB-C, and having the XLR port gives me headroom if I move to an external audio interface later.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Shure+MV7%2B+Podcast+Microphone',
  },
  {
    id: 'dell-ultrasharp-27-4k',
    name: 'Dell UltraSharp 27 4K IPS Black Hub Monitor',
    brand: 'Dell',
    category: 'output',
    deviceType: '4K Display Monitor',
    ioDirection: 'Computer to Human · High-DPI Visual Output',
    price: 549.0,
    listPrice: 649.0,
    rating: 4.9,
    reviewCount: 6280,
    image: '/src/assets/images/output_creator_monitor_1796254652889.jpg',
    imageAlt: 'Ultra-thin bezel 27-inch 4K IPS computer monitor on silver aluminum stand',
    deliveryText: 'FREE delivery Friday, Dec 4',
    availability: 'In Stock',
    shortDescription: '3840 × 2160 IPS Black panel with 2000:1 contrast, 98% DCI-P3, and 90W USB-C hub.',
    fullDescription:
      'Engineered for razor-sharp typography and color-critical visual output, this 27-inch 4K monitor uses IPS Black technology for 2,000:1 native contrast—twice that of standard IPS—while powering laptops and peripherals over a single 90W Thunderbolt / USB-C cable.',
    highlights: [
      '3840 × 2160 UHD resolution at 163 PPI for crisp code and studio imagery',
      'IPS Black panel delivers 2,000:1 contrast ratio and 98% DCI-P3 color gamut',
      'Integrated 90W USB-C power delivery, Gigabit RJ45 Ethernet, and KVM switch',
      'Full height, tilt, swivel, and 90° pivot ergonomics with flicker-free backlight',
    ],
    variantLabel: 'Stand Configuration',
    variants: [
      { label: 'Ergonomic Aluminum Stand', value: 'standard-stand' },
      { label: 'Dual-Arm VESA Kit', value: 'vesa-arm' },
    ],
    specs: [
      { label: 'Panel Resolution', value: '3840 × 2160 (4K UHD) · 163 PPI' },
      { label: 'Contrast & Brightness', value: '2,000:1 Static · 400 cd/m²' },
      { label: 'Color Coverage', value: '100% sRGB · 98% DCI-P3 (ΔE < 2)' },
      { label: 'Refresh Rate', value: '60 Hz / 5 ms Gray-to-Gray' },
      { label: 'Video Inputs', value: 'USB-C (DP 1.4), HDMI 2.0, DP 1.4' },
      { label: 'Power Delivery', value: '90 W USB-C Upstream Charging' },
    ],
    reviews: [
      {
        author: 'Nadia Lindqvist',
        role: 'Colorist & Editor',
        rating: 5,
        date: 'November 25, 2026',
        title: 'IPS Black makes dark UIs look noticeably deeper',
        comment:
          'Text scaling at 4K on 27 inches is pinpoint sharp, and the built-in Ethernet + 90W USB-C keeps my desk down to a single cable.',
      },
      {
        author: 'Thomas Gallagher',
        role: 'Full-Stack Developer',
        rating: 5,
        date: 'November 4, 2026',
        title: 'Built-in KVM switches seamlessly between two machines',
        comment:
          'Keyboard and mouse follow the active video input automatically. Best productivity monitor I have owned.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Dell+UltraSharp+27+4K+USB-C+Hub+Monitor',
  },
  {
    id: 'sony-wh-1000xm5',
    name: 'Sony WH-1000XM5 Wireless Studio Headphones',
    brand: 'Sony',
    category: 'output',
    deviceType: 'Over-Ear Headphones',
    ioDirection: 'Computer to Human · Acoustic Audio Output',
    price: 328.0,
    listPrice: 399.99,
    rating: 4.8,
    reviewCount: 15840,
    image: '/src/assets/images/output_studio_headphones_1796254653852.jpg',
    imageAlt: 'Matte silver-gray over-ear wireless studio headphones on light gray stone surface',
    deliveryText: 'FREE delivery Tomorrow, Dec 3',
    availability: 'In Stock',
    shortDescription: '30 mm carbon-fiber acoustic drivers with LDAC Hi-Res audio and 8-mic noise cancellation.',
    fullDescription:
      'Delivering balanced, low-distortion personal audio output across wired 3.5 mm and LDAC Bluetooth connections, the WH-1000XM5 pairs custom 30 mm carbon-fiber composite drivers with industry-leading dual-processor active noise cancellation.',
    highlights: [
      'Custom 30 mm carbon-fiber dome drivers for clean mids and tight low-end',
      'LDAC Hi-Res Wireless codec plus passive 3.5 mm studio cable included',
      'Dual QN1 + V1 processors with 8 microphones suppress ambient office noise',
      'Up to 30 hours continuous playback with 3-minute USB-PD rapid top-up',
    ],
    variantLabel: 'Colorway',
    variants: [
      { label: 'Platinum Silver', value: 'silver' },
      { label: 'Midnight Black', value: 'black' },
    ],
    specs: [
      { label: 'Driver Unit', value: '30 mm Carbon-Fiber Dome' },
      { label: 'Frequency Response', value: '4 Hz – 40,000 Hz (Wired/LDAC)' },
      { label: 'Wireless Codecs', value: 'LDAC, AAC, SBC (Multipoint BT 5.2)' },
      { label: 'Battery Endurance', value: '30 hrs (ANC On) · 40 hrs (ANC Off)' },
      { label: 'Impedance', value: '48 Ω (Powered On Wired)' },
      { label: 'Weight', value: '250 g' },
    ],
    reviews: [
      {
        author: 'Rachel Kim',
        role: 'Audio Designer',
        rating: 5,
        date: 'November 21, 2026',
        title: 'Effortless comfort for 8-hour workdays',
        comment:
          'At 250 grams with soft earcups, clamping force never bothers my glasses. Multipoint Bluetooth hops cleanly between desktop and phone.',
      },
      {
        author: 'Owen Mercer',
        role: 'Backend Engineer',
        rating: 5,
        date: 'October 19, 2026',
        title: 'Blocks open-office chatter completely',
        comment:
          'Acoustic clarity is crisp even at low volume, and plugging in the 3.5 mm cable gives zero-latency monitoring when editing.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Sony+WH-1000XM5+Wireless+Headphones',
  },
  {
    id: 'brother-hl-l2395dw',
    name: 'Brother HL-L2395DW Compact Wireless Laser Printer',
    brand: 'Brother',
    category: 'output',
    deviceType: 'Wireless Laser Printer',
    ioDirection: 'Computer to Human · Hard-Copy Document Output',
    price: 189.99,
    listPrice: 229.99,
    rating: 4.7,
    reviewCount: 9310,
    image: '/src/assets/images/output_laser_printer_1796254654794.jpg',
    imageAlt: 'Compact matte white and dark charcoal wireless laser printer with paper tray',
    deliveryText: 'FREE delivery Saturday, Dec 5',
    availability: 'In Stock',
    shortDescription: '36 ppm crisp monochrome laser output with automatic duplexing, Wi-Fi, and AirPrint.',
    fullDescription:
      'Built for reliable hard-copy output without dried ink cartridges, the Brother HL-L2395DW produces sharp 2400 × 600 dpi laser text at up to 36 pages per minute with automatic two-sided printing, dual-band Wi-Fi, and driverless AirPrint / Mopria support.',
    highlights: [
      'Fast 36 pages-per-minute laser engine with 8.5-second first-page-out time',
      'Automatic duplex (two-sided) printing cuts paper consumption in half',
      '250-sheet enclosed dust-free tray handles Letter, Legal, and envelopes',
      'Wireless Wi-Fi Direct, AirPrint, Mopria, and high-speed USB 2.0 interface',
    ],
    variantLabel: 'Toner Pack',
    variants: [
      { label: 'Printer + Starter Toner (700 pages)', value: 'starter' },
      { label: 'Printer + High-Yield TN-760 (3,000 pages)', value: 'high-yield' },
    ],
    specs: [
      { label: 'Print Engine', value: 'Monochrome Electrophotographic Laser' },
      { label: 'Print Speed', value: 'Up to 36 ppm (Letter)' },
      { label: 'Maximum Resolution', value: '2400 × 600 dpi' },
      { label: 'Paper Capacity', value: '250-Sheet Input Tray + Manual Slot' },
      { label: 'Interfaces', value: '802.11b/g/n Wi-Fi, NFC, USB 2.0' },
      { label: 'Dimensions & Weight', value: '410 × 398 × 272 mm · 10.3 kg' },
    ],
    reviews: [
      {
        author: 'Samuel Ortiz',
        role: 'Operations Director',
        rating: 5,
        date: 'November 17, 2026',
        title: 'Never dries out even if you print once a month',
        comment:
          'Switched away from inkjet after constant clogged nozzles. This laser unit wakes from sleep in seconds and prints crisp contracts every time.',
      },
      {
        author: 'Priya Nair',
        role: 'University Researcher',
        rating: 5,
        date: 'October 29, 2026',
        title: 'Auto-duplex and AirPrint worked immediately',
        comment:
          'Connected to home Wi-Fi in two minutes and prints double-sided research papers cleanly from both macOS and iPadOS.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Brother+HL-L2395DW+Wireless+Laser+Printer',
  },
  {
    id: 'logitech-brio-4k-webcam',
    name: 'Logitech Brio 4K Ultra HD Pro Webcam',
    brand: 'Logitech',
    category: 'input',
    deviceType: '4K Optical Webcam',
    ioDirection: 'Human to Computer · Live Video & Facial IR Input',
    price: 169.99,
    listPrice: 199.99,
    rating: 4.8,
    reviewCount: 11240,
    image: '/src/assets/images/input_4k_webcam_1796255072823.jpg',
    imageAlt: 'Matte black 4K USB-C computer webcam with glass optical lens and brushed aluminum monitor clip',
    deliveryText: 'FREE delivery Tomorrow, Dec 3',
    availability: 'In Stock',
    shortDescription: '4K Ultra HD optical sensor with RightLight 3 HDR, 5x digital zoom, and Windows Hello IR.',
    fullDescription:
      'Designed for crystal-clear video input in challenging studio or home-office lighting, the Logitech Brio 4K pairs a precision glass lens and Sony STARVIS-class HDR processing with dual omnidirectional microphones and infrared facial recognition over high-speed USB-C.',
    highlights: [
      '4K UHD (3840 × 2160) capture at 30 fps or smooth 1080p at 60 fps',
      'RightLight 3 with HDR automatically balances backlit windows and low light',
      'Selectable 65°, 78°, and 90° diagonal field of view with 5x HD zoom',
      'Integrated infrared sensor supports fast Windows Hello biometric sign-in',
    ],
    variantLabel: 'Mount & Cable',
    variants: [
      { label: 'Monitor Clip + USB-C Cable', value: 'standard-clip' },
      { label: 'Desktop Tripod + Privacy Cover', value: 'tripod-kit' },
    ],
    specs: [
      { label: 'Input Resolution', value: '3840 × 2160 @ 30 fps / 1080p @ 60 fps' },
      { label: 'Field of View', value: '65° / 78° / 90° Adjustable' },
      { label: 'Focus & Zoom', value: 'Autofocus · 5x Digital Zoom' },
      { label: 'Integrated Audio', value: 'Dual Omnidirectional Mics (1 m range)' },
      { label: 'Interface', value: 'USB 3.0 Type-C (UVC Plug & Play)' },
      { label: 'Dimensions & Weight', value: '102 × 27 × 27 mm · 63 g' },
    ],
    reviews: [
      {
        author: 'Maya Lin',
        role: 'Remote Engineering Lead',
        rating: 5,
        date: 'November 24, 2026',
        title: 'Handles harsh window backlight effortlessly',
        comment:
          'Switching to 65-degree FOV frames just my desk area cleanly, and Windows Hello logs me in instantly every morning.',
      },
      {
        author: 'Trevor Brooks',
        role: 'Video Educator',
        rating: 5,
        date: 'November 8, 2026',
        title: 'Sharp 60 fps motion for live demonstrations',
        comment:
          'Zero compression artifacts over USB-C and the weighted aluminum clip sits rock solid on thin-bezel 4K displays.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Logitech+Brio+4K+Webcam',
  },
  {
    id: 'wacom-intuos-pro-medium',
    name: 'Wacom Intuos Pro Medium Creative Pen Tablet',
    brand: 'Wacom',
    category: 'input',
    deviceType: 'Graphics Pen Tablet',
    ioDirection: 'Human to Computer · 8,192-Level Stylus & Touch Input',
    price: 349.95,
    listPrice: 379.95,
    rating: 4.8,
    reviewCount: 5490,
    image: '/src/assets/images/input_drawing_tablet_1796255072935.jpg',
    imageAlt: 'Ultra-thin anodized black creative pen graphics tablet with aluminum dial ring and stylus',
    deliveryText: 'FREE delivery Friday, Dec 4',
    availability: 'In Stock',
    shortDescription: '8,192 pressure levels, ±60° tilt recognition, multi-touch surface, and Pro Pen 2 stylus.',
    fullDescription:
      'Built for illustrators, photo retouchers, and CAD sculptors, the Wacom Intuos Pro Medium captures nuanced hand pressure and tilt angle with virtually zero lag via electromagnetic resonance—requiring no battery inside the Pro Pen 2 stylus.',
    highlights: [
      'Wacom Pro Pen 2 delivers 8,192 pressure levels and ±60° tilt sensitivity',
      'Battery-free electromagnetic resonance stylus with 10 replacement nibs',
      '8 customizable ExpressKeys and machined Touch Ring for brush sizing & zoom',
      'Multi-touch gesture surface with USB-C and integrated Bluetooth wireless',
    ],
    variantLabel: 'Surface Texture',
    variants: [
      { label: 'Medium Tablet (Standard Sheet)', value: 'standard' },
      { label: 'Medium + Smooth Texture Sheet', value: 'smooth-sheet' },
    ],
    specs: [
      { label: 'Active Input Area', value: '224 × 148 mm (8.7 × 5.8 in)' },
      { label: 'Pressure Levels', value: '8,192 Levels (Pen Tip & Eraser)' },
      { label: 'Resolution', value: '5,080 LPI (Lines Per Inch)' },
      { label: 'Tilt Recognition', value: '±60 Levels' },
      { label: 'Connectivity', value: 'USB-C / Bluetooth 4.2' },
      { label: 'Dimensions & Weight', value: '338 × 219 × 8 mm · 700 g' },
    ],
    reviews: [
      {
        author: 'Sofia Alvarez',
        role: 'Concept Illustrator',
        rating: 5,
        date: 'November 20, 2026',
        title: 'Natural pen friction and zero cursor wobble',
        comment:
          'Pressure curves feel predictable from hairline strokes to full opacity. The aluminum dial saves constant keyboard reaching.',
      },
      {
        author: 'Kenji Takahashi',
        role: '3D Character Artist',
        rating: 5,
        date: 'October 27, 2026',
        title: 'Indispensable for ZBrush sculpting',
        comment:
          '8mm thin anodized deck sits right next to my mechanical keyboard without crowding the desk.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Wacom+Intuos+Pro+Medium',
  },
  {
    id: 'audioengine-a2-plus-wireless',
    name: 'Audioengine A2+ Wireless Powered Desktop Speakers',
    brand: 'Audioengine',
    category: 'output',
    deviceType: 'Desktop Studio Speakers',
    ioDirection: 'Computer to Human · Nearfield Stereo Audio Output',
    price: 269.0,
    listPrice: 299.0,
    rating: 4.8,
    reviewCount: 4860,
    image: '/src/assets/images/output_studio_speakers_1796255073664.jpg',
    imageAlt: 'Pair of compact charcoal and walnut powered desktop studio monitor speakers on neutral stone',
    deliveryText: 'FREE delivery Friday, Dec 4',
    availability: 'In Stock',
    shortDescription: '60W Class-AB powered monitors with aramid fiber woofers, 24-bit USB DAC, and aptX Bluetooth.',
    fullDescription:
      'Engineered to bring full-range nearfield stereo output to compact desks, the Audioengine A2+ Wireless pairs hand-built acoustically braced cabinets, 2.75-inch aramid fiber woofers, and silk dome tweeters with an integrated 24-bit USB audio DAC and aptX Bluetooth receiver.',
    highlights: [
      '60W peak Class-AB analog amplification built directly into the left speaker',
      '2.75" woven aramid fiber woofers and 0.75" silk dome tweeters',
      'Direct USB audio input bypasses noisy motherboard sound cards via 24-bit DAC',
      'Bluetooth aptX wireless, dual RCA, 3.5 mm AUX, and dedicated subwoofer output',
    ],
    variantLabel: 'Cabinet Finish',
    variants: [
      { label: 'Satin Black / Walnut Trim', value: 'black-walnut' },
      { label: 'Matte White', value: 'matte-white' },
    ],
    specs: [
      { label: 'Amplifier Power', value: '60 W Peak (15 W RMS per channel)' },
      { label: 'Drivers', value: '2.75" Aramid Woofer · 0.75" Silk Tweeter' },
      { label: 'Frequency Response', value: '65 Hz – 22 kHz (±2.0 dB)' },
      { label: 'Audio Inputs', value: 'USB DAC, aptX Bluetooth, 3.5 mm, RCA' },
      { label: 'Signal-to-Noise Ratio', value: '> 95 dB (Typical A-weighted)' },
      { label: 'Weight (Pair)', value: '3.0 kg Total' },
    ],
    reviews: [
      {
        author: 'Liam O’Connor',
        role: 'Video Editor',
        rating: 5,
        date: 'November 18, 2026',
        title: 'Remarkably wide stereo imaging for a 6-inch tall speaker',
        comment:
          'Plugging straight into USB-C cleared up all the ground hum I used to hear through my monitor jack. Vocals and dialogue sit right in the center.',
      },
      {
        author: 'Grace Park',
        role: 'Architect',
        rating: 5,
        date: 'November 1, 2026',
        title: 'Clean walnut finish and effortless Bluetooth switching',
        comment:
          'Takes up almost zero desk space beneath my 27-inch monitor while sounding far richer than a soundbar.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=Audioengine+A2%2B+Wireless+Desktop+Speakers',
  },
  {
    id: 'benq-gv31-1080p-projector',
    name: 'BenQ GV31 Full HD Portable LED Projector',
    brand: 'BenQ',
    category: 'output',
    deviceType: 'Portable LED Projector',
    ioDirection: 'Computer to Human · Large-Format Visual Projection Output',
    price: 499.0,
    listPrice: 549.0,
    rating: 4.7,
    reviewCount: 1920,
    image: '/src/assets/images/output_led_projector_1796255073852.jpg',
    imageAlt: 'Compact matte white and slate gray portable 1080p LED projector on tilting aluminum stand',
    deliveryText: 'FREE delivery Saturday, Dec 5',
    availability: 'In Stock',
    shortDescription: '1080p Full HD projection up to 120 inches with 135° tilt base, USB-C DisplayPort, and HDMI.',
    fullDescription:
      'Turning any clean wall or ceiling into a 100-inch workstation or screening display, the BenQ GV31 outputs crisp 1920 × 1080 Full HD imagery via an integrated 135° aluminum tilt stand, autofocus, auto vertical keystone, and single-cable USB-C DisplayPort connectivity.',
    highlights: [
      'True 1920 × 1080 Full HD DLP projection up to 120 inches diagonal',
      '300 ANSI Lumens LED light engine rated for 30,000 hours in Eco mode',
      'Integrated 135° tilting aluminum base with instant autofocus & auto keystone',
      'USB-C (DisplayPort Alt Mode + PD), HDMI 1.4b, and 16W 2.1-channel speaker',
    ],
    variantLabel: 'Bundle',
    variants: [
      { label: 'Projector + Aluminum Tilt Stand', value: 'standard' },
      { label: 'Projector + Padded Travel Case', value: 'travel-case' },
    ],
    specs: [
      { label: 'Native Resolution', value: '1920 × 1080 (Full HD 1080p)' },
      { label: 'Brightness & Contrast', value: '300 ANSI Lumens · 100,000:1 FOFO' },
      { label: 'Screen Size Range', value: '30" – 120" (98% Rec.709)' },
      { label: 'Light Source Life', value: '20,000 hrs Normal · 30,000 hrs Eco' },
      { label: 'Inputs', value: 'USB-C (DP Alt Mode), HDMI 1.4b, USB-A' },
      { label: 'Weight', value: '1.7 kg' },
    ],
    reviews: [
      {
        author: 'Daniel Foster',
        role: 'Creative Director',
        rating: 5,
        date: 'November 15, 2026',
        title: 'Autofocus works in two seconds after moving it',
        comment:
          'Used it in client review rooms off a single USB-C cable from my laptop. The tilting stand means we never stack books underneath anymore.',
      },
      {
        author: 'Nina Kowalski',
        role: 'Industrial Designer',
        rating: 5,
        date: 'October 22, 2026',
        title: 'Crisp 1080p presentation text even on matte walls',
        comment:
          'Colors stay accurate and the built-in 2.1 speaker is surprisingly full when traveling without external monitors.',
      },
    ],
    amazonUrl: 'https://www.amazon.com/s?k=BenQ+GV31+1080p+Portable+LED+Projector',
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
