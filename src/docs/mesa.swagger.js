/**
 * @swagger
 * tags:
 *   name: Mesas
 *   description: Gestión del catálogo de mesas
 */

/**
 * @swagger
 * /api/mesas:
 *   get:
 *     summary: Listar mesas
 *     tags: [Mesas]
 *     responses:
 *       200:
 *         description: Lista de mesas
 */

/**
 * @swagger
 * /api/mesas/{id}:
 *   get:
 *     summary: Obtener una mesa por ID
 *     tags: [Mesas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mesa encontrada
 */

/**
 * @swagger
 * /api/mesas:
 *   post:
 *     summary: Crear una mesa
 *     tags: [Mesas]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               numero:
 *                 type: integer
 *                 example: 1
 *               capacidad:
 *                 type: integer
 *                 example: 4
 *               disponible:
 *                 type: boolean
 *                 example: true
 *               activa:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Mesa creada correctamente
 */

/**
 * @swagger
 * /api/mesas/{id}:
 *   put:
 *     summary: Actualizar una mesa
 *     tags: [Mesas]
 *     security:
 *       - ApiKeyAuth: []
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *     responses:
 *       200:
 *         description: Mesa actualizada correctamente
 */

/**
 * @swagger
 * /api/mesas/{id}:
 *   delete:
 *     summary: Desactivar una mesa
 *     tags: [Mesas]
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
 *         description: Mesa desactivada correctamente
 */