package repository

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"time"

	"github.com/jmoiron/sqlx"
)

type UserRepository struct {
	db *sqlx.DB
}

func NewUserRepository(db *sqlx.DB) interfaces.UserInterface {
	return &UserRepository{db: db}
}

func (ur *UserRepository) GetAll() ([]models.Users, error) {
	var users []models.Users
	query := `SELECT * FROM users`
	err := ur.db.Select(&users, query)
	if err != nil {
		return nil, err
	}
	return users, nil
}

// TODO:kiểm tra user(thiếu phần mã hóa hash rồi check)
func (ur *UserRepository) FindByUser(id int, password string) (*models.Users, error) {
	var user models.Users
	query := `SELECT * FROM users WHERE users_id = ? AND users_password = ?`
	err := ur.db.Get(&user, query, id, password)
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (ur *UserRepository) FindUserByID(id int) (*models.Users, error) {
	var user models.Users
	query := "SELECT users_id, users_name, users_role FROM users WHERE users_id = ?"
	err := ur.db.Get(&user, query, id)

	if err != nil {
		return nil, err
	}

	return &user, nil
}

func (ur *UserRepository) FindByRefres(id int) (*models.UserRefreshToken, error) {
	var refreshtoken models.UserRefreshToken
	query := `SELECT user_refreshtoken_id, user_refreshtoken.users_id FROM user_refreshtoken
			 INNER JOIN users ON user_refreshtoken.users_id = users.users_id
			 Where user_refreshtoken.users_id = ?`
	err := ur.db.Get(&refreshtoken, query, id)
	if err != nil {
		return nil, err
	}
	return &refreshtoken, nil
}

func (ur *UserRepository) CreateRefreshToken(userID int, token string, exp time.Time) error {
	query := `INSERT INTO user_refreshtoken (users_id, refresh_token, time_expired) VALUES (?, ?, ?)`
	_, err := ur.db.Exec(query, userID, token, exp)
	return err
}

func (ur *UserRepository) CreateUser(user models.Users) error {
	query := `INSERT INTO users (users_name, users_password, users_phone, users_role) 
				VALUES (:users_name, :users_password, :users_phone, :users_role)`
	_, err := ur.db.NamedExec(query, user)
	if err != nil {
		return err
	}
	return nil
}

func (ur *UserRepository) UpdateUser(id int, user models.Users) (models.Users, error) {
	user.UserID = id
	query := `UPDATE users SET users_name = :users_name, users_password = :users_password, users_phone = :users_phone, users_role = :users_role 
				WHERE users_id = :users_id`
	_, err := ur.db.NamedExec(query, user)
	if err != nil {
		return models.Users{}, err
	}
	return user, nil
}

func (ur *UserRepository) DeleteUser(id int) error {
	query := `DELETE FROM users
				WHERE users_id = ?`
	_, err := ur.db.Exec(query, id)
	return err
}
