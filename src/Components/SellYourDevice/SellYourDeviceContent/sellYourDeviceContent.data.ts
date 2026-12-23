import {
  DollarSign,
  Clock,
  Shield,
  CheckCircle,
  Smartphone,
  Tablet,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";

export const features = [
  {
    icon: DollarSign,
    title: "Best Price Guarantee",
    description:
      "Get the most competitive prices for your used devices in the market",
  },
  {
    icon: Clock,
    title: "Quick Process",
    description: "List your device in minutes and get responses fast",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your data privacy and transaction security is our priority",
  },
  {
    icon: CheckCircle,
    title: "Verified Buyers",
    description: "All transactions are verified and protected by Tekzo",
  },
];

export const deviceCategories = [
  { icon: Smartphone, name: "Smartphones", popular: true },
  { icon: Tablet, name: "Tablets", popular: true },
];

export const steps = [
  {
    number: "01",
    title: "List Your Device",
    description:
      "Create an account and provide details about your device including condition, specifications, and price",
  },
  {
    number: "02",
    title: "Get Offers",
    description:
      "Receive competitive offers from verified buyers interested in your device",
  },
  {
    number: "03",
    title: "Ship & Get Paid",
    description:
      "Once accepted, ship your device and receive payment securely",
  },
];

export const stats = [
  { icon: Users, value: "500+", label: "Happy Sellers" },
  { icon: TrendingUp, value: "95%", label: "Satisfaction Rate" },
  { icon: Award, value: "#1", label: "Buyback Platform" },
];
