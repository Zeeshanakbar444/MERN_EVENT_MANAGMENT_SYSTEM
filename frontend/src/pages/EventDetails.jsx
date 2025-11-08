import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { format } from 'date-fns'
import AuthContext from '../context/AuthContext'
import { motion } from 'framer-motion'

const EventDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isRegistered, setIsRegistered] = useState(false)

  useEffect(() => {
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    try {
      const { data } = await axios.get(`/api/events/${id}`)
      setEvent(data)
      if (user && data.attendees.some((a) => a._id === user._id)) {
        setIsRegistered(true)
      }
    } catch (error) {
      toast.error('Failed to fetch event details')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!user) {
      toast.info('Please login to register for events')
      navigate('/login')
      return
    }

    try {
      await axios.post(`/api/events/${id}/register`)
      toast.success('Successfully registered for event!')
      setIsRegistered(true)
      fetchEvent()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed')
    }
  }

  const handleCancelRegistration = async () => {
    try {
      await axios.delete(`/api/events/${id}/register`)
      toast.success('Registration cancelled')
      setIsRegistered(false)
      fetchEvent()
    } catch (error) {
      toast.error('Failed to cancel registration')
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return
    }

    try {
      await axios.delete(`/api/events/${id}`)
      toast.success('Event deleted successfully')
      navigate('/')
    } catch (error) {
      toast.error('Failed to delete event')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!event) {
    return null
  }

  const canEdit = user && (user._id === event.organizer._id || user.role === 'admin')

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-96 object-cover"
          />
        )}
        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold">
              {event.category}
            </span>
            {canEdit && (
              <div className="flex space-x-2">
                <button
                  onClick={() => navigate(`/events/${id}/edit`)}
                  className="btn-secondary text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">{event.title}</h1>
          <p className="text-gray-600 text-lg mb-6">{event.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold">
                  {format(new Date(event.date), 'EEEE, MMMM dd, yyyy')}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-sm text-gray-500">Time</p>
                <p className="font-semibold">{event.time}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <svg
                className="w-6 h-6 text-primary-600"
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
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-semibold">{event.location}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <svg
                className="w-6 h-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0H7v-2a3 3 0 015.356-1.857M17 20v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <div>
                <p className="text-sm text-gray-500">Attendees</p>
                <p className="font-semibold">
                  {event.attendees.length}
                  {event.maxAttendees && ` / ${event.maxAttendees}`}
                </p>
              </div>
            </div>
          </div>

          {event.tags && event.tags.length > 0 && (
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Organized by</p>
            <p className="font-semibold">{event.organizer.name}</p>
          </div>

          {user && (
            <div className="mt-8">
              {isRegistered ? (
                <button
                  onClick={handleCancelRegistration}
                  className="btn-secondary w-full"
                >
                  Cancel Registration
                </button>
              ) : (
                <button
                  onClick={handleRegister}
                  className="btn-primary w-full"
                  disabled={
                    event.maxAttendees &&
                    event.attendees.length >= event.maxAttendees
                  }
                >
                  {event.maxAttendees &&
                  event.attendees.length >= event.maxAttendees
                    ? 'Event Full'
                    : 'Register for Event'}
                </button>
              )}
            </div>
          )}

          {!user && (
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">
                Please login to register for this event
              </p>
              <button
                onClick={() => navigate('/login')}
                className="btn-primary"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default EventDetails

