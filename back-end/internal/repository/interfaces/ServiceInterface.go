package interfaces

import "ql-pkham/back-end/internal/models"

type ServiceInterface interface {
	GetAll() ([]models.Services, error)
	Create(service models.Services) error
	Update(id int, service models.Services) (models.Services, error)
	Delete(id int) error
}
