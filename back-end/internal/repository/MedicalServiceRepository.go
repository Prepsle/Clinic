package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type MedicalServiceRepository struct {
	db *sqlx.DB
}

func NewMedicalServiceRepository(db *sqlx.DB) interfaces.MedicalServiceInterface {
	return &MedicalServiceRepository{db: db}
}

func (ms *MedicalServiceRepository) GetByRecord(id int) ([]models.MedicalServices, error) {
	var medicalservices []models.MedicalServices
	query := `SELECT ms.medical_services_id, ms.medical_records_id, ms.services_id, ms.medical_services_princes, ms.medical_services_status,
				sv.services_id "services.services_id",
				sv.services_code "services.services_code",
				sv.services_name "services.services_name",
				sv.services_prices "services.services_prices"
			FROM medical_services ms
			INNER JOIN medical_records mr ON mr.medical_records_id = ms.medical_records_id
			INNER JOIN services sv ON sv.services_id = ms.services_id 
			WHERE ms.medical_records_id = ?`
	err := ms.db.Select(&medicalservices, query, id)
	if err != nil {
		return nil, err
	}
	return medicalservices, nil
}

func (ms *MedicalServiceRepository) CreateMedicalService(medicalservices []models.MedicalServices) error {
	checkitem := func(recordsID, servicesID int) (bool, error) {
		var count int
		querycheck := `SELECT COUNT(*) FROM medical_services
			WHERE medical_records_id = ? AND services_id = ?`
		err := ms.db.Get(&count, querycheck, recordsID, servicesID)
		if err != nil {
			return false, err
		}
		return count > 0, nil
	}

	var newmedicalservices []models.MedicalServices
	for _, s := range medicalservices {
		exists, err := checkitem(s.MedicalRecordsID, s.ServicesID)
		if err != nil {
			return err
		}
		if !exists {
			newmedicalservices = append(newmedicalservices, s)
		}
	}

	if len(newmedicalservices) == 0 {
		return nil
	}

	tx, err := ms.db.Beginx()
	if err != nil {
		return err
	}

	defer func() {
		if ms := recover(); ms != nil {
			tx.Rollback()
		}
	}()

	query := `INSERT INTO medical_services (medical_records_id, services_id,
	          medical_services_princes, medical_services_status)
	          VALUES (:medical_records_id, :services_id,
	          :medical_services_princes, :medical_services_status)`
	_, err = tx.NamedExec(query, newmedicalservices)

	if err != nil {
		tx.Rollback()
		return err
	}
	return tx.Commit()
}

func (ms *MedicalServiceRepository) DeleteMedicalService(id1 int, id2 int) error {
	query := `DELETE FROM medical_services
				WHERE medical_records_id = ? AND services_id = ?`
	_, err := ms.db.Exec(query, id1, id2)
	return err
}
