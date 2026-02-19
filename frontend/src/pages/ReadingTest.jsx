import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import api from '../utils/api';

const ReadingTest = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const passage = "Space exploration is the use of astronomy and space technology to explore outer space. While the exploration of space is carried out mainly by astronomers with telescopes, its physical exploration though is conducted both by unmanned robotic space probes and human spaceflight. Space exploration, like its classical form astronomy, is one of the main sources for space science.";
  const questions = [
    { id: 1, text: "What is space exploration?", type: "text" },
    { id: 2, text: "Who mainly carries out space exploration?", type: "text" }
  ];

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await api.post('/tests/reading', {
        passage,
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
        <h2>Reading Task</h2>
        <div className="passage-box" style={{ height: '200px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px', marginBottom: '20px', background: '#fff' }}>
          <h3>Passage</h3>
          <p>{passage}</p>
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
              <button type="submit" disabled={isSubmitting || loading} className="btn btn-primary">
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
                <li>Correctness: {result.detailed_score?.task_response || 'N/A'}</li>
                <li>Comprehension: {result.detailed_score?.lexical_resource || 'N/A'}</li>
             </ul>
             <p>{result.detailed_score?.overall_feedback}</p>
           </div>
         ) : <p>Submit your answers to see the evaluation.</p>}
      </div>
    </div>
  );
};

export default ReadingTest;
