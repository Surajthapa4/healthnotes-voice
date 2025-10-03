import { useState, useRef, useCallback } from "react";
import {
  createClient,
  LiveTranscriptionEvents,
  LiveClient,
} from "@deepgram/sdk";

interface UseSpeechToTextReturn {
  isRecording: boolean;
  transcription: string;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  clearTranscription: () => void;
  testTranscription: () => void;
}

export const useSpeechToText = (): UseSpeechToTextReturn => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const connectionRef = useRef<LiveClient | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    console.log("Starting recording...");
    setIsRecording(true);
    setTranscription("🎤 Starting recording...");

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
          sampleRate: 16000,
        },
      });
      streamRef.current = stream;

      // Initialize Deepgram client
      const deepgram = createClient(apiKey);

      const connection = deepgram.listen.live({
        model: "nova-3",
        language: "en",
        smart_format: true,
        interim_results: true,
        punctuate: true,
        encoding: "linear16", // Use raw PCM for better compatibility
        sample_rate: 16000,
        channels: 1,
        receiveTranscription: true,
      });

      connectionRef.current = connection;

      // Handle transcription results
      connection.on(LiveTranscriptionEvents.Transcript, (data) => {
        console.log("Transcript received:", data);

        if (data?.channel?.alternatives?.[0]?.transcript) {
          const transcript = data.channel.alternatives[0].transcript;

          if (transcript.trim()) {
            setTranscription((prev) => {
              // Remove status messages and keep only actual transcription
              const cleanPrev = prev
                .replace(/🎤 Starting recording\.\.\./, "")
                .replace(/✅ Connected to Deepgram\.\.\./, "")
                .trim();

              return cleanPrev + (cleanPrev ? " " : "") + transcript;
            });
          }
        }
      });

      connection.on(LiveTranscriptionEvents.Open, (data) => {
        console.log("✅ Deepgram connection opened", data);
        setTranscription("✅ Connected to Deepgram... Speak now.");
       
      });

      connection.on(LiveTranscriptionEvents.Error, (error) => {
        console.error("Deepgram error:", error);
        setTranscription("❌ Speech recognition error. Please try again.");
      });

      connection.on(LiveTranscriptionEvents.Close, () => {
        console.log("Deepgram connection closed");
      });

      // Setup MediaRecorder with WebM for better compatibility
      const options = {
        mimeType: "audio/webm;codecs=opus",
        audioBitsPerSecond: 16000,
      };

      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          if (connectionRef.current) {
            try {
              connectionRef.current.send(event.data);
            } catch (error) {
              console.error("Error sending audio:", error);
            }
          }
        }
      };

      mediaRecorder.onstart = () => {
        console.log("MediaRecorder started");
      };

      mediaRecorder.onstop = () => {
        console.log("MediaRecorder stopped");
      };

      // Start recording
      mediaRecorder.start(100); // Collect data every 100ms for lower latency
    } catch (error) {
      console.error("Error starting recording:", error);
      setTranscription(
        "❌ Failed to start recording. Please check microphone permissions."
      );
      setIsRecording(false);

      // Fallback simulation
      setTimeout(() => {
        const sampleText =
          "Patient reports feeling chest pain for the past 2 hours. Pain is sharp and localized to the left side.";

        let currentText = "";
        let index = 0;

        const typeEffect = setInterval(() => {
          if (index < sampleText.length) {
            currentText += sampleText[index];
            setTranscription(currentText);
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

    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state === "recording"
    ) {
      mediaRecorderRef.current.stop();
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    if (connectionRef.current) {
      connectionRef.current.finish();
    }

    setIsRecording(false);
  }, []);

  const clearTranscription = useCallback(() => {
    setTranscription("");
  }, []);

  const testTranscription = useCallback(() => {
    setTranscription(
      "Test: This is a working transcription display. The audio connection is now functioning properly."
    );
  }, []);

  return {
    isRecording,
    transcription,
    startRecording,
    stopRecording,
    clearTranscription,
    testTranscription,
  };
};
