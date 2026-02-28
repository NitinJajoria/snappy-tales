"use client";

import { motion } from "framer-motion";

const integrations = [
  "Stripe", "Twilio", "SendGrid", "Auth0", "Firebase", "AWS S3", "Google Maps", "Algolia",
  "Shopify", "Salesforce", "HubSpot", "Slack", "Discord", "OpenAI", "Vercel", "Netlify"
];

export default function ApiIntegrationShowcase() {
  return (
    <section className="py-24 bg-white text-black dark:bg-[#050505] dark:text-white overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">We've Integrated <span className="text-[#F4C906]">50+ APIs</span></h2>
        <p className="text-gray-600 dark:text-gray-400">Connecting your product to the world's best services.</p>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-[#050505] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-[#050505] to-transparent z-10" />
        
        <motion.div 
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...integrations, ...integrations].map((api, index) => (
            <div 
              key={index}
              className="inline-flex items-center justify-center px-8 py-4 bg-black/5 dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-full text-xl font-bold text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white hover:border-[#F4C906] transition-colors"
            >
              {api}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
