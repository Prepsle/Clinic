package models

type MedicalPrescribes struct {
	MedicalPrescribesID       int     `json:"medical_prescribes_id" db:"medical_prescribes_id"`
	MedicalRecordsID          int     `json:"medical_records_id" db:"medical_records_id"`
	PrescribesID              int     `json:"prescribes_id" db:"prescribes_id"`
	MedicalPrescribesPrinces  *string `json:"medical_prescribes_princes" db:"medical_prescribes_princes"`
	MedicalPrescribesStatus   *string `json:"medical_prescribes_status" db:"medical_prescribes_status"`
	MedicalPrescribesQuantity *int    `json:"medical_prescribes_quantity" db:"medical_prescribes_quantity"`

	MedicalRecords *MedicalRecords `json:"medical_records"`
	Prescribes     *Prescribes     `json:"prescribes"`
}
