const Session = require('../models/Session');

exports.bookSession = async (req, res) => {
  const { doctorId, date, startTime, endTime } = req.body;
  const patientId = req.user.id;

  // Overlap check
  const overlapping = await Session.findOne({
    doctorId,
    date,
    $or: [
      { startTime: { $lt: endTime }, endTime: { $gt: startTime } },
    ]
  });

  if(overlapping) return res.status(400).json({ message: 'Slot already booked' });

  const session = await Session.create({ doctorId, patientId, date, startTime, endTime });
  res.json(session);
};

exports.getSessions = async (req, res) => {
  const sessions = await Session.find({ $or: [{ patientId: req.user.id }, { doctorId: req.user.id }] }).populate('doctorId patientId','name');
  res.json(sessions);
};

exports.updateSessionStatus = async (req, res) => {
  const { status } = req.body;
  const session = await Session.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(session);
};
