import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconStethoscope, IconArrowLeft, IconCalendar, IconClipboard, IconMicrophone, IconMicrophoneOff, IconUserHeart, IconMessage } from '@tabler/icons-react';
import { Card } from './ui/card';
import { useSharedTranscription } from '../hooks/useSharedTranscription';

const PractitionerPage: React.FC = () => {
  const navigate = useNavigate();
  
  // Use shared transcription hook
  const {
    isRecording,
    messages,
    currentTranscription,
    startRecording,
    stopRecording,
    clearMessages,
  } = useSharedTranscription();

  const handleRecordingToggle = () => {
    console.log('Recording toggle clicked, current state:', isRecording);
    if (isRecording) {
      stopRecording();
    } else {
      startRecording('practitioner');
    }
  };

  const handleNavigateHome = () => {
    if (isRecording) {
      stopRecording();
    }
    navigate('/');
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (isRecording) {
        stopRecording();
      }
    };
  }, [isRecording, stopRecording]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={handleNavigateHome}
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
      <div className="container mx-auto px-4 py-8 h-[calc(100vh-200px)]">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Patient Consultation</h2>
          <p className="text-gray-600">Record patient notes and view real-time transcription</p>
        </div>

        {/* Half and Half Layout */}
        <div className="grid md:grid-cols-2 gap-8 min-h-[500px] h-full">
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

          {/* Right Half - Chat-like Transcription */}
          <Card className="p-6 bg-white flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">
                Patient Conversation
              </h3>
              <div className="flex space-x-2">
                <button 
                  onClick={() => {
                    const allText = messages.map(m => `${m.sender === 'patient' ? 'Patient' : 'Doctor'}: ${m.text}`).join('\n');
                    navigator.clipboard.writeText(allText);
                  }}
                  className="bg-blue-100 hover:bg-blue-200 text-blue-600 px-3 py-1 rounded-lg transition-colors text-sm"
                >
                  Copy All
                </button>
                <button 
                  onClick={clearMessages}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1 rounded-lg transition-colors text-sm"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 bg-gray-50 rounded-lg p-4 overflow-y-auto space-y-3 min-h-[300px]">
              {messages.length > 0 ? (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === 'practitioner' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === 'practitioner'
                          ? 'bg-blue-500 text-white'
                          : 'bg-white border border-gray-200 text-gray-800'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        {message.sender === 'practitioner' ? (
                          <IconStethoscope size={16} className="text-blue-200" />
                        ) : (
                          <IconUserHeart size={16} className="text-purple-500" />
                        )}
                        <span className={`text-xs font-medium ${
                          message.sender === 'practitioner' ? 'text-blue-200' : 'text-gray-500'
                        }`}>
                          {message.sender === 'practitioner' ? 'You' : 'Patient'}
                        </span>
                        <span className={`text-xs ${
                          message.sender === 'practitioner' ? 'text-blue-200' : 'text-gray-400'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {message.text}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <IconMessage
                      size={48}
                      className="text-gray-300 mx-auto mb-4"
                    />
                    <p className="text-gray-500 text-lg">
                      No conversation yet
                    </p>
                    <p className="text-gray-400">
                      Start recording to begin patient consultation
                    </p>
                  </div>
                </div>
              )}

              {/* Current Live Transcription */}
              {currentTranscription && (
                <div className="flex justify-end">
                  <div className="max-w-[80%] p-3 rounded-lg bg-blue-400 text-white">
                    <div className="flex items-center space-x-2 mb-1">
                      <IconStethoscope size={16} className="text-blue-200" />
                      <span className="text-xs font-medium text-blue-200">
                        You (recording...)
                      </span>
                      <div className="w-2 h-2 bg-blue-200 rounded-full animate-pulse"></div>
                    </div>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {currentTranscription.replace(/🎤 Starting recording\.\.\./, "")
                        .replace(/✅ Connected to Deepgram\.\.\./, "")
                        .replace(/✅ Connected\.\.\./, "")}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Conversation Stats */}
            <div className="mt-4 flex justify-between items-center">
              <div className="text-sm text-gray-500">
                {messages.length} message{messages.length !== 1 ? 's' : ''}
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                  Add to Patient Chart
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