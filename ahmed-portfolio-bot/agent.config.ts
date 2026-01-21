import { defineConfig, z } from "@botpress/runtime";

export default defineConfig({
  name: "ahmed-portfolio-bot",
  description: "A Portfolio Bot for Ahmed Zafar",
  
  // 1. The Brain (Using Free Cerebras Model)
  defaultModels: {
    autonomous: "cerebras:gpt-oss-120b",
    zai: "cerebras:gpt-oss-120b",
  },

  // 2. Empty States (Required)
  bot: { state: z.object({}) },
  user: { state: z.object({}) },

  // 3. The Critical Integrations
  // This tells the Cloud: "Keep Webchat and Cerebras installed!"
  dependencies: {
    integrations: {
      // The Chat Widget
      webchat: { version: "webchat@0.3.0", enabled: true },
      
      // The AI Model Provider
      cerebras: { version: "cerebras@8.0.1", enabled: true }, 
      
      // Standard Chat features
      chat: { version: "chat@0.7.4", enabled: true },
    },
  },
});