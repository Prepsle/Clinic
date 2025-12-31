package models

type MedicalServices struct {
	MedicalServicesID      int     `json:"medical_services_id" db:"medical_services_id"`
	MedicalRecordsID       int     `json:"medical_records_id" db:"medical_records_id"`
	ServicesID             int     `json:"services_id" db:"services_id"`
	MedicalServicesPrinces *string `json:"medical_services_princes" db:"medical_services_princes"`
	MedicalServicesStatus  string  `json:"medical_services_status" db:"medical_services_status"`

	MedicalRecords *MedicalRecords `json:"medical_records"`
	Services       *Services       `json:"services"`
}
