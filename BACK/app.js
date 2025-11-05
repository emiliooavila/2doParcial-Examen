const express=require("express");
const cors=require("cors");
const app=express();

app.use(express.json());

const ALLOWED_ORIGINS=[
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    'http://10.69.225.81:5500',
    'http://10.69225.156:5500',
    
]


app.use(cors({ 
  origin: function (origin, callback) {
    
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      return callback(null, true); 
    }
    
    return callback(new Error('Not allowed by CORS: ' + origin));
  },

  methods: ['GET', 'POST', 'PUT', 'DELETE'],

  optionsSuccessStatus: 200
}));

//Conectar con las rutas
const authRoutes=require("./routes/auth.routes");
app.use("/api/auth", authRoutes);


const PORT=process.env.PORT || 3000;
app.listen(PORT);