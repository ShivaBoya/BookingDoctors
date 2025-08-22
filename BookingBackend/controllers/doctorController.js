const DoctorProfile = require('../models/DoctorProfile');

exports.getDoctors = async (req, res) => {
  const doctors = await DoctorProfile.find().populate('userId','name email');
  res.json(doctors);
};

exports.getDoctorProfile = async (req, res) => {
  const doctor = await DoctorProfile.findOne({ userId: req.params.id }).populate('userId','name email');
  res.json(doctor);
};

exports.updateProfile = async (req, res) => {
  const { specialties, experienceYears, about, photoUrl } = req.body;
  const profile = await DoctorProfile.findOneAndUpdate(
    { userId: req.params.id },
    { specialties, experienceYears, about, photoUrl },
    { new: true, upsert: true }
  );
  res.json(profile);
};
