import { Link } from "@tanstack/react-router";
import type { TrendingMovie } from "../types";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";
import { useRef } from "react";

interface TrendingHomeSection {
  item: TrendingMovie[];
}

function HomeSection({ item }: TrendingHomeSection) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleBackwardClick = () => {
    if (cardRef.current) {
      cardRef.current.style.scrollBehavior = "smooth";
      cardRef.current.scrollLeft -= cardRef.current.children[0].clientWidth;
    }
  };

  const handleForwardClick = () => {
    if (cardRef.current) {
      cardRef.current.style.scrollBehavior = "smooth";
      cardRef.current.scrollLeft += cardRef.current.children[0].clientWidth;
    }
  };
  return (
    <section className="relative inset-0">
      <div
        className="flex items-center p-2 width overflow-x-hidden mb-4"
        ref={cardRef}
      >
        {item.map((trendingItem) => (
          <div className="mr-2.5 relative inset-0" key={trendingItem.id}>
            <picture>
              <source
                srcSet={`https://image.tmdb.org/t/p/w185${trendingItem.backdrop_path}`}
                media="(min-width:200px) and (max-width:349px)"
              />
              <source
                srcSet={`https://image.tmdb.org/t/p/w342${trendingItem.backdrop_path}`}
                media="(min-width: 350px) and (max-width: 519px)"
              />
              <source
                srcSet={`https://image.tmdb.org/t/p/w500${trendingItem.backdrop_path}`}
                media="(min-width: 520px) and (max-width: 799px)"
              />
              <source
                srcSet={`https://image.tmdb.org/t/p/w780${trendingItem.backdrop_path}`}
                media="(min-width: 800px) and (max-width: 1399px)"
              />
              <source
                srcSet={`https://image.tmdb.org/t/p/original${trendingItem.backdrop_path}`}
                media="(min-width: 1400px)"
              />
              <img
                src={`https://image.tmdb.org/t/p/original${trendingItem.backdrop_path}`}
                alt={
                  trendingItem.original_title ||
                  trendingItem.original_name ||
                  trendingItem.name ||
                  trendingItem.title
                }
                className="max-w-fit"
              />
            </picture>
            <div className="absolute bottom-0 right-0 left-0  bg-[#1e242c96] p-2 sm:hidden lg:block">
              <Link
                to={`/post/$post/$mediaType`}
                params={{
                  post: `${trendingItem.id}`,
                  mediaType: trendingItem.media_type,
                }}
                className="text-xl block mb-1 hover:underline hover:underline-offset-4"
              >
                {trendingItem.original_title ||
                  trendingItem.original_name ||
                  trendingItem.name ||
                  trendingItem.title}
              </Link>
              <small>
                {new Date(
                  `${trendingItem.first_air_date || trendingItem.release_date}`
                ).toDateString()}
              </small>
              <p className="font-medium mt-1 font-serif">
                {trendingItem.overview}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="*:m-2 absolute right-0 bottom-0 *:cursor-pointer">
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
    </section>
  );
}

export default HomeSection;
