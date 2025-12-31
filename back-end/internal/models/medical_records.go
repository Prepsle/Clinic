package models

import "time"

type MedicalRecords struct {
	MedicalRecordsID     int        `json:"medical_records_id" db:"medical_records_id"`
	PatientsID           int        `json:"patients_id" db:"patients_id"`
	MedicalRecordsCode   string     `json:"medical_records_code" db:"medical_records_code"`
	MedicalRecordsDate   *time.Time `json:"medical_records_date" db:"medical_records_date"`
	MedicalRecordsMMHG   *int       `json:"medical_records_mmHg" db:"medical_records_mmHg"` //huyết áp
	MedicalRecordsH      *int       `json:"medical_records_h" db:"medical_records_h"`       //chiều cao
	MedicalRecordsKG     *int       `json:"medical_records_kg" db:"medical_records_kg"`     //cân nặng
	MedicalRecordsBPM    *int       `json:"medical_records_bpm" db:"medical_records_bpm"`   //nhịp tim
	MedicalRecordsResult *string    `json:"medical_records_result" db:"medical_records_result"`

	Patients *Patients `json:"patients"`
}
