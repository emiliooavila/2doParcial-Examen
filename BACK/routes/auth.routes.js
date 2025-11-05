const express = require('express');
const router = express.Router();
const {startQuiz, submitAnswers, tiempo}=require("../controllers/questions.controller.js");
const {login, logout, getProfile, pagarExamen, generarPdf}=require("../controllers/users.controllers.js");
const {comentarios}=require("../controllers/comentarios.controller.js");
const {verifyToken}=require("../middleware/auth.middleware.js");


router.post("/login", login);


router.post("/examen", verifyToken, startQuiz);

router.post("/respuestas", verifyToken, submitAnswers);

router.post("/tiempo", verifyToken, tiempo);

//Ruta protegida
router.post("/logout", verifyToken, logout);

//Ruta protegida
router.get("/profile", verifyToken, getProfile); 

router.post("/pago", verifyToken, pagarExamen);

router.post("/generarPdf",verifyToken, generarPdf);

router.post("/comentarios", comentarios);

module.exports = router;
