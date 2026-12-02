import { Router } from 'express';
import * as tarefaController from '../controllers/tarefaController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', tarefaController.listar);
router.get('/:id', tarefaController.detalhar);
router.post('/', tarefaController.cadastrar);
router.put('/:id', tarefaController.editar);
router.delete('/:id', tarefaController.remover);

export default router;
