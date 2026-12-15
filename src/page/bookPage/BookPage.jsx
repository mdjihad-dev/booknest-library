import BookTitle from "./bookTitle/BookTitle";
import SelectedCard from "./selectedCard/SelectedCard";

const BookPage = () => {
    return (
        <div className="sm:px-6 lg:px-8">
            <BookTitle/>
            <SelectedCard/>
        </div>
    );
};

export default BookPage;