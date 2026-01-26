import { Router } from 'express';
import { DoctorsService } from '../services/doctorsService.js';
import type { DoctorDtoType } from '../dtos/DoctorDto.js';

const doctorRouter = Router();
const doctorsService = new DoctorsService();

doctorRouter.post('/v1/api/doctors/create', async (req, res) => {
    const { doctor_id, first_name, last_name, speciality, department, email } = req.body;
    const doctor: DoctorDtoType = { doctor_id, first_name, last_name, speciality, department, email };
    const createdDoctor = await doctorsService.createDoctor(doctor);
    res.status(201).json(createdDoctor);
});

doctorRouter.get('/v1/api/doctors/get/:doctor_id', async (req, res) => {
    const { doctor_id } = req.params;
    const doctor = await doctorsService.getDoctorByDoctorId(doctor_id);
    res.status(200).json(doctor);
});

doctorRouter.get('/v1/api/doctors/get-all', async (req, res) => {
    const doctors = await doctorsService.getAllDoctors();
    res.status(200).json(doctors);
});

doctorRouter.put('/v1/api/doctors/update/:doctor_id', async (req, res) => {
    const { doctor_id } = req.params; // Original doctor_id from URL
    const { doctor_id: new_doctor_id, first_name, last_name, speciality, department, email } = req.body;
    // Use new_doctor_id from body if provided, otherwise use the one from URL
    const doctor: DoctorDtoType = { 
        doctor_id: new_doctor_id || doctor_id, 
        first_name, 
        last_name, 
        speciality, 
        department, 
        email 
    };
    const updatedDoctor = await doctorsService.updateDoctor(doctor, doctor_id);
    res.status(200).json(updatedDoctor);
});

doctorRouter.delete('/v1/api/doctors/delete/:doctor_id', async (req, res) => {
    const { doctor_id } = req.params;
    try {
        const deletedDoctor = await doctorsService.deleteDoctor(doctor_id);
        res.status(200).json(deletedDoctor);
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete doctor' });
    }
});

export default doctorRouter;