import { useLoaderData } from "react-router";
import Banner from "./banner/Banner";
import Books from "./books/books";

const Home = () => {

    const bookData = useLoaderData();

    return (
        <div>
            <Banner/>
            <Books bookData={bookData}/>
        </div>
    );
};

export default Home;