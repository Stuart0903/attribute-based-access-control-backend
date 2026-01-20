import jwt from "jsonwebtoken";
import { jwt_secret } from "../config/env.js";

export const verifyToken = (req, res, next) => {
    let token;
    let authHeader = req.headers.Authorization || req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer")){
        token = authHeader.split(" ")[1];

        if(!token){
            return res.status(401).json({
                status: 401,
                message: "No token, authorization denied"
            })
        }
        try{
            const decoded = jwt.verify(token, jwt_secret);
            req.user = decoded
            next()
        }catch(error){
            res.status(400).json({
                message: "Token is not valid"
            })
        }
    }else{
        return res.status(401).json({
            message: "No token, authorization denied"
        })
    }
}