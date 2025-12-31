package interfaces

import "ql-pkham/back-end/internal/models"

type MedicalPrescribesInterface interface {
	GetByRecords(id int) ([]models.MedicalPrescribes, error)
	CreateMedicalPrescribes(medicalprescribes []models.MedicalPrescribes) error
	DeleteMedicalPrescribes(id1 int, id2 int) error
}
