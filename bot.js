const { Telegraf } = require('telegraf');
let dotenv=require('dotenv').config()
const {rateLimit}=require('express-rate-limit')
const { GoogleGenAI } = require("@google/genai");
const https = require('https');
let agent=new https.Agent({autoSelectFamily:false})
const bot = new Telegraf(process.env.TOKEN,{telegram:{agent}});

const ai = new GoogleGenAI({ apiKey: process.env.APIKEY });

bot.start((ctx) => { ctx.reply("hi am Srm bot🤖") });
bot.command('about', (ctx) => { ctx.reply('The SRMIST Startup Ecosystem fosters innovation and entrepreneurship by providing a comprehensive support system for budding entrepreneurs. Our state-of-the-art incubation centers offer essential resources, while our extensive mentorship network connects startups with industry experts.') });
bot.command('location', (ctx) => { ctx.replyWithLocation(16.4630, 80.5067) });
bot.on('text', async (ctx) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: ctx.message.text,
  });
  ctx.reply(response.text);
});

bot.launch();
console.log("bot is running");