package models

type PaymentsMedicinesItem struct {
	PaymentsMedicinesItemID int     `json:"payments_medicines_item_id" db:"payments_medicines_item_id"`
	PaymentID               int     `json:"payments_id" db:"payments_id"`
	MedicalPrescribesID     int     `json:"medical_prescribes_id" db:"medical_prescribes_id"`
	Quantity                int     `json:"quantity" db:"quantity"`
	TotalPrinces            float64 `json:"total_princes" db:"total_princes"`

	Payments          *Payments          `json:"payments"`
	MedicalPrescribes *MedicalPrescribes `json:"medical_prescribes"`
}
