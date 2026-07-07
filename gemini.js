import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:'AQ.Ab8RN6ImH8ERkowDX8rEpsAXjm6WC21aDf7LI-JZ7e0R0XkaCA'});


const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash",
  input: "Explain how AI works in a few words",
});

console.log(interaction.output_text);