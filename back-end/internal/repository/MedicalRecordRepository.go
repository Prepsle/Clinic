package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type MedicalRecordRepository struct {
	db *sqlx.DB
}

func NewMedicalRecordRepository(db *sqlx.DB) interfaces.MedicalRecordInterface {
	return &MedicalRecordRepository{db: db}
}

func (r *MedicalRecordRepository) GetAll() ([]models.MedicalRecords, error) {
	var medicalrecords []models.MedicalRecords
	query := `SELECT 
				mr.medical_records_id, mr.medical_records_code, mr.medical_records_date,mr.patients_id,mr.medical_records_result,
				mr.medical_records_mmHg, mr.medical_records_h, mr.medical_records_kg, mr.medical_records_bpm,
				p.patients_id "patients.patients_id",
				p.patients_name "patients.patients_name",
				p.patients_identify "patients.patients_identify",
				p.patients_datetime "patients.patients_datetime"
			FROM medical_records mr
			INNER JOIN patients p ON p.patients_id = mr.patients_id `
	err := r.db.Select(&medicalrecords, query)
	if err != nil {
		return nil, err
	}
	return medicalrecords, nil
}

func (r *MedicalRecordRepository) GetByID(id int) (*models.MedicalRecords, error) {
	var medicalrecords models.MedicalRecords
	query := `SELECT 
				mr.medical_records_id, mr.medical_records_code, mr.medical_records_date,mr.patients_id,mr.medical_records_result,
				mr.medical_records_mmHg, mr.medical_records_h, mr.medical_records_kg, mr.medical_records_bpm,
				p.patients_id "patients.patients_id",
				p.patients_name "patients.patients_name",
				p.patients_identify "patients.patients_identify",
				p.patients_datetime "patients.patients_datetime",
				p.patients_phone "patients.patients_phone",
				p.patients_gender "patients.patients_gender",
				p.patients_bird "patients.patients_bird"
			FROM medical_records mr
			INNER JOIN patients p ON p.patients_id = mr.patients_id
			WHERE medical_records_code = ?`
	err := r.db.Get(&medicalrecords, query, id)
	if err != nil {
		return nil, err
	}
	return &medicalrecords, nil
}

func (r *MedicalRecordRepository) GetRecordsUnpaid() ([]models.MedicalRecords, error) {
	var medicalrecords []models.MedicalRecords
	query := `
		SELECT 
			mr.medical_records_id,
			mr.medical_records_code,
			mr.medical_records_date,
			mr.patients_id,
			mr.medical_records_result,
			mr.medical_records_mmHg,
			mr.medical_records_h,
			mr.medical_records_kg,
			mr.medical_records_bpm,

			p.patients_id        "patients.patients_id",
			p.patients_name      "patients.patients_name",
			p.patients_identify  "patients.patients_identify",
			p.patients_datetime  "patients.patients_datetime",
			p.patients_phone     "patients.patients_phone",
			p.patients_gender    "patients.patients_gender",
			p.patients_bird      "patients.patients_bird"

		FROM medical_records mr
		INNER JOIN patients p 
			ON p.patients_id = mr.patients_id
		LEFT JOIN payments pay 
			ON mr.medical_records_id = pay.medical_records_id
		WHERE pay.medical_records_id IS NULL
	`
	err := r.db.Select(&medicalrecords, query)
	if err != nil {
		return nil, err
	}
	return medicalrecords, nil
}

func (r *MedicalRecordRepository) CreateMedicalRecords(medicalrecord models.MedicalRecords) error {
	//khởi tạo 1 transaction_DB
	tx, err := r.db.Beginx()
	if err != nil {
		return err
	}

	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	query := `INSERT INTO medical_records (patients_id, medical_records_date, medical_records_mmHg, 
				medical_records_h, medical_records_kg, medical_records_bpm, medical_records_result)
				VALUES (:patients_id, :medical_records_date, :medical_records_mmHg,
					:medical_records_h, :medical_records_kg, :medical_records_bpm, :medical_records_result)`
	_, err = tx.NamedExec(query, medicalrecord)
	if err != nil {
		tx.Rollback()
		return err
	}

	return tx.Commit()
}

func (r *MedicalRecordRepository) UpdateMedicalRecords(id int, medicalrecords models.MedicalRecords) (models.MedicalRecords, error) {
	medicalrecords.MedicalRecordsID = id

	query := `UPDATE medical_records
			SET patients_id = :patients_id, medical_records_code = :medical_records_code, medical_records_date = :medical_records_date, 
			medical_records_mmHg = :medical_records_mmHg, medical_records_h = :medical_records_h, medical_records_kg = :medical_records_kg,
			medical_records_bpm = :medical_records_bpm, medical_records_result = :medical_records_result
			WHERE medical_records_code = :medical_records_code`
	_, err := r.db.NamedExec(query, medicalrecords)
	if err != nil {
		return models.MedicalRecords{}, err
	}
	return medicalrecords, nil
}

func (r *MedicalRecordRepository) DeleteMedicalRecords(id int) error {
	query := `DELETE FROM medical_records
			WHERE medical_records_id = ?`
	_, err := r.db.Exec(query, id)
	return err
}
