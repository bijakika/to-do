import React from 'react';
import { Edit2, Trash2, Clock, CheckCircle } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  created_at: string;
  updated_at: string;
}

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleStatus: (taskId: string, currentStatus: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border-l-4 p-6 hover:shadow-md transition-shadow duration-200 ${
      task.status === 'completed' ? 'border-l-green-400 bg-green-50' : 'border-l-blue-400'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className={`text-lg font-semibold ${
            task.status === 'completed' ? 'text-gray-600 line-through' : 'text-gray-900'
          }`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`mt-2 text-sm ${
              task.status === 'completed' ? 'text-gray-500' : 'text-gray-600'
            }`}>
              {task.description}
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2 ml-4">
          <button
            onClick={() => onToggleStatus(task.id, task.status)}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              task.status === 'completed'
                ? 'text-green-600 hover:bg-green-100'
                : 'text-gray-400 hover:bg-gray-100 hover:text-green-600'
            }`}
            title={task.status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
          >
            <CheckCircle className="h-5 w-5" />
          </button>
          
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors duration-200"
            title="Edit task"
          >
            <Edit2 className="h-5 w-5" />
          </button>
          
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
            title="Delete task"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>Created: {formatDate(task.created_at)}</span>
          </div>
          {task.updated_at !== task.created_at && (
            <span>Updated: {formatDate(task.updated_at)}</span>
          )}
        </div>
        
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          task.status === 'completed'
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          {task.status === 'completed' ? 'Completed' : 'Pending'}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;