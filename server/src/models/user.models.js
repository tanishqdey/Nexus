import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  userName: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  avatar: {
    url: String,
    public_id: String  // this will be needed for updating , deleting image. Without this you can only view image.
    //required : true
  },
  coverImage: {
    type: String,
    //required : true
  },
  about: {
    type: String
  },
  description: {
    type: String
  },
  friends: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: []
    }
  ],
  friendsCount: {
    type: Number,
    default: 0
  },

  friendRequestsSent: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: []
    }
  ],

  friendRequestsReceived: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: []
    }
  ],

  tags: [
    {
      type: String,
      ref: "User",
      default: []
    }
  ],
  games: [
    {
      type: Number,
      ref: "Game",
      default: []
    }
  ],
  achievements: {
    type: String
  }


}, { timestamps: true })

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next() ;
  }
  else {
    this.password = await bcrypt.hash(this.password, 10)

    // here User ka password key ki value is being replaced by the hashed version of User ka password key ki value. 
  }
})

userSchema.methods.isPassCorrect = async function (password) {
  return await bcrypt.compare(password, this.password)

  // yaha this.password is the hashed version of User ka password key ki value , whereas password here is the arguement we are entering for authentication. 
}



// Everywhere in this code , this keyword has context of User model(niche export wala) mtlb it refers to User everywhere. so, this.isModified("password") means if User ka password key(field) modified or not . this.password means User ka password key(field) .


export const User = mongoose.model("User", userSchema)



