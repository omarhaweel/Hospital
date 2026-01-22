export interface DoctorEntity {
    id: number;
    doctor_id: string;
    first_name: string;
    last_name: string;
    speciality: string;
    department: string;
    email: string;
}

export type DoctorEntityType = DoctorEntity;