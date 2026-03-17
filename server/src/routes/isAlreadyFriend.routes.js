import express from "express"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { User } from "../models/user.models.js"

const router = express.Router()

router.post("/isAlreadyFriend/:myId",async(req,res)=>{
    try{
    const { myId } = req.params
    const { userId } = req.body

    console.log(myId)
    console.log(userId)

    const user = await User.findById(myId)

    if(!user){
        return res
            .status(404)
            .json(new ApiError(404,"User not found !"))
    }
    else{
        const isFriend = user.friends.includes(userId);

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          { isFriend },
          isFriend ? "Already friends" : "Not friends"
        )
      );
    }
}
catch{
    return res
        .status(500)
        .json(500,"Server Error !")
}

})

export default router
