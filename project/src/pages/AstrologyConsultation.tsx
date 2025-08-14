import { useState } from 'react';

export default function AstrologyConsultation() {
  const [consultationType, setConsultationType] = useState('');
  const [birthDetails, setBirthDetails] = useState({
    date: '',
    time: '',
    place: '',
  });

  const consultationTypes = [
    { id: 'horoscope', name: 'Horoscope Reading', duration: '30 mins', price: 500 },
    { id: 'kundli', name: 'Kundli Analysis', duration: '45 mins', price: 800 },
    { id: 'palmistry', name: 'Palm Reading', duration: '30 mins', price: 600 },
    { id: 'career', name: 'Career Guidance', duration: '45 mins', price: 1000 },
    { id: 'marriage', name: 'Marriage Compatibility', duration: '60 mins', price: 1200 },
  ];

  const handleConsultation = () => {
    if (!consultationType) {
      alert('Please select a consultation type');
      return;
    }
    
    if (consultationType === 'kundli' || consultationType === 'horoscope') {
      if (!birthDetails.date || !birthDetails.time || !birthDetails.place) {
        alert('Please provide your birth details for accurate analysis');
        return;
      }
    }
    
    alert('Consultation booked! You will be connected with an astrologer shortly.');
  };

  const needsBirthDetails = consultationType === 'kundli' || consultationType === 'horoscope';

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Astrology Consultation</h1>
        <p className="text-gray-600">Get insights into your future and life path</p>
      </div>

      {/* Consultation Types */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Consultation Type</h2>
        <div className="space-y-3">
          {consultationTypes.map((type) => (
            <label key={type.id} className="block">
              <input
                type="radio"
                name="consultation"
                value={type.id}
                checked={consultationType === type.id}
                onChange={(e) => setConsultationType(e.target.value)}
                className="sr-only"
              />
              <div className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                consultationType === type.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-900">{type.name}</h3>
                    <p className="text-sm text-gray-600">{type.duration}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-semibold text-purple-600">₹{type.price}</span>
                  </div>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Birth Details (conditional) */}
      {needsBirthDetails && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Birth Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                value={birthDetails.date}
                onChange={(e) => setBirthDetails({...birthDetails, date: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time of Birth
              </label>
              <input
                type="time"
                value={birthDetails.time}
                onChange={(e) => setBirthDetails({...birthDetails, time: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Place of Birth
              </label>
              <input
                type="text"
                placeholder="City, State/Country"
                value={birthDetails.place}
                onChange={(e) => setBirthDetails({...birthDetails, place: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Available Astrologers */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Astrologers</h2>
        <div className="space-y-3">
          {[
            { name: 'Pandit Ravi Sharma', experience: '15+ years', rating: 4.8, languages: 'Hindi, English' },
            { name: 'Dr. Sunita Acharya', experience: '12+ years', rating: 4.9, languages: 'Hindi, English, Sanskrit' },
            { name: 'Acharya Vikash Joshi', experience: '20+ years', rating: 4.7, languages: 'Hindi, English' },
          ].map((astrologer, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-xl">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-900">{astrologer.name}</h3>
                  <p className="text-sm text-gray-600">{astrologer.experience}</p>
                  <p className="text-sm text-gray-600">{astrologer.languages}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-sm font-medium">{astrologer.rating}</span>
                  </div>
                  <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                    Available
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Consultation Summary */}
      {consultationType && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Consultation Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Service:</span>
              <span className="font-medium">
                {consultationTypes.find(c => c.id === consultationType)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Duration:</span>
              <span className="font-medium">
                {consultationTypes.find(c => c.id === consultationType)?.duration}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-purple-200">
              <span className="font-semibold">Total:</span>
              <span className="font-semibold text-purple-600">
                ₹{consultationTypes.find(c => c.id === consultationType)?.price}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Book Button */}
      <button
        onClick={handleConsultation}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
      >
        Start Consultation
      </button>
    </div>
  );
}