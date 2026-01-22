import { NurseRepository } from '../repositories/nurseREpository.js';
import type { NurseDtoType } from '../dtos/NurseDto.js';
import pool from '../config/database.js';

class NursesService {
    private nurseRepository = new NurseRepository(pool);

    async createNurse(nurse: NurseDtoType): Promise<NurseDtoType> {
        return await this.nurseRepository.createNurse(nurse);
    }

    async getNurseByNurseId(nurse_id: string): Promise<NurseDtoType> {
        return await this.nurseRepository.getNurseByNurseId(nurse_id);
    }
}

export { NursesService };