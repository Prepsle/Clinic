package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type NationRepository struct {
	db *sqlx.DB
}

func NewNationRepository(db *sqlx.DB) interfaces.NationInterface {
	return &NationRepository{db: db}
}

func (r *NationRepository) GetAll() ([]models.Nation, error) {
	var nation []models.Nation
	err := r.db.Select(&nation, "SELECT * FROM nation")
	if err != nil {
		return nil, err
	}
	return nation, nil
}
