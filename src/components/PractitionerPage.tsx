import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconStethoscope, IconArrowLeft, IconCalendar, IconClipboard, IconMicrophone, IconMicrophoneOff } from '@tabler/icons-react';
import { Card } from './ui/card';
import { useSpeechToText } from '../hooks/useSpeechToText';

const PractitionerPage: React.FC = () => {
  const navigate = useNavigate();
  const { isRecording, transcription, startRecording, stopRecording, clearTranscription, testTranscription } = useSpeechToText();

  // Debug effect to log transcription changes
  useEffect(() => {
    console.log('Transcription updated:', transcription);
  }, [transcription]);

  const handleRecordingToggle = () => {
    console.log('Recording toggle clicked, current state:', isRecording);
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
            >
              <IconArrowLeft size={20} />
              <span>Back to Home</span>
            </button>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <IconStethoscope size={24} className="text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Practitioner Dashboard</h1>
                <p className="text-sm text-gray-600">Healthcare Professional Portal</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Patient Consultation</h2>
          <p className="text-gray-600">Record patient notes and view real-time transcription</p>
        </div>

        {/* Half and Half Layout */}
        <div className="grid md:grid-cols-2 gap-8 min-h-[500px]">
          {/* Left Half - Microphone */}
          <Card className="p-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Voice Recording</h3>
                <p className="text-blue-100">Click to start recording patient consultation</p>
              </div>
              
              {/* Microphone Button */}
              <div className="mb-8">
                <button
                  onClick={handleRecordingToggle}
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
                  <span className="text-lg font-medium text-blue-100">Ready to Record</span>
                )}
              </div>

              {/* Quick Actions */}
              <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-xs">
                <button className="bg-white/20 hover:bg-white/30 py-3 px-4 rounded-lg transition-colors flex flex-col items-center">
                  <IconClipboard size={20} className="mb-1" />
                  <span className="text-sm">Save Notes</span>
                </button>
                <button className="bg-white/20 hover:bg-white/30 py-3 px-4 rounded-lg transition-colors flex flex-col items-center">
                  <IconCalendar size={20} className="mb-1" />
                  <span className="text-sm">Schedule</span>
                </button>
              </div>
            </div>
          </Card>

          {/* Right Half - Transcription */}
          <Card className="p-8 bg-white flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Live Transcription</h3>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(transcription);
                  }}
                  className="bg-blue-100 hover:bg-blue-200 text-blue-600 px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Copy
                </button>
                <button className="bg-green-100 hover:bg-green-200 text-green-600 px-4 py-2 rounded-lg transition-colors text-sm">
                  Export
                </button>
              </div>
            </div>

            {/* Transcription Area - Fixed styling */}
            <div className="flex-1 bg-gray-50 rounded-lg p-6 overflow-y-auto min-h-[300px] max-h-[400px]">
              {transcription ? (
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-500">Live transcription</span>
                    </div>
                    <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {transcription}
                    </div>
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
                  onClick={testTranscription}
                  className="bg-yellow-100 hover:bg-yellow-200 text-yellow-600 px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Test Display
                </button>
                <button 
                  onClick={clearTranscription}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Clear
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                  Add to Notes
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PractitionerPage;