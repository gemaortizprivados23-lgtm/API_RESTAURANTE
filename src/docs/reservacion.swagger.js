/**
 * @swagger
 * tags:
 *   name: Reservaciones
 *   description: Gestión de reservaciones del restaurante
 */

/**
 * @swagger
 * /api/reservaciones:
 *   post:
 *     summary: Crear una reservación
 *     tags: [Reservaciones]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Reservación creada correctamente
 */

/**
 * @swagger
 * /api/reservaciones/mis:
 *   get:
 *     summary: Obtener mis reservaciones
 *     tags: [Reservaciones]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservaciones del usuario autenticado
 */

/**
 * @swagger
 * /api/reservaciones:
 *   get:
 *     summary: Listar todas las reservaciones
 *     tags: [Reservaciones]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservaciones
 */

/**
 * @swagger
 * /api/reservaciones/{id}/estado:
 *   put:
 *     summary: Cambiar estado de una reservación
 *     tags: [Reservaciones]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Estado actualizado correctamente
 */

/**
 * @swagger
 * /api/reservaciones/{id}:
 *   delete:
 *     summary: Cancelar una reservación
 *     tags: [Reservaciones]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reservación cancelada correctamente
 */