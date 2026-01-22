import { Router } from 'express';
import { NursesService } from '../services/nursesService.js';
import type { NurseDtoType } from '../dtos/NurseDto.js';


const nurseRouter = Router();
const nursesService = new NursesService();

nurseRouter.post('/v1/api/nurses/create', async (req, res) => {
    const { nurse_id, first_name, last_name, speciality, department, email } = req.body;
    const nurse: NurseDtoType = { nurse_id, first_name, last_name, speciality, department, email };
    const createdNurse = await nursesService.createNurse(nurse);
    res.status(201).json(createdNurse);
});

nurseRouter.get('/v1/api/nurses/get/:nurse_id', async (req, res) => {
    const { nurse_id } = req.params;
    const nurse = await nursesService.getNurseByNurseId(nurse_id);
    res.status(200).json(nurse);
});

export default nurseRouter;