Necesito que implementes dos nuevos endpoints para una funcionalidad de Kanban en el sistema de seguimiento de candidatos (ATS).

CONTEXTO:
- El proyecto es un backend en Node.js + Express + TypeScript con Prisma ORM y PostgreSQL
- Sigue una arquitectura de capas: routes -> controllers -> services
- Los archivos existentes están en:
  - Rutas: src/routes/
  - Controladores: src/presentation/controllers/
  - Servicios: src/application/services/
  - Modelos Prisma: prisma/schema.prisma

ENDPOINTS A IMPLEMENTAR:

1. GET /positions/:id/candidates
   - Propósito: Obtener todos los candidatos en proceso para una posición específica (para mostrar en un Kanban)
   - Debe devolver para cada candidato:
     * Nombre completo (firstName + lastName de la tabla Candidate)
     * currentInterviewStep: fase actual del proceso (de la tabla Application)
     * Puntuación media: promedio de los scores de todas las entrevistas (Interview) del candidato
   - Validaciones:
     * Verificar que el ID de posición sea válido
     * Retornar 404 si la posición no existe
     * Retornar 400 si el ID tiene formato inválido

2. PUT /candidates/:id/stage
   - Propósito: Actualizar la etapa/fase de un candidato cuando se mueve en el Kanban
   - Body esperado: { "stage": <interviewStepId> }
   - Debe:
     * Actualizar el campo currentInterviewStep en la tabla Application
     * Si el candidato tiene múltiples aplicaciones, actualizar la más reciente
   - Validaciones:
     * Verificar que el candidato existe (404 si no)
     * Verificar que el interviewStep existe (400 si no)
     * Verificar que el candidato tiene al menos una aplicación (404 si no)
   - Respuesta: Confirmar la actualización con los IDs afectados

ESTRUCTURA DE ARCHIVOS A CREAR/MODIFICAR:

Nuevos archivos:
- src/routes/positionRoutes.ts
- src/presentation/controllers/positionController.ts
- src/application/services/positionService.ts

Archivos a modificar:
- src/index.ts (registrar las nuevas rutas de positions)
- src/routes/candidateRoutes.ts (agregar ruta PUT /:id/stage)
- src/presentation/controllers/candidateController.ts (agregar controlador updateStage)
- src/application/services/candidateService.ts (agregar servicio updateCandidateStage)

RELACIONES DE BASE DE DATOS RELEVANTES:
- Position -> Application (1:N via positionId)
- Application -> Candidate (N:1 via candidateId)
- Application -> Interview (1:N via applicationId)
- Application.currentInterviewStep -> InterviewStep.id
- Interview.score: Int? (puede ser null)

Sigue los patrones de código existentes en el proyecto para mantener consistencia.
