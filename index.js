import express from 'express';
import path from 'path'
import { fileURLToPath } from 'url';
import userRoute from './routes/userRoute.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()
const porta = 9002

app.use(express.json())

app.use('/user', userRoute)

app.get('/' , (req, res) =>{
  res.sendFile(path.join(__dirname, "form.html"))
})

app.get('/imagem' ,(req, res) =>{
  res.send("Imagem")
})

app.post('/imagem/upload', (req,res) =>{
  res.send("Upload")
})



app.listen(porta, () => {
  console.log("Servidor rodando")
  
})