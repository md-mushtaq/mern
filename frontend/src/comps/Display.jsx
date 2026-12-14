import axios from "axios"
import { useEffect, useState } from "react"
export default function Display() {
    const [books, setBooks] = useState([])

    useEffect(() => {
        getBooks()
    }, [books])

    const getBooks = async () => {
        try {
            //const myResut = await axios.get("http://localhost:3005/")
            const myResut = await axios.get("https://mern-server-up9t.onrender.com/")
            setBooks(myResut.data)
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <>
            <h3 className="text-center text-primary">ALL BOOKS</h3>
            <h5 className="text-center text-danger">There are {books.length} books in the database</h5>
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ISBN</th>
                        <th>BOOK TITLE</th>
                        <th>AUTHOR</th>
                        <th>CATEGORY</th>
                        <th>PUBLISH DATE</th>
                        <th>PRICE</th>
                        <th>DIGITAL COPY</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        (books.length == 0) ?
                            <>
                                <tr>
                                    <td colSpan="7">
                                        <p className="text-danger text-center">No Records to Show !</p>
                                    </td>
                                </tr>
                            </>
                            :
                            books.map(
                                (book) => {
                                    return (
                                        <>
                                            <tr>
                                                <td>{book.isbn}</td>
                                                <td>{book.title}</td>
                                                <td>{book.author}</td>
                                                <td>{book.category}</td>
                                                <td>{new Date(book.published).toDateString()}</td>
                                                <td>{book.price}</td>
                                                {/* <td>{(book.digital) ? "Yes" : "No"}</td> */}
                                                <td>
                                                    <h2 className="text-center">
                                                        {
                                                            (book.digital) ?
                                                                <span className="text-success"><i class="bi bi-emoji-smile"></i></span>
                                                                :
                                                                <span className="text-danger"><i class="bi bi-emoji-frown"></i></span>
                                                        }
                                                    </h2>
                                                </td>
                                            </tr>
                                        </>
                                    )
                                }
                            )
                    }

                </tbody>
            </table>
        </>
    )
}
