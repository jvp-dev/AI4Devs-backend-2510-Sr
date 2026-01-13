import { Request, Response } from 'express';
import { addCandidate, findCandidateById, updateCandidateStage } from '../../application/services/candidateService';

export const addCandidateController = async (req: Request, res: Response) => {
    try {
        const candidateData = req.body;
        const candidate = await addCandidate(candidateData);
        res.status(201).json({ message: 'Candidate added successfully', data: candidate });
    } catch (error: unknown) {
        if (error instanceof Error) {
            res.status(400).json({ message: 'Error adding candidate', error: error.message });
        } else {
            res.status(400).json({ message: 'Error adding candidate', error: 'Unknown error' });
        }
    }
};

export const getCandidateById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }
        const candidate = await findCandidateById(id);
        if (!candidate) {
            return res.status(404).json({ error: 'Candidate not found' });
        }
        res.json(candidate);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const updateCandidateStageController = async (req: Request, res: Response) => {
    try {
        const candidateId = parseInt(req.params.id);

        if (isNaN(candidateId)) {
            return res.status(400).json({ error: 'Invalid candidate ID format' });
        }

        const { stage } = req.body;

        if (stage === undefined || stage === null) {
            return res.status(400).json({ error: 'Stage is required in request body' });
        }

        const newStage = parseInt(stage);
        if (isNaN(newStage)) {
            return res.status(400).json({ error: 'Invalid stage format' });
        }

        const result = await updateCandidateStage(candidateId, newStage);
        res.json({
            message: 'Candidate stage updated successfully',
            data: result
        });
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'Candidate not found') {
                return res.status(404).json({ error: 'Candidate not found' });
            }
            if (error.message === 'Interview step not found') {
                return res.status(400).json({ error: 'Invalid interview step' });
            }
            if (error.message === 'No application found for this candidate') {
                return res.status(404).json({ error: 'No application found for this candidate' });
            }
        }
        console.error('Error updating candidate stage:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export { addCandidate };