package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type ProvinceRepository struct {
	db *sqlx.DB
}

func NewProvinceRepository(db *sqlx.DB) interfaces.ProvinceInterface {
	return &ProvinceRepository{db: db}
}

func (p *ProvinceRepository) GetAll() ([]models.Province, error) {
	var province []models.Province
	query := `SELECT * FROM province`
	err := p.db.Select(&province, query)
	if err != nil {
		return nil, err
	}
	return province, nil
}

func (p *ProvinceRepository) GetWard(id int) ([]models.Province, error) {
	var province []models.Province
	query := `SELECT 
				pr.province_id,
				pr.province_name,
				pr.province_code,
				JSON_ARRAYAGG(
					JSON_OBJECT(
						'ward_id', w.ward_id,
						'ward_name', w.ward_name,
						'ward_code', w.ward_code,
						'province_id', w.province_id
					)
				) AS wards
				FROM province pr
				LEFT JOIN ward w ON pr.province_id = w.province_id
				WHERE pr.province_id = ?
				GROUP BY pr.province_id;`
	err := p.db.Select(&province, query, id)
	if err != nil {
		return nil, err
	}
	return province, nil
}
