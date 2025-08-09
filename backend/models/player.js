const mongoose=require('mongoose');

const playerSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        enum:['Batsman','Bowler','Allrounder','Wicket-Keeper'],
        required:true,
    },
    age:{
        type:Number,
        required:true,

    },

});

module.exports=mongoose.model('Player',playerSchema);