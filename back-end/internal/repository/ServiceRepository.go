package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/jmoiron/sqlx"
)

type ServiceRepository struct {
	db *sqlx.DB
}

func NewServiceRepository(db *sqlx.DB) interfaces.ServiceInterface {
	return &ServiceRepository{db: db}
}

func (sr *ServiceRepository) GetAll() ([]models.Services, error) {
	var services []models.Services
	query := `SELECT se.services_id, se.services_code, se.services_name, se.services_prices, se.services_unit, se.service_categories_id,
				sc.service_categories_id "servicecategories.service_categories_id",
				sc.service_categories_name "servicecategories.service_categories_name"
			FROM services se
			INNER JOIN service_categories sc ON se.service_categories_id = sc.service_categories_id`
	err := sr.db.Select(&services, query)
	if err != nil {
		return nil, err
	}
	return services, nil
}

func (sr *ServiceRepository) Create(service models.Services) error {
	query := `INSERT INTO services (services_code, services_name, services_prices, services_unit, service_categories_id)
			  VALUES (:services_code, :services_name, :services_prices, :services_unit, 1)`
	_, err := sr.db.NamedExec(query, service)
	if err != nil {
		return err
	}
	return nil
}

func (sr *ServiceRepository) Update(id int, service models.Services) (models.Services, error) {
	service.ServicesID = id
	query := `UPDATE services
			  SET services_code = :services_code, services_name = :services_name, services_prices = :services_prices, services_unit = :services_unit, service_categories_id = 1
			  WHERE services_id = :services_id`
	_, err := sr.db.NamedExec(query, service)
	if err != nil {
		return models.Services{}, err
	}
	return service, nil
}

func (sr *ServiceRepository) Delete(id int) error {
	query := `DELETE FROM services WHERE services_id = ?`
	_, err := sr.db.Exec(query, id)
	return err
}
