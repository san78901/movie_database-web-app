import { Link } from "@tanstack/react-router";
import type { MovieSection } from "../types";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";
import { useRef } from "react";

interface MovieSectionItem {
  movieItem: MovieSection[];
}
function MoviesHomeSection({ movieItem }: MovieSectionItem) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleBackwardClick = () => {
    if (cardRef.current) {
      cardRef.current.style.scrollBehavior = "smooth";
      cardRef.current.scrollLeft -= cardRef.current.children[0].clientWidth * 2;
    }
  };

  const handleForwardClick = () => {
    if (cardRef.current) {
      cardRef.current.style.scrollBehavior = "smooth";
      cardRef.current.scrollLeft += cardRef.current.children[0].clientWidth * 2;
    }
  };
  return (
    <section className="relative inset-0">
      <h3 className="text-xl mx-4 my-4">Movies</h3>
      <div
        className="flex items-center p-2 width overflow-x-hidden mb-4"
        ref={cardRef}
      >
        {movieItem.map((item) => (
          <div className="mr-2.5 relative inset-0" key={item.id}>
            <img
              src={`https://image.tmdb.org/t/p/w185${item.poster_path}`}
              alt={item.original_title || item.title}
              className="max-w-fit"
            />
            <Link
              to={`/post/$post/$mediaType`}
              params={{ post: `${item.id}`, mediaType: "movie" }}
              className="block absolute bottom-0 left-0 right-0 bg-[#1e242c96] hover:underline hover:underline-offset-4"
            >
              {item.original_title || item.title}
            </Link>
          </div>
        ))}

        <div className="*:m-2 absolute right-0 -bottom-2 *:cursor-pointer">
          <button
            className="bg-white text-black px-4 py-2 rounded-md"
            onClick={handleBackwardClick}
          >
            <IoMdArrowRoundBack className="text-xl" />
          </button>
          <button
            className="bg-white text-black px-4 py-2 rounded-md"
            onClick={handleForwardClick}
          >
            <IoMdArrowRoundForward className="text-xl" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default MoviesHomeSection;
