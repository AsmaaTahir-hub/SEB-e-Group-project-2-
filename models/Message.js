const mongoose = require('mongoose')


const messageSchema = new mongoose.Schema(
    {
        messageText: {
            type: String,
            required: true,
            minlength: 1,
            maxlength: 500,
        },

        student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
})

const Message = mongoose.model('Message', messageSchema)

module.exports = Message