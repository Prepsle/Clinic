package models

import "time"

type Patients struct {
	PatientsID        int        `json:"patients_id" db:"patients_id"`               //id
	WardID            int        `json:"ward_id" db:"ward_id"`                       //mã phường
	NationID          int        `json:"nation_id" db:"nation_id"`                   //mã dân tộc
	NationalityID     int        `json:"nationality_id" db:"nationality_id"`         //mã quốc tịch
	PatientsNumber    string     `json:"patients_number" db:"patients_number"`       //số thứ tự gọi bệnh
	PatientsName      string     `json:"patients_name" db:"patients_name"`           //tên bệnh nhân
	PatientsIdentify  string     `json:"patients_identify" db:"patients_identify"`   //CCCD
	PatientsBird      string     `json:"patients_bird" db:"patients_bird"`           //ngày sinh
	PatientsGender    string     `json:"patients_gender" db:"patients_gender"`       //giới tính
	PatientsJob       *string    `json:"patients_job" db:"patients_job"`             //nghề nghiệp
	PatientsWorkplace *string    `json:"patients_workplace" db:"patients_workplace"` //nơi làm việc
	PatientsReason    *string    `json:"patients_reasion" db:"patients_reasion"`     //lý do đến khám
	PatientsFromto    *int       `json:"patients_fromto" db:"patients_fromto"`       //den bang gi
	PatientsDatetime  *time.Time `json:"patients_datetime" db:"patients_datetime"`
	PatientsPhone     string     `json:"patients_phone" db:"patients_phone"`

	Nation      *Nation      `json:"nation"`
	Ward        *Ward        `json:"ward"`
	Nationality *Nationality `json:"nationality"`
}
