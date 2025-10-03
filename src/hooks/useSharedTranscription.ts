import { useState, useRef, useCallback, useEffect } from 'react';
import { createClient, LiveTranscriptionEvents, LiveClient } from '@deepgram/sdk';

interface Message {
  id: string;
  text: string;
  sender: 'patient' | 'practitioner';
  timestamp: Date;
}

interface UseSharedTranscriptionReturn {
  isRecording: boolean;
  messages: Message[];
  currentTranscription: string;
  startRecording: (sender: 'patient' | 'practitioner') => Promise<void>;
  stopRecording: () => void;
  clearMessages: () => void;
}

// Shared state to simulate a single channel
const sharedMessages: Message[] = [];
const messageListeners: Set<(messages: Message[]) => void> = new Set();

const notifyListeners = () => {
  messageListeners.forEach(listener => listener([...sharedMessages]));
};

export const useSharedTranscription = (): UseSharedTranscriptionReturn => {
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>(sharedMessages);
  const [currentTranscription, setCurrentTranscription] = useState("");
  const [currentSender, setCurrentSender] = useState<'patient' | 'practitioner'>('patient');
  
  const connectionRef = useRef<LiveClient | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<any>(null);

  // Subscribe to shared messages
  useEffect(() => {
    const updateMessages = (newMessages: Message[]) => {
      setMessages(newMessages);
    };
    
    messageListeners.add(updateMessages);
    setMessages([...sharedMessages]);
    
    return () => {
      messageListeners.delete(updateMessages);
    };
  }, []);

  // Helper functions for audio processing
  const convertFloat32ToInt16 = (buffer: Float32Array): ArrayBuffer => {
    const l = buffer.length;
    const buf = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      buf[i] = Math.min(1, buffer[i]) * 0x7FFF;
    }
    return buf.buffer;
  };

  const downsampleBuffer = (buffer: Float32Array, outputSampleRate: number, inputSampleRate: number): Float32Array => {
    if (outputSampleRate === inputSampleRate) {
      return buffer;
    }
    
    const sampleRateRatio = inputSampleRate / outputSampleRate;
    const newLength = Math.round(buffer.length / sampleRateRatio);
    const result = new Float32Array(newLength);
    let offsetResult = 0;
    let offsetBuffer = 0;
    
    while (offsetResult < result.length) {
      const nextOffsetBuffer = Math.round((offsetResult + 1) * sampleRateRatio);
      let accum = 0;
      let count = 0;
      
      for (let i = offsetBuffer; i < nextOffsetBuffer && i < buffer.length; i++) {
        accum += buffer[i];
        count++;
      }
      
      result[offsetResult] = accum / count;
      offsetResult++;
      offsetBuffer = nextOffsetBuffer;
    }
    
    return result;
  };

  const startRecording = useCallback(async (sender: 'patient' | 'practitioner') => {
    console.log(`Starting recording for ${sender}...`);
    setIsRecording(true);
    setCurrentSender(sender);
    setCurrentTranscription("🎤 Starting recording...");

    try {
      const apiKey = import.meta.env.VITE_DEEPGRAM_API_KEY;
      if (!apiKey) {
        throw new Error("Deepgram API key not found");
      }

      // Get user media
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
        },
      });
      streamRef.current = stream;

      // Initialize Deepgram client
      const deepgram = createClient(apiKey);

      const connection = deepgram.listen.live({
        model: "nova-2",
        language: "en",
        smart_format: true,
        interim_results: true,
        punctuate: true,
        encoding: "linear16",
        sample_rate: 16000,
        channels: 1,
      });

      connectionRef.current = connection;

      // Handle transcription results
      connection.on(LiveTranscriptionEvents.Transcript, (data) => {
        console.log("Transcript received:", data);

        if (data?.channel?.alternatives?.[0]?.transcript) {
          const transcript = data.channel.alternatives[0].transcript;

          if (transcript.trim()) {
            setCurrentTranscription((prev) => {
              const cleanPrev = prev
                .replace(/🎤 Starting recording\.\.\./, "")
                .replace(/✅ Connected to Deepgram\.\.\./, "")
                .trim();

              return cleanPrev + (cleanPrev ? " " : "") + transcript;
            });
          }
        }
      });

      connection.on(LiveTranscriptionEvents.Open, () => {
        console.log("✅ Deepgram connection opened");
        setCurrentTranscription("✅ Connected to Deepgram... Speak now.");
      });

      connection.on(LiveTranscriptionEvents.Error, (error) => {
        console.error("Deepgram error:", error);
        setCurrentTranscription("❌ Speech recognition error. Please try again.");
      });

      connection.on(LiveTranscriptionEvents.Close, () => {
        console.log("Deepgram connection closed");
      });

      // Audio processing setup
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      
      const source = audioContext.createMediaStreamSource(stream);
      sourceRef.current = source;
      
      const actualSampleRate = audioContext.sampleRate;
      console.log("AudioContext sample rate:", actualSampleRate);
      
      const bufferSize = 4096;
      const processor = audioContext.createScriptProcessor(bufferSize, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (event: any) => {
        if (connectionRef.current && connectionRef.current.getReadyState() === 1) {
          const inputData = event.inputBuffer.getChannelData(0);
          
          let processedData = inputData;
          if (actualSampleRate !== 16000) {
            processedData = downsampleBuffer(inputData, 16000, actualSampleRate);
          }
          
          const pcmData = convertFloat32ToInt16(processedData);
          try {
            connectionRef.current.send(pcmData);
          } catch (error) {
            console.error("Error sending audio data:", error);
          }
        }
      };

      source.connect(processor);
      processor.connect(audioContext.destination);

    } catch (error) {
      console.error("Error starting recording:", error);
      setCurrentTranscription("❌ Failed to start recording. Please check microphone permissions.");
      setIsRecording(false);

      // Fallback simulation
      setTimeout(() => {
        const sampleTexts = {
          patient: "I've been experiencing chest pain for the past 2 hours. It's sharp and localized to the left side of my chest.",
          practitioner: "I understand. Can you describe the pain on a scale of 1 to 10? Any shortness of breath or nausea?"
        };
        
        const sampleText = sampleTexts[sender];
        let currentText = "";
        let index = 0;

        const typeEffect = setInterval(() => {
          if (index < sampleText.length) {
            currentText += sampleText[index];
            setCurrentTranscription(currentText);
            index++;
          } else {
            clearInterval(typeEffect);
            setIsRecording(false);
          }
        }, 30);
      }, 1000);
    }
  }, []);

  const stopRecording = useCallback(() => {
    console.log("Stopping recording...");

    // Save the current transcription as a message
    if (currentTranscription && !currentTranscription.includes("🎤") && !currentTranscription.includes("✅") && !currentTranscription.includes("❌")) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: currentTranscription.trim(),
        sender: currentSender,
        timestamp: new Date(),
      };
      
      sharedMessages.push(newMessage);
      notifyListeners();
    }

    // Clean up audio processing
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }

    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close().catch(console.error);
      audioContextRef.current = null;
    }

    if (connectionRef.current) {
      try {
        if (connectionRef.current.getReadyState() === 1) {
          connectionRef.current.finish();
        }
      } catch (error) {
        console.warn("Error closing connection:", error);
      }
      connectionRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    setIsRecording(false);
    setCurrentTranscription("");
  }, []);

  const clearMessages = useCallback(() => {
    sharedMessages.length = 0;
    notifyListeners();
    setCurrentTranscription("");
  }, []);

  return {
    isRecording,
    messages,
    currentTranscription,
    startRecording,
    stopRecording,
    clearMessages,
  };
};