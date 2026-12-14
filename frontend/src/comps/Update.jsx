import { useState } from "react"
import axios from "axios"

export default function Update() {
    const [searchIsbn, setSearchIsbn] = useState()

    const [isbn, setIsbn] = useState()
    const [title, setTitle] = useState()
    const [author, setAuthor] = useState()
    const [category, setCategory] = useState("Technology")
    const [published, setPublished] = useState()
    const [price, setPrice] = useState()
    const [digital, setDigital] = useState(false)

    const [serverMsg, setServerMsg] = useState()

    const [disp, setDisp] = useState(false) // to display he second form based on the status

    const handleSearchBook = async (e) => {
        try {
            e.preventDefault()
            const myResult = await axios.get("https://mern-server-up9t.onrender.com/" + searchIsbn)
            if (myResult.data === false) {
                setIsbn("")
                setTitle("")
                setAuthor("")
                setCategory("")
                setPublished("")
                setPrice("")
                setDigital("")
                setServerMsg("Book not Found !")
                setDisp(false)
            } else {
                setServerMsg("")
                setDisp(true)
                const dt = new Date(myResult.data.published).toISOString().substring(0, 10)
                setIsbn(myResult.data.isbn)
                setTitle(myResult.data.title)
                setAuthor(myResult.data.author)
                setCategory(myResult.data.category)
                setPublished(dt)
                setPrice(myResult.data.price)
                setDigital(myResult.data.digital)
            }
        } catch (err) {
            console.log(err)
        }
    }

    const handleEditBook = async (e) => {
        try {
            e.preventDefault()
            const updBook = {
                title,
                author,
                category,
                published,
                price,
                digital
            }
            const myResult = await axios.put("http://localhost:3005/edit/" + isbn, updBook)
            setServerMsg(myResult.data)
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            <div className="container d-flex justify-content-center">
                <div className="col-4">
                    <h3 className="text-center text-primary">UPDATE BOOK</h3>
                    <form className="form-control bg-info-subtle">
                        <div className="p-2">
                            <label>ISBN</label>
                            <input type="number" className="form-control" value={searchIsbn} onChange={(e) => setSearchIsbn(e.target.value)} />
                        </div>

                        <div className="p-2">
                            <button className="btn btn-primary" onClick={(e) => handleSearchBook(e)}>Search Book</button>
                        </div>
                        <div className="p-3">
                            <p className="text-center text-success">{serverMsg}</p>
                        </div>
                    </form>
                    {
                        (disp) &&

                        <form className="form-control bg-info-subtle">
                            <div className="p-2">
                                <label>ISBN</label>
                                <input type="number" className="form-control" disabled value={isbn} onChange={(e) => setIsbn(e.target.value)} />
                            </div>
                            <div className="p-2">
                                <label>Title</label>
                                <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
                            </div>
                            <div className="p-2">
                                <label>Author</label>
                                <input type="text" className="form-control" value={author} onChange={(e) => setAuthor(e.target.value)} />
                            </div>
                            <div className="p-2">
                                <label>Category</label>
                                <select className="form-control" onChange={(e) => setCategory(e.target.value)}>
                                    <option value={category}>{category}</option>
                                    <option value="Science">Science</option>
                                    <option value="Technology">Technology</option>
                                    <option value="Language">Language</option>
                                    <option value="Design">Design</option>
                                </select>
                            </div>
                            <div className="p-2">
                                <label>Publish Date</label>
                                <input type="date" className="form-control" value={published} onChange={(e) => setPublished(e.target.value)} />
                            </div>
                            <div className="p-2">
                                <label>Price</label>
                                <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} />
                            </div>
                            <div className="p-2">
                                <label>Digital</label>
                                <select className="form-control" onChange={(e) => setDigital(e.target.value)}>
                                    <option value={digital}>{(digital) ? "Yes" : "No"}</option>
                                    <option value="true">Yes</option>
                                    <option value="false">No</option>
                                </select>
                            </div>
                            <div className="p-2">
                                <button className="btn btn-primary" onClick={(e) => handleEditBook(e)}>Update Book</button>
                            </div>
                        </form>
                    }

                </div>
            </div>
        </>
    )
}
