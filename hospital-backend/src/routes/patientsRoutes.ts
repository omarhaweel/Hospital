import { Router } from 'express';
import { PatientsService } from '../services/patientService.js';
import type { PatientDtoType } from '../dtos/PatientDto.js';

const patientRouter = Router();
const patientsService = new PatientsService();

patientRouter.post('/v1/api/patients/create', async (req, res) => {
    const { patient_id, first_name, last_name, gender, date_of_birth, phone_number, address, city, state, zip_code, email, admission_date, status } = req.body;
    const patient: PatientDtoType = { patient_id, first_name, last_name, gender, date_of_birth, phone_number, address, city, state, zip_code, email, admission_date, status };
    const createdPatient = await patientsService.createPatient(patient);
    res.status(201).json(createdPatient);
});

patientRouter.get('/v1/api/patients/get/:patient_id', async (req, res) => {
    const { patient_id } = req.params;
    const patient = await patientsService.getPatientByPatientId(patient_id);
    res.status(200).json(patient);
});

export default patientRouter;