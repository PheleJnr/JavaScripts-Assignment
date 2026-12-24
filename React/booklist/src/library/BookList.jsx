import {useEffect, useState} from "react";
import styles from "./booklist.module.css"
import mockData from "./mockData.js";

const BookList = () => {

    const [books, setBooks] = useState([]);
    const [newBookTitle, setNewBookTitle] = useState(" ");

    // console.log(books);

    const deleteBook = (id) => {
        const filteredBooks = books.filter(book => book.id !== id);
        setBooks(filteredBooks);
    }

    const addBook = (event) => {
        event.preventDefault();

        const title = newBookTitle.trim();

        if (title === "") {
            return;
        }

        const newBook = {
            id: books.length + 1,
            title: title,
        }


        setBooks(...books, newBook);

    }

    const searchBooks = (query) => {
        const filteredBooks = books.filter(book => {
            setBooks(filteredBooks);

        })
    }


    useEffect(() => {
        const fetchBooks = async () => {
            try{
                const response = await mockData();
                setBooks(response.books);
            }catch(error){
                console.log(error);

            }
        }
        fetchBooks();

    },[])


    return (
        <div className={styles.wrapper}>
            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}> Book Collections</h1>
                    <p>Books</p>
                    <form className={styles.searchBooks}>
                        <input id="search-book" type="text" placeholder="Search books..."/>
                    </form>
                </div>
            </header>
            <div className={styles.bookList}>
                <h2 className={styles.title}>Books to Read</h2>
                <ul>

                    {
                      books.map(({id, title}) => (
                          <li key={id}>
                              <span className={styles.name}>{title}</span>
                              <span onClick={() => deleteBook(id)} className={styles.delete}>delete</span>
                          </li>
                      ))
                    }

                </ul>
            </div>
            <form onSubmit={addBook()} className={styles.addBook}>
                <input className={styles.bookName} type="text" placeholder="Add a book..."/>
                <button>Add</button>
            </form>

        </div>
    )
}

export default BookList