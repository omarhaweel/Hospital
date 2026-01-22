import type { Pool } from 'pg';
import type { NurseDtoType } from '../dtos/NurseDto.js';


class NurseRepository {
    constructor(private pool: Pool) {}

    async createNurse(nurse: NurseDtoType): Promise<NurseDtoType> {
        const query = 'INSERT INTO nurses (nurse_id, first_name, last_name, speciality, department, email) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
        const result = await this.pool.query(query, [nurse.nurse_id, nurse.first_name, nurse.last_name, nurse.speciality, nurse.department, nurse.email]);
        return result.rows[0];
    }

    async getNurseByNurseId(nurse_id: string): Promise<NurseDtoType> {
        const query = 'SELECT * FROM nurses WHERE nurse_id = $1';
        const result = await this.pool.query(query, [nurse_id]);
        return result.rows[0];
    }
}

export { NurseRepository };