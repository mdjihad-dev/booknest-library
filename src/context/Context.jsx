import {createContext, useState } from "react";
import { toast } from "react-toastify";

export const GlobalContext = createContext();


const Context = ({children}) => {

    const [listBook, setListBook] = useState([])
    const [wishList, setWishList] = useState([])

    const handleReadBook = (currentData) => {
        
        const findData = listBook.find(book => book.id === currentData.id);

        if(findData){
            toast.error('This Book Is already added this section!')
            return;
        }
        else{
            setListBook([...listBook, currentData])
            toast.success(`Successfull added ${currentData.author}`)
        }
    };



    const handleWishList = (currentData) => {

        const isReadList = listBook.find(book => book.id === currentData.id);

        if(isReadList){
            toast.error('This Book Is already added Read List')
            return;
        }
        
        const findData = wishList.find(book => book.id === currentData.id);

        if(findData){
            toast.error('This Book Is already added this section!')
            return;
        }
        else{
            setWishList([...wishList, currentData])
            toast.success(`Successfull added ${currentData.author}`)
        }
    };

    const data = {
        listBook, setListBook, handleReadBook, wishList, setWishList, handleWishList
    }


    return <GlobalContext.Provider value={data}>
        {children}
    </GlobalContext.Provider>
};

export default Context;