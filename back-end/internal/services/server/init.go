package server

import (
	"ql-pkham/back-end/internal/config"
	"ql-pkham/back-end/internal/handlers"
	"ql-pkham/back-end/internal/repository"
	"ql-pkham/back-end/internal/services/auth"

	"github.com/jmoiron/sqlx"
)

type InitService struct {
	Config *config.Config

	PatientHandlers           *handlers.PatientHandlers
	NationHandlers            *handlers.NationHandlers
	ProvinceHandlers          *handlers.ProvinceHandlers
	WardHandlers              *handlers.WardHandlers
	NationalityHandlers       *handlers.NationalityHandlers
	MedicalRecordHandlers     *handlers.MedicalRecordHandlers
	ServicesHandlers          *handlers.ServicesHandlers
	MedicalServiceHandlers    *handlers.MedicalServiceHandlers
	PrescribeHandlers         *handlers.PrescribeHandlers
	MedicalPrescribesHandlers *handlers.MedicalPrescribesHandlers
	UserHandlers              *handlers.UserHandlers
	MedicinesBunkerHandlers   *handlers.MedicinesBunkerHandlers
	PaymentHandlers           *handlers.PaymentHandlers
}

func InitHandlers(db *sqlx.DB, cfg *config.Config) *InitService {
	// Khởi tạo repository
	PatientRepository := repository.NewPatientsRepository(db)
	NationRepository := repository.NewNationRepository(db)
	ProvinceRepository := repository.NewProvinceRepository(db)
	WardRepository := repository.NewWardRepository(db)
	NationalityRepository := repository.NewNationalityRepository(db)
	MedicalRecordRepository := repository.NewMedicalRecordRepository(db)
	ServicesRepository := repository.NewServiceRepository(db)
	MedicalServiceRepository := repository.NewMedicalServiceRepository(db)
	PrescribeRepository := repository.NewPrescribeRepository(db)
	MedicalPrescribesRepository := repository.NewMedicalPrescribesRepository(db)
	UserRepository := repository.NewUserRepository(db)
	MedicinesBunkerRepository := repository.NewMedicinesBunkerRepository(db)
	PaymentRepository := repository.NewPaymentRepository(db)

	//khởi tạo service
	authService := auth.NewAuthService(cfg)

	//Khởi tạo handlers
	PatientHandlers := handlers.NewPatientHandlers(PatientRepository)
	NationHandlers := handlers.NewNationHandlers(NationRepository)
	ProvinceHandlers := handlers.NewProvinceHandlers(ProvinceRepository)
	WardHandlers := handlers.NewWardHandlers(WardRepository)
	NationalityHandlers := handlers.NewNationalityHandlers(NationalityRepository)
	MedicalRecordHandlers := handlers.NewMedicalRecordHandlers(MedicalRecordRepository)
	ServicesHandlers := handlers.NewServicesHandlers(ServicesRepository)
	MedicalServiceHandlers := handlers.NewMedicalServiceHandlers(MedicalServiceRepository)
	PrescribeHandlers := handlers.NewPrescribeHandlers(PrescribeRepository)
	MedicalPrescribesHandlers := handlers.NewMedicalPrescribesHandlers(MedicalPrescribesRepository)
	UserHandlers := handlers.NewUserHandlers(UserRepository, authService)
	MedicinesBunkerHandlers := handlers.NewMedicinesBunkerHandlers(MedicinesBunkerRepository)
	PaymentHandlers := handlers.NewPaymentHandlers(PaymentRepository)

	return &InitService{
		Config:                    cfg,
		PatientHandlers:           PatientHandlers,
		NationHandlers:            NationHandlers,
		ProvinceHandlers:          ProvinceHandlers,
		WardHandlers:              WardHandlers,
		NationalityHandlers:       NationalityHandlers,
		MedicalRecordHandlers:     MedicalRecordHandlers,
		ServicesHandlers:          ServicesHandlers,
		MedicalServiceHandlers:    MedicalServiceHandlers,
		PrescribeHandlers:         PrescribeHandlers,
		MedicalPrescribesHandlers: MedicalPrescribesHandlers,
		UserHandlers:              UserHandlers,
		MedicinesBunkerHandlers:   MedicinesBunkerHandlers,
		PaymentHandlers:           PaymentHandlers,
	}
}
