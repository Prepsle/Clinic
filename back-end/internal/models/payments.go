package models

import "time"

type Payments struct {
	PaymentID        int        `json:"payments_id" db:"payments_id"`
	MedicalRecordsID int        `json:"medical_records_id" db:"medical_records_id"`
	TotalAmount      *string    `json:"total_amount" db:"total_amount"`
	PaidAmount       *string    `json:"paid_amount" db:"paid_amount"`
	ChangeAmount     *string    `json:"change_amount" db:"change_amount"`
	PaymentMethod    *string    `json:"payments_method" db:"payments_method"`
	CreateAt         *time.Time `json:"create_at" db:"create_at"`

	MedicalRecords    *MedicalRecords     `json:"medicalrecords"`
	MedicalServices   []MedicalServices   `json:"medical_services"`
	MedicalPrescribes []MedicalPrescribes `json:"medical_prescribes"`
	ServicesTotal     *string             `json:"total_princes_services"`
	PrescribesTotal   *string             `json:"total_princes_prescribes"`
}
