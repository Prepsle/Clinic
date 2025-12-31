package models

type Nationality struct {
	NationalityID   int    `json:"nationality_id" db:"nationality_id"`
	NationalityName string `json:"nationality_name" db:"nationality_name"`
	NationalityCode string `json:"nationality_code" db:"nationality_code"`
}
