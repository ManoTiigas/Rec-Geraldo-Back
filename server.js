const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());

app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'checkins.json');

function initDatabase() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      console.log('Diretório de dados criado com sucesso.');
    }
    
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf8');
      console.log('Arquivo de banco de dados checkins.json inicializado com sucesso.');
    }
  } catch (error) {
    console.error('Erro ao inicializar o banco de dados:', error.message);
  }
}

initDatabase();

function readCheckins() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Erro ao ler dados de check-in:', error.message);
    return [];
  }
}

function writeCheckins(checkins) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(checkins, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Erro ao salvar dados de check-in:', error.message);
    return false;
  }
}

app.get('/api/checkins', (req, res) => {
  console.log('[GET] Recebendo requisição de listagem de check-ins...');
  const checkins = readCheckins();
  
  const sortedCheckins = checkins.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  res.json({
    success: true,
    count: sortedCheckins.length,
    data: sortedCheckins
  });
});

app.post('/api/checkins', (req, res) => {
  console.log('[POST] Recebendo requisição de novo check-in...');
  const {
    userLatitude,
    userLongitude,
    spotId,
    spotName,
    spotBairro,
    spotAddress,
    distance
  } = req.body;

  if (!userLatitude || !userLongitude || !spotId || !spotName) {
    return res.status(400).json({
      success: false,
      error: 'Dados obrigatórios ausentes: userLatitude, userLongitude, spotId e spotName são necessários.'
    });
  }

  const checkins = readCheckins();

  const newCheckin = {
    id: 'ch_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 7),
    timestamp: new Date().toISOString(),
    userLatitude: parseFloat(userLatitude),
    userLongitude: parseFloat(userLongitude),
    spotId: spotId,
    spotName: spotName,
    spotBairro: spotBairro || 'Não Informado',
    spotAddress: spotAddress || 'Não Informado',
    distance: distance ? parseFloat(distance) : null
  };

  checkins.push(newCheckin);
  
  const saved = writeCheckins(checkins);

  if (saved) {
    console.log(`[POST] Check-in realizado com sucesso para o ponto: ${spotName}`);
    res.status(211).json({
      success: true,
      message: 'Check-in registrado com sucesso!',
      data: newCheckin
    });
  } else {
    res.status(500).json({
      success: false,
      error: 'Erro interno ao tentar salvar o check-in.'
    });
  }
});


app.listen(PORT, '0.0.0.0', () => {
  console.log('====================================================');
  console.log(`Servidor Backend rodando em http://localhost:${PORT}`);
  console.log(`Acessível na rede local através do IP da sua máquina`);
  console.log('====================================================');
});
