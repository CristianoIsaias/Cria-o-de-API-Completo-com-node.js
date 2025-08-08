
const express = require("express");
const mongoose =  require("mongoose");

const app = express();
app.use(express.json());
const port = 3000;
mongoose.connect('mongodb+srv://crisano79:umf8HSGi7Mk4R9y@starworapi.la0ooj7.mongodb.net/?retryWrites=true&w=majority&appName=starworapi');

const Filme = mongoose.model('Filme', {
      title: String,
      description: String,
      image_url: String,
      trailer_url: String,
    });

app.get("/", async(req,res) =>{
    const filmes = await Filme.find() 
   return res.send(filmes)
})


app.delete("/:id", async(req, res) => {
    const filme = await Filme.findByIdAndDelete(req.params.id)
    return res.send(filme)
}) 

app.put("/:id", async(req, res) => {
    const filme = await Filme.findByIdAndUpdate(req.params.id,{
        title: req.body.title,
        description: req. body.description,
        image_url: req.body.image_url,
        trailer_url: req.body.trailer_url 
    },{
        new: true
    })
    return res.send(filme)
})

app.post("/", async (req,res) =>{
    const filme = new  Filme({
        title: req.body.title,
        description: req. body.description,
        image_url: req.body.image_url,
        trailer_url: req.body.trailer_url
    })
   
  await filme.save();
 return res.send(filme)


})

app.listen(port,() =>{
    console.log('App running')
})
