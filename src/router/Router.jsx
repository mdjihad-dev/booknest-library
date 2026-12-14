import { createBrowserRouter } from "react-router";
import MainLayout from "../mainLayout/MainLayout";
import Home from "../page/home/Home";
import BookPage from "../page/bookPage/BookPage";
import ReadPage from "../page/readPage/ReadPage";

const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {index: true, Component: Home},
            {path: 'book', Component: BookPage},
            {path: 'pages-to-read', Component: ReadPage},
        ]
    }
])
export default router;