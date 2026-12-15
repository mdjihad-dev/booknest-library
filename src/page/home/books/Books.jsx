import BookCard from "../../../component/bookCard/BookCard";


const Books = ({bookData}) => {

    return (
         <section className="mx-auto max-w-7xl px-4 py-12">

            <h2 className="mb-8 text-center text-3xl font-bold">
                Books
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {bookData.map(book => (
                    <BookCard
                        key={book.id}
                        book={book}
                    />
                ))}
            </div>

        </section>
    );
};

export default Books;