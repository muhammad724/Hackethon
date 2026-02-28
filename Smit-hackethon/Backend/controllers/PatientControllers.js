import Prescription from '../Model/PrescriptionModel.js';
import Patient from '../Model/patientModel.js';
import Appointment from '../Model/AppointmentModel.js';

// @desc    Create patient
// @route   POST /api/patients
// @access  Private (Admin, Receptionist, Doctor)
export const createPatient = async (req, res) => {
  try {
    const patient = await Patient.create({
      ...req.body,
      createdBy: req.user._id
    });

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private
export const getPatients = async (req, res) => {
  try {
    let query = {};
    
    // Role-based filtering
    if (req.user.role === 'doctor') {
      // Doctors see patients they've treated
      const appointments = await Appointment.find({ 
        doctor: req.user._id 
      }).distinct('patient');
      query._id = { $in: appointments };
    }

    const patients = await Patient.find(query)
      .populate('createdBy', 'name email')
      .sort('-createdAt');

    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single patient
// @route   GET /api/patients/:id
// @access  Private
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update patient
// @route   PUT /api/patients/:id
// @access  Private
export const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete patient
// @route   DELETE /api/patients/:id
// @access  Private/Admin
export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json({ message: 'Patient removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get patient medical history
// @route   GET /api/patients/:id/history
// @access  Private
export const getPatientHistory = async (req, res) => {
  try {
    const patientId = req.params.id;

    // Get all appointments
    const appointments = await Appointment.find({ patient: patientId })
      .populate('doctor', 'name specialization')
      .sort('-date');

    // Get all prescriptions
    const prescriptions = await Prescription.find({ patient: patientId })
      .populate('doctor', 'name')
      .sort('-createdAt');

    // Get diagnosis logs
    const diagnosisLogs = await DiagnosisLog.find({ patient: patientId })
      .sort('-createdAt');

    res.json({
      patient: await Patient.findById(patientId),
      appointments,
      prescriptions,
      diagnosisLogs,
      summary: {
        totalAppointments: appointments.length,
        totalPrescriptions: prescriptions.length,
        lastVisit: appointments[0]?.date || null
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add medical history entry
// @route   POST /api/patients/:id/history
// @access  Private/Doctor
export const addMedicalHistory = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const historyEntry = {
      condition: req.body.condition,
      diagnosedDate: req.body.diagnosedDate || Date.now(),
      notes: req.body.notes
    };

    patient.medicalHistory.push(historyEntry);
    await patient.save();

    res.status(201).json(patient.medicalHistory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};