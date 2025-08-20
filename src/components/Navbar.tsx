import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { IoBookmark } from "react-icons/io5";

function Navbar() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="h-16 flex items-center justify-between bg-black text-white sticky inset-0 p-1.5 z-10">
      <Link to="/" className="font-sans text-xl font-bold">
        Movie DATABASE
      </Link>
      <div className="flex items-center">
        <input
          type="search"
          placeholder="Search"
          onChange={(e) => setSearchValue(e.target.value)}
          value={searchValue}
          className="bg-white text-black outline-0 text-xl  border-2 border-amber-50 px-3 rounded-2xl"
        />
        <Link
          to="/search"
          search={{ q: searchValue, pageNo: `1` }}
          className="px-4 py-2 bg-white rounded-xs ml-2.5 cursor-pointer inline-block"
        >
          <IoSearch className="text-black" />
        </Link>
      </div>
      <button className="px-4 py-2 bg-white rounded-xs mr-2.5 cursor-pointer">
        <IoBookmark className="text-black" />
      </button>
    </div>
  );
}

export default Navbar;
