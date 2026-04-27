import express from 'express';
import * as controller from '../controllers/product.controller.js';

const router = express.Router();

router.get('/products', controller.getAll);
router.get('/products/:id', controller.getOne);
router.post('/products', controller.create);
router.put('/products/:id', controller.update);
router.delete('/products/:id', controller.remove);
router.post('/products/:id/buy', controller.buy);

export default router;
