import { ApiError } from '../utils/ApiError.js';
import {ApiResponse} from '../utils/ApiResponse.js';
import { User } from '../models/user.models.js';


const viewUser = async function(req,res){
    const id = req.params.id
    const selectedUser = await User.findById(id).select("-password")

    if (!selectedUser){
        throw new ApiError(404,"User not found and cannot be previewed !")
    }
    else{
        throw new ApiResponse(201,"User found for preview !")
    }
}

export {viewUser}