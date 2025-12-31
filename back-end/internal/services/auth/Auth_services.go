package auth

import (
	"fmt"
	"ql-pkham/back-end/internal/config"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type AuthService struct {
	JWTSecret []byte
}

func NewAuthService(cfg *config.Config) *AuthService {
	return &AuthService{
		JWTSecret: []byte(cfg.JWTSecret),
	}
}

func (s *AuthService) GenerateAccessToken(userID int, role string) (string, error) {
	claims := jwt.MapClaims{
		"users_id": userID,
		"role":     role,
		"exp":      time.Now().Add(15 * time.Minute).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(s.JWTSecret)
}

func (s *AuthService) GenerateRefreshToken(userID int) (string, error) {
	expires := time.Now().Add(30 * 24 * time.Hour)
	claims := jwt.MapClaims{
		"users_id": userID,
		"exp":      expires.Unix(),
		"mfg":      time.Now(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(s.JWTSecret)
}

type RefreshClaims struct {
	UserID int `json:"users_id"`
	jwt.RegisteredClaims
}

func (s *AuthService) ParseRefresh(tokenString string) (*RefreshClaims, error) {
	token, err := jwt.ParseWithClaims(tokenString, &RefreshClaims{}, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("không cùng phương thức mã hóa: %v", token.Method.Alg())
		}
		return s.JWTSecret, nil
	})

	if err != nil {
		return nil, err
	}

	claims, ok := token.Claims.(*RefreshClaims)
	if !ok || !token.Valid {
		return nil, fmt.Errorf("refresh token không hợp lệ")
	}

	return claims, nil
}
