import dayjs from 'dayjs';

export function getMonthYearString(date) {
  return dayjs(date).format('MMMM YYYY');
}

export function getCalendarDays(date) {
  const firstDay = dayjs(date).startOf('month');
  const lastDay = dayjs(date).endOf('month');
  const days = [];
  let current = firstDay.startOf('week');
  const endCalendar = lastDay.endOf('week');
  while (current.isBefore(endCalendar, 'day') || current.isSame(endCalendar, 'day')) {
    days.push(current);
    current = current.add(1, 'day');
  }
  return days;
}

export function isCurrentMonth(date, reference) {
  return dayjs(date).month() === dayjs(reference).month();
}

export const events = [
  {
    id: 1,
    title: "Team Standup",
    date: dayjs().date(4).format('YYYY-MM-DD'),
    startTime: "09:00",
    endTime: "09:30",
    color: "#6366f1",
    description: "Daily team synchronization meeting"
  },
  {
    id: 2,
    title: "Client Demo",
    date: dayjs().date(4).format('YYYY-MM-DD'),
    startTime: "14:00",
    endTime: "15:00",
    color: "#f59e0b",
    description: "Product demonstration for new client"
  },
  {
    id: 3,
    title: "Project Review",
    date: dayjs().date(10).format('YYYY-MM-DD'),
    startTime: "10:00",
    endTime: "11:30",
    color: "#6366f1",
    description: "Quarterly project review meeting"
  },
  {
    id: 4,
    title: "Marketing Sync",
    date: dayjs().date(15).format('YYYY-MM-DD'),
    startTime: "15:00",
    endTime: "16:00",
    color: "#f59e0b",
    description: "Marketing team synchronization"
  },
  {
    id: 5,
    title: "HR Workshop",
    date: dayjs().date(20).format('YYYY-MM-DD'),
    startTime: "16:00",
    endTime: "17:30",
    color: "#6366f1",
    description: "Human Resources training workshop"
  },
  {
    id: 6,
    title: "Annual Conference Planning",
    date: dayjs().date(25).format('YYYY-MM-DD'),
    startTime: "10:00",
    endTime: "11:30",
    color: "#f59e0b",
    description: "Planning session for annual company conference"
  },
  {
    id: 7,
    title: "Q4 Budget Meeting",
    date: dayjs().date(25).format('YYYY-MM-DD'),
    startTime: "11:00",
    endTime: "12:30",
    color: "#6366f1",
    description: "Fourth quarter budget planning meeting"
  },
  {
    id: 8,
    title: "Design Review Sprint",
    date: dayjs().add(1, 'month').date(3).format('YYYY-MM-DD'),
    startTime: "09:00",
    endTime: "10:30",
    color: "#8b5cf6",
    description: "Sprint design review session"
  }
];

export const tasks = [
  {
    id: 1,
    title: "Prepare Q3 financial report",
    completed: false,
    priority: "high"
  },
  {
    id: 2,
    title: "Schedule team sync meeting",
    completed: false,
    priority: "medium"
  },
  {
    id: 3,
    title: "Follow up on client proposal",
    completed: false,
    priority: "high"
  },
  {
    id: 4,
    title: "Update project timeline in Asana",
    completed: false,
    priority: "medium"
  },
  {
    id: 5,
    title: "Review Q3 marketing plan",
    completed: true,
    priority: "medium",
    completedDate: dayjs().format('YYYY-MM-DD')
  }
];

export const getEventsForDate = (date) => {
  const dateString = dayjs(date).format('YYYY-MM-DD');
  return events.filter(event => event.date === dateString);
};

export const getUpcomingEvents = () => {
  const today = dayjs();
  const nextWeek = today.add(7, 'day');

  return events.filter(event => {
    const eventDate = dayjs(event.date);
    return eventDate.isAfter(today.subtract(1, 'day')) && eventDate.isBefore(nextWeek.add(1, 'day'));
  }).sort((a, b) => dayjs(a.date).diff(dayjs(b.date)));
};

export function isToday(date) {
  return dayjs(date).isSame(dayjs(), 'day');
}

export function formatCurrentDate() {
  return dayjs().format('dddd, MMMM D, YYYY');
}