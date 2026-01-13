import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface CandidateForKanban {
    candidateId: number;
    fullName: string;
    currentInterviewStep: number;
    averageScore: number | null;
}

export const getCandidatesByPositionId = async (positionId: number): Promise<CandidateForKanban[]> => {
    // Verificar que la posición existe
    const position = await prisma.position.findUnique({
        where: { id: positionId }
    });

    if (!position) {
        throw new Error('Position not found');
    }

    // Obtener todas las aplicaciones para esta posición con sus candidatos y entrevistas
    const applications = await prisma.application.findMany({
        where: { positionId },
        include: {
            candidate: {
                select: {
                    id: true,
                    firstName: true,
                    lastName: true
                }
            },
            interviews: {
                select: {
                    score: true
                }
            }
        }
    });

    // Transformar los datos al formato requerido
    const candidates: CandidateForKanban[] = applications.map(app => {
        // Calcular la puntuación media de las entrevistas con score no nulo
        const scoresWithValue = app.interviews
            .filter(interview => interview.score !== null)
            .map(interview => interview.score as number);

        const averageScore = scoresWithValue.length > 0
            ? scoresWithValue.reduce((sum, score) => sum + score, 0) / scoresWithValue.length
            : null;

        return {
            candidateId: app.candidate.id,
            fullName: `${app.candidate.firstName} ${app.candidate.lastName}`,
            currentInterviewStep: app.currentInterviewStep,
            averageScore: averageScore !== null ? Math.round(averageScore * 100) / 100 : null
        };
    });

    return candidates;
};
