package interfaces

import "ql-pkham/back-end/internal/models"

type MedicalServiceInterface interface {
	GetByRecord(id int) ([]models.MedicalServices, error)
	CreateMedicalService(MedicalService []models.MedicalServices) error
	DeleteMedicalService(id1 int, id2 int) error
	/*
		UpdateMedicalService(id int, MedicalService models.MedicalServices) (models.MedicalServices, error)
	*/
}
