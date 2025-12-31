package interfaces

import "ql-pkham/back-end/internal/models"

type MedicalRecordInterface interface {
	GetAll() ([]models.MedicalRecords, error)
	GetByID(id int) (*models.MedicalRecords, error)
	CreateMedicalRecords(medicalrecords models.MedicalRecords) error
	UpdateMedicalRecords(id int, medicalrecords models.MedicalRecords) (models.MedicalRecords, error)
	DeleteMedicalRecords(id int) error
	GetRecordsUnpaid() ([]models.MedicalRecords, error)
}
