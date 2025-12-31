package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/gin-gonic/gin"
)

type WardHandlers struct {
	repo interfaces.WardInterface
}

func NewWardHandlers(repo interfaces.WardInterface) *WardHandlers {
	return &WardHandlers{repo: repo}
}

func (w *WardHandlers) GetAll(c *gin.Context) {
	ward, err := w.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"err": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, ward)
	}
}
