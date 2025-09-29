import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconStethoscope, IconUserHeart } from '@tabler/icons-react';
import { Card } from './ui/card';

const PractitionerPatientPage: React.FC = () => {
  const navigate = useNavigate();

  const handlePractitionerClick = () => {
    navigate('/practitioner');
  };

  const handlePatientClick = () => {
    navigate('/patient');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Choose Your Role
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select whether you are a healthcare practitioner or a patient to get started
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Practitioner Section */}
          <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-blue-500 to-blue-600 border-0 overflow-hidden cursor-pointer" onClick={handlePractitionerClick}>
            <div className="p-12 text-center text-white relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-700/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto mb-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                  <IconStethoscope size={48} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Practitioner</h2>
                <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                  Healthcare professionals can manage patient records, schedule appointments, and access medical tools.
                </p>
                <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-colors duration-300 shadow-lg hover:shadow-xl">
                  Get Started as Practitioner
                </button>
              </div>
            </div>
          </Card>

          {/* Patient Section */}
          <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-purple-500 to-purple-600 border-0 overflow-hidden cursor-pointer" onClick={handlePatientClick}>
            <div className="p-12 text-center text-white relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-purple-700/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto mb-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                  <IconUserHeart size={48} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Patient</h2>
                <p className="text-lg text-purple-100 mb-8 leading-relaxed">
                  Patients can book appointments, view medical records, and communicate with healthcare providers.
                </p>
                <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-colors duration-300 shadow-lg hover:shadow-xl">
                  Get Started as Patient
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Additional decorative elements */}
        <div className="mt-16 text-center">
          <div className="flex justify-center space-x-4 opacity-60">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-100"></div>
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PractitionerPatientPage;
