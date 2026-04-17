const mongoose = require('mongoose');

const MONGO_URI =
'mongodb+srv://viniciusgta26_db_user:gRLk8z1kX2BfNXFh@cluster0.dvumtg1.mongodb.net/Aluno?appName=Cluster0';

async function connectDatabase() {
  await mongoose.connect(MONGO_URI);
  console.log('MongoDB conectado com sucesso.');
}

module.exports = connectDatabase;