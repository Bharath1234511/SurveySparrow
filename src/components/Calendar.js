import React, { useState, useEffect } from 'react';
import {
  getCalendarDays,
  getMonthYearString,
  isToday,
  isCurrentMonth,
  getEventsForDate
} from '../utils/dateUtils';

const checkTimeConflicts = (events) => {
  if (events.length < 2) return false;

  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      if (eventsOverlap(events[i], events[j])) {
        return true;
      }
    }
  }
  return false;
};

const checkEventConflict = (event, allEvents) => {
  return allEvents.some(other =>
    other.id !== event.id && eventsOverlap(event, other)
  );
};

const eventsOverlap = (event1, event2) => {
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

const CalendarComponent = ({ events, currentDate, goToPrevMonth, goToNextMonth, darkMode }) => {
  const monthYear = getMonthYearString(currentDate);
  const calendarDays = getCalendarDays(currentDate);
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={`rounded-xl shadow-sm border ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className={`flex items-center justify-between p-6 border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <button 
          onClick={goToPrevMonth}
          className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <h2 className={`text-xl font-semibold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>{monthYear}</h2>
        
        <button 
          onClick={goToNextMonth}
          className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className={`grid grid-cols-7 border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        {weekdays.map(day => (
          <div key={day} className="p-3 text-center">
            <span className={`text-sm font-medium ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>{day}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => {
          const dateString = day.format('YYYY-MM-DD');
          const dayEvents = getEventsForDate(dateString);
          const todayFlag = isToday(day);
          const currentMonthFlag = isCurrentMonth(day, currentDate);
          
          return (
            <CalendarDay 
              key={index}
              day={day.toDate()}
              events={dayEvents}
              isCurrentMonth={currentMonthFlag}
              isToday={todayFlag}
              darkMode={darkMode}
            />
          );
        })}
      </div>
    </div>
  );
};

const CalendarDay = ({ day, events, isCurrentMonth, isToday, darkMode }) => {
  const [isDancing, setIsDancing] = useState(false);

  useEffect(() => {
    if (isToday) {
      setIsDancing(true);
      const loadTimer = setTimeout(() => setIsDancing(false), 100000);

      const intervalTimer = setInterval(() => {
        setIsDancing(true);
        setTimeout(() => setIsDancing(false), 150000);
      }, 300000);

      return () => {
        clearTimeout(loadTimer);
        clearInterval(intervalTimer);
      };
    }
  }, [isToday]);

  const handleTodayHover = () => {
    if (isToday) {
      setIsDancing(true);
      setTimeout(() => setIsDancing(false), 10000);
    }
  };

  return (
    <div className={`
      min-h-[120px] p-2 border-r border-b relative transition-all duration-300
      ${darkMode ? 'border-gray-700' : 'border-gray-200'}
      ${!isCurrentMonth ? (darkMode ? 'bg-gray-900' : 'bg-gray-50') : (darkMode ? 'bg-gray-800' : 'bg-white')}
      ${isToday ? (darkMode 
          ? 'bg-gradient-to-br from-blue-800 to-blue-900 shadow-2xl transform translate-y-[-4px] shadow-blue-500/50' 
          : 'bg-gradient-to-br from-blue-100 to-blue-200 shadow-2xl transform translate-y-[-4px] shadow-blue-300/50'
        ) : ''}
      ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}
    `}>
      {checkTimeConflicts(events) && (
        <div className="absolute top-1 right-1">
          <div
            className="w-3 h-3 bg-red-500 rounded-full animate-pulse"
            title="Time conflicts detected!"
          />
        </div>
      )}

      <div 
        className={`
          text-sm font-bold mb-1 cursor-pointer transition-all duration-300 flex items-center
          ${isToday ? (darkMode ? 'text-blue-200' : 'text-blue-800') : (isCurrentMonth ? (darkMode ? 'text-white' : 'text-gray-900') : (darkMode ? 'text-gray-500' : 'text-gray-400'))}
          ${isToday && isDancing ? 'animate-bounce scale-125' : ''}
        `}
        onMouseEnter={handleTodayHover}
      >
        {day.getDate()}
        {isToday && (
          <span className={`ml-1 w-2 h-2 rounded-full inline-block ${
            isDancing ? 'animate-ping bg-blue-400' : 'bg-blue-500'
          }`}></span>
        )}
      </div>
      
      <div className="space-y-1">
        {events.slice(0, 3).map(event => (
          <EventBubble key={event.id} event={event} darkMode={darkMode} events={events} />
        ))}
        {events.length > 3 && (
          <div className={`text-xs px-2 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            +{events.length - 3} more
          </div>
        )}
      </div>
    </div>
  );
};

const EventBubble = ({ event, darkMode, events }) => {
  const [showDetails, setShowDetails] = useState(false);
  const isConflicting = checkEventConflict(event, events);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
    >
      <div 
        className={`
          text-xs px-2 py-1 rounded-md truncate text-white cursor-pointer
          ${isConflicting ? 'ring-2 ring-red-400 animate-pulse' : ''}
        `}
        style={{ backgroundColor: isConflicting ? '#dc2626' : event.color }}
      >
        {event.title}
      </div>

      {showDetails && (
        <div className={`
          absolute left-0 top-full mt-1 p-3 rounded-lg shadow-xl z-20 w-64 border
          ${darkMode 
            ? 'bg-gray-900 text-gray-100 border-gray-600' 
            : 'bg-gray-800 text-white border-gray-300'
          }
        `}>
          <h4 className="font-semibold text-white">{event.title}</h4>
          <p className="text-sm mt-1 text-gray-300">
            {event.description}
          </p>
          <p className="text-xs mt-2 text-gray-400">
            {event.startTime} - {event.endTime}
          </p>
          {isConflicting && (
            <p className="text-xs mt-1 text-red-400">
              ⚠️ Time conflict with other events
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CalendarComponent;