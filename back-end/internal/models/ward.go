package models

import (
	"database/sql/driver"
	"encoding/json"
	"fmt"
)

type Ward struct {
	WardID     int    `json:"ward_id" db:"ward_id"`
	WardName   string `json:"ward_name" db:"ward_name"`
	WardCode   string `json:"ward_code" db:"ward_code"`
	ProvinceID int    `json:"province_id" db:"province_id"`

	Province *Province `json:"province"`
}

type Wards []Ward

func (w *Wards) Scan(src interface{}) error {
	bytes, ok := src.([]byte)
	if !ok {
		return fmt.Errorf("invalid type for wards, expect []byte got %T", src)
	}
	return json.Unmarshal(bytes, w)
}

func (w Wards) Value() (driver.Value, error) {
	return json.Marshal(w)
}
