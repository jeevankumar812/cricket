const express =require('express');
const router=express.Router();


const {getAllPlayers,getPlayerById,createPlayer,updatePlayer,deletePlayer}=require('../controllers/playerController');
const {protect}=require('../middlewares/authMiddleware');
const { create } = require('../models/player');
const { model } = require('mongoose');

router.get('/',getAllPlayers);
router.get('/',getPlayerById);

router.post('/',createPlayer);
router.put('/:id',updatePlayer);
router.delete('/:id',deletePlayer);

module.exports=router;