const baseComentarios = require("../data/comentarios");

const comentarios = (req, res) => {
    const comentario = req.body; 
   
    baseComentarios.push(comentario);
    
    if (baseComentarios.length == 0) {
        console.log("No hay comentarios en el archivo");
    } else {
        
        for (const c of baseComentarios) {
            console.log(c);
        }
    }
    
    return res.status(200).json({ 
        message: "Comentario recibido con éxito",
        comentario: comentario 
    });
}

module.exports = { baseComentarios, comentarios };