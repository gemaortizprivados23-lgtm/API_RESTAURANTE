import jwt from "jsonwebtoken";

const auth = (req, res, next) => {

    console.log("Authorization:", req.headers.authorization);

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            mensaje: "Token requerido"
        });
    }

    try {

        const limpio = token.replace("Bearer ", "");

        console.log("Token limpio:", limpio);

        const usuario = jwt.verify(limpio, process.env.JWT_SECRET);

        console.log("Usuario JWT:", usuario);

        req.usuario = usuario;

        next();

    } catch (error) {

        console.log(error);

        return res.status(401).json({
            mensaje: "Token inválido",
            error: error.message
        });

    }

};

export default auth;