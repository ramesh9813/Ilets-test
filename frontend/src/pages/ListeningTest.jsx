import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import api from '../utils/api';
import { FaHeadphones } from 'react-icons/fa';

const ListeningTest = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const audioSource = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
  const questions = [
    { id: 1, text: "What is the main instrument you hear?", type: "text" },
    { id: 2, text: "Describe the mood of the music.", type: "text" }
  ];

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await api.post('/tests/listening', {
        audio_source: audioSource,
        questions,
        answers: values
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert('Error submitting test');
    }
    setLoading(false);
  };

  return (
    <div className="test-layout">
      <div className="left-card">
        <h2>Listening Task</h2>
        <div className="audio-box" style={{ marginBottom: '20px', padding: '15px', background: '#eef', borderRadius: '4px', textAlign: 'center' }}>
          <FaHeadphones size={40} style={{ marginBottom: '10px', color: '#4a90e2' }} />
          <h3>Audio Clip</h3>
          <audio controls src={audioSource} style={{ width: '100%' }} />
        </div>

        <Formik
          initialValues={{ q1: '', q2: '' }}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              {questions.map((q, idx) => (
                <div key={q.id} className="form-group">
                  <label>{idx + 1}. {q.text}</label>
                  <Field type="text" name={`q${q.id}`} className="form-control" />
                </div>
              ))}
              <button type="submit" disabled={isSubmitting || loading} className="btn btn-primary" style={{ marginTop: '20px' }}>
                {loading ? 'Evaluating...' : 'Submit Answers'}
              </button>
            </Form>
          )}
        </Formik>
      </div>

      <div className="right-card">
         <h2>Results</h2>
         {result ? (
           <div>
             <h3>Score Band: {result.score_band}</h3>
             <h4>Detailed Score:</h4>
             <ul>
                <li>Accuracy: {result.detailed_score?.task_response}</li>
                <li>Comprehension: {result.detailed_score?.lexical_resource}</li>
             </ul>
             <p>{result.detailed_score?.overall_feedback}</p>
           </div>
         ) : <p>Listen carefully to the audio clip and answer the questions. Then click Submit.</p>}
      </div>
    </div>
  );
};

export default ListeningTest;
