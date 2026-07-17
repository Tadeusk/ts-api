import express from 'express';
import bookRoutes from './src/routes/bookRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Mount all book routes under the global "/api" prefix
app.use('/api', bookRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Clean Architecture API listening at http://localhost:${PORT}`);
});