import type { Pool } from 'pg';
import type { PatientDtoType } from '../dtos/PatientDto.js';


class PatientRepository {
    constructor(private pool: Pool) {}

    async createPatient(patient: PatientDtoType): Promise<PatientDtoType> {
        const query = 'INSERT INTO patients (patient_id, first_name, last_name, gender, date_of_birth, phone_number, address, city, state, zip_code, email, admission_date, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *';
        const result = await this.pool.query(query, [patient.patient_id, patient.first_name, patient.last_name, patient.gender, patient.date_of_birth, patient.phone_number, patient.address, patient.city, patient.state, patient.zip_code, patient.email, patient.admission_date, patient.status]);
        return result.rows[0];
    }

    async getPatientByPatientId(patient_id: string): Promise<PatientDtoType> {
        const query = 'SELECT * FROM patients WHERE patient_id = $1';
        const result = await this.pool.query(query, [patient_id]);
        return result.rows[0];
    }
}

export { PatientRepository };

