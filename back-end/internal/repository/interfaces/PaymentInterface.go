package interfaces

import "ql-pkham/back-end/internal/models"

type PaymentInterface interface {
	GetAll() ([]models.Payments, error)
	GetByRecords(id int) ([]models.Payments, error)
	CreatePayment(payment models.Payments) error
}
