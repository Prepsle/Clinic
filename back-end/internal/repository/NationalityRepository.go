package repository

import (
	"ql-pkham/back-end/internal/models"

	"github.com/jmoiron/sqlx"
)

type NationalityRepository struct {
	db *sqlx.DB
}

func NewNationalityRepository(db *sqlx.DB) *NationalityRepository {
	return &NationalityRepository{db: db}
}

func (nr *NationalityRepository) GetAll() ([]models.Nationality, error) {
	var nationalities []models.Nationality
	query := `SELECT * FROM nationality`
	err := nr.db.Select(&nationalities, query)
	if err != nil {
		return nil, err
	}
	return nationalities, nil
}
