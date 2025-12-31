package models

import "time"

type UserRefreshToken struct {
	UserRefreshTokenID int       `json:"user_refreshtoken_id" db:"user_refreshtoken_id"`
	UsersID            int       `json:"users_id" db:"users_id"`
	RefreshToken       string    `json:"refresh_token" db:"refresh_token"`
	TimeExpired        time.Time `json:"time_expired" db:"time_expired"`
}
