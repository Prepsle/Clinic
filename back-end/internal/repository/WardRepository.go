package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type WardRepository struct {
	db *sqlx.DB
}

func NewWardRepository(db *sqlx.DB) interfaces.WardInterface {
	return &WardRepository{db: db}
}

func (w *WardRepository) GetAll() ([]models.Ward, error) {
	var ward []models.Ward
	query := `SELECT w.ward_id, w.ward_name, w.ward_code, w.province_id, 
				p.province_id "province.province_id", 
				p.province_name "province.province_name", 
				p.province_code "province.province_code" 
				FROM ward w
				INNER JOIN province p ON w.province_id = p.province_id`
	err := w.db.Select(&ward, query)
	if err != nil {
		return nil, err
	}
	return ward, nil
}
