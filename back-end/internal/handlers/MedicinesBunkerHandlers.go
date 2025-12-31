package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type MedicinesBunkerHandlers struct {
	repo interfaces.MedicinesBunkerInterface
}

func NewMedicinesBunkerHandlers(repo interfaces.MedicinesBunkerInterface) *MedicinesBunkerHandlers {
	return &MedicinesBunkerHandlers{repo: repo}
}

func (mbh MedicinesBunkerHandlers) GetAll(c *gin.Context) {
	medicinesBunker, err := mbh.repo.GetAll()
	if err != nil {
		c.JSON(500, gin.H{"err": err.Error()})
		return
	} else {
		c.JSON(200, medicinesBunker)
	}
}

func (mbh MedicinesBunkerHandlers) CreateBunker(c *gin.Context) {
	var medicalbunker models.MedicinesBunker
	if err := c.ShouldBind(&medicalbunker); err != nil {
		c.JSON(400, gin.H{"Errors": "Lỗi dữ liệu không đúng định dạng"})
		return
	}
	err := mbh.repo.CreateBunker(medicalbunker)
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(201, medicalbunker)
}

func (mbh MedicinesBunkerHandlers) DeleteBunker(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid id"})
		return
	}

	err = mbh.repo.DeleteBunker(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, "Xóa thành công")
}

func (mbh MedicinesBunkerHandlers) UpdateBunker(c *gin.Context) {
	var medicinesBunker models.MedicinesBunker

	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID không hợp lệ"})
		return
	}
	if err := c.ShouldBind(&medicinesBunker); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}

	medicinesbunker, err := mbh.repo.UpdateBunker(ids, medicinesBunker)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, medicinesbunker)
}
