package interfaces

import "ql-pkham/back-end/internal/models"

type PrescribeInterface interface {
	GetAll() ([]models.Prescribes, error)
	Create(prescribe models.Prescribes) error
	Update(id int, prescribe models.Prescribes) (models.Prescribes, error)
	Delete(id int) error
}
