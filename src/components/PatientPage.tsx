import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconUserHeart, IconArrowLeft, IconCalendar, IconFileText, IconMessage, IconBell, IconPill, IconMicrophone, IconMicrophoneOff } from '@tabler/icons-react';
import { Card } from './ui/card';
import { useSpeechToText } from '../hooks/useSpeechToText';

const PatientPage: React.FC = () => {
  const navigate = useNavigate();
  const { isRecording, transcription, startRecording, stopRecording, clearTranscription, testTranscription } = useSpeechToText();

  console.log('PatientPage render - isRecording:', isRecording, 'transcription:', transcription);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-purple-600 hover:text-purple-800 transition-colors"
            >
              <IconArrowLeft size={20} />
              <span>Back to Home</span>
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <IconUserHeart size={24} className="text-purple-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Patient Portal</h1>
                <p className="text-sm text-gray-600">Your Health Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Patient Voice Notes</h2>
          <p className="text-gray-600">Record your symptoms and concerns for your healthcare provider</p>
        </div>

        {/* Half and Half Layout */}
        <div className="grid md:grid-cols-2 gap-8 h-[calc(100vh-200px)]">
          {/* Left Half - Microphone */}
          <Card className="p-8 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Voice Recording</h3>
                <p className="text-purple-100">Click to start recording your symptoms and concerns</p>
              </div>
              
              {/* Microphone Button */}
              <div className="mb-8">
                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  {isRecording ? (
                    <IconMicrophoneOff size={48} className="text-white" />
                  ) : (
                    <IconMicrophone size={48} className="text-white" />
                  )}
                </button>
              </div>

              {/* Recording Status */}
              <div className="text-center">
                {isRecording ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                    <span className="text-lg font-medium">Recording...</span>
                  </div>
                ) : (
                  <span className="text-lg font-medium text-purple-100">Ready to Record</span>
                )}
              </div>

              {/* Quick Actions */}
              <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <button className="bg-white/20 hover:bg-white/30 py-3 px-4 rounded-lg transition-colors">
                  <IconFileText size={20} className="mx-auto mb-1" />
                  <span className="text-sm">Save Notes</span>
                </button>
                <button className="bg-white/20 hover:bg-white/30 py-3 px-4 rounded-lg transition-colors">
                  <IconMessage size={20} className="mx-auto mb-1" />
                  <span className="text-sm">Send to Dr</span>
                </button>
              </div>
            </div>
          </Card>

          {/* Right Half - Transcription */}
          <Card className="p-8 bg-white">
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Live Transcription</h3>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setTranscription('Test transcription is working! This is a sample patient note for testing purposes.')}
                    className="bg-yellow-100 hover:bg-yellow-200 text-yellow-600 px-4 py-2 rounded-lg transition-colors"
                  >
                    Test
                  </button>
                  <button className="bg-purple-100 hover:bg-purple-200 text-purple-600 px-4 py-2 rounded-lg transition-colors">
                    Copy
                  </button>
                  <button className="bg-green-100 hover:bg-green-200 text-green-600 px-4 py-2 rounded-lg transition-colors">
                    Send to Doctor
                  </button>
                </div>
              </div>

              {/* Transcription Area */}
              <div className="flex-1 bg-gray-50 rounded-lg p-6 overflow-y-auto">
                {transcription ? (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-500">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-500">Live transcription</span>
                      </div>
                      <p className="text-gray-800 leading-relaxed">{transcription}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-center">
                    <div>
                      <IconMicrophone size={48} className="text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No transcription yet</p>
                      <p className="text-gray-400">Start recording to see live transcription</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Transcription Controls */}
              <div className="mt-6 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  {transcription ? `${transcription.length} characters` : 'Ready for transcription'}
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={clearTranscription}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-lg transition-colors"
                  >
                    Clear
                  </button>
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors">
                    Save Notes
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientPage;
