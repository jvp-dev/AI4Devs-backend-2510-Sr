import { Router } from 'express';
import { getCandidatesForPosition } from '../presentation/controllers/positionController';

const router = Router();

// GET /positions/:id/candidates - Obtener candidatos de una posición para Kanban
router.get('/:id/candidates', getCandidatesForPosition);

export default router;
