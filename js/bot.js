// Salla AI Assistant Bot
const bot = {
  greet() {
    return "هلا وغلا 👋 أنا مساعدك الذكي، كيف أقدر أخدمك؟";
  },

  reply(message) {
    message = message.toLowerCase();

    if (message.includes("نفذ") || message.includes("غير متوفر")) {
      return "😔 المنتج نفذ، تحبين أرشح لك بديل؟";
    }

    if (message.includes("خصم") || message.includes("نقاط")) {
      return "🎉 تقدري تجمعي نقاط وتستبدليها بخصم!";
    }

    if (message.includes("هلا") || message.includes("السلام")) {
      return "ياهلا فيك 🤍 نورتينا!";
    }

    return "🤖 فهمتك، خليني أساعدك.";
  }
};

console.log(bot.greet());
