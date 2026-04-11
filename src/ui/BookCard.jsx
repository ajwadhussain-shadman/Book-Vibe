import React from 'react';
import { FaRegStar } from 'react-icons/fa6';
import { Link } from 'react-router';
const BookCard = ({book}) => {
    return (
         <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100  shadow-sm">
                                <figure className='p-6'>
                                    <img className='rounded-xl h-[250px]'
                                        src={book.image}
                                        alt={book.bookName} />
                                </figure>
                                <div className="card-body">
                                    <div className='flex gap-4'>
                                        {book.tags.map((tag) => { return <div className="badge text-green-500 bg-green-100 font-bold  badge-success">{tag}</div> })}
                                    </div>
                                    <h2 className="card-title font-bold text-2xl mt-4">
                                        {book.bookName}

                                    </h2>
                                    <p className='font-semibold text-lg'>{book.author}</p>

                                    <div className="card-actions text-xl  border-t border-dashed pt-4 border-gray-300 justify-between">
                                        <div className="font-semibold">{book.category}</div>
                                        <div className="font-semibold  flex gap-2 items-center">{book.rating} <FaRegStar /></div>
                                    </div>
                                </div>
                            </Link>
    );
};

export default BookCard;