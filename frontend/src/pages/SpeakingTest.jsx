import React, { useState, useRef } from 'react';
import api from '../utils/api';
import { FaMicrophone, FaStop, FaPlay } from 'react-icons/fa';

const SpeakingTest = () => {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const question = "Describe your hometown. You should say: where it is located, what it is known for, what you like about it, and explain whether you would like to live there in the future.";

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };

      mediaRecorderRef.current.start();
      setRecording(true);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please ensure permission is granted.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  const handleSubmit = async () => {
    if (!audioUrl) return;
    setLoading(true);

    // In a real app, we would upload the audio file here.
    // Since we don't have an STT service, we'll simulate a transcript.
    const mockTranscript = "My hometown is a small city located in the south of the country. It is known for its beautiful beaches and friendly people. I really like the relaxed atmosphere there. However, job opportunities are limited, so I am not sure if I will live there in the future.";

    try {
      const response = await api.post('/tests/speaking', {
        question: question,
        transcript: mockTranscript,
        audio_path: "mock_audio.wav" // We would get this from the upload response
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert('Error submitting speaking test');
    }
    setLoading(false);
  };

  return (
    <div className="test-layout">
      <div className="left-card">
        <h2>Speaking Task</h2>
        <div className="question-box" style={{ marginBottom: '20px', padding: '15px', background: '#eef', borderRadius: '4px' }}>
          <h3>Topic: Hometown</h3>
          <p>{question}</p>
        </div>

        <div className="recording-controls" style={{ textAlign: 'center', margin: '40px 0' }}>
          {!recording ? (
            <button onClick={startRecording} className="btn btn-primary" style={{ borderRadius: '50%', width: '80px', height: '80px', fontSize: '24px' }}>
              <FaMicrophone />
            </button>
          ) : (
            <button onClick={stopRecording} className="btn btn-danger" style={{ borderRadius: '50%', width: '80px', height: '80px', fontSize: '24px', background: '#d9534f' }}>
              <FaStop />
            </button>
          )}
          <p>{recording ? "Recording..." : "Click to Record"}</p>
        </div>

        {audioUrl && (
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <audio controls src={audioUrl} style={{ width: '100%' }} />
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="btn btn-success"
              style={{ marginTop: '20px', background: '#5cb85c', width: '100%' }}
            >
              {loading ? 'Evaluating...' : 'Submit Recording'}
            </button>
          </div>
        )}
      </div>

      <div className="right-card">
        <h2>Evaluation</h2>
        {result ? (
           <div>
             <h3>Score Band: {result.score_band}</h3>
             <h4>Detailed Analysis:</h4>
             <ul>
               <li>Fluency & Coherence: {result.detailed_score?.coherence_cohesion}</li>
               <li>Lexical Resource: {result.detailed_score?.lexical_resource}</li>
               <li>Grammar & Accuracy: {result.detailed_score?.grammatical_range_accuracy}</li>
               <li>Pronunciation (Est): {result.detailed_score?.task_response}</li>
             </ul>
             <p><strong>Feedback:</strong> {result.detailed_score?.overall_feedback}</p>
             {result.transcript && (
               <div style={{ marginTop: '20px', padding: '10px', background: '#f9f9f9' }}>
                 <h4>Transcript (AI Generated):</h4>
                 <p>{result.transcript}</p>
               </div>
             )}
           </div>
         ) : <p>Record and submit your answer to get instant feedback.</p>}
      </div>
    </div>
  );
};

export default SpeakingTest;
