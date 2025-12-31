package models

type Prescribes struct {
	PrescribesID      int    `json:"prescribes_id" db:"prescribes_id"`
	PrescribesName    string `json:"prescribes_name" db:"prescribes_name"`
	PrescribesPrinces string `json:"prescribes_princes" db:"prescribes_princes"`
	PrescribesDosage  string `json:"prescribes_dosage" db:"prescribes_dosage"`
	PrescribesCode    string `json:"prescribes_code" db:"prescribes_code"`
}
