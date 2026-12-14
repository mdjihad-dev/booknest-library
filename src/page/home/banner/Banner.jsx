
import { Link } from "react-router";
import bannerBook from "../../../assets/image/pngwing.png";

const Banner = () => {
    return (
        <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

            <div className="grid min-h-[32rem] grid-cols-1 items-center gap-8 rounded-2xl bg-[#F3F3F3] px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-10 lg:px-16 lg:py-14">

                {/* Banner Content */}
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                    <h1 className="font-serif text-4xl font-bold leading-tight text-[#131313] sm:text-5xl lg:text-[3.25rem] xl:text-5xl">
                        Books to freshen up
                        <br className="hidden sm:block" />
                        your bookshelf
                    </h1>

                    <Link
                        to="/book"
                        className="mt-8 inline-flex min-h-15 items-center justify-center rounded-xl bg-[#23BE0A] px-7 py-4 text-base font-bold text-white transition duration-300 hover:bg-[#1da30a] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-600"
                    >
                        View The List
                    </Link>

                </div>


                {/* Banner Image */}
                <div className="flex items-center justify-center lg:justify-end">

                    <img
                        src={bannerBook}
                        alt="The Dating Playbook for Men book cover"
                        className="h-auto w-full max-w-[15rem] object-contain sm:max-w-[17rem] lg:max-w-[16rem]"
                    />

                </div>

            </div>

        </section>
    );
};

export default Banner;
