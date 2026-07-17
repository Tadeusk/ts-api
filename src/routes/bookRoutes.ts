import { Router } from 'express';
import { BookController } from '../controllers/bookController.js';

const router = Router();

router.get('/books', BookController.getBooks);
router.post('/books', BookController.createBook);
router.delete('/books/:id', BookController.deleteBook);

export default router;