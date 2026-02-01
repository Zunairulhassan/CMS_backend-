import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
    try {
        const token = req.cookies?.accessToken || (req.headers?.authorization && req.headers?.authorization.split(" ")[1]);

        if (!token) {
            return res.status(401).json({
                message: "Provide Token",
                errors: true,
                success: false
            })
        }

        const decode = jwt.verify(token, process.env.SECRET_KEY_ACCESS_TOKEN);

        if (!decode) {
            return res.status(401).json({
                message: "Invalid Token",
                error: true,
                success: false
            })
        }

        req.userId = decode.id;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            message: "Invalid Token",
            error: true,
            success: false
        })
    }
};

export default auth;