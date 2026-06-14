export interface EstimateRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  services: string[];
  message?: string;
  zipCode: string;
  homeDetails: {
    stories: string; // "1" | "2" | "3+"
    sqft: number;
    linearFeet?: number;
  };
  estimatedCost: {
    min: number;
    max: number;
  };
  status: 'pending' | 'reviewed' | 'scheduled';
  date: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  pricingInfo: string;
  iconName: string;
  features: string[];
  imageUrl: string;
  baseEstimate: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  stars: number;
  text: string;
  service: 'Window Cleaning' | 'Gutter Cleaning' | 'All';
  avatarUrl: string;
}
