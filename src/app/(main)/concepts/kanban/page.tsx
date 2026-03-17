'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Avatar, Input, Button, Badge, Dialog, FormItem } from '@rider-ui/rider-ui';
import { motion, AnimatePresence } from 'framer-motion';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  assignee?: { name: string; avatar: string };
  tags: string[];
  dueDate?: string;
}

interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

const initialColumns: Column[] = [
  {
    id: 'backlog',
    title: 'Backlog',
    color: 'bg-gray-500',
    tasks: [
      { id: '1', title: 'Research competitor features', priority: 'low', tags: ['research'], assignee: { name: 'Alice', avatar: 'AJ' } },
      { id: '2', title: 'Update documentation', priority: 'medium', tags: ['docs'], dueDate: 'Mar 25' },
    ],
  },
  {
    id: 'todo',
    title: 'To Do',
    color: 'bg-blue-500',
    tasks: [
      { id: '3', title: 'Design new dashboard layout', priority: 'high', tags: ['design', 'ui'], assignee: { name: 'Bob', avatar: 'BS' }, dueDate: 'Mar 20' },
      { id: '4', title: 'Implement user authentication', priority: 'high', tags: ['backend', 'security'], assignee: { name: 'Carol', avatar: 'CW' } },
      { id: '5', title: 'Write unit tests for API', priority: 'medium', tags: ['testing'] },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    color: 'bg-yellow-500',
    tasks: [
      { id: '6', title: 'Build notification system', priority: 'high', tags: ['feature'], assignee: { name: 'David', avatar: 'DB' }, dueDate: 'Mar 18' },
      { id: '7', title: 'Fix responsive issues on mobile', priority: 'medium', tags: ['bug', 'mobile'], assignee: { name: 'Eva', avatar: 'EM' } },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    color: 'bg-purple-500',
    tasks: [
      { id: '8', title: 'Add dark mode support', priority: 'medium', tags: ['feature', 'ui'], assignee: { name: 'Alice', avatar: 'AJ' } },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    color: 'bg-green-500',
    tasks: [
      { id: '9', title: 'Setup CI/CD pipeline', priority: 'high', tags: ['devops'], assignee: { name: 'Bob', avatar: 'BS' } },
      { id: '10', title: 'Create landing page', priority: 'medium', tags: ['design'], assignee: { name: 'Carol', avatar: 'CW' } },
    ],
  },
];

const priorityColors = {
  low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function KanbanPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [draggedTask, setDraggedTask] = useState<{ task: Task; fromColumnId: string } | null>(null);

  const handleDragStart = (task: Task, columnId: string) => {
    setDraggedTask({ task, fromColumnId: columnId });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (toColumnId: string) => {
    if (!draggedTask) return;

    const { task, fromColumnId } = draggedTask;
    if (fromColumnId === toColumnId) {
      setDraggedTask(null);
      return;
    }

    setColumns((prev) =>
      prev.map((col) => {
        if (col.id === fromColumnId) {
          return { ...col, tasks: col.tasks.filter((t) => t.id !== task.id) };
        }
        if (col.id === toColumnId) {
          return { ...col, tasks: [...col.tasks, task] };
        }
        return col;
      })
    );
    setDraggedTask(null);
  };

  const totalTasks = columns.reduce((acc, col) => acc + col.tasks.length, 0);
  const completedTasks = columns.find((c) => c.id === 'done')?.tasks.length || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kanban Board</h1>
          <p className="text-muted-foreground">Manage your tasks with drag and drop</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{completedTasks}</span> of{' '}
            <span className="font-medium text-foreground">{totalTasks}</span> tasks completed
          </div>
          <Button onClick={() => setIsCreateOpen(true)}>
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <motion.div
            key={column.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-shrink-0 w-72"
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(column.id)}
          >
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center gap-3 pb-3">
                <div className={`w-3 h-3 rounded-full ${column.color}`} />
                <h3 className="font-semibold flex-1">{column.title}</h3>
                <Badge variant="secondary">{column.tasks.length}</Badge>
              </CardHeader>
              <CardContent className="space-y-3 min-h-[400px]">
                <AnimatePresence>
                  {column.tasks.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      draggable
                      onDragStart={() => handleDragStart(task, column.id)}
                      onClick={() => setSelectedTask(task)}
                      className={`
                        p-3 rounded-lg border border-border bg-card cursor-grab active:cursor-grabbing
                        hover:border-primary/50 hover:shadow-sm transition-all
                        ${draggedTask?.task.id === task.id ? 'opacity-50' : ''}
                      `}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm">{task.title}</h4>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${priorityColors[task.priority]}`}>
                          {task.priority}
                        </span>
                      </div>

                      {task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {task.tags.map((tag) => (
                            <span key={tag} className="px-2 py-0.5 bg-muted rounded text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        {task.assignee ? (
                          <Avatar fallback={task.assignee.avatar} className="w-6 h-6" />
                        ) : (
                          <div />
                        )}
                        {task.dueDate && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {task.dueDate}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {column.tasks.length === 0 && (
                  <div className="h-24 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                    Drop tasks here
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Task Detail Dialog */}
      <Dialog
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        title={selectedTask?.title || 'Task Details'}
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedTask(null)}>Close</Button>
            <Button>Edit Task</Button>
          </>
        }
      >
        {selectedTask && (
          <div className="py-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${priorityColors[selectedTask.priority]}`}>
                {selectedTask.priority} priority
              </span>
              {selectedTask.dueDate && (
                <Badge variant="outline">Due: {selectedTask.dueDate}</Badge>
              )}
            </div>

            {selectedTask.description && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p className="text-sm">{selectedTask.description}</p>
              </div>
            )}

            {selectedTask.tags.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {selectedTask.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </div>
            )}

            {selectedTask.assignee && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Assignee</p>
                <div className="flex items-center gap-2">
                  <Avatar fallback={selectedTask.assignee.avatar} className="w-8 h-8" />
                  <span className="font-medium">{selectedTask.assignee.name}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </Dialog>

      {/* Create Task Dialog */}
      <Dialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Task"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsCreateOpen(false)}>Create Task</Button>
          </>
        }
      >
        <div className="py-4 space-y-4">
          <FormItem label="Task Title">
            <Input placeholder="Enter task title" />
          </FormItem>
          <FormItem label="Description">
            <textarea
              className="w-full h-24 px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Describe the task..."
            />
          </FormItem>
          <div className="grid grid-cols-2 gap-4">
            <FormItem label="Priority">
              <select className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </FormItem>
            <FormItem label="Due Date">
              <Input type="date" />
            </FormItem>
          </div>
          <FormItem label="Tags (comma separated)">
            <Input placeholder="design, frontend, bug" />
          </FormItem>
        </div>
      </Dialog>
    </div>
  );
}
