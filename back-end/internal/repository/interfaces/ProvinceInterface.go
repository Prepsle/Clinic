package interfaces

import "ql-pkham/back-end/internal/models"

type ProvinceInterface interface {
	GetAll() ([]models.Province, error)
	GetWard(id int) ([]models.Province, error)
}
