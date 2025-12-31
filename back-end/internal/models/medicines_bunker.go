package models

import "time"

type MedicinesBunker struct {
	MedicinesBunkerID       int        `json:"medicines_bunker_id" db:"medicines_bunker_id"`
	MedicinesBunkerCode     string     `json:"medicines_bunker_code" db:"medicines_bunker_code"`
	PrescribesID            int        `json:"prescribes_id" db:"prescribes_id"`
	MedicinesBunkerQuantity int        `json:"medicines_bunker_quantity" db:"medicines_bunker_quantity"`
	MedicinesBunkerUsedate  *time.Time `json:"medicines_bunker_usedate" db:"medicines_bunker_usedate"`
	MedicinesBunkerStatus   *string    `json:"medicines_bunker_status" db:"medicines_bunker_status"`
	CreateAt                *time.Time `json:"create_at" db:"create_at"`

	Prescribes *Prescribes `json:"prescribes"`
}
