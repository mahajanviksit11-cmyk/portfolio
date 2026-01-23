import { Icons } from "@/components/icons";
import { CircleUser } from "lucide-react";

export const DATA = {
  name: "Viksit Mahajan",
  initials: "VM",
  url: "https://www.linkedin.com/in/viksit-mahajan-7a20b1262/",
  location: "Gurugram, India",
  locationLink: "",
  description:
    "Entrepreneurial studies | Growth strategist | Business development specialist",
  summary:
    "I am deeply fascinated by the world of startups and the people who build them. Through learning about startups and working closely with them, I’ve developed insights into how businesses are built, scaled, and sustained. My curiosity drives me to explore why certain startups fail while others succeed, how different scaling strategies work—from blitzscaling to sustainable growth—and how business models and human behavior shape outcomes. I am passionate about sharing these learnings while continuously learning more.",
  summary2:
    "You can connect with me on [LinkedIn](https://www.linkedin.com/in/viksit-mahajan-7a20b1262/) to discuss startups, growth strategies, and business development.",
  avatarUrl: "/profile/me.jpeg",
  skills: [
    "Influencer Marketing",
    "Social Media Marketing",
    "Content Strategy",
    "Business Development",
    "Growth Strategy",
    "Event Planning",
    "Communication",
    "Operations Management",
    "Team Leadership",
    "Analytics",
  ],
  navbar: [
    { href: "https://drive.google.com/file/d/1q5_xISdw1LBHjAVn0Gb2CG8L7kBn5JoV/view?usp=sharing", icon: CircleUser, label: "Resume" },
  ],
  contact: {
    email: "mahajanviksit11@gmail.com",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/viksit-mahajan-7a20b1262/",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Grynow - Influencer Marketing Agency",
      badges: [],
      href: "",
      location: "On-site, India",
      title: "Influencer Marketer",
      logoUrl: "",
      start: "Jun 2025",
      end: "Aug 2025",
      description: [
        "Executed influencer campaigns for major brands including **Flipkart**, **Cashfree Payments**, **Royaloak**, and **Groviva**, driving brand awareness and engagement.",
        "Ran **data-driven campaigns** across Instagram and YouTube using metrics like **Engagement Rate**, **CTR**, **CPV**, **Average View Duration**, and **Watch Time**.",
        "Initiated outreach to **international markets**, primarily UAE, coordinating with marketing managers and decision-makers.",
        "Negotiated deals with **Macro, Micro, and Nano influencers** across PAN India.",
        "Advised brands on campaign strategy and execution to maximize **ROI**."
      ],
    },
    {
      company: "Skillhub Online Games Federation",
      badges: [],
      href: "",
      location: "On-site, India",
      title: "Logistics Operations Specialist",
      logoUrl: "",
      start: "Mar 2025",
      end: "May 2025",
      description: [
        "Played a key role in organizing a large-scale gaming event across **North & East India** featuring icons like **Kapil Dev**, **Koneru Humpy**, **Siddharth Kannan**, and **RJ Naved**.",
        "Led and coordinated a **25+ member team** managing logistics, operations, and player relations.",
        "Conducted **120+ onboarding calls** to streamline player participation and resolve queries.",
        "Collaborated with cross-functional teams across cities to ensure seamless execution."
      ],
    },
    {
      company: "Laxayan Labs",
      badges: [],
      href: "",
      location: "On-site, India",
      title: "Content Strategist",
      logoUrl: "",
      start: "Apr 2024",
      end: "Nov 2024",
      description: [
        "Crafted and optimized startup founders’ **LinkedIn profiles**, positioning them as leaders within their industries.",
        "Achieved an average **150% increase in engagement** and **2x profile reach** within three months.",
        "Designed tailored content strategies including **carousels**, **text posts**, and **long-form insights** aligned with LinkedIn’s algorithm.",
        "Balanced educational, motivational, and industry-specific content to build authority and relatability.",
        "Used analytics to refine strategies and drive measurable growth."
      ],
    },
    {
      company: "GCEC Global Foundation",
      badges: [],
      href: "",
      location: "Hybrid",
      title: "Chief Administrative Officer",
      logoUrl: "",
      start: "Nov 2023",
      end: "Apr 2024",
      description: [
        "Acted as the primary point of contact between faculty and **60+ students**, streamlining communication.",
        "Managed **3+ student-led projects**, including development of startup pitch decks.",
        "Organized and conducted **weekly council meetings** to drive strategic discussions."
      ],
    },
  ],

  education: [
  {
    school: "K.R. Mangalam University",
    href: "https://krmangalam.edu.in/",
    degree: "BBA - Entrepreneurship, Entrepreneurship/Entrepreneurial Studies",
    logoUrl: "",
    start: "2024",
    end: "2024",
  },
  {
    school: "Dayanand Public School",
    href: "https://dpsshimla.org/",
    degree: "Class 12th",
    logoUrl: "",
    start: "",
    end: "",
  },
],


  projects: {
    delivered: [],
    personal: [],
  },

certificates: [
  {
    title: "Football Zonal Level Championship",
    dates: "2023",
    location: "",
    description: "Winner, Interschool Football Championship",
    image: "",
    links: "",
  },
  {
    title: "Hackathon – GCEC Global Foundation",
    dates: "2023",
    location: "",
    description: "Runners-up",
    image: "",
    links: "",
  },
  {
    title: "Microsoft Excel",
    dates: "2022",
    location: "",
    description: "Udemy",
    image: "",
    links: "",
  }
],
} as const;
