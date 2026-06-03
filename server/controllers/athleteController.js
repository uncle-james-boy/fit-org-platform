import Athlete from '../models/Athlete.js';

//  CREATE a new athlete
export const createAthlete = async (req, res) => {
  try {
    const athlete = new Athlete(req.body);
    await athlete.save();
    res.status(201).json({ message: 'Athlete created successfully', athlete });
  } catch (error) {
    res.status(400).json({ message: 'Failed to create athlete', error: error.message });
  }
};

// 🟢 GET all athletes
export const getAthletes = async (req, res) => {
  try {
    const athletes = await Athlete.find().sort({ createdAt: -1 }); // Newest first
    res.status(200).json({ count: athletes.length, athletes });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch athletes', error: error.message });
  }
}; 