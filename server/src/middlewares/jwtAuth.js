import jwt from "jsonwebtoken"
import { ApiError } from "../utils/ApiError.js"

const verifyJWT = (req, res, next) => {
    try {
        const token = req.header("Authorization")?.replace("Bearer ", "")

        if (!token) {
            return next(new ApiError(401, "No token provided"))
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded   // same as socket.user
        next()

    } catch (error) {
        next(new ApiError(401, "Invalid token"))
    }
}

export { verifyJWT }