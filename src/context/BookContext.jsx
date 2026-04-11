import React, { Children, useEffect, useState } from 'react';
import { createContext } from 'react';
import { toast } from 'react-toastify';
import { addReadListToLocalDB, getALlReadListFromLocalDB } from '../utils/localDB';


export const BookContext=createContext();

    


const BookProvider = ({children}) => {
    const [storedBooks, setStoredBooks] = useState(()=>getALlReadListFromLocalDB());
     const [wishList,setWishList]=useState([]);

//    useEffect(()=>{
//     const getReadListFromLocalDB=getALlReadListFromLocalDB();
//     setStoredBooks(getALlReadListFromLocalDB);
//    },[])


    const handleMarkAsRead = (currentBook) => {
        // step-1 store book id or object
        //step2 where to store?
        //step3 array format or collection 
        //step4 If the book is already exist then show an alert or toast
        // step5 if not then add the book in the array or collection

        //  adding to local storage
        addReadListToLocalDB(currentBook);

        const isExistBook = storedBooks.find(book => book.bookId == currentBook.bookId)
        if (isExistBook) toast.error('the book is already exist')
        else{
             toast.success(`${currentBook.bookName} is added`)
            setStoredBooks([...storedBooks, currentBook])}
   
    }
    const handleWishList = (currentBook) => {

        const isExistInReadList=storedBooks.find((book)=>book.bookId==currentBook.bookId);
        if(isExistInReadList) {
            toast.error("This book already exist in read list")
            return;
        }
        // step-1 store book id or object
        //step2 where to store?
        //step3 array format or collection 
        //step4 If the book is already exist then show an alert or toast
        // step5 if not then add the book in the array or collection
        const isExistBook = wishList.find(book => book.bookId == currentBook.bookId)
        if (isExistBook) toast.error('the book is already exist')
        else{
             toast.success(`${currentBook.bookName} is added`)
            setWishList([...wishList, currentBook])}
   
    }
      
    const data={
        storedBooks,
        setStoredBooks,
        handleMarkAsRead,
        handleWishList,
        wishList,
        setWishList
    };
    return (
      <BookContext.Provider value={data}>{children}</BookContext.Provider>
    );
};

export default  BookProvider ;