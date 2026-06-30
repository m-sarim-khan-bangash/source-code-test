import {
  FiShield,
  FiClock,
  FiMonitor,
  FiUsers,
  FiLock,
  FiHome,
} from "react-icons/fi";

export const heroData = {
  title: "Protect What",
  highlight: "Matters Most.",
  description:
    "Professional security guard services tailored for corporations, events, residential communities, and critical infrastructure. We don’t just guard — we deter, detect, and respond.",

  buttons: [
    {
      label: "GET A SECURITY PLAN",
      type: "primary",
    },
    {
      label: "OUR SERVICES →",
      type: "secondary",
    },
  ],

  images: {
    bg: "/images/bg_vector.png",
    vector: "/images/vector.png",
    hero: "/images/hero_img.png",
  },
};

export const services = [
  {
    number: "01",
    icon: FiShield,
    title: "Static Security Guards",
    description:
      "Round-the-clock uniformed officers stationed at your premises to deter unauthorized access, monitor entry points, and enforce site protocols.",
  },

  {
    number: "02",
    icon: FiClock,
    title: "Mobile Patrol Services",
    description:
      "Scheduled and randomized vehicle patrols covering multiple locations. Visible deterrence with detailed incident logs after every shift.",
  },

  {
    number: "03",
    icon: FiMonitor,
    title: "CCTV & Remote Monitoring",
    description:
      "24/7 live surveillance monitoring by trained analysts from our command center.",
  },

  {
    number: "04",
    icon: FiUsers,
    title: "Event Security",
    description:
      "Crowd management, access control, and VIP protection for corporate events, concerts, exhibitions, and private gatherings.",
  },

  {
    number: "05",
    icon: FiLock,
    title: "Armed Security Officers",
    description:
      "Licensed armed personnel for high-risk environments requiring elevated security.",
  },

  {
    number: "06",
    icon: FiHome,
    title: "Residential & HOA Security",
    description:
      "Community security programs covering gated neighborhoods, apartments, and residential estates.",
  },
];

export const stats = [
  {
    number: "20+",
    label: "YEARS OF EXPERIENCE",
  },
  {
    number: "850+",
    label: "TRAINED OFFICERS",
  },
  {
    number: "1,200+",
    label: "SITES PROTECTED",
  },
  {
    number: "99.8%",
    label: "CLIENT RETENTION RATE",
  },
];


export const security_stats = [
    {
      number: "3 MIN",
      label: "AVERAGE RESPONSE TIME",
    },
    {
      number: "ZERO",
      label: "UNMONITORED SHIFTS",
    },
    {
      number: "ISO",
      label: "9001 CERTIFIED",
    },
    {
      number: "24/7",
      label: "CLIENT SUPPORT LINE",
    },
  ];

  export const features = [
    {
      title: "Rigorous Vetting & Training",
      description:
        "All officers undergo background verification, physical assessment, legal training, and site-specific briefings before deployment.",
    },
    {
      title: "Fully Licensed & Insured",
      description:
        "We carry comprehensive liability coverage. All operations comply with national security licensing requirements.",
    },
    {
      title: "Customized Security Assessments",
      description:
        "No two sites are the same. We conduct on-site risk assessments and build tailored security plans.",
    },
    {
      title: "Transparent Reporting",
      description:
        "Digital incident logs, shift reports, and performance dashboards delivered directly to client portals.",
    },
  ];