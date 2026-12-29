const express = require("express");
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json());

/*

POST /notes => Create a note
GET /notes => Get all notes
PATCH /notes/:id => Update a note
DELETE /notes/:id => Delete a note

*/

app.post('/notes', async (req,res) => {
    const data = req.body; // { title, description }

    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: "Note created successfully"
    })

})

app.get('/notes', async (req,res) => {

    const notes = await noteModel.find();

    // const notes = await noteModel.find({
        // title : "test_title_1"
    // });

    // const notes = await noteModel.findOne({
    //     title: "test_title_1"
    // });


    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
})


app.delete("/notes/:id", async (req,res) => {
    const id = req.params.id;

    await noteModel.findOneAndDelete({
        _id: id
    })

    // await noteModel.findByIdAndDelete(id)


    res.status(200).json({
        message: "Note deleted successfully"
    })

})

app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id
    const description = req.body.description
    // const title = req.body.title

    // await noteModel.findByIdAndUpdate(id,{
    //     title: title
    // })

    await noteModel.findOneAndUpdate({
        _id: id,
    },{
        description: description
    })

    res.status(200).json({
        message: "Note updated successfully"
    })
})



app.put("/notes/:id", async (req, res) => {
    const id = req.params.id;
    const updatedData = req.body;
    const title = req.body.title;
    const description = req.body.description;


    await noteModel.findOneAndReplace({
        _id:id
    }, {
        title: title,
        description: description
    })

    // await noteModel.findOneAndReplace({
    //     _id: id,
    // },req.body)

    res.status(200).json({
        message: "Note updated successfully"
    })
})


module.exports = app;