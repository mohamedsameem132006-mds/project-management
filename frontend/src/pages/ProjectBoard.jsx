import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, MoreVertical, Calendar, MessageSquare, Paperclip } from 'lucide-react';
import clsx from 'clsx';

const initialColumns = {
  'To Do': { id: 'To Do', title: 'To Do', taskIds: ['task-1', 'task-2'] },
  'In Progress': { id: 'In Progress', title: 'In Progress', taskIds: ['task-3'] },
  'Review': { id: 'Review', title: 'Review', taskIds: [] },
  'Completed': { id: 'Completed', title: 'Completed', taskIds: ['task-4'] }
};

const initialTasks = {
  'task-1': { id: 'task-1', title: 'Design Landing Page', priority: 'High', comments: 2, attachments: 1, assignee: 'Alex', dueDate: 'Oct 12' },
  'task-2': { id: 'task-2', title: 'Setup Firebase Auth', priority: 'Urgent', comments: 0, attachments: 0, assignee: 'Sam', dueDate: 'Oct 10' },
  'task-3': { id: 'task-3', title: 'Create Dashboard UI', priority: 'Medium', comments: 5, attachments: 2, assignee: 'Jordan', dueDate: 'Oct 15' },
  'task-4': { id: 'task-4', title: 'Initialize Repository', priority: 'Low', comments: 1, attachments: 0, assignee: 'Alex', dueDate: 'Oct 1' }
};

const columnOrder = ['To Do', 'In Progress', 'Review', 'Completed'];

const priorityColors = {
  'Low': 'bg-blue-100 text-blue-800',
  'Medium': 'bg-green-100 text-green-800',
  'High': 'bg-orange-100 text-orange-800',
  'Urgent': 'bg-red-100 text-red-800'
};

const ProjectBoard = () => {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState(initialTasks);
  const [columns, setColumns] = useState(initialColumns);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const startColumn = columns[source.droppableId];
    const finishColumn = columns[destination.droppableId];

    if (startColumn === finishColumn) {
      const newTaskIds = Array.from(startColumn.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...startColumn, taskIds: newTaskIds };
      setColumns({ ...columns, [newColumn.id]: newColumn });
      return;
    }

    // Moving from one list to another
    const startTaskIds = Array.from(startColumn.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = { ...startColumn, taskIds: startTaskIds };

    const finishTaskIds = Array.from(finishColumn.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finishColumn, taskIds: finishTaskIds };

    setColumns({
      ...columns,
      [newStart.id]: newStart,
      [newFinish.id]: newFinish
    });
    
    // Here we would also make an API call to update the task's status in backend/Firestore
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Project Board</h1>
          <p className="text-gray-500 text-sm mt-1">Manage tasks and track progress</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center shadow-sm">
          <Plus size={18} className="mr-2" /> New Task
        </button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex h-full space-x-6 min-w-max pb-4">
            {columnOrder.map((columnId) => {
              const column = columns[columnId];
              const columnTasks = column.taskIds.map(taskId => tasks[taskId]);

              return (
                <div key={column.id} className="w-80 flex flex-col bg-gray-50 rounded-xl h-full border border-gray-200">
                  <div className="p-4 flex justify-between items-center border-b border-gray-200">
                    <h3 className="font-semibold text-gray-700 flex items-center">
                      {column.title}
                      <span className="ml-2 bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs font-bold">
                        {columnTasks.length}
                      </span>
                    </h3>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical size={16} />
                    </button>
                  </div>

                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={clsx(
                          "flex-1 p-4 overflow-y-auto kanban-column",
                          snapshot.isDraggingOver ? "bg-gray-100" : ""
                        )}
                      >
                        {columnTasks.map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={clsx(
                                  "bg-white p-4 rounded-lg shadow-sm mb-3 border border-gray-100 group",
                                  snapshot.isDragging ? "shadow-lg ring-2 ring-blue-400 opacity-90" : "hover:shadow-md hover:border-gray-300"
                                )}
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <span className={clsx("text-xs font-medium px-2 py-1 rounded-md", priorityColors[task.priority])}>
                                    {task.priority}
                                  </span>
                                </div>
                                <h4 className="font-medium text-gray-800 mb-2 leading-tight">{task.title}</h4>
                                <div className="flex justify-between items-center text-gray-500 text-sm mt-4">
                                  <div className="flex space-x-3">
                                    {task.comments > 0 && (
                                      <div className="flex items-center">
                                        <MessageSquare size={14} className="mr-1" />
                                        <span>{task.comments}</span>
                                      </div>
                                    )}
                                    {task.attachments > 0 && (
                                      <div className="flex items-center">
                                        <Paperclip size={14} className="mr-1" />
                                        <span>{task.attachments}</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                                      {task.assignee.charAt(0)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      </div>
    </div>
  );
};

export default ProjectBoard;
