import React, { useState, useEffect } from 'react';
import CalendarComponent from './components/Calendar';
import SidebarComponent from './components/Sidebar';
import { events, tasks, formatCurrentDate } from './utils/dateUtils';

const App = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);
  const [conflictNotification, setConflictNotification] = useState(false);

  // Function to check time conflicts
  const checkTimeConflict = (event1, event2) => {
    const start1 = timeToMinutes(event1.startTime);
    const end1 = timeToMinutes(event1.endTime);
    const start2 = timeToMinutes(event2.startTime);
    const end2 = timeToMinutes(event2.endTime);
    return start1 < end2 && start2 < end1;
  };

  const timeToMinutes = (timeStr) => {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
  };

  // Show notification on component mount
  useEffect(() => {
    const hasConflict = events.some(event => 
      events.some(other => 
        other.id !== event.id && 
        other.date === event.date && 
        checkTimeConflict(event, other)
      )
    );
    
    if (hasConflict) {
      setConflictNotification(true);
      const timer = setTimeout(() => {
        setConflictNotification(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const goToPrevMonth = () => {
    setCurrentDate(prev => {
      const prevMonth = new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
      return prevMonth;
    });
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => {
      const nextMonth = new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
      return nextMonth;
    });
  };

  return (
    <div className={`min-h-screen flex transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
        : 'bg-gradient-to-br from-gray-50 to-gray-100'
    }`}>
      <LeftSidebar darkMode={darkMode} />

      <div className="flex-1 relative">
        {/* Conflict Notification */}
        {conflictNotification && (
          <div className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-50 p-4 rounded-lg shadow-lg ${
            darkMode 
              ? 'bg-red-800 text-red-100 border border-red-700' 
              : 'bg-red-100 text-red-800 border border-red-300'
          }`}>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
              </svg>
              <span>Warning: Time conflicts detected in your schedule!</span>
              <button 
                onClick={() => setConflictNotification(false)}
                className="ml-4 text-red-500 hover:text-red-700"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
            </div>
          </div>
        )}

        <button
          onClick={toggleTheme}
          className={`fixed top-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-200 ${
            darkMode 
              ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600 hover:shadow-xl' 
              : 'bg-white text-gray-600 hover:bg-gray-100 hover:shadow-xl'
          }`}
          title="Toggle Theme"
        >
          {darkMode ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"/>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
            </svg>
          )}
        </button>

        <div className="container mx-auto px-4 py-6 max-w-6xl">
          <header className="mb-8 text-center">
            <div className="flex items-center justify-center">
              <h1 className={`text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                The future belongs to those who plan today
              </h1>
            </div>
            <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {formatCurrentDate()}
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <CalendarComponent 
                events={events} 
                currentDate={currentDate} 
                goToPrevMonth={goToPrevMonth}
                goToNextMonth={goToNextMonth}
                darkMode={darkMode}
              />
            </div>
            
            <div className="lg:col-span-1">
              <SidebarComponent events={events} tasks={tasks} darkMode={darkMode} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LeftSidebar = ({ darkMode }) => {
  return (
    <div className={`w-16 border-r flex flex-col items-center py-6 space-y-6 ${
      darkMode 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-lg">S</span>
      </div>

      <nav className="flex flex-col space-y-4">
        <SidebarIcon icon="home" label="Home" darkMode={darkMode} />
        <SidebarIcon icon="calendar" label="Calendar" darkMode={darkMode} />
        <SidebarIcon icon="user" label="Profile" darkMode={darkMode} />
        <SidebarIcon icon="settings" label="Settings" darkMode={darkMode} />
      </nav>

      <div className="flex-1"></div>

      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
        darkMode ? 'bg-gray-600' : 'bg-gray-300'
      }`}>
        <svg className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
};

const SidebarIcon = ({ icon, label, darkMode }) => {
  const icons = {
    home: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
      </svg>
    ),
    calendar: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
      </svg>
    ),
    user: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
      </svg>
    ),
    settings: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
      </svg>
    )
  };

  return (
    <div 
      className={`p-2 rounded-lg transition-colors duration-200 cursor-pointer ${
        darkMode 
          ? 'text-gray-400 hover:text-blue-400 hover:bg-gray-700' 
          : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
      }`}
      title={label}
    >
      {icons[icon]}
    </div>
  );
};

export default App;