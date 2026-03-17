import { ApiError } from '../utils/ApiError.js';
import {ApiResponse} from '../utils/ApiResponse.js';
import {User} from '../models/user.models.js';


const SearchUser = async function (req,res){
    const {username} = req.query;
    const foundUsers = await User.find({userName:{$regex: username ,$options : "i"}}).select("userName fullName avatar");

    if (!foundUsers){
        throw new ApiError(404,"User not found !")
    }
    else{
        throw new ApiResponse(201,"User found !")
    }

}

export {SearchUser}