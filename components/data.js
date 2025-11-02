// components/data/programsData.js

import {
  Shield,
  Dumbbell,
  Heart,
  Zap,
  Target,
  TrendingUp,
  Award,
} from "lucide-react";

// components/data/navigationData.js

export const navLinks = [
  { 
    id: 1,
    name: 'HOME', 
    href: '#home', 
    active: true 
  },
  { 
    id: 2,
    name: 'ABOUT', 
    href: '#about', 
    active: false 
  },
  { 
    id: 3,
    name: 'PROGRAMS', 
    href: '#programs', 
    active: false 
  },
  { 
    id: 5,
    name: 'SUBSCRIPTION', 
    href: '#pricing', 
    active: false, 
    
  },
  { 
    id: 4,
    name: 'EVENTS', 
    href: '#events', 
    active: false 
  },
  { 
    id: 6,
    name: 'BLOG', 
    href: '#blog', 
    active: false 
  },
  { 
    id: 7,
    name: 'CONTACT', 
    href: '#contact', 
    active: false 
  },
];

// Site branding data
export const siteConfig = {
  name: 'DragonDojo',
  logo: {
    icon: 'shield', // shield icon identifier
    bgColor: 'bg-orange-500'
  }
};

export const programsData = [
  {
    id: 1,
    icon: Dumbbell,
    title: "Lesson of Karate",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 2,
    icon: Shield,
    title: "Kickboxing",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 3,
    icon: Target,
    title: "Self Defense",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 4,
    icon: TrendingUp,
    title: "Lesson of Karate",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 5,
    icon: Zap,
    title: "Kickboxing",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 6,
    icon: Heart,
    title: "Kickboxing",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 7,
    icon: Award,
    title: "Self Defense",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
  {
    id: 8,
    icon: Shield,
    title: "Increase Strength",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc aliquam ex nec ex egestas.",
  },
];


export const programsCardsData = [
  {
    id: 1,
    number: "01",
    title: "Dojo Training",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam venenatis imperdiet tortor sodales vulputate.",
    image: "/front.jpg",
    imagePosition: "left"
  },
  {
    id: 2,
    number: "02",
    title: "Kata & Techniques",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam venenatis imperdiet tortor sodales vulputate.",
    image: "/kata.jpg",
    imagePosition: "right"
  },
  {
    id: 3,
    number: "03",
    title: "Bushido Spirit",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam venenatis imperdiet tortor sodales vulputate.",
    image: "/Bushido.jpg",
    imagePosition: "right"
  },
  {
    id: 4,
    number: "04",
    title: "Kumite Sessions",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam venenatis imperdiet tortor sodales vulputate.",
    image: "/kumte.jpg",
    imagePosition: "left"
  }
];

// components/data/pricingData.js

export const pricingData = [
  {
    id: 1,
    name: "Basic Plan",
    price: 29,
    featured: false,
    features: [
      { text: "Access to all classes", included: true },
      { text: "Community support", included: true },
      { text: "Exclusive member", included: true },
      { text: "Free trial for 7 days", included: false },
      { text: "1 personal training session", included: true },
      { text: "Monthly progress tracking", included: true },
      { text: "24/7 online access", included: true },
      { text: "24/Hours Gym Services", included: false }
    ]
  },
  {
    id: 2,
    name: "Premium Plan",
    price: 49,
    featured: true,
    features: [
      { text: "Access to all classes", included: true },
      { text: "Community support", included: true },
      { text: "Exclusive member", included: true },
      { text: "Free trial for 7 days", included: true },
      { text: "1 personal training session", included: true },
      { text: "Monthly progress tracking", included: true },
      { text: "24/7 online access", included: true },
      { text: "24/Hours Gym Services", included: true }
    ]
  },
  {
    id: 3,
    name: "Standard Plan",
    price: 39,
    featured: false,
    features: [
      { text: "Access to all classes", included: true },
      { text: "Community support", included: true },
      { text: "Exclusive member", included: true },
      { text: "Free trial for 7 days", included: false },
      { text: "1 personal training session", included: true },
      { text: "Monthly progress tracking", included: true },
      { text: "24/7 online access", included: true },
      { text: "24/Hours Gym Services", included: false }
    ]
  }
];

// Additional trust indicators
export const trustIndicators = [
  { text: "No hidden fees", icon: "check" },
  { text: "Cancel anytime", icon: "check" },
  { text: "Money-back guarantee", icon: "check" }
];

// components/data/eventsData.js

export const eventsData = [
  {
    id: 1,
    title: "Karate Grand Prix Ostrava",
    date: "Thu Jan, 2025",
    time: "12:00 PM",
    image: "/kumte.jpg"
  },
  {
    id: 2,
    title: "Martial Arts Championship",
    date: "Thu Jan, 2025",
    time: "12:00 PM",
    image: "/gloves.jpg"
  },
  {
    id: 3,
    title: "Karate Masters Event",
    date: "Thu Jan, 2025",
    time: "12:00 PM",
    image: "/banner.jpg"
  }
];

// components/data/teamData.js

export const teamData = [
  {
    id: 1,
    name: "Sara Lee",
    title: "SR. MARTIAL ARTS",
    image: "/femaleTeacher.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#"
    }
  },
  {
    id: 2,
    name: "Savanna Hahn",
    title: "STRENGTH TRAINERS",
    image: "/femaleTeacher2.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#"
    }
  },
  {
    id: 3,
    name: "Mike Johnson",
    title: "SELF-DEFENSE EXPERT",
    image: "/maleTeacher.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#"
    }
  },
  {
    id: 4,
    name: "Leilani Smitham",
    title: "PUNCHING EXPERTS",
    image: "/maleTeacher2.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#"
    }
  }
];

// components/data/statsData.js

export const statsData = [
  { 
    id: 1,
    number: "1,500+", 
    label: "Happy Students" 
  },
  { 
    id: 2,
    number: "250+", 
    label: "Expert Trainers" 
  },
  { 
    id: 3,
    number: "50+", 
    label: "Martial Arts Programs" 
  },
  { 
    id: 4,
    number: "100+", 
    label: "Awards Won" 
  }
];

// components/data/newsData.js

export const newsData = [
  {
    id: 1,
    title: "Martial Arts: A Journey of Discipline and Self-Discovery",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover how martial arts transforms lives through discipline and dedication.",
    date: "18 August, 2025",
    author: "Admin",
    image: "/first.jpg",
    slug: "martial-arts-journey-discipline-self-discovery"
  },
  {
    id: 2,
    title: "Keeping heart at home while training",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Learn how to balance family life with your martial arts training journey.",
    date: "18 August, 2025",
    author: "Admin",
    image: "/training.jpg",
    slug: "keeping-heart-at-home-while-training"
  },
  {
    id: 3,
    title: "Martial Arts: A Journey of Discipline and Self-Discovery",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore the mental and physical benefits of martial arts practice.",
    date: "18 August, 2025",
    author: "Admin",
    image: "/diciplne.jpg",
    slug: "martial-arts-discipline-journey"
  },
  {
    id: 4,
    title: "Recovery and Wellness in Martial Arts",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Understanding the importance of recovery in martial arts training.",
    date: "18 August, 2025",
    author: "Admin",
    image: "/recovery.jpg",
    slug: "recovery-wellness-martial-arts"
  }
];