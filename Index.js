const express = require('express');
const crypto = require('crypto');
const app = express();
app.use(express.json());

const TOKEN = 'Shahzadmart2026ebaystoreverification';

app.get('/deletion', (req, res) => {
  const challenge = req.query.challenge_code;
  if (challenge) {
    const endpoint = 'https://' + req.headers.host + '/deletion';
    const hash = crypto.createHash('sha256');
    hash.update(challenge);
    hash.update(TOKEN);
    hash.update(endpoint);
    return res.json({ challengeResponse: hash.digest('hex') });
  }
  res.send('Webhook Active');
});

app.post('/deletion', (req, res) => res.sendStatus(200));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on port ' + PORT));
