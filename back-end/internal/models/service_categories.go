package models

type ServiceCategories struct {
	ServiceCategoriesID   int    `json:"service_categories_id" db:"service_categories_id"`
	ServiceCategoriesName string `json:"service_categories_name" db:"service_categories_name"`

	Servicess Servicess `json:"services" db:"services"`
}
