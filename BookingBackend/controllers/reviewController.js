const Review = require('../models/Review');
const Session = require('../models/Session');
const DoctorProfile = require('../models/DoctorProfile');

exports.addReview = async (req, res) => {
  try {
    const { sessionId, rating, comment } = req.body;
    const patientId = req.user.id;

    // Check if session exists and patient attended
    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    if (session.patientId.toString() !== patientId)
      return res.status(403).json({ message: 'You cannot review this session' });
    if (session.status !== 'completed')
      return res.status(400).json({ message: 'Session is not completed yet' });

    // Check if review already exists
    const existingReview = await Review.findOne({ sessionId });
    if (existingReview)
      return res.status(400).json({ message: 'You have already reviewed this session' });

    const review = await Review.create({
      sessionId,
      doctorId: session.doctorId,
      patientId,
      rating,
      comment
    });

    // Update doctor's average rating
    const reviews = await Review.find({ doctorId: session.doctorId });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await DoctorProfile.findOneAndUpdate(
      { userId: session.doctorId },
      { avgRating }
    );

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDoctorReviews = async (req, res) => {
  try {
    const doctorId = req.params.doctorId;
    const reviews = await Review.find({ doctorId })
      .populate('patientId', 'name');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
