import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import api from '../utils/api';

const WritingTest = () => {
  const [activeTab, setActiveTab] = useState('score');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState("Write about your favorite holiday destination.");

  const handleSubmit = async (values) => {
    if (!values.answer.trim()) {
        alert("Please write something before submitting.");
        return;
    }
    setLoading(true);
    try {
      const response = await api.post('/tests/writing', {
        question: question,
        answer: values.answer
      });
      setResult(response.data);
      setActiveTab('score');
    } catch (error) {
      console.error(error);
      alert('Error submitting test: ' + (error.response?.data?.message || error.message));
    }
    setLoading(false);
  };

  const generateQuestion = () => {
    const questions = [
      "Discuss the advantages and disadvantages of online learning.",
      "Some people think that money is the most important factor in choosing a job. To what extent do you agree?",
      "Describe a memorable event in your life and why it was important.",
      "The environment is the most important issue facing the world today. Discuss."
    ];
    setQuestion(questions[Math.floor(Math.random() * questions.length)]);
  };

  return (
    <div className="test-layout">
      <div className="left-card">
        <h2>Writing Task</h2>
        <div className="question-box" style={{ marginBottom: '20px', padding: '15px', background: '#eef', borderRadius: '4px' }}>
          <h3 style={{ marginTop: 0 }}>Question:</h3>
          <p>{question}</p>
        </div>

        <Formik
          initialValues={{ answer: '' }}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <Field
                as="textarea"
                name="answer"
                rows="15"
                className="form-control"
                placeholder="Write your essay here..."
                style={{ width: '100%', resize: 'vertical', fontFamily: 'monospace', fontSize: '14px' }}
              />
              <button
                type="submit"
                disabled={isSubmitting || loading}
                className="btn btn-primary"
                style={{ marginTop: '20px' }}
              >
                {loading ? 'Evaluating...' : 'Submit for Evaluation'}
              </button>
            </Form>
          )}
        </Formik>
      </div>

      <div className="right-card">
        <div className="tabs">
          {['score', 'fixes', 'dashboard', 'question'].map(tab => (
            <div
                key={tab}
                className={`tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
                style={{ textTransform: 'capitalize' }}
            >
                {tab}
            </div>
          ))}
        </div>

        <div className="tab-content" style={{ padding: '10px' }}>
          {activeTab === 'score' && result && (
            <div>
              <h3 style={{ fontSize: '2em', color: '#4a90e2' }}>Band Score: {result.score_band}</h3>
              <h4>Detailed Scores:</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {result.detailed_score && Object.entries(result.detailed_score).map(([key, value]) => (
                    <li key={key} style={{ marginBottom: '5px' }}>
                        <strong>{key.replace(/_/g, ' ')}:</strong> {value}
                    </li>
                ))}
              </ul>
              {result.detailed_score && result.detailed_score.overall_feedback && (
                  <div style={{ marginTop: '10px', padding: '10px', background: '#f9f9f9', borderLeft: '4px solid #4a90e2' }}>
                      <strong>Feedback:</strong> {result.detailed_score.overall_feedback}
                  </div>
              )}
            </div>
          )}
          {activeTab === 'score' && !result && <p>Submit a test to see your score.</p>}

          {activeTab === 'fixes' && result && (
            <div>
               <h3>Sentence Fixes</h3>
               {result.fixes && result.fixes.map((fix, idx) => (
                 <div key={idx} className="fix-item" style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
                   <p style={{ margin: '5px 0' }}><strong>Original:</strong> <span style={{color: '#d9534f'}}>{fix.original}</span></p>
                   <p style={{ margin: '5px 0' }}><strong>Fixed:</strong> <span style={{color: '#5cb85c'}}>{fix.fixed}</span></p>
                   <p style={{ margin: '5px 0', fontSize: '0.9em', color: '#666' }}><em>Why: {fix.explanation}</em></p>
                 </div>
               ))}
               {(!result.fixes || result.fixes.length === 0) && <p>Great job! No specific fixes found.</p>}
            </div>
          )}
          {activeTab === 'fixes' && !result && <p>No fixes available yet.</p>}

          {activeTab === 'dashboard' && (
             <div>
               <h3>Performance</h3>
               <p>Chart visualization of your writing progress will appear here.</p>
             </div>
          )}

          {activeTab === 'question' && (
            <div>
              <h3>Generate New Question</h3>
              <p>Click below to get a new random IELTS writing topic.</p>
              <button onClick={generateQuestion} className="btn btn-secondary">Generate New Question</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WritingTest;
