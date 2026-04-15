import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-8e1c4a6c5c3b')] bg-cover bg-center opacity-40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Experience Cinema<br />Like Never Before
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Book tickets for the latest movies with ease. 
            Premium seats, real-time availability, and instant confirmation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/movies"
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition"
            >
              Browse Movies
            </Link>
            <Link
              to="/register"
              className="border border-white hover:bg-white hover:text-gray-900 text-white px-10 py-4 rounded-2xl text-lg font-semibold transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-900 p-8 rounded-3xl text-center">
              <div className="text-5xl mb-4">🎟️</div>
              <h3 className="text-2xl font-semibold mb-3">Easy Booking</h3>
              <p className="text-gray-400">Select seats in real-time with our interactive map.</p>
            </div>
            <div className="bg-gray-900 p-8 rounded-3xl text-center">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-2xl font-semibold mb-3">Digital Tickets</h3>
              <p className="text-gray-400">QR codes sent instantly to your phone.</p>
            </div>
            <div className="bg-gray-900 p-8 rounded-3xl text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-2xl font-semibold mb-3">Secure & Fast</h3>
              <p className="text-gray-400">Seat locking system prevents double booking.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;