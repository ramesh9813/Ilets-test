const Writing = require('../models/Writing');
const Reading = require('../models/Reading');
const Speaking = require('../models/Speaking');
const Listening = require('../models/Listening');
const llmService = require('../services/llmService');

// WRITING
exports.submitWriting = async (req, res) => {
  try {
    const { question, answer } = req.body;
    // Mock user for now if not authenticated, but middleware should handle it
    const userId = req.user ? req.user.id : 1;

    const evaluation = await llmService.evaluateTask('Writing', question, answer);

    const writing = await Writing.create({
      question,
      answer,
      score_band: evaluation.score_band,
      detailed_score: evaluation.detailed_score,
      fixes: evaluation.fixes,
      UserId: userId
    });
    res.json(writing);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error submitting writing test', error: error.message });
  }
};

exports.getWritingHistory = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 1;
    const history = await Writing.findAll({ where: { UserId: userId } });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching writing history', error: error.message });
  }
};

// SPEAKING
exports.submitSpeaking = async (req, res) => {
  try {
    const { question, transcript, audio_path } = req.body;
    const userId = req.user ? req.user.id : 1;

    const evaluation = await llmService.evaluateTask('Speaking', question, transcript || "No transcript provided");

    const speaking = await Speaking.create({
      question,
      transcript,
      audio_path,
      score_band: evaluation.score_band,
      detailed_score: evaluation.detailed_score,
      fixes: evaluation.fixes,
      UserId: userId
    });
    res.json(speaking);
  } catch (error) {
    res.status(500).json({ message: 'Error submitting speaking test', error: error.message });
  }
};

exports.getSpeakingHistory = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 1;
    const history = await Speaking.findAll({ where: { UserId: userId } });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching speaking history', error: error.message });
  }
};

// READING
exports.submitReading = async (req, res) => {
  try {
    const { passage, questions, answers } = req.body;
    const userId = req.user ? req.user.id : 1;

    const evaluation = await llmService.evaluateTask('Reading', JSON.stringify(questions), JSON.stringify(answers));

    const reading = await Reading.create({
      passage,
      questions,
      answers,
      score_band: evaluation.score_band,
      detailed_score: evaluation.detailed_score,
      UserId: userId
    });
    res.json(reading);
  } catch (error) {
    res.status(500).json({ message: 'Error submitting reading test', error: error.message });
  }
};

exports.getReadingHistory = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 1;
    const history = await Reading.findAll({ where: { UserId: userId } });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reading history', error: error.message });
  }
};

// LISTENING
exports.submitListening = async (req, res) => {
  try {
    const { audio_source, questions, answers } = req.body;
    const userId = req.user ? req.user.id : 1;

    const evaluation = await llmService.evaluateTask('Listening', JSON.stringify(questions), JSON.stringify(answers));

    const listening = await Listening.create({
      audio_source,
      questions,
      answers,
      score_band: evaluation.score_band,
      detailed_score: evaluation.detailed_score,
      UserId: userId
    });
    res.json(listening);
  } catch (error) {
    res.status(500).json({ message: 'Error submitting listening test', error: error.message });
  }
};

exports.getListeningHistory = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : 1;
    const history = await Listening.findAll({ where: { UserId: userId } });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching listening history', error: error.message });
  }
};
