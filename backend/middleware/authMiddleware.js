// Verificar si el usuario tiene rol de Administrador o Bibliotecario
const esPersonal = (req, res, next) => {
  const rol = req.usuario?.rol; // Se obtiene del token JWT al autenticar

  if (rol === "Administrador" || rol === "Bibliotecario") {
    return next();
  }

  return res.status(403).json({ 
    mensaje: "Acceso denegado: No tienes permisos para modificar registros." 
  });
};

module.exports = { esPersonal };const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "secreto_biblioteca";

// Middleware para verificar que el Token sea válido
const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ mensaje: "Acceso denegado: Token no proporcionado" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.usuario = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ mensaje: "Token inválido o expirado" });
  }
};

// Middleware para restringir acciones SOLO al Administrador
const soloAdmin = (req, res, next) => {
  if (req.usuario && req.usuario.rol === "Administrador") {
    return next();const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "secreto_biblioteca";

const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ mensaje: "Acceso denegado: Token no proporcionado" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.usuario = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ mensaje: "Token inválido o expirado" });
  }
};

const soloAdmin = (req, res, next) => {
  if (req.usuario && req.usuario.rol === "Administrador") {
    return next();
  }
  return res.status(403).json({ 
    mensaje: "Acceso denegado: Solo el Administrador puede realizar esta acción" 
  });
};

module.exports = { verificarToken, soloAdmin };
  }
  return res.status(403).json({ 
    mensaje: "Acceso denegado: Solo el Administrador puede realizar esta acción" 
  });
};

module.exports = { verificarToken, soloAdmin };