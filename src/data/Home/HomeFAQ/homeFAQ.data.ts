import type { HomeFaqEntry } from "@/types/props/home";

export const blueLinkClass = "text-blue-600 hover:text-blue-700 hover:underline font-bold transition-colors";

/** Facts come from the shop and its policy pages. Change them there first. */
export const HOME_FAQS: HomeFaqEntry[] = [
  {
    question: "What does TEKZO sell?",
    answer: [
      "TEKZO sells new and ",
      { text: "used phones", href: "/used-device" },
      ", ",
      { text: "chargers", href: "/categories/wall-charger" },
      ", power banks, audio products, ",
      { text: "smart watches", href: "/categories/smart-watches" },
      " and home appliances. Brands include ",
      { text: "Apple", href: "/brands/apple" },
      ", ",
      { text: "Samsung", href: "/brands/samsung" },
      ", Google, Xiaomi, Honor, Nothing, ",
      { text: "Anker", href: "/brands/anker" },
      " and ",
      { text: "Voltme", href: "/brands/voltme" },
      ". You can order online or visit our shop at Jamuna Future Park, Dhaka.",
    ],
  },
  {
    question: "How long does delivery take?",
    answer: [
      "Delivery takes 2–3 business days in Dhaka and 3–5 business days in other districts. Before that, we need 1–2 business days to prepare your order. Orders placed after 4 PM are prepared from the next business day. You get a tracking number by SMS or email.",
    ],
  },
  {
    question: "How much does delivery cost?",
    answer: [
      "Delivery costs ৳70 in Dhaka and ৳120 in other districts. It is free from ৳1,000, as long as the discount on your order is 14% or less. See the ",
      { text: "delivery policy", href: "/policy/delivery-policy" },
      ".",
    ],
  },
  {
    question: "Can I buy a phone or laptop on EMI?",
    answer: [
      "Yes, if the product costs ৳5,000 or more and you have a credit card. The number of months and the charge depend on your bank. According to the list in our ",
      { text: "EMI policy", href: "/policy/emi-policy" },
      ", a BRAC Bank card costs 3.09% for 3 months and 9.29% for 12 months. Online EMI payments go through SSLCommerz.",
    ],
  },
  {
    question: "Do all products come with a warranty?",
    answer: [
      "No. Warranty depends on the product, so check its page before you order. Some products have an official brand warranty and some have none. The ",
      { text: "warranty policy", href: "/policy/warranty-policy" },
      " explains each type.",
    ],
  },
  {
    question: "How do you check used phones?",
    answer: [
      "We check every used phone on 30+ points, including the display, cameras, battery health and body. The page of each ",
      { text: "used phone", href: "/used-device" },
      " shows its battery health, condition and price.",
    ],
  },
  {
    question: "Can I return a product if I change my mind?",
    answer: [
      "No, we do not take back a product because you changed your mind. If a delivered product arrives damaged, faulty or wrong, tell us within 24 hours and keep your unboxing video. What we can do then depends on the product's warranty.",
    ],
  },
  {
    question: "Is TEKZO an authorised dealer?",
    answer: [
      "TEKZO is an officially authorised dealer of ",
      { text: "Voltme", href: "/brands/voltme" },
      ". We also sell products from other brands, such as Apple, Samsung and Anker.",
    ],
  },
  {
    question: "How can I pay?",
    answer: ["You can pay with cash on delivery, bKash, Nagad, Rocket, Visa, Mastercard or American Express. EMI is available with a credit card from ৳5,000."],
  },
  {
    question: "Where is the TEKZO shop, and when is it open?",
    answer: [
      "The shop is at 4A-018A, Level 4, Block A, Jamuna Future Park, Dhaka. It is open from 10 AM to 10 PM and closed on Wednesday. For help at any hour, call ",
      { text: "+880 1897-715222", href: "tel:+8801897715222" },
      ".",
    ],
    hasCustomerQuote: true,
  },
];
