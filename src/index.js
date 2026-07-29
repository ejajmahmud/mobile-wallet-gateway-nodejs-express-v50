const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'mobile-wallet-gateway-nodejs-express-v50',
        category: 'Mobile Banking & Wallet Gateway',
        tech: 'JavaScript / Node.js Express API',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[mobile-wallet-gateway-nodejs-express-v50] Express engine listening on port ${PORT}`);
});
