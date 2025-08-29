var express = require('express');
var router = express.Router();

const token = process.env.TOKEN
const api_key = process.env.API_KEY

router.get('/movies',(req,res)=>{
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${api_key}`, {
    headers: {Authorization: `Bearer ${token}`}}).then(response=>response.json()).then(data=>res.json({movies: data.results }))

})






module.exports = router;
