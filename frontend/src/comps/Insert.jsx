import { useState } from "react"
import axios from "axios"

export default function Insert() {

    const [isbn, setIsbn] = useState()
    const [title, setTitle] = useState()
    const [author, setAuthor] = useState()
    const [category, setCategory] = useState("Technology")
    const [published, setPublished] = useState()
    const [price, setPrice] = useState()
    const [digital, setDigital] = useState(false)

    const [serverMsg, setServerMsg] = useState()

    
    const handleAddBook = async (e) => {
        try{
            e.preventDefault()
            
            const newBook = {
                isbn,
                title,
                author,
                category,
                published : new Date(published),
                price,
                digital
            }
            // console.log(newBook)
            const myResult = await axios.post("https://mern-server-up9t.onrender.com/add", newBook)
            setServerMsg(myResult.data)
        }catch(err){
            console.log(err)
        }
    }
    return (
        <>
            <div className="container d-flex justify-content-center">
                <div className="col-4">
                    <h3 className="text-center text-primary">ADD BOOK</h3>
                    <form className="form-control bg-info-subtle">
                        <div className="p-2">
                            <label>ISBN</label>
                            <input type="number" className="form-control" value={isbn} onChange={(e) => setIsbn(e.target.value)} />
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
                                <option value="Science">Science</option>
                                <option value="Technology" selected>Technology</option>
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
                                <option value="true">Yes</option>
                                <option value="false" selected>No</option>
                            </select>
                        </div>
                        <div className="p-2">
                            <button className="btn btn-primary" onClick={(e) => handleAddBook(e)}>Add Book</button>
                        </div>
                        <div className="p-3">
                            <p className="text-center text-success">{serverMsg}</p>
                        </div>
                    </form>
                </div>
            </div>

        </>
    )
}
