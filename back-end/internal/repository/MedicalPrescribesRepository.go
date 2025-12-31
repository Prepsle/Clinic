package repository

import (
	"fmt"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type MedicalPrescribesRepository struct {
	db *sqlx.DB
}

func NewMedicalPrescribesRepository(db *sqlx.DB) interfaces.MedicalPrescribesInterface {
	return &MedicalPrescribesRepository{db: db}
}

func (mp *MedicalPrescribesRepository) GetByRecords(id int) ([]models.MedicalPrescribes, error) {
	var medicalprescribes []models.MedicalPrescribes
	query := `SELECT mp.medical_prescribes_id, mp.medical_records_id, mp.prescribes_id, mp.medical_prescribes_princes, mp.medical_prescribes_status, mp.medical_prescribes_quantity,
			pr.prescribes_id "prescribes.prescribes_id",
			pr.prescribes_name "prescribes.prescribes_name",
			pr.prescribes_princes "prescribes.prescribes_princes",
			pr.prescribes_dosage "prescribes.prescribes_dosage",
			pr.prescribes_code "prescribes.prescribes_code"
			FROM medical_prescribes mp
			INNER JOIN prescribes pr ON pr.prescribes_id = mp.prescribes_id
			INNER JOIN medical_records mr ON mr.medical_records_id = mp.medical_records_id
			WHERE mp.medical_records_id = ?`

	err := mp.db.Select(&medicalprescribes, query, id)
	if err != nil {
		return nil, err
	}
	return medicalprescribes, nil
}

func (mp *MedicalPrescribesRepository) CreateMedicalPrescribes(medicalprescribes []models.MedicalPrescribes) error {
	checkitem := func(recordsID, prescribesID int) (bool, error) {
		var count int
		querycheck := `SELECT COUNT(*) FROM medical_prescribes
			WHERE medical_records_id = ? AND prescribes_id = ?`
		err := mp.db.Get(&count, querycheck, recordsID, prescribesID)
		if err != nil {
			return false, err
		}
		return count > 0, nil
	}

	var newmedicalprescribes []models.MedicalPrescribes
	for _, s := range medicalprescribes {
		exists, err := checkitem(s.MedicalRecordsID, s.PrescribesID)
		if err != nil {
			return err
		}
		if !exists {
			newmedicalprescribes = append(newmedicalprescribes, s)
		}
	}

	if len(newmedicalprescribes) == 0 {
		return nil
	}

	tx, err := mp.db.Beginx()
	if err != nil {
		return err
	}

	defer func() {
		if ms := recover(); ms != nil {
			tx.Rollback()
		}
	}()

	query := `INSERT INTO medical_prescribes (medical_records_id, prescribes_id,
	          medical_prescribes_princes, medical_prescribes_status, medical_prescribes_quantity)
	          VALUES (:medical_records_id, :prescribes_id,
	          :medical_prescribes_princes, :medical_prescribes_status, :medical_prescribes_quantity)`
	_, err = tx.NamedExec(query, newmedicalprescribes)
	if err != nil {
		tx.Rollback()
		return err
	}
	//TODO: trừ số lượng khi thêm vào kho
	for _, s := range newmedicalprescribes {
		var bunkers []struct {
			ID       int `db:"medicines_bunker_id"`
			Quantity int `db:"medicines_bunker_quantity"`
		}

		queryBunker := `
			SELECT medicines_bunker_id, medicines_bunker_quantity 
			FROM medicines_bunker 
			WHERE prescribes_id = ?
			ORDER BY create_at ASC
		`
		err := tx.Select(&bunkers, queryBunker, s.PrescribesID)
		if err != nil {
			tx.Rollback()
			return err
		}

		total := 0
		for _, b := range bunkers {
			total += b.Quantity
		}
		if total < *s.MedicalPrescribesQuantity {
			tx.Rollback()
			return fmt.Errorf("không đủ thuốc %s trong kho", s.Prescribes.PrescribesName)
		}

		need := *s.MedicalPrescribesQuantity
		for _, p := range bunkers {
			if need <= 0 {
				break
			}

			if p.Quantity <= need {
				query := `UPDATE medicines_bunker SET medicines_bunker_quantity = 0, medicines_bunker_status = 'Hết hàng' WHERE medicines_bunker_id = ?`
				_, err := tx.Exec(query, p.ID)
				if err != nil {
					tx.Rollback()
					return err
				}
				need -= p.Quantity
			} else {
				query := `UPDATE medicines_bunker 
					 SET medicines_bunker_quantity = medicines_bunker_quantity - ? 
					 WHERE medicines_bunker_id = ?`
				_, err := tx.Exec(query, need, p.ID)
				if err != nil {
					tx.Rollback()
					return err
				}
				need = 0
			}
		}
	}
	return tx.Commit()
}

func (mp *MedicalPrescribesRepository) DeleteMedicalPrescribes(id1 int, id2 int) error {
	query := `DELETE FROM medical_prescribes
				WHERE medical_records_id = ? AND prescribes_id = ?`
	_, err := mp.db.Exec(query, id1, id2)
	return err
}
