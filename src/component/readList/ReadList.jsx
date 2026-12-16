import BookCard from "../bookCard/BookCard";

const ReadList = ({listBook, short}) => {

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                    listBook.map(book => (
                        <div key={book.id}>
                            <BookCard book={book} />
                        </div>
                    ))
                }    
        </div>
    );
};

export default ReadList;