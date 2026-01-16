// Salla AI Assistant Bot (Frontend Demo)

document.addEventListener("DOMContentLoaded", () => {
  const bot = {
    greet() {
      return "هلا وغلا 👋 أنا مساعدك الذكي، كيف أقدر أخدمك؟";
    },

    reply(message) {
      message = message.toLowerCase();

      if (message.includes("نفذ") || message.includes("غير متوفر")) {
        return "😔 المنتج هذا نفذ، تحبي أرشح لك بديل قريب أو أعلّمك أول ما يتوفر؟";
      }

      if (message.includes("خصم") || message.includes("نقاط")) {
        return "🎉 تقدري تجمعي نقاط من الألعاب وتستبدليها بخصم أو هدية!";
      }

      if (message.includes("السلام") || message.includes("هلا")) {
        return "ياهلا فيك 🤍 نورتينا!";
      }

      return "🤖 فهمتك، خليني أساعدك بأفضل حل.";
    }
  };

  // اختبار سريع
  console.log(bot.greet());
});
