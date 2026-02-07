const Student = require('../models/Student')
const Message = require('../models/Message')

const router = require('express').Router()



router.get('/new', async(req,res)=>{
    const allStudents = await Student.find()
    res.render('messages/create-message.ejs',{allStudents:allStudents})
})

router.post('/', async(req,res)=>{
    const createdMessage = await Message.create(req.body)
    res.redirect(`/messages/${createdMessage._id}`)
})

router.get('/',async(req,res)=>{
    const allMessages = await Message.find().populate('student')
    console.log(allMessages)
    res.render('messages/all-messages.ejs', { allMessages })
})

// SHOW one message (Read - show one)
router.get('/:id', async (req, res) => {
  const foundMessage = await Message.findById(req.params.id).populate('student')
  res.render('messages/message-details.ejs', { message: foundMessage })
})

// EDIT form (Update - GET)
router.get('/:id/edit', async (req, res) => {
  const foundMessage = await Message.findById(req.params.id)
  const allStudents = await Student.find()
  res.render('messages/edit-message.ejs', { message: foundMessage, allStudents })
})

// UPDATE submit (Update - POST)
router.post('/:id/edit', async (req, res) => {
  await Message.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  res.redirect(`/messages/${req.params.id}`)
})

// DELETE (Delete - POST)
router.post('/:id/delete', async (req, res) => {
  await Message.findByIdAndDelete(req.params.id)
  res.redirect('/messages')
})




module.exports = router