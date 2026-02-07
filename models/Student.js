const mongoose = require('mongoose')

//Schema
const studentSchema = new mongoose.Schema(
    {
        studentName: {
            type: String,
            required: true,
        },

        studentId: {
            type: String,
            required: true,
            unique: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },

        gender: {
            type: String,
            required: true,
            enum: ['Male', 'Female']
        },

        age: {
            type: Number,
            required: true,
            min: 18,
            max: 40,
        },
    }
)

module.exports = mongoose.model('Student', studentSchema)