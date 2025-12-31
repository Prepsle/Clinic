package interfaces

import "ql-pkham/back-end/internal/models"

type PatientInterface interface {
	GetAll() ([]models.Patients, error)
	GetByID(id int) (*models.Patients, error)
	GetByDate(date string) ([]models.Patients, error)
	CreatePatient(patients models.Patients) error
	UpdatePatient(id int, patients models.Patients) (models.Patients, error)
	DeletePatient(id int) error
	GetCountByDate() ([]models.PatientsCountByDate, error)
}
