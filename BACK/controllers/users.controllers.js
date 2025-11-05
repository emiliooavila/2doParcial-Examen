//Para los pdf no se si haya que tener que descargar otraves la libreria, tu me entiendes, te dejo el comando papi
// npm install pdf-lib

const { fileURLToPath } = require("url");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const fs = require("fs");
const path = require("path");


const users=require("../data/usuarios.json");

const usersPath=path.join(__dirname, "../data/usuarios.json");
const comentsPath=path.join(__dirname, "../data/comentarios.json");
const{createSession, deleteSession}=require("../middleware/auth.middleware");


const login=(req,res)=>{
    const {cuenta}=req.body||{};
    const contrasena=req.body?.contrasena??req.body?.["contraseña"];
    

    if(!cuenta||!contrasena){
        return res.status(400).json({
            error: "Faltan campos obligatorios: cuenta y contraseña"
        });
    }

    const match=users.find(u=>u.cuenta===cuenta&&u.contrasena===contrasena);

    if(!match){
        return res.status(401).json({error:"Credenciales inválidas"});
    }

    const token=createSession(match.cuenta);
    console.log("Se logueo: "+match.cuenta);
    return res.status(200).json({
        mensaje:"Acceso permitido",
        usuario:{cuenta:match.cuenta},
        token: token
    });
};


const logout=(req,res)=>{
    const token=req.token;
    const userId=req.userId;

    
    const deleted=deleteSession(token);
    const cerrar=require("./questions.controller").users;
    const u=users.find(a=>a.cuenta==userId);
    cerrar.find(a=>a.cuenta==userId).pagado=u.pagado;
    const comentarios=require("../controllers/comentarios.controller").baseComentarios;
    console.log("Se deslogueo: "+u.cuenta);
    if(deleted){
        fs.writeFileSync(usersPath, JSON.stringify(cerrar, null, 2), 'utf8');
        fs.writeFileSync(comentsPath,JSON.stringify(comentarios,null,2), 'utf8');
        return res.status(200).json({
            mensaje:"Sesion cerrada correctamente"
        });
    }else{
      
        return res.status(404).json({
        
            error: "Sesión no encontrada"
        });
    }
};

const pagarExamen=(req,res)=>{
    const userId=req.userId;

    let usuarios;

    

    const user=users.find(u=> u.cuenta===userId);

    if(!user){
        return res.status(404).json({
            error: "No se pudo hacer el pago, la sesion no ha sido encontrada"
        });
    }

    if(user.pagado){
        return res.status(400).json({
            error: "El examen ya fue pagado"
        });
    }
    user.pagado=true;
    users.find(u=>u.cuenta===userId).pagado=true;
    return res.status(200).json({
        mensaje: "Examen pagado con exito"
    });
};


const getProfile=(req,res)=>{
    const userId=req.userId;
    const user=users.find(u=>u.cuenta===userId);

    if (!user) {
    return res.status(404).json({ 
      error: "Usuario no encontrado" 
    });
    }

  
  return res.status(200).json({
    usuario: { 
      cuenta: user.cuenta,
      nombre: user.nombre,
      pagado:user.pagado,
      examenRealizado:user.examenRealizado,
      aprobado:user.aprobado,
      calificacion:user.calificacion

    }
  });
};


const generarPdf = async (req, res) => {
  const userId=req.userId;
  try {   
    // VALIDAR APROBACIÓN

    const user = users.find(u => u.cuenta == userId);
    
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    if (!user.examenRealizado) {
      return res.status(400).json({ error: "Debe realizar el examen primero" });
    }
    
    if (!user.aprobado) {
      return res.status(403).json({ error: "Debe aprobar el examen para obtener el certificado" });
    }
    nombre = user.nombre;
    
    const {
      curso = "Python",
      empresa = "PIKZY Academy",
      fecha = "1 de noviembre de 2025",
      ciudad = "Aguascalientes",
    } = req.body || req.query;

    const safeRead = (p) => {
      try {
        return fs.readFileSync(p);
      } catch {
        return null;
      }
    };

    const logoBytes = safeRead(path.join(__dirname, "../data/LogoPikzy.jpg"));
    const firma1Bytes = safeRead(path.join(__dirname, "../data/firma1.png"));
    const firma2Bytes = safeRead(path.join(__dirname, "../data/firma2.png"));

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([842, 595]);
    const { width, height } = page.getSize();

    const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const azul = rgb(0, 0.38, 0.74);
    const gris = rgb(0.25, 0.25, 0.25);

    const centerX = (text, font, size) =>
      (width - font.widthOfTextAtSize(text, size)) / 2;

    async function drawImageOrPlaceholder({
      bytes,
      x,
      y,
      boxWidth,
      boxHeight,
      placeholderText,
    }) {
      if (bytes) {
        const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
        const isPng = u8[0] === 0x89 && u8[1] === 0x50;
        const img = isPng
          ? await pdfDoc.embedPng(u8)
          : await pdfDoc.embedJpg(u8);

        const iw = img.width;
        const ih = img.height;
        const scale = Math.min(boxWidth / iw, boxHeight / ih);
        const w = iw * scale;
        const h = ih * scale;
        const cx = x + (boxWidth - w) / 2;
        const cy = y + (boxHeight - h) / 2;

        page.drawImage(img, { x: cx, y: cy, width: w, height: h });
      } else {
        page.drawRectangle({
          x,
          y,
          width: boxWidth,
          height: boxHeight,
          borderWidth: 1,
          borderColor: rgb(0.8, 0.8, 0.8),
        });
        page.drawText(placeholderText, {
          x: x + 10,
          y: y + boxHeight / 2 - 5,
          size: 10,
          font: helvetica,
          color: gris,
        });
      }
    }

    await drawImageOrPlaceholder({
      bytes: logoBytes,
      x: 50,
      y: height - 140,
      boxWidth: 90,
      boxHeight: 90,
      placeholderText: "Imagen logo",
    });

    page.drawText(empresa, {
      x: centerX(empresa, helveticaBold, 24),
      y: height - 70,
      size: 24,
      font: helveticaBold,
      color: azul,
    });

    page.drawText("Certifica a", {
      x: centerX("Certifica a", helvetica, 14),
      y: height - 140,
      size: 14,
      font: helvetica,
      color: gris,
    });

    page.drawText(nombre, {
      x: centerX(nombre, helveticaBold, 28),
      y: height - 180,
      size: 28,
      font: helveticaBold,
      color: rgb(0, 0, 0),
    });

    const linea1 = "Por participar y aprobar el";
    page.drawText(linea1, {
      x: centerX(linea1, helvetica, 12),
      y: height - 215,
      size: 12,
      font: helvetica,
      color: gris,
    });

    const tituloCurso = `CURSO DE ${curso.toUpperCase()}`;
    page.drawText(tituloCurso, {
      x: centerX(tituloCurso, helveticaBold, 18),
      y: height - 245,
      size: 18,
      font: helveticaBold,
      color: azul,
    });

    const fechaStr = `Aprobado el ${fecha}`;
    page.drawText(fechaStr, {
      x: centerX(fechaStr, helvetica, 12),
      y: 95,
      size: 12,
      font: helvetica,
      color: gris,
    });

    page.drawText(ciudad, {
      x: centerX(ciudad, helvetica, 12),
      y: 80,
      size: 12,
      font: helvetica,
      color: gris,
    });

    const firmaBoxW = 170;
    const firmaBoxH = 60;
    const firmaY = 150;

    // Firma 1
    const firma1X = 140;
    await drawImageOrPlaceholder({
      bytes: firma1Bytes,
      x: firma1X,
      y: firmaY,
      boxWidth: firmaBoxW,
      boxHeight: firmaBoxH,
      placeholderText: "Imagen firma 1",
    });
    page.drawText("Rey Emmanuel Picazo Perez", {
      x: firma1X + 15,
      y: firmaY - 20,
      size: 10,
      font: helvetica,
      color: gris,
    });
    page.drawText("Fundador y CEO de Certificaciones Pikzy", {
      x: firma1X - 5,
      y: firmaY - 35,
      size: 10,
      font: helvetica,
      color: gris,
    });

    // Firma 2
    const firma2X = width - firmaBoxW - 140;
    await drawImageOrPlaceholder({
      bytes: firma2Bytes,
      x: firma2X,
      y: firmaY,
      boxWidth: firmaBoxW,
      boxHeight: firmaBoxH,
      placeholderText: "Imagen firma 2",
    });
    page.drawText("Maxy Emiliano Velazquez Cuellar", {
      x: firma2X + 10,
      y: firmaY - 20,
      size: 10,
      font: helvetica,
      color: gris,
    });
    page.drawText("Instructor experto en Python", {
      x: firma2X + 20,
      y: firmaY - 35,
      size: 10,
      font: helvetica,
      color: gris,
    });

    const pdfBytes = await pdfDoc.save();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename="certificado_${nombre.replace(/\s+/g, "_")}.pdf"`
    );

    res.send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error("Error generando el PDF:", error);
    res.status(500).json({ error: "Error generando el PDF" });
  }
};

module.exports = { login, logout, generarPdf, getProfile, pagarExamen};