package repository

import (
	"fmt"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"time"

	"github.com/jmoiron/sqlx"
)

type PatientRepository struct {
	db *sqlx.DB
}

type PatientsCountByDate struct {
	Date  string `json:"date"`
	Count int    `json:"count"`
}

func NewPatientsRepository(db *sqlx.DB) interfaces.PatientInterface {
	return &PatientRepository{db: db}
}

func (r *PatientRepository) GetAll() ([]models.Patients, error) {
	var patients []models.Patients
	query := `SELECT 
    	p.patients_id, p.ward_id, p.nation_id,
    	p.nationality_id, p.patients_number, p.patients_name, p.patients_datetime,
    	p.patients_identify, p.patients_bird, p.patients_gender, p.patients_phone,
    	p.patients_job, p.patients_workplace, p.patients_reasion, p.patients_fromto, 
    	n.nation_id   "nation.nation_id",
    	n.nation_name "nation.nation_name",
    	n.nation_code "nation.nation_code",
		w.ward_id   "ward.ward_id",
    	w.ward_name "ward.ward_name",
    	w.ward_code "ward.ward_code",
		pr.province_id   "ward.province.province_id",
    	pr.province_name "ward.province.province_name",
    	pr.province_code "ward.province.province_code",
		na.nationality_id   "nationality.nationality_id",
    	na.nationality_name "nationality.nationality_name",
    	na.nationality_code "nationality.nationality_code"
	FROM patients p
	INNER JOIN nation n ON p.nation_id = n.nation_id
	INNER JOIN ward w ON p.ward_id = w.ward_id
	INNER JOIN nationality na ON p.nationality_id = na.nationality_id
	INNER JOIN province pr   ON w.province_id = pr.province_id`
	err := r.db.Select(&patients, query)
	if err != nil {
		return nil, err
	}
	return patients, nil
}

func (r *PatientRepository) GetByID(id int) (*models.Patients, error) {
	var patients models.Patients
	query := `SELECT 
    	p.patients_id, p.ward_id, p.nation_id,
    	p.nationality_id, p.patients_number, p.patients_name, p.patients_datetime,
    	p.patients_identify, p.patients_bird, p.patients_gender, p.patients_phone,
    	p.patients_job, p.patients_workplace, p.patients_reasion, p.patients_fromto, 
    	n.nation_id   "nation.nation_id",
    	n.nation_name "nation.nation_name",
    	n.nation_code "nation.nation_code",
		w.ward_id   "ward.ward_id",
    	w.ward_name "ward.ward_name",
    	w.ward_code "ward.ward_code",
		pr.province_id   "ward.province.province_id",
    	pr.province_name "ward.province.province_name",
    	pr.province_code "ward.province.province_code",
		na.nationality_id   "nationality.nationality_id",
    	na.nationality_name "nationality.nationality_name",
    	na.nationality_code "nationality.nationality_code"
	FROM patients p
	INNER JOIN nation n ON p.nation_id = n.nation_id
	INNER JOIN ward w ON p.ward_id = w.ward_id
	INNER JOIN nationality na ON p.nationality_id = na.nationality_id
	INNER JOIN province pr   ON w.province_id = pr.province_id
	WHERE p.patients_id = ?`
	err := r.db.Get(&patients, query, id)
	if err != nil {
		return nil, err
	}
	return &patients, nil
}

func (r *PatientRepository) CreatePatient(patients models.Patients) error {
	tx, err := r.db.Beginx()
	if err != nil {
		return err
	}

	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()
	//kiểm tra căn cước
	var exists int
	checkQuery := `SELECT COUNT(1) FROM patients 
					WHERE TRIM(patients_identify) = TRIM(?)
					FOR UPDATE`
	err = tx.Get(&exists, checkQuery, patients.PatientsIdentify)
	if err != nil {
		tx.Rollback()
		return fmt.Errorf("lỗi khi kiểm tra căn cước: %w", err)
	}
	if exists > 0 {
		tx.Rollback()
		return fmt.Errorf("căn cước %s đã tồn tại", patients.PatientsIdentify)
	}

	//sinh tự động số tt
	now := time.Now()
	prefix := fmt.Sprintf("%02d%02d", now.Day(), now.Month())

	var lastNumber string
	queryMax := `SELECT patients_number FROM patients 
					WHERE patients_number LIKE ? ORDER BY patients_number DESC LIMIT 1
					FOR UPDATE`
	err = tx.Get(&lastNumber, queryMax, prefix+"%")

	seq := 1
	if err == nil && len(lastNumber) > len(prefix) {
		var num int
		fmt.Sscanf(lastNumber[len(prefix):], "%d", &num)
		seq = num + 1
	}

	patients.PatientsNumber = fmt.Sprintf("%s%04d", prefix, seq)

	query := `INSERT INTO patients (ward_id, nation_id, nationality_id,
	          patients_number, patients_name, patients_identify, patients_bird,
	          patients_gender, patients_job, patients_workplace, patients_reasion,
	          patients_fromto, patients_phone, patients_datetime)
	          VALUES (:ward_id, :nation_id, :nationality_id,
	          :patients_number, :patients_name, :patients_identify, :patients_bird,
	          :patients_gender, :patients_job, :patients_workplace, :patients_reasion,
	          :patients_fromto, :patients_phone, :patients_datetime)`
	_, err = tx.NamedExec(query, patients)
	if err != nil {
		tx.Rollback()
		return err
	}

	return tx.Commit()
}

func (r *PatientRepository) UpdatePatient(id int, patients models.Patients) (models.Patients, error) {
	tx, err := r.db.Beginx()
	if err != nil {
		return models.Patients{}, err
	}

	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	patients.PatientsID = id

	query := `UPDATE patients
			 SET ward_id = :ward_id, nation_id = :nation_id, nationality_id = :nationality_id, patients_number = :patients_number, 
			 patients_name = :patients_name, patients_identify = :patients_identify, patients_bird = :patients_bird, patients_gender = :patients_gender, 
			 patients_job = :patients_job, patients_workplace = :patients_workplace, patients_reasion = :patients_reasion, patients_fromto = :patients_fromto,
			 patients_phone = :patients_phone, patients_datetime = :patients_datetime
			 WHERE patients_id = :patients_id`
	_, err = tx.NamedExec(query, patients)
	if err != nil {
		return models.Patients{}, err
	}

	if err := tx.Commit(); err != nil {
		tx.Rollback()
		return models.Patients{}, err
	}
	return patients, nil
}

func (r *PatientRepository) DeletePatient(id int) error {
	query := `DELETE FROM patients
				WHERE patients_id = ?`
	_, err := r.db.Exec(query, id)
	return err
}

func (r *PatientRepository) GetCountByDate() ([]models.PatientsCountByDate, error) {
	var result []models.PatientsCountByDate

	query := `
        SELECT 
            DATE(patients_datetime) AS date,
            COUNT(*) AS count
        FROM patients
        GROUP BY DATE(patients_datetime)
        ORDER BY DATE(patients_datetime);
    `

	err := r.db.Select(&result, query)
	if err != nil {
		return nil, err
	}

	return result, nil
}

func (r *PatientRepository) GetByDate(date string) ([]models.Patients, error) {
	var patients []models.Patients
	query := `SELECT 
		p.patients_id, p.patients_number, p.patients_name, p.patients_datetime,
		p.patients_identify, p.patients_bird, p.patients_gender, p.patients_phone,
		p.patients_job
		FROM patients p
		WHERE DATE(p.patients_datetime) = ?`
	err := r.db.Select(&patients, query, date)
	if err != nil {
		return nil, err
	}
	return patients, nil
}
