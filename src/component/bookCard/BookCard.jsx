import { NavLink } from "react-router";

const BookCard = ({ book }) => {
    const {id, image, tags, title, author, category, rating } = book;

    return (
        <NavLink to={`/bookDetails/${id}`}>
            <article className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-5">

                {/* Book Image */}
                <div className="flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F3F3F3] p-4 sm:h-56">

                    <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-contain"
                    />

                </div>

                {/* Book Tags */}
                <div className="mt-5 flex flex-wrap items-center gap-3">

                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-[#EAF8E7] px-4 py-2 text-sm font-medium text-[#23BE0A]"
                        >
                            {tag}
                        </span>
                    ))}

                </div>

                {/* Book Title */}
                <h2 className="mt-5 font-serif text-xl font-bold leading-snug text-[#131313] sm:text-2xl">
                    {title}
                </h2>

                {/* Author Name */}
                <p className="mt-3 text-base text-[#424242]">
                    By : {author}
                </p>

                {/* Divider */}
                <div className="my-5 border-t border-dashed border-gray-300"></div>

                {/* Category & Rating */}
                <div className="flex items-center justify-between gap-3">

                    <p className="text-base font-medium text-[#424242]">
                        {category}
                    </p>

                    <div className="flex shrink-0 items-center gap-2">

                        <span className="text-base font-medium text-[#424242]">
                            {Number(rating).toFixed(2)}
                        </span>

                        {/* Star Icon */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="h-6 w-6 text-gray-700"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11.48 3.5a.75.75 0 0 1 1.04 0l2.2 4.63 5.1.74a.75.75 0 0 1 .42 1.28l-3.65 3.56.86 5.03a.75.75 0 0 1-1.09.79L12 17.16l-4.36 2.37a.75.75 0 0 1-1.09-.79l.86-5.03-3.65-3.56a.75.75 0 0 1 .42-1.28l5.1-.74 2.2-4.63Z"
                            />
                        </svg>

                    </div>

                </div>

            </article>
        </NavLink>
    );
};

export default BookCard;
