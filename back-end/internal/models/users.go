package models

type Users struct {
	UserID        int     `json:"users_id" db:"users_id"`
	UsersName     string  `json:"users_name" db:"users_name"`
	UsersPassword string  `json:"users_password" db:"users_password"`
	UsersStatus   *string `json:"users_status" db:"users_status"`
	UsersPhone    string  `json:"users_phone" db:"users_phone"`
	UsersRole     string  `json:"users_role" db:"users_role"`
}
