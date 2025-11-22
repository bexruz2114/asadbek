import { useState } from 'react';
import { Award, Plus, CheckCircle } from 'lucide-react';

const defaultSkills = [
  'Lider',
  'Mobil Operator',
  'IT Mutaxassisi',
  '3D Modelyator',
  'Grafik Dizayner',
  'SMM Mutaxassisi',
  'Ommaviy Odam',
  'Advokat',
  'Buxgalter',
  'Kamida 2 tilni biladi'
];

export default function Skills() {
  const TELEGRAM_CHAT_ID = "7413866154"; 
  const TELEGRAM_BOT_TOKEN = "8226191362:AAEgz_FsTSZltvIPyvEjsxeHxMpyMsvTkvw"; 

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState('');
  const [customSkills, setCustomSkills] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const sendToTelegram = async () => {
    const message = `
📩 Yangi foydalanuvchi yubordi

👤 Ismi: ${name}
📞 Raqami: ${phone}

🧑‍💻 Tanlagan malakalari:
${selectedSkills.map(s => `• ${s}`).join("\n")}
    `;

    // ⚡ TELEGRAM_CHAT_ID endi ishlatilmoqda
    await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID, // o‘zgaruvchidan foydalanildi
        text: message
      })
    });
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const addCustomSkill = () => {
    if (customSkill.trim() && !customSkills.includes(customSkill.trim())) {
      setCustomSkills([...customSkills, customSkill.trim()]);
      setSelectedSkills([...selectedSkills, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const handleSaveSkills = async () => {
    if (!name.trim() || !phone.trim()) {
      alert('Ism va telefon raqamni kiriting!');
      return;
    }

    setLoading(true);
    try {
      await sendToTelegram();
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSelectedSkills([]);
        setCustomSkills([]);
        setName('');
        setPhone('');
      }, 3000);
    } catch (error) {
      console.error('Telegramga yuborishda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  const allSkills = [...defaultSkills, ...customSkills];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="backdrop-blur-xl bg-white/40 rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50">
          <div className="flex items-center justify-center mb-8">
            <Award className="w-8 h-8 text-green-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-800">Sizning Malakalaringiz</h2>
          </div>

          {/* Ism va telefon input */}
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Ismingizni kiriting..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-6 py-3 rounded-xl bg-white/60 border border-white/80 focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Telefon raqamingiz..."
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="px-6 py-3 rounded-xl bg-white/60 border border-white/80 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <p className="text-center text-gray-600 mb-8 text-lg">
            Sizga tegishli barcha malakalarni tanlang
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {allSkills.map((skill) => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`p-4 rounded-xl font-medium transition-all duration-300 ${
                  selectedSkills.includes(skill)
                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                    : 'bg-white/60 text-gray-700 hover:bg-white/80 shadow'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>

          {/* Maxsus skill qo‘shish */}
          <div className="backdrop-blur-lg bg-white/30 rounded-2xl p-6 border border-white/50">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Maxsus Malakani Qo'shing
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCustomSkill()}
                placeholder="Maxsus malakangizni kiriting..."
                className="flex-1 px-6 py-3 rounded-xl bg-white/60 border"
              />
              <button
                onClick={addCustomSkill}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {selectedSkills.length > 0 && (
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-100 to-green-100 rounded-xl">
                <p className="text-gray-700 font-medium">
                  Tanlangan: <span className="font-bold">{selectedSkills.length}</span> ta
                </p>
              </div>

              <button
                onClick={handleSaveSkills}
                disabled={loading || submitted}
                className={`w-full py-4 px-6 font-bold rounded-2xl transition-all duration-300 ${
                  submitted
                    ? 'bg-green-600 text-white'
                    : 'bg-gradient-to-r from-blue-600 to-green-600 text-white'
                }`}
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" /> Yuborildi!
                  </>
                ) : loading ? 'Yuborilmoqda...' : 'Yuborish'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
