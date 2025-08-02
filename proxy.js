import express from 'express';
import cors from 'cors';
import axios from 'axios';
import https from 'https';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());


const axiosInstance = axios.create({
  httpsAgent: new https.Agent({
    rejectUnauthorized: false
  })
});


app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Proxy server is running' });
});


app.use('/api/*', async (req, res) => {
  try {
    const apiPath = req.params[0];
    const swApiUrl = `https://swapi.dev/api/${apiPath}`;
    

    
    const response = await axiosInstance({
      method: req.method,
      url: swApiUrl,
      params: req.query,
      data: req.body,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SWAPI Proxy)',
        'Accept': 'application/json'
      }
    });
    
    res.status(response.status).json(response.data);
  } catch (error) {
    console.error('Proxy error:', error.message);
    if (error.response) {
      res.status(error.response.status).json({
        error: error.response.data || 'API Error'
      });
    } else {
      res.status(500).json({
        error: 'Proxy server error',
        message: error.message
      });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});