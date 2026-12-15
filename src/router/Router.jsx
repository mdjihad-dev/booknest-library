import { createBrowserRouter } from "react-router";
import MainLayout from "../mainLayout/MainLayout";
import Home from "../page/home/Home";
import BookPage from "../page/bookPage/BookPage";
import ReadPage from "../page/readPage/ReadPage";
import CardDetails from "../component/cardDetails/CardDetails";

const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                loader: () => fetch('/book.json'),
                Component: Home
            },
            {
                path: 'bookDetails/:id',
                loader: async ({params}) => {
                    const response = await fetch(`/book.json`);
                    const books = await response.json();

                    return books.find(book => book.id === Number(params.id))
                }, 
                Component: CardDetails,
            },
            {
                path: 'book',
                Component: BookPage
            },
            {
                path: 'pages-to-read',
                Component: ReadPage
            }
        ]
    }
])
export default router;