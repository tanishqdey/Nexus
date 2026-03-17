import mongoose from "mongoose"

const gameSchema = new mongoose.Schema({
    gameId:{
        type:Number,
        required:true
    },
    gameName:{
        type : String,
        required : true
    },
    gameLogoUrl:{
        type : String,
        required : true
    }
})

export const Game = mongoose.model("Game",gameSchema)