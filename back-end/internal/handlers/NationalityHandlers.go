package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/repository"

	"github.com/gin-gonic/gin"
)

type NationalityHandlers struct {
	repo *repository.NationalityRepository
}

func NewNationalityHandlers(repo *repository.NationalityRepository) *NationalityHandlers {
	return &NationalityHandlers{repo: repo}
}

func (nh *NationalityHandlers) GetAll(c *gin.Context) {
	nationality, err := nh.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"err": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, nationality)
	}
}
