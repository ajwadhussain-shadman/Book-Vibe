import React, { useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../context/BookContext';

const BookDetails = () => {
    const {handleMarkAsRead, handleWishList}=useContext(BookContext);
    const { id } = useParams();// while destructure the name have to be same
    // const params=useParams();
    const books = useLoaderData();
    const expectedBook = books.find(book => book.bookId == id);
    const { bookId, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = expectedBook;


  
        ; return (
            <div className="card grid grid-cols-2 lg:card-side bg-base-100 shadow-sm">
                <figure className='bg-gray-100'>
                    <img className='h-[450px] object-contain'
                        src={image}
                        alt="Album" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title text-2xl">{bookName}</h2>
                    <h2 className="card-title">By: {author}</h2>
                    <p className="py-2 border-y font-semibold">{category}</p>
                    <p className="">Review: {review}</p>
                    {tags.map((tag) => { return <div className="badge text-green-500 bg-green-100 font-bold  badge-success">{tag}</div> })}
                    <div className="space-y-4">
                        <div className='flex justify-between gap-2'>
                            <span>Number of pages:</span> <span>{totalPages}</span>
                        </div>
                        <div className='flex justify-between gap-2' >
                            <span>Publisher:</span> <span>{publisher}</span>
                        </div>
                        <div className='flex justify-between gap-2'>
                            <span>Publish Time:</span> <span>{yearOfPublishing}</span>
                        </div>

                        <div className='flex items-center gap-4'>
                            <button className='btn' onClick={() => handleMarkAsRead(expectedBook)}>Mark as Read</button>
                            <button className="btn btn-primary"  onClick={() => handleWishList(expectedBook)}>Add to WishLIst</button>
                        </div>
                    </div>
                </div>
            </div>
        );
};

export default BookDetails;