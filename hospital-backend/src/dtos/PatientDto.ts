export interface PatientDto {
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
    email: string;
    admission_date: string;
    status: string;
}

export type PatientDtoType = PatientDto;