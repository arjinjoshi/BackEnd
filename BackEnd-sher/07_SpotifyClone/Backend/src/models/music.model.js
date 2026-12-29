const mongoose = require('mongoose');


const musicSchmea = mongoose.Schema({
    uri: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
})

const musicModel = mongoose.model('music', musicSchmea);

module.exports = musicModel;