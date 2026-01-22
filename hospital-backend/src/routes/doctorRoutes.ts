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

export default doctorRouter;