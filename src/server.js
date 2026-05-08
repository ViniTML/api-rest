const express = require('express');

const connectDatabase = require('./config/database.js');
const limiter = require('./config/rate-limit.js');
const Aluno = require('./models/Aluno');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(limiter);

app.get('/', (req, res) => {
  res.json({ mensagem: 'API REST em Node.js com Express.' });
});

app.get('/alunos', async (req, res) => {
  try {
    const alunos = await Aluno.find();
    res.status(200).json(alunos);
  } catch (error) {
    res.status(500).json({
      mensagem: 'Erro ao buscar alunos.',
      erro: error.message,
    });
  }
});

async function startServer() {
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}` );
    });
  
    try {
      await connectDatabase();
    } catch (error) {
      console.error('Erro ao conectar no MongoDB:', error.message);
    }
  }
  

startServer();