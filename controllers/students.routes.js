const router = require('express').Router()
const Student = require('../models/Student')
const Message = require('../models/Message')

router.get('/',async (req,res)=>{
    console.log('logged in user: ',req.session.user)
    const allStudents = await Student.find() // gets all the students
    res.render('students/all-students.ejs',{allStudents})
})

router.get('/new', (req,res)=>{
    if(!req.session.user){
        return res.redirect('/auth/sign-in')
    }
    res.render('students/create-student.ejs')
})

router.post('/', async(req,res)=>{
    try{

        const createdStudent = await Student.create(req.body)
        res.redirect('/students')
    }
    catch(err){
        console.log(err)
    }

})


// SHOW student details
router.get('/:id', async(req,res)=>{
    const foundStudent = await Student.findById(req.params.id)
    const messages = await Message.find({ student: req.params.id }).populate('student')
    res.render('students/student-details.ejs', { student: foundStudent, messages })
})

// EDIT form (Update - GET)
router.get('/:id/edit', async(req,res)=>{
    const foundStudent = await Student.findById(req.params.id)
    res.render('students/edit-student.ejs', { student: foundStudent })
})

// UPDATE submit (Update - POST)
router.post('/:id/edit', async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    res.redirect(`/students/${req.params.id}`)
  } catch (err) {
    console.log(err)
    res.redirect(`/students/${req.params.id}/edit`)
  }
})




// Deleting a student
router.post('/delete/:id',async(req,res)=>{
    const deletedStudent = await Student.findByIdAndDelete(req.params.id)
    res.redirect('/students')
})

module.exports = router