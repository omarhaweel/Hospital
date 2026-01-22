import { DoctorRepository } from '../repositories/doctorREpository.js';
import type { DoctorDtoType } from '../dtos/DoctorDto.js';
import pool from '../config/database.js';

class DoctorsService {

    private doctorRepository = new DoctorRepository(pool);

    async createDoctor(doctor: DoctorDtoType): Promise<DoctorDtoType> {
        return await this.doctorRepository.createDoctor(doctor);
    }

    async getDoctorByDoctorId(doctor_id: string): Promise<DoctorDtoType> {
        return this.doctorRepository.getDoctorByDoctorId(doctor_id);
    }
}

export { DoctorsService };


