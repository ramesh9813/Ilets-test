const axios = require('axios');

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

exports.evaluateTask = async (taskType, question, answer, transcript = null) => {
  if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === 'your_openrouter_api_key_here') {
    console.warn('OpenRouter API Key missing. Returning mock data.');
    return getMockEvaluation(taskType);
  }

  const prompt = generatePrompt(taskType, question, answer, transcript);

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'meta-llama/llama-3.1-70b-instruct:free',
        messages: [
          {
            role: 'system',
            content: `You are an expert IELTS examiner. Evaluate the user's performance based on the task type: ${taskType}.
            Provide the output strictly in valid JSON format with the following structure:
            {
              "score_band": number (0-9),
              "detailed_score": {
                "coherence_cohesion": number,
                "lexical_resource": number,
                "grammatical_range_accuracy": number,
                "task_response": number
              },
              "fixes": [
                { "original": "string", "fixed": "string", "explanation": "string" }
              ],
              "overall_feedback": "string"
            }`
          },
          { role: 'user', content: prompt }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
        }
      }
    );

    const content = response.data.choices[0].message.content;
    // Attempt to extract JSON if wrapped in markdown code blocks
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : content;

    try {
        return JSON.parse(jsonStr);
    } catch (e) {
        console.error("Failed to parse JSON from LLM", content);
        return getMockEvaluation(taskType);
    }
  } catch (error) {
    console.error('Error calling OpenRouter:', error.response ? error.response.data : error.message);
    return getMockEvaluation(taskType);
  }
};

function generatePrompt(taskType, question, answer, transcript) {
  if (taskType === 'Writing') {
    return `Task: Writing. Question: ${question}. Answer: ${answer}`;
  } else if (taskType === 'Speaking') {
    return `Task: Speaking. Question: ${question}. Transcript: ${transcript || answer}`;
  } else if (taskType === 'Reading') {
    return `Task: Reading. Passage: (omitted for brevity, assume standard IELTS passage). Question: ${question}. User Answer: ${answer}. Evaluate correctness and provide score based on standard IELTS reading criteria.`;
  } else {
    return `Evaluate this ${taskType} task. Question: ${question}. Answer: ${answer}`;
  }
}

function getMockEvaluation(taskType) {
  return {
    score_band: 6.5,
    detailed_score: {
      coherence_cohesion: 6.0,
      lexical_resource: 7.0,
      grammatical_range_accuracy: 6.5,
      task_response: 6.5
    },
    fixes: [
      { original: "I go to store yesterday.", fixed: "I went to the store yesterday.", explanation: "Past tense required." },
      { original: "It is very good.", fixed: "It is excellent.", explanation: "More precise vocabulary." }
    ],
    overall_feedback: "Good effort. Focus on grammar and sentence structure."
  };
}
