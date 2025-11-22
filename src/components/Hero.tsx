import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full text-center">
        <div className="backdrop-blur-xl bg-white/30 rounded-3xl shadow-2xl p-12 border border-white/40">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center shadow-xl">
              <Sparkles className="w-16 h-16 text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Asadbek Davronov 
          </h1>

          <p className="text-2xl md:text-3xl text-gray-700 font-light tracking-wide">
            Kreator & Asoschi
          </p>

          <div className="mt-8 h-1 w-24 bg-gradient-to-r from-blue-500 to-green-500 mx-auto rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
