const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require('bcrypt')

router.get("/sign-up", (req, res) => {
  res.render("auth/sign-up.ejs");
});

router.post("/sign-up", async (req, res) => {
  // 1. validation
  const userInDatabase = await User.findOne({ username: req.body.username });

  console.log(userInDatabase);

  if (userInDatabase) {
    return res.send("Username already taken");
  }

  if (req.body.password !== req.body.confirmPassword) {
    return res.send("Password and Confirm Password must match");
  }

  const hashedPassword = bcrypt.hashSync(req.body.password,10)
  req.body.password = hashedPassword

  const savedUser = await User.create(req.body)
  
  res.redirect('/auth/sign-in')
});



// Sign in routes
router.get('/sign-in',(req,res)=>{
    res.render('auth/sign-in.ejs')
})


router.post('/sign-in',async (req,res)=>{
    // 1. validation
  // First, get the user from the database
  const userInDatabase = await User.findOne({ username: req.body.username });
  if (!userInDatabase) {
    return res.send("Login failed. Please try again.");
  }




  const validPassword = bcrypt.compareSync(req.body.password, userInDatabase.password)

  console.log(validPassword)
  

    if (!validPassword) {
    return res.send("Login failed. Please try again.");
  }
    // 2. create the session

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    // 3. redirect the user

    res.redirect('/students')
})

router.get('/sign-out',(req,res)=>{
    req.session.destroy()
    res.redirect('/auth/sign-in')
})

module.exports = router;