package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	AppPort   string
	DBHost    string
	DBUser    string
	DBPass    string
	DBName    string
	DBPort    string
	JWTSecret string
}

// LoadConfig đọc file .env và map vào struct
func LoadConfig() *Config {
	// Load file .env (nếu có)
	err := godotenv.Load()
	if err != nil {
		log.Println("⚠️ Không tìm thấy .env, dùng biến ENV hệ thống")
	}

	return &Config{
		AppPort:   getEnv("APP_PORT"),
		DBHost:    getEnv("DB_HOST"),
		DBUser:    getEnv("DB_USER"),
		DBPass:    getEnv("DB_PASS"),
		DBName:    getEnv("DB_NAME"),
		DBPort:    getEnv("DB_PORT"),
		JWTSecret: getEnv("JWT_SECRET"),
	}
}

// Hàm lấy ENV, nếu không có thì dùng fallback
func getEnv(key string) string {
	v := os.Getenv(key)
	if v == "" {
		log.Fatalf("❌ Thiếu biến môi trường: %s", key)
	}
	return v
}
