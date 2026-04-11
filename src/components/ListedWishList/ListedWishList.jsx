import React, { useContext } from 'react';
import { BookContext } from '../../context/BookContext';
import BookCard from '../../ui/BookCard';

const ListedWishList = ({sortingType}) => {

     const {wishList}=useContext(BookContext)
       if(wishList.length===0){
        return <div className='h-[50vh] bg-gray-100 flex justify-center items-center'> <h2 className='text-2xl font-bold'>No Wish list data found</h2></div>
    }
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
           {
            wishList.map((book,ind)=>{
                return(
                    <BookCard book={book} key={ind}></BookCard>
                )
            })
           }
        </div>
    );
};

export default ListedWishList;