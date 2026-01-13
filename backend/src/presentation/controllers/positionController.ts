import { Request, Response } from 'express';
import { getCandidatesByPositionId } from '../../application/services/positionService';

export const getCandidatesForPosition = async (req: Request, res: Response) => {
    try {
        const positionId = parseInt(req.params.id);

        if (isNaN(positionId)) {
            return res.status(400).json({ error: 'Invalid position ID format' });
        }

        const candidates = await getCandidatesByPositionId(positionId);
        res.json(candidates);
    } catch (error) {
        if (error instanceof Error && error.message === 'Position not found') {
            return res.status(404).json({ error: 'Position not found' });
        }
        console.error('Error fetching candidates for position:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
