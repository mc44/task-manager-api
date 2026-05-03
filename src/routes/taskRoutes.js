const express = require('express');
const { body, param, validationResult } = require('express-validator');
const { asyncHandler } = require('../middleware/asyncHandler');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

function validationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  next();
}

const mongoIdParam = param('id').isMongoId().withMessage('Invalid task id');

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: List all tasks
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Array of tasks
 */
router.get('/', asyncHandler(getTasks));

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Create a task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *                 maxLength: 200
 *               description:
 *                 type: string
 *               completed:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Created task
 */
router.post(
  '/',
  [
    body('title')
      .trim()
      .notEmpty()
      .withMessage('Title is required')
      .isLength({ max: 200 })
      .withMessage('Title cannot exceed 200 characters'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 2000 })
      .withMessage('Description cannot exceed 2000 characters'),
    body('completed').optional().isBoolean(),
  ],
  validationErrors,
  asyncHandler(createTask)
);

/**
 * @openapi
 * /tasks/{id}:
 *   get:
 *     summary: Get a task by id
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 */
router.get('/:id', [mongoIdParam], validationErrors, asyncHandler(getTaskById));

/**
 * @openapi
 * /tasks/{id}:
 *   patch:
 *     summary: Update a task (partial)
 *     tags: [Tasks]
 */
router.patch(
  '/:id',
  [
    mongoIdParam,
    body('title')
      .optional()
      .trim()
      .notEmpty()
      .withMessage('Title cannot be empty')
      .isLength({ max: 200 }),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 2000 })
      .withMessage('Description cannot exceed 2000 characters'),
    body('completed').optional().isBoolean(),
  ],
  validationErrors,
  asyncHandler(updateTask)
);

/**
 * @openapi
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 */
router.delete('/:id', [mongoIdParam], validationErrors, asyncHandler(deleteTask));

module.exports = router;
