package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/jmoiron/sqlx"
)

type PaymentRepository struct {
	db *sqlx.DB
}

func NewPaymentRepository(db *sqlx.DB) interfaces.PaymentInterface {
	return &PaymentRepository{db: db}
}

func (pr *PaymentRepository) GetAll() ([]models.Payments, error) {
	var payment []models.Payments
	query := `SELECT 
				pm.payments_id, pm.medical_records_id, pm.total_amount, pm.change_amount, pm.paid_amount, pm.payments_method, pm.create_at,
				mr.medical_records_id "medicalrecords.medical_records_id",
				mr.medical_records_code "medicalrecords.medical_records_code",
				mr.patients_id "medicalrecords.patients_id",
				mr.medical_records_date "medicalrecords.medical_records_date",
				p.patients_name "medicalrecords.patients.patients_name",
				p.patients_identify "medicalrecords.patients.patients_identify"
			FROM payments pm
			INNER JOIN medical_records mr ON mr.medical_records_id = pm.medical_records_id
			INNER JOIN patients p ON p.patients_id = mr.patients_id`
	err := pr.db.Select(&payment, query)
	if err != nil {
		return nil, err
	}
	return payment, nil
}

func (pr *PaymentRepository) GetByRecords(id int) ([]models.Payments, error) {
	var payment []models.Payments
	query := `SELECT 
				pm.payments_id, pm.medical_records_id, pm.total_amount, pm.change_amount, pm.paid_amount, pm.payments_method, pm.create_at,
				mr.medical_records_id "medicalrecords.medical_records_id",
				mr.medical_records_code "medicalrecords.medical_records_code",
				mr.patients_id "medicalrecords.patients_id",
				mr.medical_records_date "medicalrecords.medical_records_date",
				p.patients_name "medicalrecords.patients.patients_name",
				p.patients_identify "medicalrecords.patients.patients_identify"
			FROM payments pm
			INNER JOIN medical_records mr ON mr.medical_records_id = pm.medical_records_id
			INNER JOIN patients p ON p.patients_id = mr.patients_id
			WHERE pm.medical_records_id = ?`
	err := pr.db.Select(&payment, query, id)
	if err != nil {
		return nil, err
	}
	return payment, nil
}

func (pr *PaymentRepository) CreatePayment(payment models.Payments) error {

	tx, err := pr.db.Beginx()
	if err != nil {
		return err
	}

	query := `INSERT INTO payments (medical_records_id, total_amount, paid_amount, change_amount, 
            payments_method, create_at) 
        VALUES (:medical_records_id, :total_amount, :paid_amount, :change_amount, 
            :payments_method, :create_at)`
	result, err := tx.NamedExec(query, payment)

	if err != nil {
		tx.Rollback()
		return err
	}

	paymentID, _ := result.LastInsertId()

	// 2. Insert chi tiết dịch vụ
	for _, sItem := range payment.MedicalServices {

		params := map[string]interface{}{
			"payments_id":         paymentID,
			"medical_services_id": sItem.MedicalServicesID,
			"total_princes":       sItem.MedicalServicesPrinces,
		}

		query := `INSERT INTO payments_services_item (payments_id, medical_services_id, total_princes)
            VALUES (:payments_id, :medical_services_id, :total_princes)`
		_, err := tx.NamedExec(query, params)
		if err != nil {
			tx.Rollback()
			return err
		}
	}

	// 3. Insert chi tiết thuốc
	for _, pItem := range payment.MedicalPrescribes {

		price := 0
		quantity := 0

		if pItem.MedicalPrescribesPrinces != nil {
			price, _ = strconv.Atoi(*pItem.MedicalPrescribesPrinces)
		}

		if pItem.MedicalPrescribesQuantity != nil {
			quantity = *pItem.MedicalPrescribesQuantity
		}

		total := price * quantity

		params := map[string]interface{}{
			"payments_id":           paymentID,
			"medical_prescribes_id": pItem.MedicalPrescribesID,
			"quantity":              quantity,
			"total_princes":         total,
		}

		query := `INSERT INTO payments_medicines_item (payments_id, medical_prescribes_id, quantity, total_princes)
            VALUES (:payments_id, :medical_prescribes_id, :quantity, :total_princes)`
		_, err := tx.NamedExec(query, params)
		if err != nil {
			tx.Rollback()
			return err
		}
	}

	return tx.Commit()
}
