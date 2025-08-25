//http server
const express=require('express');
const dotenv =require('dotenv');
const morgan =require('morgan');
const bodyparser =require('body-parser');
const session=require('express-session');
//const{v4:uuidv4}=require('uuid');
const path =require('path');
const connectDB =require('./server/database/connection');
const app=express();
const controller=require('./server/controller/controller');
dotenv.config({path:'config.env'})
const PORT=process.env.PORT|| 8080 
const axios=require('axios');
const router=require('./router');
const Userdb = require('./server/model/model');
const Teacherdb=require('./server/model/model-teacher')



//log requests
app.use(morgan('tiny'));

//mongoDB connection
connectDB();

//parse request to body-parser
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:true}))

//set view engine
app.set("view engine","ejs");

//load assets
app.use('/css',express.static(path.resolve(__dirname,"assets/css")))
app.use('/img',express.static(path.resolve(__dirname,"assets/img")))
app.use('/js',express.static(path.resolve(__dirname,"assets/js")))
app.use(session({
  secret:'secret',
  resave:false,
  saveUninitialized:true
}))
//app.use('/route',router);

app.get('/student',(req,res)=>{
    //Make a get request to the api
    axios.get('http://localhost:3000/api/student')
      .then(function(response){
        console.log(response.data)
        res.render('index.ejs',{student:response.data});

      })
      .catch(err=>{
        res.send(err);
      })
})
//app.get('/student-result',(req,res)=>{
//      res.render('student-table');

//});
app.get('/',(req,res)=>{
  res.render('first');
})
app.get('/login',(req,res)=>{
  res.render('login',{title:"Login Sytem for Teacher"});
})
app.get('/login-student',(req,res)=>{
  res.render('login-student',{title:"Login Sytem for Student"});
})
app.get('/add-student',(req,res)=>{
    res.render('add_user');
})
app.get('/update-student',(req,res)=>{
    axios.get('http://localhost:3000/api/student',{params:{id:req.query.id}})
      .then(function(studentdata){
        res.render('update_user',{student:studentdata.data})
      })
      .catch(err=>{
        res.send(err);
        
      })
})

app.post('/api/student',controller.create);


app.get('/api/student',controller.find);
app.put('/api/student/:id',controller.update);
app.delete('/api/student/:id',controller.delete);
//login check
app.post('/login',async(req,res)=>{
  try{
    const email=req.body.email;
    const password=req.body.password;
    console.log(`${email} and teacher ID is ${password}`)
    //user email:database emal
    const teacher = await Teacherdb.findOne({email:email});
    //pta chl jaega user ka password kya h 
    //res.send(userroll.date);
    if(teacher.password==password)
    {
      res.redirect('/student');

    }
    else{
      res.send("Invalid Password");
    }
   }
  catch(error){
    res.status(400).send("Invalid Teacher Email or Password")
  }
})

app.post('/login-student', async (req, res) => {
  try {
      const roll = req.body.roll;
      const date = req.body.date;
      console.log(`${roll} and date is ${date}`)

      const userroll = await Userdb.findOne({ roll: roll });

      if (userroll.date === date) {
          res.render('result', { roll: userroll.roll, date: userroll.date,name: userroll.name , score: userroll.score });
      } else {
          res.send(`The birth date of ${roll} is not ${date}. Please enter correct DOB`);
      }
  } catch (error) {
    res.status(500).send("An error occurred while processing your request.");
  }
});

app.get('/logout', (req, res) => {
  // Clear the session data
  req.session.destroy((err) => {
      if (err) {
          console.error('Error destroying session:', err);
      }
      res.redirect('/'); // Redirect to the homepage
  });
});





app.listen(PORT,()=>{console.log(`Server is running on http://localhost:${PORT}`)});