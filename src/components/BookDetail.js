import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { books } from '../data/books';
import './BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="book-detail">
        <div className="book-detail__container">
          <h1>Книга не найдена 😔</h1>
          <Link to="/" className="btn btn--primary">
            ← Вернуться к каталогу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="book-detail">
      <div className="book-detail__container">
        <Link to="/" className="btn btn--back">
          ← Назад к каталогу
        </Link>
        
        <div className="book-detail__content">
          <div className="book-detail__image">
            <img src={book.cover} alt={book.title} />
          </div>
          
          <div className="book-detail__info">
            <h1>{book.title}</h1>
            <p className="author">{book.author}</p>
            
            <div className="book-detail__meta">
              <span className="genre">{book.genre}</span>
              <span className="rating">⭐ {book.rating}</span>
            </div>
            
            <div className="book-detail__description">
              <h3>Описание</h3>
              <p>{book.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;