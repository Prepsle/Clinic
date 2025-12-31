package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type PatientHandlers struct {
	repo interfaces.PatientInterface
}

func NewPatientHandlers(repo interfaces.PatientInterface) *PatientHandlers {
	return &PatientHandlers{repo: repo}
}

func (p *PatientHandlers) GetAll(c *gin.Context) {
	patients, err := p.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, patients)
}

func (p *PatientHandlers) GetByID(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
		return
	}
	patients, err := p.repo.GetByID(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, patients)
}

func (p *PatientHandlers) CreatePatient(c *gin.Context) {
	var patient models.Patients
	if err := c.ShouldBind(&patient); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}
	err := p.repo.CreatePatient(patient)
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Patient created successfully",
		"data":    patient,
	})
}

func (p *PatientHandlers) UpdatePatient(c *gin.Context) {
	var patient models.Patients

	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID không hợp lệ"})
		return
	}
	if err := c.ShouldBind(&patient); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}

	patient, err = p.repo.UpdatePatient(ids, patient)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, patient)
}

func (p *PatientHandlers) DeletePatient(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid id"})
		return
	}

	err = p.repo.DeletePatient(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, "Xóa thành công")
}

func (p *PatientHandlers) GetPatientsCountByDate(c *gin.Context) {
	data, err := p.repo.GetCountByDate()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, data)
}

func (p *PatientHandlers) GetByDate(c *gin.Context) {
	date := c.Param("date")
	patients, err := p.repo.GetByDate(date)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, patients)
}
