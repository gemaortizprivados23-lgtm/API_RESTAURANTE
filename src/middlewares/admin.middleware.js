export default (req, res, next) => {

    console.log("=== USUARIO ===");
    console.log(req.usuario);
    console.log("ROL:", req.usuario.rol);

    if (req.usuario.rol !== "ADMIN") {

        return res.status(403).json({
            mensaje: "Acceso denegado. Se requiere rol ADMIN."
        });

    }

    next();

};