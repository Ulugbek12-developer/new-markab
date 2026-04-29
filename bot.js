// bot.js
import { Telegraf } from 'telegraf';

const BOT_TOKEN = '8456282201:AAFi-UVP7uN_YzhNYpbubRbkJBN5hADOQk4';
const bot = new Telegraf(BOT_TOKEN);

const WEB_APP_URL = 'https://exist-purchased-reward-gibson.trycloudflare.com'; // Buni tunneldagi URL bilan almashtiring

bot.start((ctx) => {
  console.log('Bot start buyrug\'ini oldi');
  return ctx.reply('Xush kelibsiz! MARKAB do\'koniga kirish uchun pastdagi tugmani bosing:', {
    reply_markup: {
      keyboard: [
        [{ text: "Do'konni ochish", web_app: { url: WEB_APP_URL } }]
      ],
      resize_keyboard: true
    }
  });
});

bot.on('web_app_data', (ctx) => {
  console.log('Web App dan ma\'lumot keldi:', ctx.webAppData.data());
  try {
    const data = JSON.parse(ctx.webAppData.data());
    if (data.action === 'buy') {
      ctx.reply(`Yangi buyurtma!\nModel: ${data.productName}\nNarxi: ${data.price}\nSizga tez orada aloqaga chiqamiz.`);
    }
  } catch (e) {
    console.error('Xatolik:', e);
  }
});

console.log('Bot ishga tushmoqda...');
bot.launch()
  .then(() => console.log('Bot muvaffaqiyatli ishga tushdi!'))
  .catch((err) => console.error('Botni ishga tushirishda xatolik:', err));

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
