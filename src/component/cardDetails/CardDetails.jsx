
import { useContext, useState } from "react";
import { NavLink, useLoaderData } from "react-router";
import Context, { GlobalContext } from "../../context/Context";

const CardDetails = () => {

    const cardData = useLoaderData();

    const {
        image,
        title,
        author,
        category,
        tags = [],
        rating
    } = cardData;

    const { handleReadBook, handleWishList} = useContext(GlobalContext);

    return (
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

            <section className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-10">

                {/* Book Image */}
                <div className="flex min-h-[350px] items-center justify-center rounded-2xl bg-[#F3F3F3] p-6 sm:min-h-[450px] lg:min-h-[520px]">

                    <img
                        src={image}
                        alt={title}
                        className="h-full max-h-[460px] w-full object-contain"
                    />

                </div>

                {/* Book Information */}
                <div className="flex flex-col">

                    <h1 className="font-serif text-3xl font-bold leading-tight text-[#131313] sm:text-4xl">
                        {title}
                    </h1>

                    <p className="mt-4 text-base text-[#424242] sm:text-lg">
                        By : {author}
                    </p>

                    <div className="my-5 border-t border-gray-300"></div>

                    <p className="text-base font-medium text-[#424242]">
                        {category}
                    </p>

                    <div className="my-5 border-t border-gray-300"></div>

                    {/* Review */}
                    <p className="text-sm leading-6 text-[#424242]">
                        <span className="font-bold text-[#131313]">
                            Review :
                        </span>{" "}
                        No review available for this book.
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap items-center gap-3">

                        <span className="font-bold text-[#131313]">
                            Tag
                        </span>

                        {tags.map(tag => (
                            <span
                                key={tag}
                                className="rounded-full bg-[#EAF8E7] px-4 py-2 text-sm font-medium text-[#23BE0A]"
                            >
                                {tag}
                            </span>
                        ))}

                    </div>

                    <div className="my-5 border-t border-gray-300"></div>

                    {/* Book Information */}
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-x-4 gap-y-4 text-sm sm:grid-cols-[140px_1fr]">

                        <p className="text-[#424242]">
                            Number of Pages:
                        </p>
                        <p className="font-bold text-[#131313]">
                            N/A
                        </p>

                        <p className="text-[#424242]">
                            Publisher:
                        </p>
                        <p className="font-bold text-[#131313]">
                            N/A
                        </p>

                        <p className="text-[#424242]">
                            Year of Publishing:
                        </p>
                        <p className="font-bold text-[#131313]">
                            N/A
                        </p>

                        <p className="text-[#424242]">
                            Rating:
                        </p>
                        <p className="font-bold text-[#131313]">
                            {rating ?? "N/A"}
                        </p>

                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">

                        <button onClick={() => handleReadBook(cardData)} className="btn btn-outline border-gray-300 px-7 text-base font-semibold text-[#131313] hover:bg-gray-100">
                            Read
                        </button>

                        <button onClick={() => handleWishList(cardData)} className="btn border-none bg-[#50B8C8] px-7 text-base font-semibold text-white hover:bg-[#3DA7B8]">
                            Wishlist
                        </button>

                        <NavLink to={'/'}>
                            <button  className="btn border-none bg-primary px-7 text-base font-semibold text-white hover:bg-[#3DA7B8]">
                                Back To Home
                            </button>
                        </NavLink>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default CardDetails;
