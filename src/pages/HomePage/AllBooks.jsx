import React from 'react';
import { use } from 'react';
import BookCard from '../../ui/BookCard';


const booksPromise = fetch("/booksData.json").then(res => res.json())


const AllBooks = () => {
    const books = use(booksPromise);

    return (
        <div className='my-10'>
            <h2 className='font-bold text-3xl text-center'>Books</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 container mx-auto gap-10 '>
                {
                    books.map(book => {
                        return (
                          <BookCard key={book.index} book={book}></BookCard>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default AllBooks;