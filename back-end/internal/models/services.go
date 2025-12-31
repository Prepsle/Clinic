package models

import (
	"database/sql/driver"
	"encoding/json"
	"fmt"
)

type Services struct {
	ServicesID          int    `json:"services_id" db:"services_id"`
	ServicesCode        string `json:"services_code" db:"services_code"`
	ServicesName        string `json:"services_name" db:"services_name"`
	ServicesPrices      string `json:"services_prices" db:"services_prices"`
	ServicesUnit        string `json:"services_unit" db:"services_unit"`
	ServiceCategoriesID int    `json:"service_categories_id" db:"service_categories_id"`

	ServiceCategories *ServiceCategories `json:"servicecategories"`
}

type Servicess []Services

func (w *Servicess) Scan(src interface{}) error {
	bytes, ok := src.([]byte)
	if !ok {
		return fmt.Errorf("invalid type for Services, expect []byte got %T", src)
	}
	return json.Unmarshal(bytes, w)
}

func (w Servicess) Value() (driver.Value, error) {
	return json.Marshal(w)
}
