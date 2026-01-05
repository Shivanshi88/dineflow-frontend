import { useNavigate } from "react-router-dom";
import MenuList from "../components/MenuList";
import homeImage from "../assets/home.jpg"; // ✅ Import the local image

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="relative h-screen w-full">
        {/* Background Image */}
        <img
          src={homeImage} // ✅ use imported image
          alt="Restaurant"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-wide">
            DineFlow
          </h1>

          <p className="text-gray-200 mt-4 text-lg md:text-xl max-w-2xl">
            Experience modern dining with QR-based smart ordering
          </p>

          {/* Start Ordering Button */}
          <div className="mt-8">
            <button
              onClick={() => navigate("/menu")}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-full transition"
            >
              Start Ordering →
            </button>
          </div>
        </div>
      </section>

      {/* Menu List Section */}
      <section className="p-6 bg-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Menu</h2>
        <MenuList />
      </section>
    </>
  );
};

export default Home;
