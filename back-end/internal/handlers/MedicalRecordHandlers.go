package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type MedicalRecordHandlers struct {
	repo interfaces.MedicalRecordInterface
}

func NewMedicalRecordHandlers(repo interfaces.MedicalRecordInterface) *MedicalRecordHandlers {
	return &MedicalRecordHandlers{repo: repo}
}

func (mr *MedicalRecordHandlers) GetAll(c *gin.Context) {
	medicalrecords, err := mr.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, medicalrecords)
}

func (mr *MedicalRecordHandlers) GetByID(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Sai mã KCB"})
		return
	}

	medicalrecords, err := mr.repo.GetByID(ids)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, medicalrecords)
}

func (mr *MedicalRecordHandlers) GetRecordsUnpaid(c *gin.Context) {
	medicalrecords, err := mr.repo.GetRecordsUnpaid()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, medicalrecords)
}

func (mr *MedicalRecordHandlers) CreateMedicalRecords(c *gin.Context) {
	var medicalrecords models.MedicalRecords
	if err := c.ShouldBind(&medicalrecords); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}
	err := mr.repo.CreateMedicalRecords(medicalrecords)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusCreated, gin.H{
		"massage": "Thêm thành công",
		"data":    medicalrecords,
	})
}

func (mr *MedicalRecordHandlers) UpdateMedicalRecords(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Không tìm thấy"})
		return
	}

	var medicalrecord models.MedicalRecords
	if err := c.ShouldBind(&medicalrecord); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Không đúng format JSON để gửi"})
		return
	}

	medicalrecord, err = mr.repo.UpdateMedicalRecords(ids, medicalrecord)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, medicalrecord)
}

func (mr *MedicalRecordHandlers) DeleteMedicalRecords(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Không tìm thấy"})
		return
	}

	err = mr.repo.DeleteMedicalRecords(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, "Xóa thành công")
}
