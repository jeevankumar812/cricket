const Player =require('../models/player');

//get All Player
exports.getAllPlayers=async (req,res)=>{
    try{
        const players =await Player.find();
        res.json(players);

    }
    catch(error){
        res.status(500).json({message:'Server'});
    }
};

//get Player By ID
exports.getPlayerById=async (req,res)=>{
    try{
        const player=await Player.findById(req.params.id);
        if(!player)
            return res.status(404).json({message:'Player Not Found'});
        res.json(player);
    }
    catch(error){
        res.status(500).json({message:'Server Error'});

    }
};

//create player 
exports.createPlayer=async (req,res)=>{
    try{
        const newPlayer=new Player(req.body);
        const savedPlayer=await newPlayer.save();
        res.status(201).json(savedPlayer);
    }
    catch(error)
    {
        res.status(400).json({message:'Invalid Data'});
    }
};

// update player
exports.updatePlayer=async(req,res)=>{
    try{
        const updatedPlayer=await Player.findByIdAndUpdate(
            req.params.id,req.body,
            {new:true}
        );
        if(!updatedPlayer)
         return res.status(404).json({message:'Player Not Found'});
        res.json(updatedPlayer);   
    }
    catch(error)
    {
        res.status(400).json({message:'Update Failed'});
    }
};
 //Delete Player
exports.deletePlayer=async(req,res)=>{
    try{
        const deletedPlayer=await Player.findByIdAndDelete(req.params.id);
        if(!updatedPlayer)
            return res.status(404).json({message:'Player not Found'});
        res.json({message:'Player Deleted'});
    }
    catch(error)
    {
        res.status(400).json({message:'Delete Failed'});
    }
};

