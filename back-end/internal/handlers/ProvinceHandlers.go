package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type ProvinceHandlers struct {
	repo interfaces.ProvinceInterface
}

func NewProvinceHandlers(repo interfaces.ProvinceInterface) *ProvinceHandlers {
	return &ProvinceHandlers{repo: repo}
}

func (p *ProvinceHandlers) GetAll(c *gin.Context) {
	province, err := p.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"err": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, province)
	}
}

func (p *ProvinceHandlers) GetWard(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
		return
	}
	province, err := p.repo.GetWard(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"err": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, province)
	}
}
