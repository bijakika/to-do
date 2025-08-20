import express from 'express';
import { supabase } from '../config/database.js';
import { validateTask } from '../middleware/validation.js';
import { authenticateToken } from '../middleware/auth.js';
import logger from '../config/logger.js';

const router = express.Router();

// Get user's tasks
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('id, title, description, status, created_at, updated_at')
      .eq('user_id', req.user.userId)
      .order('created_at', { ascending: false });

    if (error) {
      logger.error('Failed to fetch tasks', { error: error.message, userId: req.user.userId });
      return res.status(500).json({ error: 'Failed to fetch tasks' });
    }

    res.json(tasks);
  } catch (error) {
    logger.error('Get tasks error', { error: error.message });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new task
router.post('/', authenticateToken, validateTask, async (req, res) => {
  try {
    const { title, description } = req.body;

    const { data: newTask, error } = await supabase
      .from('tasks')
      .insert([{
        user_id: req.user.userId,
        title,
        description: description || '',
        status: 'pending'
      }])
      .select('id, title, description, status, created_at, updated_at')
      .single();

    if (error) {
      logger.error('Failed to create task', { error: error.message, userId: req.user.userId });
      return res.status(500).json({ error: 'Failed to create task' });
    }

    logger.info('Task created', { taskId: newTask.id, userId: req.user.userId });
    res.status(201).json(newTask);
  } catch (error) {
    logger.error('Create task error', { error: error.message });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update task
router.put('/:id', authenticateToken, validateTask, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Check if task belongs to user
    const { data: existingTask } = await supabase
      .from('tasks')
      .select('id')
      .eq('id', id)
      .eq('user_id', req.user.userId)
      .single();

    if (!existingTask) {
      logger.warn('Unauthorized task update attempt', { taskId: id, userId: req.user.userId });
      return res.status(404).json({ error: 'Task not found' });
    }

    const { data: updatedTask, error } = await supabase
      .from('tasks')
      .update({
        title,
        description: description || '',
        status: status || 'pending',
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .eq('user_id', req.user.userId)
      .select('id, title, description, status, created_at, updated_at')
      .single();

    if (error) {
      logger.error('Failed to update task', { error: error.message, taskId: id });
      return res.status(500).json({ error: 'Failed to update task' });
    }

    logger.info('Task updated', { taskId: id, userId: req.user.userId });
    res.json(updatedTask);
  } catch (error) {
    logger.error('Update task error', { error: error.message });
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete task
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.userId);

    if (error) {
      logger.error('Failed to delete task', { error: error.message, taskId: id });
      return res.status(500).json({ error: 'Failed to delete task' });
    }

    logger.info('Task deleted', { taskId: id, userId: req.user.userId });
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    logger.error('Delete task error', { error: error.message });
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;