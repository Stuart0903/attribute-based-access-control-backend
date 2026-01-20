import dotenv from "dotenv";

dotenv.config();

const requiredEnvVars = ['PORT', 'JWT_SECRET']

export const port = process.env.PORT || 7000

export const jwt_secret = process.env.JWT_SECRET || "Hello-world";

export const validateEnv = () => {
    const missing = requiredEnvVars.filter(key=> !process.env[key]?.trim());

    if(missing.length>0){
        console.error(`Missing required environment variables: ${missing.join(', ')}`)
        process.exit(1); 
    }
}

