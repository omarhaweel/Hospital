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

    async getAllDoctors(): Promise<DoctorDtoType[]> {
        const query = 'SELECT * FROM doctors';
        const result = await this.pool.query(query);
        return result.rows;
    }

    async updateDoctor(doctor: DoctorDtoType, originalDoctorId: string): Promise<DoctorDtoType> {
        // If doctor_id changed, update it along with other fields
        if (doctor.doctor_id !== originalDoctorId) {
            const query = 'UPDATE doctors SET doctor_id = $1, first_name = $2, last_name = $3, speciality = $4, department = $5, email = $6 WHERE doctor_id = $7 RETURNING *';
            const result = await this.pool.query(query, [doctor.doctor_id, doctor.first_name, doctor.last_name, doctor.speciality, doctor.department, doctor.email, originalDoctorId]);
            return result.rows[0];
        } else {
            // If doctor_id didn't change, just update other fields
            const query = 'UPDATE doctors SET first_name = $1, last_name = $2, speciality = $3, department = $4, email = $5 WHERE doctor_id = $6 RETURNING *';
            const result = await this.pool.query(query, [doctor.first_name, doctor.last_name, doctor.speciality, doctor.department, doctor.email, doctor.doctor_id]);
            return result.rows[0];
        }
    }

    async deleteDoctor(doctor_id: string): Promise<void> {
        const query = 'DELETE FROM doctors WHERE doctor_id = $1';
        await this.pool.query(query, [doctor_id]);
    }
}

export { DoctorRepository };