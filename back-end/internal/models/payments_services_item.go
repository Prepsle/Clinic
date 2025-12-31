package models

type PaymentsServicesItem struct {
	PaymentsServicesItemID int     `json:"payments_services_item_id" db:"payments_services_item_id"`
	PaymentsID             int     `json:"payments_id" db:"payments_id"`
	MedicalServicesID      int     `json:"medical_services_id" db:"medical_services_id"`
	TotalPrinces           *string `json:"total_princes" db:"total_princes"`

	Payments        *Payments        `json:"payments"`
	MedicalServices *MedicalServices `json:"medical_services"`
}
