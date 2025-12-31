package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"strconv"

	"github.com/gin-gonic/gin"
)

type PaymentHandlers struct {
	repo interfaces.PaymentInterface
}

func NewPaymentHandlers(repo interfaces.PaymentInterface) *PaymentHandlers {
	return &PaymentHandlers{repo: repo}
}

func (ph *PaymentHandlers) CreatePayment(c *gin.Context) {
	var payment models.Payments
	if err := c.ShouldBindJSON(&payment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}

	err := ph.repo.CreatePayment(payment)
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Thanh toán thành công",
		"data":    payment,
	})
}

func (ph *PaymentHandlers) GetByRecords(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
		return
	}
	patients, err := ph.repo.GetByRecords(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, patients)
}

func (ph *PaymentHandlers) GetAll(c *gin.Context) {
	payment, err := ph.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, payment)
}
