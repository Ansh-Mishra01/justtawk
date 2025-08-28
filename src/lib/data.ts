import type {
  HomeData,
  Solution,
  Feature,
  Industry,
  PricingPlan,
  ContactInfo,
  DashboardPricingPlan,
} from './types';

import {
  Rocket,
  Zap,
  Clock,
  MessageCircle,
  Palette,
  BotMessageSquare,
  Users,
  LayoutDashboard,
  Lock,
  MessagesSquare,
  LineChart,
  Server,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Landmark,
  ConciergeBell,
  BriefcaseBusiness,
} from 'lucide-react';

export const home: HomeData = {
  hero: {
    headline: 'India’s First Subscription-Based Customer Communication Platform',
    subheadline: 'Communicate on your terms. No contracts. No overspending.',
    cta_primary: 'Start Free Trial',
    cta_secondary: 'Book a Demo',
  },
  stats: [
    { label: 'Tickets Solved', value: '1500+' },
    { label: 'Happy Customers', value: '112+' },
    { label: 'Industries Served', value: '35+' },
    { label: 'LOBs Covered', value: '27%' },
  ],
  why: [
    {
      icon: Rocket,
      title: 'Zero Commitments',
      desc: 'Start & stop anytime.',
    },
    {
      icon: MessagesSquare,
      title: 'Unlimited Communication',
      desc: 'Inbound, outbound, email, chatbots, WhatsApp & more.',
    },
    {
      icon: Clock,
      title: 'Easy Monitoring',
      desc: 'Built-in CRM, call recording, multi-device.',
    },
    {
      icon: Zap,
      title: '24/7 Communication',
      desc: 'Always available, no downtime.',
    },
  ],
};

export const solutions: Solution[] = [
  {
    icon: BotMessageSquare,
    title: 'Live Chat & Automation',
    desc: 'Reduce wait times with bots + live agents.',
  },
  {
    icon: MessageCircle,
    title: 'Unified Inbox',
    desc: 'Handle every channel from one screen.',
  },
  {
    icon: LineChart,
    title: 'Customer Analytics',
    desc: 'Insights into satisfaction, trends & KPIs.',
  },
  {
    icon: Server,
    title: 'Scalable Support',
    desc: 'Handle spikes without extra hiring.',
  },
];

export const features: Feature[] = [
  {
    icon: Palette,
    title: 'Widget Customization',
    desc: 'Match your brand colors & logo.',
  },
  {
    icon: BotMessageSquare,
    title: 'AI Suggestions',
    desc: 'Smart reply recommendations.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    desc: 'Assign, tag, monitor agents.',
  },
  {
    icon: LayoutDashboard,
    title: 'Analytics Dashboard',
    desc: 'Track response times & satisfaction.',
  },
  {
    icon: Lock,
    title: 'Security & Privacy',
    desc: 'All conversations encrypted.',
  },
];

export const industries: Industry[] = [
  {
    icon: 'ShoppingCart',
    title: 'E-commerce',
    usecase: 'Recover abandoned carts via WhatsApp.',
  },
  {
    icon: 'HeartPulse',
    title: 'Healthcare',
    usecase: 'Send appointment reminders.',
  },
  {
    icon: 'GraduationCap',
    title: 'Education',
    usecase: 'Handle admissions queries.',
  },
  {
    icon: 'Landmark',
    title: 'Finance',
    usecase: 'KYC verification & loan support.',
  },
  {
    icon: 'ConciergeBell',
    title: 'Hospitality',
    usecase: 'Booking confirmations & guest feedback.',
  },
  {
    icon: 'BriefcaseBusiness',
    title: 'SaaS',
    usecase: 'Onboarding & customer success automation.',
  },
];

export const pricing: PricingPlan[] = [
  {
    plan: 'Starter',
    price: '₹4,999/month',
    features: [
      'AI call center',
      'Analytics & reporting',
      'Custom branding',
      'Priority support',
    ],
    cta: 'Choose Plan',
  },
  {
    plan: 'Growth',
    price: '₹7,999/month',
    features: [
      'Everything in Starter',
      'Advanced omnichannel',
      'API integrations',
    ],
    cta: 'Choose Plan',
    popular: true,
  },
  {
    plan: 'Enterprise',
    price: 'Custom',
    features: ['Scalable', 'Dedicated support', 'Tailored integrations'],
    cta: 'Contact Sales',
  },
];

export const dashboardPricing: DashboardPricingPlan[] = [
  {
    plan: 'Startup',
    price: '₹7,999',
    features: [
      'Ideal for new businesses',
      'Basic call features',
      'Standard support'
    ],
    cta: 'Subscribe',
  },
  {
    plan: 'Growth',
    price: '₹9,999',
    features: [
      'Perfect for growing teams',
      'Advanced analytics',
      'Priority support'
    ],
    cta: 'Subscribe',
    popular: true,
  },
  {
    plan: 'Enterprise',
    price: '₹12,999',
    features: [
      'For large-scale operations',
      'Dedicated account manager',
      'Custom integrations'
    ],
    cta: 'Subscribe',
  },
];


export const contact: ContactInfo = {
  form: ['name', 'email', 'phone', 'message'],
  email: 'support@justtawk.com',
  phone: {
    IN: '+91-9876543210',
    AE: '+971-501234567',
  },
  offices: {
    india: 'Gurugram, India',
    uae: 'Dubai, UAE',
  },
};
