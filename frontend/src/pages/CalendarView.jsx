import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { X, Calendar, Clock, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

const CalendarView = () => {
  const [events, setEvents] = useState([
    { id: '1', title: 'Project Kickoff', date: new Date().toISOString().split('T')[0], color: '#6366f1' },
    { id: '2', title: 'Task Deadline: UI Design', date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], color: '#ef4444' },
    { id: '3', title: 'Client Meeting', date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0], color: '#f59e0b' }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [newEvent, setNewEvent] = useState({ title: '', time: '', type: 'meeting' });

  const typeColors = {
    meeting: '#6366f1',
    deadline: '#ef4444',
    task: '#f59e0b',
    reminder: '#10b981',
  };

  const handleDateClick = (arg) => {
    setSelectedDate(arg.dateStr);
    setNewEvent({ title: '', time: '', type: 'meeting' });
    setIsModalOpen(true);
  };

  const handleEventClick = (clickInfo) => {
    if (window.confirm(`Delete event "${clickInfo.event.title}"?`)) {
      setEvents(events.filter(e => e.id !== clickInfo.event.id));
      toast.success('Event deleted.');
    }
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;

    const event = {
      id: Date.now().toString(),
      title: newEvent.title,
      date: selectedDate,
      color: typeColors[newEvent.type],
    };

    setEvents([...events, event]);
    setIsModalOpen(false);
    toast.success('Event added to calendar!');
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Calendar</h1>
        <p className="text-gray-500 text-sm mt-1">Track deadlines and important events — click any date to add an event</p>
      </div>
      <div className="flex-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 overflow-y-auto">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          dateClick={handleDateClick}
          eventClick={handleEventClick}
          height="800px"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,dayGridWeek,dayGridDay'
          }}
        />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-semibold text-gray-800 text-lg">Create New Event</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateEvent} className="p-6">
              <div className="space-y-4">
                {/* Selected date display */}
                <div className="flex items-center bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium">
                  <Calendar size={16} className="mr-2" />
                  {formatDateDisplay(selectedDate)}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
                  <input
                    type="text"
                    required
                    autoFocus
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="e.g. Team standup, Design review..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock size={14} className="inline mr-1" /> Time (optional)
                  </label>
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Tag size={14} className="inline mr-1" /> Event Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries({ meeting: '🟣 Meeting', deadline: '🔴 Deadline', task: '🟡 Task', reminder: '🟢 Reminder' }).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setNewEvent({ ...newEvent, type: key })}
                        className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                          newEvent.type === key
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-8">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;
