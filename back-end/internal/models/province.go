package models

type Province struct {
	ProvinceID   int    `json:"province_id" db:"province_id"`
	ProvinceName string `json:"province_name" db:"province_name"`
	ProvinceCode string `json:"province_code" db:"province_code"`

	Wards Wards `json:"wards" db:"wards"`
}
