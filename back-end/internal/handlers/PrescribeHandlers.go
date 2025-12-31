package handlers

import (
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type PrescribeHandlers struct {
	repo interfaces.PrescribeInterface
}

func NewPrescribeHandlers(repo interfaces.PrescribeInterface) *PrescribeHandlers {
	return &PrescribeHandlers{repo: repo}
}

func (ph *PrescribeHandlers) GetAll(c *gin.Context) {
	prescribes, err := ph.repo.GetAll()
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, prescribes)
}

func (ph *PrescribeHandlers) Create(c *gin.Context) {
	var prescribe models.Prescribes
	if err := c.ShouldBindJSON(&prescribe); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	err := ph.repo.Create(prescribe)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(201, gin.H{"message": "Thêm thành công"})
}

func (ph *PrescribeHandlers) Update(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(400, gin.H{"error": "ID không hợp lệ"})
		return
	}
	var prescribe models.Prescribes
	if err := c.ShouldBindJSON(&prescribe); err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	updatedPrescribe, err := ph.repo.Update(ids, prescribe)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, updatedPrescribe)
}

func (ph *PrescribeHandlers) Delete(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(400, gin.H{"error": "ID không hợp lệ"})
		return
	}
	err = ph.repo.Delete(ids)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": "Xóa thành công"})
}
