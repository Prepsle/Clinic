package handlers

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type MedicalPrescribesHandlers struct {
	repo interfaces.MedicalPrescribesInterface
}

func NewMedicalPrescribesHandlers(repo interfaces.MedicalPrescribesInterface) *MedicalPrescribesHandlers {
	return &MedicalPrescribesHandlers{repo: repo}
}

func (mp *MedicalPrescribesHandlers) GetByRecord(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(400, gin.H{"error": "Không tìm thấy danh sách thuốc"})
		return
	}

	medicalPrescribes, err := mp.repo.GetByRecords(ids)
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, medicalPrescribes)
}

func (mp *MedicalPrescribesHandlers) CreateMedicalPrescribes(c *gin.Context) {
	var medicalprescribes []models.MedicalPrescribes
	if err := c.ShouldBind(&medicalprescribes); err != nil {
		c.JSON(400, gin.H{"Errors": "Lỗi dữ liệu không đúng định dạng"})
		return
	}

	err := mp.repo.CreateMedicalPrescribes(medicalprescribes)
	if err != nil {
		c.JSON(500, gin.H{"Errors": err.Error()})
		return
	}
	c.JSON(201, medicalprescribes)
}

func (mp *MedicalPrescribesHandlers) DeleteMedicalPrescribes(c *gin.Context) {
	mrid := c.Param("medical_records_id")
	pcid := c.Param("prescribes_id")

	mrID, err := strconv.Atoi(mrid)
	if err != nil {
		c.JSON(400, gin.H{"error": "không có id khám chữa bệnh"})
		return
	}

	pcID, err := strconv.Atoi(pcid)
	if err != nil {
		c.JSON(400, gin.H{"error": "Không có id của dịch vụ"})
		return
	}

	err = mp.repo.DeleteMedicalPrescribes(mrID, pcID)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, "Xóa thành công")
}
