import React, { useState } from 'react';
import { getUpcomingEvents } from '../utils/dateUtils';

const SidebarComponent = ({ events, tasks: initialTasks, darkMode }) => {
  const [tasks, setTasks] = useState(initialTasks);
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const upcomingEvents = getUpcomingEvents();

  const toggleTask = (taskId) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId 
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      const newTask = {
        id: Date.now(),
        title: newTaskTitle.trim(),
        completed: false,
        priority: "medium"
      };
      setTasks(prevTasks => [...prevTasks, newTask]);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="space-y-6">
      {showAddTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 w-96 shadow-xl rounded-lg ${
            darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Add New Task
            </h3>
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyDown} // ADD ENTER KEY SUPPORT
              placeholder="Enter task description..."
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
              autoFocus
            />
            <div className="flex justify-end space-x-3 mt-4">
              <button
                onClick={() => setShowAddTask(false)}
                className={`px-4 py-2 transition-colors rounded ${
                  darkMode 
                    ? 'text-gray-300 hover:text-white bg-gray-700 hover:bg-gray-600' 
                    : 'text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Events Card */}
      <div className={`rounded-xl shadow-sm border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`text-lg font-semibold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>Upcoming Events</h3>
        </div>
        <div className="p-4 space-y-3">
          {upcomingEvents.slice(0, 3).map(event => (
            <EventItem key={event.id} event={event} darkMode={darkMode} />
          ))}
        </div>
      </div>

      {/* My Tasks Card */}
      <div className={`rounded-xl shadow-sm border ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`text-lg font-semibold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>My Tasks</h3>
        </div>
        <div className="p-4">
          <div className="space-y-3 mb-6">
            {activeTasks.map(task => (
              <div key={task.id} className="flex items-center space-x-3">
                <input 
                  type="checkbox" 
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                />
                <span className={`text-sm ${
                  darkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>{task.title}</span>
              </div>
            ))}
          </div>

          {completedTasks.length > 0 && (
            <div className={`border-t pt-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <h4 className={`text-sm font-medium mb-3 ${
                darkMode ? 'text-gray-300' : 'text-gray-900'
              }`}>
                Completed ({completedTasks.length})
              </h4>
              <div className="space-y-3">
                {completedTasks.map(task => (
                  <div key={task.id} className="flex items-center space-x-3">
                    <input 
                      type="checkbox" 
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                    />
                    <span className={`text-sm line-through ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>{task.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add New Button */}
      <button 
        onClick={() => setShowAddTask(true)}
        className={`w-full flex items-center justify-center space-x-2 p-3 border-2 border-dashed rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer ${
          darkMode 
            ? 'bg-gray-800 border-gray-600 text-gray-300 hover:border-gray-500 hover:bg-gray-700'
            : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50'
        }`}
      >
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
        </svg>
        <span className="text-sm font-medium">Add New</span>
      </button>
    </div>
  );
};

// Event Item with Better Readable Hover
const EventItem = ({ event, darkMode }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div 
      className="relative flex items-start space-x-3"
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
    >
      <div className="flex-shrink-0">
        <div className={`text-sm font-medium ${
          darkMode ? 'text-gray-200' : 'text-gray-900'
        }`}>
          Aug {event.date.split('-')[2]}
        </div>
        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {event.startTime}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div 
          className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium text-white cursor-pointer"
          style={{ backgroundColor: event.color }}
        >
          {event.title}
        </div>
      </div>

      {/* Better Readable Hover Tooltip */}
      {showDetails && (
        <div className={`
          absolute left-full ml-2 top-0 p-3 rounded-lg shadow-xl z-10 w-64 border
          ${darkMode 
            ? 'bg-gray-900 text-gray-100 border-gray-600' 
            : 'bg-gray-800 text-white border-gray-300'
          }
        `}>
          <h4 className="font-semibold text-white">{event.title}</h4>
          <p className="text-sm mt-1 text-gray-300">{event.description}</p>
          <p className="text-xs mt-2 text-gray-400">{event.startTime} - {event.endTime}</p>
        </div>
      )}
    </div>
  );
};

export default SidebarComponent;
