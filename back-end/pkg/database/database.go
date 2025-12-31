package database

import (
	"fmt"
	"log"

	"ql-pkham/back-end/internal/config"

	_ "github.com/go-sql-driver/mysql"
	"github.com/jmoiron/sqlx"
)

var DB *sqlx.DB

// InitMySQL khởi tạo kết nối MySQL dựa trên config
func InitMySQL(cfg *config.Config) {
	dsn := fmt.Sprintf(
		"%s:%s@tcp(%s:%s)/%s?parseTime=true",
		cfg.DBUser,
		cfg.DBPass,
		cfg.DBHost,
		cfg.DBPort,
		cfg.DBName,
	)

	var err error
	DB, err = sqlx.Open("mysql", dsn)
	if err != nil {
		log.Fatalf("Không thể mở kết nối DB: %v", err)
	}

	// Kiểm tra kết nối
	if err = DB.Ping(); err != nil {
		log.Fatalf("Không thể ping DB: %v", err)
	}

	fmt.Println("Kết nối MySQL thành công")
}
