package interfaces

import (
	"ql-pkham/back-end/internal/models"
	"time"
)

type UserInterface interface {
	GetAll() ([]models.Users, error)
	FindByUser(id int, password string) (*models.Users, error)
	FindUserByID(id int) (*models.Users, error)
	FindByRefres(id int) (*models.UserRefreshToken, error)
	CreateRefreshToken(id int, token string, exp time.Time) error
	CreateUser(user models.Users) error
	UpdateUser(id int, user models.Users) (models.Users, error)
	DeleteUser(id int) error
}
