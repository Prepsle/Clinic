package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type PrescribeRepository struct {
	db *sqlx.DB
}

func NewPrescribeRepository(db *sqlx.DB) interfaces.PrescribeInterface {
	return &PrescribeRepository{db: db}
}

func (pr *PrescribeRepository) GetAll() ([]models.Prescribes, error) {
	var prescribes []models.Prescribes
	err := pr.db.Select(&prescribes, "SELECT * FROM prescribes")
	if err != nil {
		return nil, err
	}
	return prescribes, nil
}

func (pr *PrescribeRepository) Create(prescribe models.Prescribes) error {
	query := `INSERT INTO prescribes (prescribes_code, prescribes_name, prescribes_princes, prescribes_dosage)
			  VALUES (:prescribes_code, :prescribes_name, :prescribes_princes, :prescribes_dosage)`
	_, err := pr.db.NamedExec(query, prescribe)
	if err != nil {
		return err
	}
	return nil
}

func (pr *PrescribeRepository) Update(id int, prescribe models.Prescribes) (models.Prescribes, error) {
	prescribe.PrescribesID = id
	query := `UPDATE prescribes
			  SET prescribes_code = :prescribes_code, prescribes_name = :prescribes_name, prescribes_princes = :prescribes_princes, prescribes_dosage = :prescribes_dosage
			  WHERE prescribes_id = :prescribes_id`
	_, err := pr.db.NamedExec(query, prescribe)
	if err != nil {
		return models.Prescribes{}, err
	}
	return prescribe, nil
}

func (pr *PrescribeRepository) Delete(id int) error {
	query := `DELETE FROM prescribes WHERE prescribes_id = ?`
	_, err := pr.db.Exec(query, id)
	return err
}
