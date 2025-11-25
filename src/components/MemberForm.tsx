import { useState } from 'react';
import { Briefcase, Target, Users, CheckCircle } from 'lucide-react';

const TELEGRAM_CHAT_ID = "8204267318"; // Sening lichking
const TELEGRAM_BOT_TOKEN = "8248850104:AAHBBppQCtmTLfRY9zh--efzD7hS1lc5Kpg";

export default function MemberForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hasProject, setHasProject] = useState<boolean | null>(null);
  const [wantsToSell, setWantsToSell] = useState<boolean | null>(null);
  const [formData, setFormData] = useState({
    projectDescription: '',
    collaborationType: '',
    purpose: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const sendToTelegram = async () => {
    const message = `
📩 Yangi Foydalanuvchi

👤 Ismi: ${name}
📞 Telefon: ${phone}

🧑‍💻 Loyiha:
- Startup bor: ${hasProject ? 'Ha' : 'Yo\'q'}
- Sotishni xohlash: ${wantsToSell === null ? '-' : wantsToSell ? 'Ha' : 'Yo\'q'}
- Loyiha tavsifi: ${formData.projectDescription || '-'}
- Hamkorlik turi: ${formData.collaborationType || '-'}
- Qo'shilish maqsadi: ${formData.purpose || '-'}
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || hasProject === null) {
      alert('Iltimos, ism, telefon va loyiha holatini to\'ldiring!');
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
        setHasProject(null);
        setWantsToSell(null);
        setFormData({ projectDescription: '', collaborationType: '', purpose: '' });
      }, 3000);
    } catch (error) {
      console.error('Telegramga yuborishda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="backdrop-blur-xl bg-white/40 rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50">
          <div className="flex items-center justify-center mb-8">
            <Users className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-800">Bizga Qo'shiling</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Ism va telefon */}
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Ismingiz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 px-6 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Telefon raqamingiz"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 px-6 py-3 rounded-xl border focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Startup yoki loyiha */}
            <div className="space-y-4">
              <label className="block text-lg font-semibold text-gray-700">
                Sizda startup yoki loyiha bor mi?
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setHasProject(true)}
                  className={`flex-1 py-4 px-6 rounded-2xl font-medium transition-all duration-300 ${
                    hasProject === true
                      ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg scale-105'
                      : 'bg-white/60 text-gray-700 hover:bg-white/80'
                  }`}
                >
                  Ha
                </button>
                <button
                  type="button"
                  onClick={() => setHasProject(false)}
                  className={`flex-1 py-4 px-6 rounded-2xl font-medium transition-all duration-300 ${
                    hasProject === false
                      ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg scale-105'
                      : 'bg-white/60 text-gray-700 hover:bg-white/80'
                  }`}
                >
                  Yo'q
                </button>
              </div>
            </div>

            {/* Loyihaga bog'liq savollar */}
            {hasProject === true && (
              <div className="space-y-6">
                <label className="block text-lg font-semibold text-gray-700">
                  <Briefcase className="inline w-5 h-5 mr-2" />
                  Loyihangizni sotishni xohlaysizmi?
                </label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setWantsToSell(true)}
                    className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
                      wantsToSell === true
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-white/60 text-gray-700 hover:bg-white/80'
                    }`}
                  >
                    Ha
                  </button>
                  <button
                    type="button"
                    onClick={() => setWantsToSell(false)}
                    className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
                      wantsToSell === false
                        ? 'bg-blue-500 text-white shadow-lg'
                        : 'bg-white/60 text-gray-700 hover:bg-white/80'
                    }`}
                  >
                    Yo'q
                  </button>
                </div>

                {wantsToSell === true && (
                  <div className="space-y-4">
                    <textarea
                      value={formData.projectDescription}
                      onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                      className="w-full px-6 py-4 rounded-xl bg-white/60 border border-white/80 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder="Loyihangiz haqida ayting..."
                    />

                    <div className="space-y-3">
                      {['Toliq Sotib Olish', 'Kapital Ulushi', 'Qisman Hamkorlik'].map((type) => (
                        <label
                          key={type}
                          className="flex items-center p-4 rounded-xl bg-white/60 hover:bg-white/80 cursor-pointer transition-all duration-300"
                        >
                          <input
                            type="radio"
                            name="collaborationType"
                            value={type}
                            checked={formData.collaborationType === type}
                            onChange={(e) => setFormData({ ...formData, collaborationType: e.target.value })}
                            className="w-5 h-5 text-blue-600"
                          />
                          <span className="ml-3 text-gray-700 font-medium">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {hasProject === false && (
              <div className="space-y-4">
                <label className="block text-lg font-semibold text-gray-700">
                  <Target className="inline w-5 h-5 mr-2" />
                  Qo'shilish maqsadingiz nima?
                </label>
                <textarea
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full px-6 py-4 rounded-xl bg-white/60 border border-white/80 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Nima uchun qo'shilishni xohlayotganingizni ayting..."
                />
              </div>
            )}

            {/* Submit button */}
            {hasProject !== null && (
              <button
                type="submit"
                disabled={loading || submitted}
                className={`w-full py-4 px-6 font-bold rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  submitted
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                    : 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:shadow-2xl hover:scale-105'
                } ${loading || submitted ? 'opacity-75' : ''}`}
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" /> Muvaffaqiyatli Jo'natildi
                  </>
                ) : loading ? (
                  "Jonatilmoqda..."
                ) : (
                  "Yuborish"
                )}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
