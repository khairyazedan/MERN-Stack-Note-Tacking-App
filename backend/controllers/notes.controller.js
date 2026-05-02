import NoteModel from "../models/Note.js"

//you didnot use the req so 

export const getAllNotes = async (_, res) => {
    try{
        const notes = await NoteModel.find().sort({createdAt:-1});
        res.status(200).json(notes)


    }catch(error){
        console.error("Error in the getAllNotes controller , ", error)
        res.status(500).json({message:"Internal Server Error"})

    }
  };

  export const getOneNote = async (req, res) => {
    try{
        const note = await NoteModel.findById(req.params.id);
        if(!note) return res.status(404).json({message:"note not found"});
        res.status(200).json(note)


    }catch(error){
        console.error("Error in the getOneNote controller , ", error)
        res.status(500).json({message:"Internal Server Error"})

    }
  }; 


export const createNote = async (req,res) =>{
    try{
        const{title,content} = req.body
        const newNote = new NoteModel({title:title, content:content})
        await newNote.save()

        res.status(201).json({message:"note created successfully!"})
    }catch(error){
        console.error("Error from create note controller", error)

        res.status(500).json({message:"Internal Server Error!"})

    }
}

export const updateNote = async (req,res) =>{
    try{
        const {title,content} = req.body
        const updatedNote = await NoteModel.findByIdAndUpdate(req.params.id,{title,content},{new:true})
        if(!updatedNote) return res.status(404).json({message:"note not found"});

        res.status(200).json({message:"note updated successfully!"})
    }catch(error){
        console.error("Error from  updateNote controller", error)

        res.status(500).json({message:"Internal Server Error!"})

    }
    

}

export const deleteNote = async (req,res) =>{
    try{
        const deletedNote = await NoteModel.findByIdAndDelete(req.params.id);
        if(!deletedNote) return res.status(404).json({message:"note not found"});

        res.status(200).json({message:"note deleted successfully!"})
    }catch(error){
        console.error("Error from  deleteNote controller", error)

        res.status(500).json({message:"Internal Server Error!"})
    }

    
}

