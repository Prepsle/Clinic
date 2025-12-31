package routes

import (
	_ "net/http"

	"github.com/gin-gonic/gin"

	"ql-pkham/back-end/internal/middleware"
	"ql-pkham/back-end/internal/services/server"
)

func SetupRoutes(InitService *server.InitService) *gin.Engine {
	r := gin.Default()
	jwtMw := middleware.NewJWTMiddleware(InitService.Config)
	api := r.Group("/api")
	{
		//login
		api.POST("/login", InitService.UserHandlers.Login)
		//refresh-token để lấy access-token
		api.POST("/refresh", InitService.UserHandlers.RefreshToken)

		api.Use(jwtMw.AuthMiddleware())
		//nation
		api.GET("/nations", InitService.NationHandlers.GetAll)
		//province
		api.GET("/provinces", InitService.ProvinceHandlers.GetAll)
		api.GET("/provinces/:id", InitService.ProvinceHandlers.GetWard)
		//ward
		api.GET("/wards", InitService.WardHandlers.GetAll)
		//nationality
		api.GET("/nationalities", InitService.NationalityHandlers.GetAll)
		//services
		service := api.Group("/services")
		{
			service.POST("", InitService.ServicesHandlers.Create)
			service.PUT("/:id", InitService.ServicesHandlers.Update)
			service.DELETE("/:id", InitService.ServicesHandlers.Delete)
			service.GET("", InitService.ServicesHandlers.GetAll)
		}
		//prescribes
		prescribes := api.Group("/prescribes")
		{
			prescribes.GET("", InitService.PrescribeHandlers.GetAll)
			prescribes.POST("", InitService.PrescribeHandlers.Create)
			prescribes.PUT("/:id", InitService.PrescribeHandlers.Update)
			prescribes.DELETE("/:id", InitService.PrescribeHandlers.Delete)
		}
		//patients
		patients := api.Group("/patients")
		{
			patients.GET("", InitService.PatientHandlers.GetAll)
			patients.GET("/:id", InitService.PatientHandlers.GetByID)
			patients.POST("", InitService.PatientHandlers.CreatePatient)
			patients.PUT("/:id", InitService.PatientHandlers.UpdatePatient)
			patients.DELETE("/:id", InitService.PatientHandlers.DeletePatient)
			patients.GET("/getcount", jwtMw.RequireRole("admin"), InitService.PatientHandlers.GetPatientsCountByDate)
			patients.GET("/date/:date", InitService.PatientHandlers.GetByDate)
		}

		//medical_service
		medicalservices := api.Group("/medicalservices")
		{
			medicalservices.GET("/:id", InitService.MedicalServiceHandlers.GetByRecord)
			medicalservices.POST("", InitService.MedicalServiceHandlers.CreateMedicalService)
			medicalservices.DELETE("/:medical_records_id/:services_id", InitService.MedicalServiceHandlers.DeleteMedicalService)
		}

		//medical_records
		records := api.Group("/records")
		{
			records.GET("", InitService.MedicalRecordHandlers.GetAll)
			records.GET("/:id", InitService.MedicalRecordHandlers.GetByID)
			records.POST("", InitService.MedicalRecordHandlers.CreateMedicalRecords)
			records.PUT("/:id", InitService.MedicalRecordHandlers.UpdateMedicalRecords)
			records.DELETE("/:id", InitService.MedicalRecordHandlers.DeleteMedicalRecords)
			records.GET("/unpaid", InitService.MedicalRecordHandlers.GetRecordsUnpaid)
		}

		//medical_prescribes
		medicalPrescribes := api.Group("/medicalprescribes")
		{
			medicalPrescribes.GET("/:id", InitService.MedicalPrescribesHandlers.GetByRecord)
			medicalPrescribes.POST("", InitService.MedicalPrescribesHandlers.CreateMedicalPrescribes)
			medicalPrescribes.DELETE("/:medical_records_id/:prescribes_id", InitService.MedicalPrescribesHandlers.DeleteMedicalPrescribes)
		}

		//bunker
		bunker := api.Group("/bunkers")
		{
			bunker.GET("", InitService.MedicinesBunkerHandlers.GetAll)
			bunker.POST("", InitService.MedicinesBunkerHandlers.CreateBunker)
			bunker.DELETE("/:id", InitService.MedicinesBunkerHandlers.DeleteBunker)
			bunker.PUT("/:id", InitService.MedicinesBunkerHandlers.UpdateBunker)
		}
		//payment
		api.POST("/payment", InitService.PaymentHandlers.CreatePayment)
		api.GET("/payment/:id", InitService.PaymentHandlers.GetByRecords)
		api.GET("/payment", InitService.PaymentHandlers.GetAll)
		//users
		user := api.Group("users", jwtMw.RequireRole("admin"))
		{
			user.GET("", InitService.UserHandlers.GetAll)
			user.POST("", InitService.UserHandlers.CreateUser)
			user.PUT("/:id", InitService.UserHandlers.UpdateUser)
			user.DELETE("/:id", InitService.UserHandlers.DeletePatient)
		}
	}

	return r
}
