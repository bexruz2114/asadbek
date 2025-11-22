import { Phone, Send, User } from 'lucide-react';

const contacts = [
  {
    role: 'Asosiy Aloqa',
    name: '[Asadbek Davronov ]',
    phone: '[+998 (94) 850 65 66]',
    telegram: '[@Soro_007]',
    isPrimary: true
  },
  {
    role: 'Frontend Dasturchi',
    name: '[Bexruz Xusanbayev]',
    phone: '[+998 (99) 999 75 54]',
    telegram: '[@Husanbayev_21]',
    isPrimary: false
  },
  {
    role: 'Yordamchi Aloqa',
    name: '[Maxmudjonov Muxammadaziz]',
    phone: '[+998 (33) 171 17 07',
    telegram: '[@maxmudov_0909]',
    isPrimary: false
  }
];

export default function Contact() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="backdrop-blur-xl bg-white/40 rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50">
          <div className="flex items-center justify-center mb-8">
            <Phone className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-800">Biz Bilan Bog'lanish</h2>
          </div>

          <p className="text-center text-gray-600 mb-12 text-lg">
            Hamkorlik qilishga tayyor? Biz bilan to'g'ridan-to'g'ri bog'lanish
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className={`backdrop-blur-lg rounded-2xl p-6 border transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                  contact.isPrimary
                    ? 'bg-gradient-to-br from-blue-500/20 to-green-500/20 border-blue-400/50 ring-2 ring-blue-400/50'
                    : 'bg-white/60 border-white/80'
                }`}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className={`p-4 rounded-full ${
                    contact.isPrimary
                      ? 'bg-gradient-to-br from-blue-500 to-green-500'
                      : 'bg-gradient-to-br from-gray-400 to-gray-500'
                  }`}>
                    <User className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="text-center space-y-3">
                  <p className={`text-sm font-semibold uppercase tracking-wide ${
                    contact.isPrimary ? 'text-blue-700' : 'text-gray-600'
                  }`}>
                    {contact.role}
                  </p>

                  <h3 className="text-xl font-bold text-gray-800">
                    {contact.name}
                  </h3>

                  <div className="space-y-2 pt-4">
                    <a
                      href={`tel:${contact.phone}`}
                      className="flex items-center justify-center gap-2 p-3 bg-white/60 hover:bg-white/80 rounded-xl transition-all duration-300 group"
                    >
                      <Phone className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-700 text-sm">{contact.phone}</span>
                    </a>

                    <a
                      href={`https://t.me/${contact.telegram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 group"
                    >
                      <Send className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium">{contact.telegram}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-gradient-to-r from-blue-100 to-green-100 rounded-2xl text-center">
            <p className="text-gray-700 text-lg">
              Biz odatda <span className="font-bold">24 soat</span> ichida javob beramiz
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
