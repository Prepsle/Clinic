package handlers

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type MedicalServiceHandlers struct {
	repo interfaces.MedicalServiceInterface
}

func NewMedicalServiceHandlers(repo interfaces.MedicalServiceInterface) *MedicalServiceHandlers {
	return &MedicalServiceHandlers{repo: repo}
}

func (ms *MedicalServiceHandlers) GetByRecord(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(400, gin.H{"error": "Không tìm thấy danh sách dịch vụ"})
		return
	}

	medicalservice, err := ms.repo.GetByRecord(ids)
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, medicalservice)
}

func (ms *MedicalServiceHandlers) CreateMedicalService(c *gin.Context) {
	var medicalservices []models.MedicalServices
	if err := c.ShouldBind(&medicalservices); err != nil {
		c.JSON(400, gin.H{"Errors": "Lỗi dữ liệu không đúng định dạng"})
		return
	}

	err := ms.repo.CreateMedicalService(medicalservices)
	if err != nil {
		c.JSON(500, gin.H{"Errors": err.Error()})
		return
	}
	c.JSON(201, medicalservices)
}

func (ms *MedicalServiceHandlers) DeleteMedicalService(c *gin.Context) {
	mrid := c.Param("medical_records_id")
	svid := c.Param("services_id")

	mrID, err := strconv.Atoi(mrid)
	if err != nil {
		c.JSON(400, gin.H{"error": "không có id khám chữa bệnh"})
		return
	}

	svID, err := strconv.Atoi(svid)
	if err != nil {
		c.JSON(400, gin.H{"error": "Không có id của dịch vụ"})
		return
	}

	err = ms.repo.DeleteMedicalService(mrID, svID)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, "Xóa thành công")
}
