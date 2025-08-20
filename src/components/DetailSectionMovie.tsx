import { useState } from "react";
import type { MovieDetailResponse } from "../types";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";

function DetailSectionMovie({
  original_title,
  title,
  backdrop_path,
  genres,
  overview,
  poster_path,
}: MovieDetailResponse) {
  const [bookmark, setBookmark] = useState(false);
  const handleClick = () => {
    setBookmark(!bookmark);

    const bookItem = {
      id: localStorage.length + 1,
      title: original_title || title,
      img: poster_path,
      mediaType: "movie",
    };
    if (bookmark === false) {
      localStorage.setItem("bookmark", JSON.stringify(bookItem));
    } else {
      localStorage.removeItem("bookmark");
    }
  };
  return (
    <section className="text-white mb-5">
      <picture>
        <source
          srcSet={`https://image.tmdb.org/t/p/w185${backdrop_path}`}
          media="(min-width:200px) and (max-width:349px)"
        />
        <source
          srcSet={`https://image.tmdb.org/t/p/w342${backdrop_path}`}
          media="(min-width: 350px) and (max-width: 519px)"
        />
        <source
          srcSet={`https://image.tmdb.org/t/p/w500${backdrop_path}`}
          media="(min-width: 520px) and (max-width: 799px)"
        />
        <source
          srcSet={`https://image.tmdb.org/t/p/w780${backdrop_path}`}
          media="(min-width: 800px) and (max-width: 1399px)"
        />
        <source
          srcSet={`https://image.tmdb.org/t/p/original${backdrop_path}`}
          media="(min-width: 1400px)"
        />
        <img
          src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
          alt={original_title || title}
          className="mb-4"
        />
      </picture>
      <h3 className="my-3 px-3 font-bold text-xl">{original_title || title}</h3>
      {genres.map((item) => (
        <small
          key={item.id}
          className="px-4 py-2 bg-white text-black mx-2 inline-block mb-4 rounded-md"
        >
          {item.name}
        </small>
      ))}
      <button
        className="block px-4 py-2 mb-4 bg-white text-black rounded-md cursor-pointer mx-2"
        onClick={handleClick}
      >
        {bookmark ? <IoBookmark /> : <IoBookmarkOutline />}
      </button>
      <p className="px-2">{overview}</p>
    </section>
  );
}

export default DetailSectionMovie;
