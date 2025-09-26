import React, { useState } from 'react';
import { ArrowLeft, MapPin, Phone, Clock, Users, Star, Navigation, Share2, Heart } from 'lucide-react';

interface CommunitySupportProps {
  onBack: () => void;
}

const mockResources = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson - Neurologist',
    type: 'neurologist',
    address: '123 Medical Center Dr, Downtown',
    phone: '(555) 123-4567',
    distance: '2.3 miles',
    rating: 4.8,
    hours: 'Mon-Fri 9AM-5PM',
    specialties: ['Dementia Care', 'Memory Disorders', 'Cognitive Assessment'],
    acceptingPatients: true
  },
  {
    id: 2,
    name: 'Memory Care Support Group',
    type: 'support-group',
    address: '456 Community Center Ave',
    phone: '(555) 234-5678',
    distance: '1.8 miles',
    rating: 4.9,
    hours: 'Tuesdays 6PM-8PM',
    specialties: ['Family Support', 'Caregiver Resources', 'Peer Support'],
    acceptingPatients: true
  },
  {
    id: 3,
    name: 'Riverside Community Center',
    type: 'community-center',
    address: '789 Riverside Blvd',
    phone: '(555) 345-6789',
    distance: '3.1 miles',
    rating: 4.6,
    hours: 'Mon-Sat 8AM-8PM',
    specialties: ['Senior Programs', 'Cognitive Activities', 'Social Events'],
    acceptingPatients: true
  },
  {
    id: 4,
    name: 'Dr. Michael Chen - Geriatrician',
    type: 'neurologist',
    address: '321 Health Plaza, Suite 200',
    phone: '(555) 456-7890',
    distance: '4.2 miles',
    rating: 4.7,
    hours: 'Mon-Thu 8AM-6PM',
    specialties: ['Geriatric Medicine', 'Dementia Prevention', 'Cognitive Health'],
    acceptingPatients: false
  },
  {
    id: 5,
    name: 'Alzheimer\'s Family Network',
    type: 'support-group',
    address: '654 Hope Street',
    phone: '(555) 567-8901',
    distance: '2.9 miles',
    rating: 4.9,
    hours: 'Thursdays 7PM-9PM',
    specialties: ['Family Education', 'Resource Navigation', 'Emotional Support'],
    acceptingPatients: true
  },
  {
    id: 6,
    name: 'Golden Years Activity Center',
    type: 'community-center',
    address: '987 Wellness Way',
    phone: '(555) 678-9012',
    distance: '3.7 miles',
    rating: 4.5,
    hours: 'Daily 9AM-5PM',
    specialties: ['Brain Training', 'Social Activities', 'Wellness Programs'],
    acceptingPatients: true
  }
];

const resourceTypes = {
  'neurologist': { icon: Phone, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', label: 'Medical Specialists' },
  'support-group': { icon: Users, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', label: 'Support Groups' },
  'community-center': { icon: Heart, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200', label: 'Community Centers' }
};

export default function CommunitySupport({ onBack }: CommunitySupportProps) {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedResource, setSelectedResource] = useState<any>(null);

  const filteredResources = selectedType === 'all' 
    ? mockResources 
    : mockResources.filter(resource => resource.type === selectedType);

  const getResourcesByType = (type: string) => {
    return mockResources.filter(r => r.type === type).length;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Community Support Resources</h2>
          <p className="text-gray-600">Find local healthcare providers and support networks</p>
        </div>
      </div>

      {/* Interactive Map Mock */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <MapPin className="h-5 w-5 text-blue-600" />
          <span>Resources Near You</span>
        </h3>
        
        <div className="relative h-64 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg overflow-hidden border border-gray-200">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <p className="text-gray-700 font-medium text-lg">Interactive Support Map</p>
              <p className="text-gray-500">Discover local resources and support networks</p>
            </div>
          </div>
          
          {/* Mock location pins */}
          <div className="absolute top-8 left-12 transform -translate-x-1/2">
            <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded shadow-lg">
              <div className="font-semibold">Dr. Johnson</div>
              <div>Neurologist</div>
            </div>
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-500 mx-auto"></div>
          </div>
          
          <div className="absolute top-16 right-16 transform -translate-x-1/2">
            <div className="bg-green-500 text-white text-xs px-2 py-1 rounded shadow-lg">
              <div className="font-semibold">Support Group</div>
              <div>Memory Care</div>
            </div>
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-green-500 mx-auto"></div>
          </div>
          
          <div className="absolute bottom-12 left-20 transform -translate-x-1/2">
            <div className="bg-purple-500 text-white text-xs px-2 py-1 rounded shadow-lg">
              <div className="font-semibold">Community Center</div>
              <div>Riverside</div>
            </div>
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-purple-500 mx-auto"></div>
          </div>
          
          <div className="absolute bottom-8 right-8 transform -translate-x-1/2">
            <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded shadow-lg">
              <div className="font-semibold">Dr. Chen</div>
              <div>Geriatrician</div>
            </div>
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-500 mx-auto"></div>
          </div>
        </div>
        
        <div className="mt-4 flex justify-center">
          <button 
            onClick={() => {
              // Mock navigation to resources
              alert('Opening interactive map with local resources...');
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Navigation className="h-4 w-4" />
            <span>Get Directions</span>
          </button>
        </div>
      </div>

      {/* Resource Type Filter */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedType('all')}
          className={`px-4 py-2 rounded-full font-medium transition-all ${
            selectedType === 'all'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Resources ({mockResources.length})
        </button>
        
        {Object.entries(resourceTypes).map(([type, config]) => {
          const Icon = config.icon;
          return (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all ${
                selectedType === type
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{config.label} ({getResourcesByType(type)})</span>
            </button>
          );
        })}
      </div>

      {/* Resources List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map((resource) => {
          const config = resourceTypes[resource.type as keyof typeof resourceTypes];
          const Icon = config.icon;
          
          return (
            <div
              key={resource.id}
              className={`${config.bg} ${config.border} border rounded-xl p-6 hover:shadow-lg transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-white ${config.border} border`}>
                    <Icon className={`h-5 w-5 ${config.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{resource.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium text-gray-700">{resource.rating}</span>
                      </div>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{resource.distance}</span>
                    </div>
                  </div>
                </div>
                
                <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                  resource.acceptingPatients 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {resource.acceptingPatients ? 'Accepting Patients' : 'Waitlist Only'}
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{resource.address}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{resource.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{resource.hours}</span>
                </div>
              </div>
              
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Specialties:</h4>
                <div className="flex flex-wrap gap-1">
                  {resource.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="text-xs bg-white px-2 py-1 rounded-full border border-gray-200"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button className={`flex-1 bg-gradient-to-r ${
                  resource.type === 'neurologist' ? 'from-blue-500 to-blue-600' :
                  resource.type === 'support-group' ? 'from-green-500 to-green-600' :
                  'from-purple-500 to-purple-600'
                } text-white py-2 px-4 rounded-lg font-medium hover:shadow-lg transition-all duration-200`}
                  onClick={() => {
                    if (resource.type === 'neurologist') {
                      alert(`Booking appointment with ${resource.name}...`);
                    } else if (resource.type === 'support-group') {
                      alert(`Joining ${resource.name}...`);
                    } else {
                      alert(`Visiting ${resource.name}...`);
                    }
                  }}
                >
                  {resource.type === 'neurologist' ? 'Book Appointment' :
                   resource.type === 'support-group' ? 'Join Group' :
                   'Visit Center'}
                </button>
                <button 
                  onClick={() => alert(`Sharing ${resource.name} information...`)}
                  className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Share2 className="h-4 w-4 text-gray-600" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Share Resources Section */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center space-x-2">
          <Share2 className="h-5 w-5" />
          <span>Share Resources with Caregiver</span>
        </h3>
        <p className="text-blue-800 mb-4">
          Keep your family and caregivers informed about available support resources in your area.
        </p>
        <div className="flex space-x-4">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Share via Email
          </button>
          <button className="bg-white text-blue-600 border border-blue-300 px-6 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-red-900 mb-4">Emergency Contacts</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-red-200 rounded-lg p-4 text-center">
            <Phone className="h-6 w-6 text-red-600 mx-auto mb-2" />
            <div className="font-semibold text-red-900">Emergency Services</div>
            <div className="text-red-700">911</div>
          </div>
          <div className="bg-white border border-red-200 rounded-lg p-4 text-center">
            <Phone className="h-6 w-6 text-red-600 mx-auto mb-2" />
            <div className="font-semibold text-red-900">Crisis Hotline</div>
            <div className="text-red-700">(555) CRISIS-1</div>
          </div>
          <div className="bg-white border border-red-200 rounded-lg p-4 text-center">
            <Phone className="h-6 w-6 text-red-600 mx-auto mb-2" />
            <div className="font-semibold text-red-900">Alzheimer's Helpline</div>
            <div className="text-red-700">(555) ALZ-HELP</div>
          </div>
        </div>
      </div>
    </div>
  );
}