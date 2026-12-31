// ============================================
// AI Commerce Store - Configuration Variables
// Edit these values only. Everything else is production-ready.
// ============================================

const STORE_CONFIG = {
  storeName: "NexusAI Commerce",
  tagline: "Fully Autonomous AI-Powered Commerce. Zero Human Operators Required.",
  description: "AI agents handle product research, pricing, marketing, support, and operations 24/7. You own it. They run it.",
  
  // Hero
  heroImage: "images/hero.jpg",
  ctaPrimary: "Explore AI Products",
  ctaSecondary: "See How Agents Work",

  // Products (easily editable)
  products: [
    {
      id: "prompt-pack",
      name: "AI Prompt Engineering Pack",
      price: 29,
      description: "500+ battle-tested prompts for sales, marketing, and content. Continuously updated by Content Creation Agents.",
      image: "images/products.jpg",
      category: "Digital",
      premium: false
    },
    {
      id: "ad-optimizer",
      name: "Autonomous Ad Optimizer",
      price: 49,
      description: "AI agents that A/B test, write, and scale your ads across platforms. Requires Pro plan for full automation.",
      image: "images/products.jpg",
      category: "Tool",
      premium: true
    },
    {
      id: "inventory-ai",
      name: "Smart Inventory Agent",
      price: 79,
      description: "Predict demand, auto-reorder, and negotiate with suppliers. Fully autonomous procurement.",
      image: "images/products.jpg",
      category: "Operations",
      premium: true
    },
    {
      id: "support-bot",
      name: "Customer Success Agent Suite",
      price: 39,
      description: "24/7 AI support, refund processing, and loyalty management with zero human tickets.",
      image: "images/products.jpg",
      category: "Service",
      premium: false
    }
  ],

  // Paywall / Pricing Tiers (reasonable & clear)
  pricing: [
    {
      name: "Starter",
      price: 0,
      period: "forever",
      features: ["Browse all products", "Basic AI recommendations", "Community support", "1 free digital product/month"],
      cta: "Get Started Free",
      highlighted: false
    },
    {
      name: "Pro",
      price: 19,
      period: "month",
      features: ["All Starter features", "Full autonomous agents", "Unlimited AI generations", "Priority support", "Advanced analytics"],
      cta: "Start Pro Trial",
      highlighted: true
    },
    {
      name: "Enterprise",
      price: 99,
      period: "month",
      features: ["Everything in Pro", "Custom agent workflows", "Dedicated SLA", "White-label options", "Legal & compliance agents"],
      cta: "Contact for Enterprise",
      highlighted: false
    }
  ],

  // Contact / Checkout
  stripeLink: "https://buy.stripe.com/test_placeholder", // Replace with your Stripe payment link
  supportEmail: "support@nexusai.commerce",
  legalOwnerNote: "Human owner provides legal entity and emergency override only."
};

// Make config available globally
window.STORE_CONFIG = STORE_CONFIG;