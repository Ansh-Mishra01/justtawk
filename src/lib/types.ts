import type { LucideIcon } from 'lucide-react';

export interface HomeData {
  hero: {
    headline: string;
    subheadline: string;
    cta_primary: string;
    cta_secondary: string;
  };
  stats: {
    label: string;
    value: string;
  }[];
  why: {
    icon: LucideIcon;
    title: string;
    desc: string;
  }[];
}

export interface Solution {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface Feature {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface Industry {
  title: string;
  usecase: string;
  icon: string;
}

export interface PricingPlan {
  plan: string;
  price: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface DashboardPricingPlan extends Omit<PricingPlan, 'price'> {
  price: string; 
}


export interface ContactInfo {
  form: string[];
  email: string;
  phone: {
    IN: string;
    AE: string;
  };
  offices: {
    india: string;
    uae: string;
  };
}

export type Region = 'IN' | 'AE';
