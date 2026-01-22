import { PatientRepository } from '../repositories/patientRepository.js';
import type { PatientDtoType } from '../dtos/PatientDto.js';
import pool from '../config/database.js';

class PatientsService {
    private patientRepository = new PatientRepository(pool);

    async createPatient(patient: PatientDtoType): Promise<PatientDtoType> {
        return this.patientRepository.createPatient(patient);
    }

    async getPatientByPatientId(patient_id: string): Promise<PatientDtoType> {
        return this.patientRepository.getPatientByPatientId(patient_id);
    }
}

export { PatientsService };