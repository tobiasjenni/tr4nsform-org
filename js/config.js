/**
 * TR4NSFORM — Site Configuration & Future Integration Hooks
 * ------------------------------------------------------------------
 * Every conversion surface on the site routes through this single
 * configuration object. When a payment processor, Cloudflare Worker
 * webhook, or booking link is added later, it plugs in here with
 * ZERO changes to the UI or the configurator logic.
 */

export const CONFIG = {
  // Brand
  brand: "TR4NSFORM",
  domain: "tr4nsform.org",
  year: 2026,

  // Contact / intake routing
  contact: {
    email: "mail@jennitobias.com",
  },

  // Operating entity (AI, software engineering & sovereign infrastructure)
  entity: {
    name: "Tr4nsform APAC PTE. LTD.",
    country: "Singapore",
    uen: "202604273G",
    address: "12 Marina Boulevard, Marina Bay Financial Centre Tower 3, Singapore 018982",
  },

  // Regulated Swiss financial infrastructure partner (independent)
  banking: {
    name: "Swiss Fiat AG",
    country: "Lucerne, Switzerland",
    che: "CHE-311.324.141",
    regulator: "SO-FIT SRO",
    description: "Regulated Swiss Financial Intermediary",
    domain: "swissfiat.com",
  },

  // ------------------------------------------------------------------
  // FUTURE HOOKS — leave empty until integrations are added.
  // ------------------------------------------------------------------

  // Webhook endpoint (e.g. a Cloudflare Worker) that receives the brief
  // as JSON. When set, submitting the configurator also POSTs here.
  webhookUrl: "",

  // Per-manual checkout links (Stripe / LemonSqueezy / custom). Keyed by
  // the manual `id` found in data.js. When populated, the "Reserve"
  // buttons become direct checkout buttons automatically.
  paymentLinks: {},

  // Discovery / booking URL (Cal.com, Calendly, etc.). When set, the
  // "Book Discovery" CTAs link here directly.
  bookingUrl: "",
};

// Expose globally so future integrations can read/override without
// touching app.js or rewriting the UI.
window.TR4NSFORM_CONFIG = CONFIG;

export default CONFIG;
