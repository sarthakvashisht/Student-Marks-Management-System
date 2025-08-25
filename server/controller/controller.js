const { name } = require('ejs');
var Userdb = require('../model/model');


      

//create and save new user
exports.create=(req,res)=>{
    //validate request
    if(!req.body){
        res.status(400).send({message:"Content cannot be empty"});
        return;
    }
    //new student
    const student=new Userdb({
        roll:req.body.roll,
        name:req.body.name,
        date:req.body.date,
        score:req.body.score

    })
    // save user in the database
    student
     .save(student)
     .then(data=>{
        res.redirect('/student');
        res.send(data);

     })
     .catch(err=>{
       // res.status(500).send({
            message:err.message || "Some error occured"        
        //});
     });

}
exports.find=(req,res)=>{
    if(req.query.id){
        const id=req.query.id;
        Userdb.findById(id)
        .then(data =>{
            if(!data){
                res.data(404).send({message : "Not found "})
            }else{
                res.send(data)
            }
        })
        .catch(err=>{
            res.status(500).send({
                message:err.message || "Some error occured while retriving the student information"
            })
        })

    }
    else{
    Userdb.find()
    .then(student=>{
        res.send(student)
    })
    .catch(err=>{
        res.status(500).send({
            message:err.message || "Some error occured while retriving user information"
        })
    })
}
}
exports.update=(req,res)=>{
    if(!req.body){
        return res
        .status(400)
        .send({message:"Data updated cannot be empty"})
    }
    const id=req.params.id;
    Userdb.findByIdAndUpdate(id,req.body,{useFindAndModify: false})
    .then(data =>{
        if(!data)
        {
            res.status(404).send({message : `Cannot update user with ${id}.Maybe user not found!`})
        }
        else{
            res.send(data)
        }
    })
    .catch(err=>{
        res.status(500).send({message : "Error during updation"})
    })
    
}
exports.delete=(req,res)=>{
    const id=req.params.id;
    Userdb.findByIdAndDelete(id)
    .then(data=>{
        if(!data){
            res.status(404).send({message : `Cannot delete with Id ${id}.Maybe student not found`})
        }
        else{
            res.send({
                message: "Student was deleted successfully !"
            })
        }
    })
    .catch(err=>{
        res.status(500).send({
            message: `Cannot delete the student with name ${name}`
        });
    });
    
}
