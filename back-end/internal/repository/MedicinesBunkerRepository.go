package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type MedicinesBunkerRepository struct {
	db *sqlx.DB
}

func NewMedicinesBunkerRepository(db *sqlx.DB) interfaces.MedicinesBunkerInterface {
	return &MedicinesBunkerRepository{db: db}
}

func (mbr *MedicinesBunkerRepository) GetAll() ([]models.MedicinesBunker, error) {
	var Medicinesbunker []models.MedicinesBunker
	query := `SELECT mb.medicines_bunker_id, mb.medicines_bunker_code, mb.medicines_bunker_quantity,
	 		mb.medicines_bunker_usedate, mb.medicines_bunker_status, mb.prescribes_id, mb.create_at,
			pr.prescribes_id "prescribes.prescribes_id",
			pr.prescribes_name "prescribes.prescribes_name",
			pr.prescribes_code "prescribes.prescribes_code"
			FROM medicines_bunker mb
			INNER JOIN prescribes pr ON pr.prescribes_id = mb.prescribes_id`
	err := mbr.db.Select(&Medicinesbunker, query)
	if err != nil {
		return nil, err
	}
	return Medicinesbunker, nil
}

func (mbr *MedicinesBunkerRepository) CreateBunker(medicinesBunker models.MedicinesBunker) error {
	tx, err := mbr.db.Beginx()
	if err != nil {
		return err
	}

	defer func() {
		if mbr := recover(); mbr != nil {
			tx.Rollback()
		}
	}()

	query := `INSERT INTO medicines_bunker (medicines_bunker_code, prescribes_id, medicines_bunker_quantity, medicines_bunker_usedate, create_at)
			VALUES (:medicines_bunker_code, :prescribes_id, :medicines_bunker_quantity, :medicines_bunker_usedate, :create_at)`
	_, err = tx.NamedExec(query, medicinesBunker)
	if err != nil {
		tx.Rollback()
		return err
	}

	return tx.Commit()
}

func (mbr *MedicinesBunkerRepository) DeleteBunker(id int) error {
	query := `DELETE FROM medicines_bunker
				WHERE medicines_bunker_id = ?`
	_, err := mbr.db.Exec(query, id)
	return err
}

func (mbr *MedicinesBunkerRepository) UpdateBunker(id int, medicinesBunker models.MedicinesBunker) (models.MedicinesBunker, error) {
	tx, err := mbr.db.Beginx()
	if err != nil {
		return models.MedicinesBunker{}, err
	}

	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	medicinesBunker.MedicinesBunkerID = id

	query := `UPDATE medicines_bunker
			SET 
				medicines_bunker_code = :medicines_bunker_code,
				prescribes_id = :prescribes_id,
				medicines_bunker_quantity = :medicines_bunker_quantity,
				medicines_bunker_usedate = :medicines_bunker_usedate,
				create_at = :create_at
			WHERE
				medicines_bunker_id = :medicines_bunker_id;`
	_, err = tx.NamedExec(query, medicinesBunker)
	if err != nil {
		return models.MedicinesBunker{}, err
	}

	if err := tx.Commit(); err != nil {
		tx.Rollback()
		return models.MedicinesBunker{}, err
	}
	return medicinesBunker, nil
}
