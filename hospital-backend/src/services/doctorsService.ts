import { DoctorRepository } from '../repositories/doctorRepository.js';
import type { DoctorDtoType } from '../dtos/DoctorDto.js';
import pool from '../config/database.js';

class DoctorsService {

    private doctorRepository = new DoctorRepository(pool);

    async createDoctor(doctor: DoctorDtoType): Promise<DoctorDtoType> {
        return await this.doctorRepository.createDoctor(doctor);
    }

    async getDoctorByDoctorId(doctor_id: string): Promise<DoctorDtoType> {
        return await this.doctorRepository.getDoctorByDoctorId(doctor_id);
    }

    async getAllDoctors(): Promise<DoctorDtoType[]> {
        return await this.doctorRepository.getAllDoctors();
    }

    async updateDoctor(doctor: DoctorDtoType, originalDoctorId: string): Promise<DoctorDtoType> {
        return await this.doctorRepository.updateDoctor(doctor, originalDoctorId);
    }

    async deleteDoctor(doctor_id: string): Promise<void> {
        return await this.doctorRepository.deleteDoctor(doctor_id);
    }
}

export { DoctorsService };


