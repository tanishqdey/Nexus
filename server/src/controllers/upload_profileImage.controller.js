import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { User } from "../models/user.models.js"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const uploadProfileImage = async (req,res)=>{
    try{
        const userId = req.user._id

        if(!userId){
            return res
                .status(404)
                .json(new ApiError(404,"User not found"))
        }
        else if(!req.file){
            return res
                .status(404)
                .json(new ApiError(404,"No file found to upload"))
        }
        else{
            const cloudinaryResponse = await uploadOnCloudinary(req.file.path)
            if(!cloudinaryResponse){
                return res
                    .status(500)
                    .json(new ApiError(500,"Error during file upload"))
            }

            const profileImage = await User.findByIdAndUpdate(userId,{
                avatar:{
                    url:cloudinaryResponse.secure_url,
                    public_id:cloudinaryResponse.public_id
                }
            },{new:true})

            return res
                .status(200)
                .json(new ApiResponse(200,profileImage.avatar,"File uploaded successfully"))
        }
    }
    catch(error){
        return res
            .status(500)
            .json(new ApiError(500,`Server error : ${error}`))
    }
}

export {uploadProfileImage}