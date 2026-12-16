import BookCard from "../bookCard/BookCard";

const WishList = ({ wishList}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {
                wishList.map(book => <BookCard key={book.id} book={book}></BookCard>)
            }
        </div>
    );
};

export default WishList;