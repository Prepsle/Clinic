package interfaces

import "ql-pkham/back-end/internal/models"

type MedicinesBunkerInterface interface {
	GetAll() ([]models.MedicinesBunker, error)
	CreateBunker(medicinesBunker models.MedicinesBunker) error
	DeleteBunker(id int) error
	UpdateBunker(id int, medicinesBunker models.MedicinesBunker) (models.MedicinesBunker, error)
}
