import express from "express"
import cors from "cors"
import mongoose from "mongoose"

import bookModel from "./models/books.js"

const bookApp = new express()

bookApp.use(cors()) //IMPORTANT
bookApp.use(express.json()) // Optional but required when you use json

bookApp.listen(3005, async () => {
    try {
        console.log("bookApp running...")
        await mongoose.connect("mongodb+srv://student:student@cluster0.uqhgnwr.mongodb.net/classwork")
    } catch (err) {
        console.log(err)
    }
})


// http://localhost:3005/
bookApp.get("/", async (req, res) => {
    try {
        const myResut = await bookModel.find()
        res.send(myResut)
    } catch (err) {
        console.log(err)
    }
})

// Write a backend API endpoint to add a new book using path "add" 
// and return the server message "Book Added !"

// http://localhost:3005/add
bookApp.post("/add", async (req, res) => {
    try {
        const myResult = await bookModel.findOne({ isbn: req.body.isbn })
        if (myResult) {
            res.send("Book ID Already Exist !")
        } else {
            await bookModel.create(req.body)
            res.send("Book Added !")
        }
    } catch (err) {
        console.log(err)
    }
})


// Write a backend API endpoint to remove a book based on the given "isbn" using path "del". 
// Use parameter "isbn" as part of API and return the server message "Book Deleted !" 
// when deleted "Book Not Found !" when the book is not found.

// http://localhost:3005/del/<your book isbn>
bookApp.delete("/del/:isbn", async (req, res) => {
    try {
        const myResult = await bookModel.findOneAndDelete({ isbn: req.params.isbn })
        if (myResult) {
            res.send("Book Deleted !")
        } else {
            res.send("Book Not Found !")
        }
    } catch (err) {
        console.log(err)
    }
})


// http://localhost:3005/search/<your book isbn>
bookApp.get("/search/:searchIsbn", async (req, res) => {
    try {
        const myResut = await bookModel.findOne({ isbn: req.params.searchIsbn })
        if (!myResut) {
            res.send(false)
        } else {
            res.send(myResut)
        }
    } catch (err) {
        console.log(err)
    }
})


// http://localhost:3005/edit/<your book isbn>
bookApp.put("/edit/:searchIsbn", async (req, res) => {
    try {
        const myResut = await bookModel.findOneAndUpdate({ isbn: req.params.searchIsbn }, req.body)
        // {
        //     title: req.body.title,
        //     author: req.body.author,
        //     category: req.body.category,
        //     published: req.body.published,
        //     price: req.body.price,
        //     digital:req.body.digital
        // }

        res.send("Book Updated !")
    } catch (err) {
        console.log(err)
    }
})