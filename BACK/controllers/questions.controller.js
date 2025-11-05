const questions=require("../data/preguntas");
const fs = require("fs");
const path = require("path");
const users= require("../data/usuarios.json")
// Arreglo para guardar intentos de examen
const examAttempts = [];

const startQuiz = (req, res) => {
    const userId = req.userId;

    // Verificar si ya hizo el examen
    if(req.body.pagado){
        users.find(a => a.cuenta == userId).pagado = true;
    }
    const user = users.find(u => u.cuenta === userId);
    
    if (!user) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    if (user.examenRealizado) {
        return res.status(400).json({ error: "El examen solo se puede aplicar una vez" });
    }

    if (!user.pagado) {
        return res.status(403).json({ error: "Debe pagar el examen antes de realizarlo" });
    }

    // Seleccionar 8 preguntas aleatorias NO repetidas
    let usados = [];
    while (usados.length < 8) {
        let r = Math.floor(Math.random() * 16);
        if (!usados.includes(r)) {
            usados.push(r);
        }
    }

    let seleccionadas = usados.map(i => questions[i]);

    // Randomizar opciones para cada pregunta
    seleccionadas = seleccionadas.map(({ id, pregunta, opciones }) => {
        const opcionesAleatorias = [...opciones].sort(() => Math.random() - 0.5);
        return { id, pregunta, opciones: opcionesAleatorias };
    });

    // Guardar intento con las preguntas correctas
    const attempt = {
        userId,
        questions: usados.map(i => ({ id: questions[i].id, correct: questions[i].correct }))
    };
    examAttempts.push(attempt);

    res.status(200).json({
        message: "Preguntas enviadas",
        questions: seleccionadas
    });
};

const submitAnswers = (req, res) => {
    const userId = req.userId;
    const userAnswers = Array.isArray(req.body.answers) ? req.body.answers : [];

    // Buscar el intento del usuario
    const attempt = examAttempts.find(a => a.userId === userId);
    if (!attempt) {
        return res.status(400).json({ error: "No se encontró el intento del examen" });
    }

    let score = 0;
    const details = [];

    for (const q of questions) {
        const user = userAnswers.find(a => a.id == q.id);
        const isCorrect = !!user && user.answer == q.correct;
        if(isCorrect) score++;
        details.push({
            id: q.id,
            respuesta: user ? user.answer : null,
            correcta: q.correct,
            correct: isCorrect
        });
    }

    const totalPreguntas = attempt.questions.length;
    const aprobado = score >= 6; // 75% para aprobar

    // Marcar examen como realizado
    
    const userIndex = users.findIndex(u => u.cuenta === userId);
    users[userIndex].examenRealizado = true;
    users[userIndex].aprobado = aprobado; 
    
    

    return res.status(200).json({
        message: "Respuestas evaluadas",
        aprobado,
        score,
        total: totalPreguntas,
        details
    });
};

const tiempo = (req, res) => {
    return res.status(200).json({
        minutos: 10
    });
};

module.exports = { startQuiz, submitAnswers, tiempo , users};