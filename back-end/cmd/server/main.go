package main

import (
	"log"
	"net/http"

	"ql-pkham/back-end/internal/config"
	"ql-pkham/back-end/internal/middleware"
	"ql-pkham/back-end/internal/services/routes"
	"ql-pkham/back-end/internal/services/server"
	"ql-pkham/back-end/pkg/database"
)

func main() {
	// Load config
	cfg := config.LoadConfig()
	database.InitMySQL(cfg)

	// Khởi tạo handler với repository
	appHandlers := server.InitHandlers(database.DB, cfg)

	// Load routes
	router := routes.SetupRoutes(appHandlers)
	handler := middleware.CorsMiddleware(router)

	// Chạy server
	addr := ":" + cfg.AppPort
	log.Fatal(http.ListenAndServe(addr, handler))
}
