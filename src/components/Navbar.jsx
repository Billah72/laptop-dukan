import { CiSearch } from "react-icons/ci";
import { FaRegUserCircle } from "react-icons/fa";
import { MdCardGiftcard, MdOutlineLocalOffer } from "react-icons/md";


export default function Navbar() {
  
  return (
    <div className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md  text-white shadow-sm z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        
        {/* --- Logo --- */}
        <div className="flex items-center gap-2">
            <h1>Laptop Dukan</h1>
          {/* <img
            src="https://i.ibb.co.com/9kfPSqLB/image.png"
            alt="Computer Source Logo"
            className="h-8 w-auto bg-transparent"
          /> */}
        </div>

        {/* --- Search Bar --- */}
        <div className="flex flex-1 max-w-xl mx-6 bg-white">
          <input
            type="text" 
            placeholder="Search"
            className="w-full px-4 py-2 text-black rounded-l-md focus:outline-none"
          />
          <button className="bg-white text-black px-3 rounded-r-md border-l border-white hover:bg-gray-100 cursor-pointer">
            <CiSearch />
          </button>
        </div>

        {/* --- Right Side Buttons --- */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1 border border-white px-3 py-1 rounded hover:bg-black/40 hover:border-green-500 transition hover:text-green-500 cursor-pointer">
            <span><MdCardGiftcard /></span> Deals
          </button>
          <button className="flex items-center gap-1 border border-white px-3 py-1 rounded hover:bg-black/40 hover:border-green-500 transition hover:text-green-500 cursor-pointer">
            <span><MdOutlineLocalOffer /></span> Offers
          </button>
          <button className="flex items-center gap-1 border border-white px-3 py-1 rounded hover:bg-black/40 hover:border-green-500 transition hover:text-green-500 cursor-pointer">
            <span><FaRegUserCircle /></span> Login/Register
          </button>
          <div className="h-6 border-r border-gray-600"></div>
          <button className="bg-green-500 text-white px-4 py-2 hover:bg-green-600 transition cursor-pointer">
            Pc Builder
          </button>
        </div>
      </div>
    </div>
  );
}
