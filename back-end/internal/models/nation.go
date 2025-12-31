package models

type Nation struct {
	NationID   int    `json:"nation_id" db:"nation_id"`
	NationName string `json:"nation_name" db:"nation_name"`
	NationCode string `json:"nation_code" db:"nation_code"`
}
