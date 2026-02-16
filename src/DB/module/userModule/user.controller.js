import { Router } from "express";
import * as US from "./user.service.js"
import { aithentication } from "../../../common/middleware/authentication.js";
import { authorisation } from "../../../common/middleware/authorisation.js";
const userRouter=Router()


userRouter.post("/signUp",US.signUp)
userRouter.get("/signIn",US.signIn)
userRouter.get("/profile",aithentication,US.getProfile)
// userRouter.get("/profile",aithentication,authorisation,US.hiuser)
// userRouter.get("/profile",aithentication,authorisation,US.hiadmin)






export default userRouter