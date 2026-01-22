export interface PatientEntity {
    id: number;
    patient_id: string;
    first_name: string;
    last_name: string;
    gender: string;
    date_of_birth: string;
    phone_number: string;
    address: string;
    city: string;
    state: string;
    zip_code: string;
}

export type PatientEntityType = PatientEntity;