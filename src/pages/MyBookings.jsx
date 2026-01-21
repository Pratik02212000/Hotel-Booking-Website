import React, { useState } from 'react'
import Title from '../components/Title' // make sure path is correct
import { assets, userBookingsDummyData } from '../assets/assets'

const MyBookings = () => {

    const [bookings, setBookings] = useState(userBookingsDummyData)
  return (
    <div className='py-28 md:pb-35 md:pt-32 px-4 md:px-16 lg:px-24 xl:px-32'>
      <Title 
        title='My Bookings' 
        subTitle={`Relax, unwind, and enjoy your trip with hassle-free reservations.
Limited rooms available – reserve your dream stay today!
Trusted by travelers everywhere for safe and easy bookings`} 
        align='left'
      />

      <div className='max-w-6xl mt-8 w-full text-gray-800'>

        <div className='hidden md:grid md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3'>
          <div className='w-1/3'>Hotels</div>
          <div className='w-1/3'>Date & Timings</div>
          <div className='w-1/3'>Payment</div>
        </div>

        {bookings.map((booking) => (
  <div
    key={booking._id}
    className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6 first:border-t gap-6"
  >
    {/* Hotel Details */}
    <div className="flex gap-4">
      <img
        src={booking.room.images[0]}
        alt="hotel-img"
        className="w-full md:w-44 h-28 rounded shadow object-cover"
      />

      <div className="flex flex-col gap-1">
        <p className="font-playfair text-xl">
          {booking.hotel.name}
          <span className="font-inter text-sm text-gray-500">
            {" "}({booking.room.roomType})
          </span>
        </p>

        <div className="flex items-center gap-1 text-sm text-gray-500">
          <img src={assets.locationIcon} alt="locationIcon" />
          <span>{booking.hotel.address}</span>
        </div>

        <div className="flex items-center gap-1 text-sm text-gray-500">
          <img src={assets.guestsIcon} alt="guestsIcon" />
          <span>Guests: {booking.guests}</span>
        </div>

        <p className="text-base font-medium">
          Total: ${booking.totalPrice}
        </p>
      </div>
    </div>

    {/* Date & Timing */}
    <div className="flex md:flex-col gap-6 text-sm">
      <div>
        <p className="font-medium">Check-In</p>
        <p className="text-gray-500">
          {new Date(booking.checkInDate).toDateString()}
        </p>
      </div>

      <div>
        <p className="font-medium">Check-Out</p>
        <p className="text-gray-500">
          {new Date(booking.checkOutDate).toDateString()}
        </p>
      </div>
    </div>

    {/* Payment */}
    <div className="flex items-center">
  {booking.isPaid ? (
    <span className="text-green-600 font-medium">
      Paid
    </span>
  ) : (
    <div className="flex flex-col gap-2">
      <span className="text-red-500 font-medium">
        Unpaid
      </span>

      <button
        className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        onClick={() => console.log('Pay Now clicked', booking._id)}
      >
        Pay Now
      </button>
    </div>
  )}
</div>
  </div>
))}
      </div>
    </div>
  )
}

export default MyBookings
