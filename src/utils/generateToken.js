import jwt from "jsonwebtoken"
import { jwt_secret } from "../config/env.js";


const user = {
    id: 2,
    name: "Arpan",
    role: "admin", 
    department: "IT", 
    accessLevel: 4
};

const token = jwt.sign(user, jwt_secret, {expiresIn: "1h"})
console.log(`JWT token for ${user.role} : ${token}`)
