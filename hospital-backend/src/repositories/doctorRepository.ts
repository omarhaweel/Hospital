import type { Pool } from 'pg';
import pool from '../config/database.js';
import type { DoctorDtoType } from '../dtos/DoctorDto.js';


class DoctorRepository {
    constructor(private pool: Pool) {}

    async createDoctor(doctor: DoctorDtoType): Promise<DoctorDtoType> {
        const query = 'INSERT INTO doctors (doctor_id, first_name, last_name, speciality, department, email) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
        try {   
            const result = await this.pool.query(query, [doctor.doctor_id, doctor.first_name, doctor.last_name, doctor.speciality, doctor.department, doctor.email]);
            if (!result.rows || result.rows.length === 0) {
                throw new Error('Failed to create doctor - no data returned');
            }
            const createdDoctor = result.rows[0];
            console.log('Doctor created successfully:', { id: createdDoctor.id, email: createdDoctor.email });
            return createdDoctor;
        } catch (error) {
            console.error('Error in createDoctor:', error);
            throw new Error('Failed to create doctor');
        }
    }

    async getDoctorByDoctorId(doctor_id: string): Promise<DoctorDtoType> {
        const query = 'SELECT * FROM doctors WHERE doctor_id = $1';
        const result = await this.pool.query(query, [doctor_id]);
        return result.rows[0];
    }
}

export { DoctorRepository };