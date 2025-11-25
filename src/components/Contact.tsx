import { useState } from 'react';
import { Phone, Send, User } from 'lucide-react';

const TELEGRAM_CHAT_ID = "8204267318"; // Sening lichking
const TELEGRAM_BOT_TOKEN = "8248850104:AAHBBppQCtmTLfRY9zh--efzD7hS1lc5Kpg";

export default function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [messageText, setMessageText] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const sendToTelegram = async () => {
    const message = `
📩 Yangi xabar

👤 Ismi: ${name}
📞 Telefon: ${phone}

📝 Xabar: ${messageText}
    `;

    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message
      })
    });
  };

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim() || !messageText.trim()) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    setLoading(true);
    try {
      await sendToTelegram();
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setName('');
        setPhone('');
        setMessageText('');
      }, 3000);
    } catch (error) {
      console.error("Telegramga yuborishda xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50">
        <div className="flex flex-col items-center mb-6">
          <User className="w-12 h-12 text-blue-600 mb-3" />
          <h2 className="text-3xl font-bold text-center">Biz Bilan Bog'lanish</h2>
        </div>

        <div className="flex flex-col gap-4 mb-4">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-blue-600" />
            <input
              type="text"
              placeholder="Ismingiz"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-blue-600" />
            <input
              type="text"
              placeholder="Telefon raqamingiz"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-start gap-3">
            <Send className="w-5 h-5 text-green-600 mt-2" />
            <textarea
              placeholder="Xabaringiz..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500 resize-none"
              rows={5}
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || submitted}
          className={`w-full py-4 px-6 font-bold rounded-2xl ${
            submitted
              ? "bg-green-600 text-white"
              : "bg-gradient-to-r from-blue-600 to-green-600 text-white"
          }`}
        >
          {submitted ? "Yuborildi!" : loading ? "Yuborilmoqda..." : "Yuborish"}
        </button>
      </div>
    </section>
  );
}
