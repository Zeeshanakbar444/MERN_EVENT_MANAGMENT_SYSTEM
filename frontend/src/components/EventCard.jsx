import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const EventCard = ({ event }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="card"
    >
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
            {event.category}
          </span>
          <span className="text-sm text-gray-500">
            {format(new Date(event.date), 'MMM dd, yyyy')}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-500">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {event.location}
          </div>
          <Link
            to={`/events/${event._id}`}
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            View Details →
          </Link>
        </div>
        {event.attendees && (
          <div className="mt-3 text-sm text-gray-500">
            {event.attendees.length} attendee{event.attendees.length !== 1 ? 's' : ''}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default EventCard

