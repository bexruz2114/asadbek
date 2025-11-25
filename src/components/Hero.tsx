import logo from '../assets/image.png';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gray-50">

      <div className="max-w-4xl w-full text-center flex flex-col items-center">

        {/* Circular Logo above the name */}
        <div className="w-36 h-36 rounded-full overflow-hidden shadow-2xl mb-6">
          <img src={logo} alt="Logo" className="w-full h-full object-cover" />
        </div>

        {/* Name with modern, bold, and slightly shadowed style */}
        <h1 className="text-6xl md:text-8xl font-extrabold text-gray-900 drop-shadow-lg mb-2">
          Asadbek Davronov
        </h1>

        {/* Subtitle with subtle gradient and spacing */}
        <p className="text-xl md:text-2xl text-gray-600 font-medium tracking-wider mb-6">
          Kreator & Asoschi
        </p>

        {/* Decorative line */}
        <div className="h-1 w-28 bg-gradient-to-r from-blue-500 via-green-400 to-blue-500 rounded-full"></div>
      </div>
    </section>
  );
}
