import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
    {
        isbn : {type: Number, required: true},
        title: {type: String, required: true},
        author: {type: String},
        category: {type: String, default: "Technology"},
        published: {type: Date},
        price: {type: Number, default: 0.0},
        digital: {type: Boolean, required: true, default: false}
    }
)

const bookModel = new mongoose.model("books", bookSchema, "books")

export default bookModel