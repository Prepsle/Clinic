package interfaces

import "ql-pkham/back-end/internal/models"

type NationInterface interface {
	GetAll() ([]models.Nation, error)
}
