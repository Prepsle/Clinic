package models

type PatientsCountByDate struct {
	Date  string `json:"date" db:"date"`
	Count int    `json:"count" db:"count"`
}
