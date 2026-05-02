import mongoose from 'mongoose'

const NoteSchema = new mongoose.Schema({
    title:{
        type:String,
        required : true,
        trim:true,
        unique: true,
        minlength: [3, 'Note title must be at least 3 characters'],
        maxlength: [30, 'Note title cannot exceed 30 characters'],
    },
    content:{
        type:String,
        required : true,
        trim:true,

    },
},{timestamps:true}
)

const NoteModel = mongoose.model("Note", NoteSchema)

export default NoteModel