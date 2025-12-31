package interfaces

import "ql-pkham/back-end/internal/models"

type WardInterface interface {
	GetAll() ([]models.Ward, error)
}
