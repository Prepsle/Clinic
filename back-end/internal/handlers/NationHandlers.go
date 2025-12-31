package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/repository/interfaces"

	"github.com/gin-gonic/gin"
)

type NationHandlers struct {
	repo interfaces.NationInterface
}

func NewNationHandlers(repo interfaces.NationInterface) *NationHandlers {
	return &NationHandlers{repo: repo}
}

func (n *NationHandlers) GetAll(c *gin.Context) {
	nation, err := n.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"err": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, nation)
	}
}
