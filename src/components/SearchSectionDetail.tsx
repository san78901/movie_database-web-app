import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import type { SearchResult } from "../types";
import { IoMdArrowRoundBack, IoMdArrowRoundForward } from "react-icons/io";

type PropItemSearch = {
  item: SearchResult;
};

function SearchSectionDetail({ item }: PropItemSearch) {
  const navigate = useNavigate({ from: "/search" });
  const searchPara = useSearch({ from: "/search" });
  const handleBackwardClick = () => {
    navigate({
      search: { q: searchPara.q, pageNo: `${Number(searchPara.pageNo) - 1}` },
    });
  };
  const handleForwardClick = () => {
    navigate({
      search: { q: searchPara.q, pageNo: `${Number(searchPara.pageNo) + 1}` },
    });
  };
  return (
    <main>
      <section className="flex flex-wrap">
        {item.results.map((searchItem) => {
          return searchItem.poster_path ? (
            <div className="mr-2.5 mb-3 relative inset-0" key={searchItem.id}>
              <img
                src={`https://image.tmdb.org/t/p/w185${searchItem.poster_path}`}
                alt={searchItem.name || searchItem.original_name}
                className="max-w-fit"
              />
              <Link
                to={`/post/$post/$mediaType`}
                params={{
                  post: `${searchItem.id}`,
                  mediaType: `${searchItem.media_type}`,
                }}
                className="block absolute bottom-0 left-0 right-0 bg-[#1e242c96] hover:underline hover:underline-offset-4 p-2"
              >
                {searchItem.name ||
                  searchItem.original_name ||
                  searchItem.original_title ||
                  searchItem.title}
              </Link>
            </div>
          ) : (
            ""
          );
        })}
      </section>

      <div className="*:m-2  *:cursor-pointer flex justify-center items-center">
        <button
          className="bg-white text-black px-4 py-2 rounded-md"
          onClick={handleBackwardClick}
        >
          <IoMdArrowRoundBack className="text-xl" />
        </button>
        <p>
          {searchPara.pageNo} of {item.total_pages}
        </p>
        <button
          className="bg-white text-black px-4 py-2 rounded-md"
          onClick={handleForwardClick}
        >
          <IoMdArrowRoundForward className="text-xl" />
        </button>
      </div>
    </main>
  );
}

export default SearchSectionDetail;
