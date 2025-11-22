import { useState } from 'react';



export const Login = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName.trim() && lastName.trim()) {
      login(firstName.trim(), lastName.trim());
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-green-100 p-4 rounded-full mb-4">
      <img
              src="/photo_2025-07-26_16-51-19.jpg" // logoning yo'lini shu yerga qo'y
              alt="Logo"
              className="h-10 w-10 rounded-full object-cover"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-800"> DTMga hush kelibsiz!</h1>
          <p className="text-gray-600 mt-2 text-center">
            DTM testlarini boshlash uchun ismingizni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
              Ism
            </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition text-base"
              placeholder="Ismingizni kiriting"
              required
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
              Familiya
            </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition text-base"
              placeholder="Familiyangizni kiriting"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors font-medium text-base"
          >
            Boshlash
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Login qilgandan so‘ng natijalarni kuzatish uchun sizga noyob kod beriladi
        </p>
      </div>
    </div>
  );
};
