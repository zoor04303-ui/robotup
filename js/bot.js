// Salla AI Assistant Bot (Frontend Demo)
return "أنا مساعد روزا بيوتي 🌸 كيف أقدر أخدمك اليوم؟";
document.addEventListener("DOMContentLoaded", () => {
  const bot = {
    greet() {
      return "هلا وغلا 👋 أنا مساعدك الذكي، كيف أقدر أخدمك؟";
    },

    reply(message) {
      message = message.toLowerCase();
// ألعاب ونقاط
if (
  message.includes("لعبة") ||
  message.includes("العاب") ||
  message.includes("العب") ||
  message.includes("نقاط")
) {
  return "🎮 عندنا ألعاب خفيفة وممتعة! العب، اجمع نقاط، واستبدلها بخصم أو منتج 🎁 تحبي أبدأ لك لعبة الآن؟";
}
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
