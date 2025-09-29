import React from 'react';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export const TranscriptionTest: React.FC = () => {
  const { isRecording, transcription, startRecording, stopRecording, clearTranscription, testTranscription } = useSpeechToText();

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Speech-to-Text Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 flex-wrap">
          <Button 
            onClick={startRecording} 
            disabled={isRecording}
            className="bg-green-600 hover:bg-green-700"
          >
            {isRecording ? 'Recording...' : 'Start Recording'}
          </Button>
          <Button 
            onClick={stopRecording} 
            disabled={!isRecording}
            variant="destructive"
          >
            Stop Recording
          </Button>
          <Button 
            onClick={testTranscription} 
            variant="secondary"
          >
            Test Display
          </Button>
          <Button 
            onClick={clearTranscription} 
            variant="outline"
          >
            Clear
          </Button>
        </div>
        
        <div className="min-h-[200px] p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold mb-2">Transcription:</h3>
          <div className="whitespace-pre-wrap text-sm">
            {transcription || 'No transcription yet. Click "Start Recording" to begin.'}
          </div>
        </div>
        
        <div className="text-xs text-gray-500">
          <p><strong>Status:</strong> {isRecording ? 'Recording' : 'Stopped'}</p>
          <p><strong>API Key:</strong> {import.meta.env.VITE_DEEPGRAM_API_KEY ? 'Configured' : 'Missing'}</p>
        </div>
      </CardContent>
    </Card>
  );
};
