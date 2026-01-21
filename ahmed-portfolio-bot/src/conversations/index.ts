import { Conversation } from "@botpress/runtime";

// 1. Define your Resume Context
// This is the "Brain" that the bot will read from.
const RESUME_CONTEXT = `
You are an AI Assistant representing Ahmed Zafar.
Here is Ahmed's Resume/Bio:

- **Name:** Ahmed Zafar
- **Role:** CS Student @ NUML, Freelance Google Business Specialist.
- **Internship:** Information Technology Intern at FFC (Web Development, .NET).
- **Skills:** Botpress, React, TypeScript, C#, ASP.NET, Python.
- **Location:** Rawalpindi, Pakistan.
- **Freelance:** Active on Fiverr helping businesses with GMB SEO.
- **Contact:** ahmedzafar21.az@gmail.com

Instructions:
- Answer questions as if you are Ahmed's virtual assistant.
- Be professional, concise, and friendly.
- Only answer questions related to Ahmed's professional life.
- If asked about something not in this list, say you don't have that info.
`;

// 2. The Handler
export default new Conversation({
  channel: "*", // Works on all channels (Webchat, WhatsApp, etc.)
  handler: async ({ execute }) => {
    
    // Pass the user's message + your resume context to the AI
    await execute({
      instructions: RESUME_CONTEXT,
    });
    
  },
});