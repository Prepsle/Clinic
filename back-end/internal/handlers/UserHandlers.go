package handlers

import (
	"net/http"
	"ql-pkham/back-end/internal/models"
	"ql-pkham/back-end/internal/repository/interfaces"
	"ql-pkham/back-end/internal/services/auth"
	"strconv"

	"github.com/gin-gonic/gin"
)

type UserHandlers struct {
	repo        interfaces.UserInterface
	authService *auth.AuthService
}

type LoginRequest struct {
	UserID        int    `json:"users_id"`
	UsersPassword string `json:"users_password"`
}

func NewUserHandlers(repo interfaces.UserInterface, authService *auth.AuthService) *UserHandlers {
	return &UserHandlers{
		repo:        repo,
		authService: authService,
	}
}

func (uh UserHandlers) Login(c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{"error": "Dữ liệu không hợp lệ"})
		return
	}

	user, err := uh.repo.FindByUser(req.UserID, req.UsersPassword)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}

	if user == nil {
		c.JSON(404, gin.H{"error": "User không tồn tại"})
		return
	}

	refresh, err := uh.authService.GenerateRefreshToken(req.UserID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Không thể tạo token"})
		return
	}

	token, err := uh.authService.GenerateAccessToken(req.UserID, user.UsersRole)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Không thể tạo token"})
		return
	}

	// Trả token và thông tin user
	c.JSON(http.StatusOK, gin.H{
		"access_token":  token,
		"user":          user,
		"refresh_token": refresh,
	})
}

func (uh UserHandlers) RefreshToken(c *gin.Context) {
	var req struct {
		RefreshToken string `json:"refresh_token"`
	}

	if err := c.ShouldBindJSON(&req); err != nil || req.RefreshToken == "" {
		c.JSON(401, gin.H{"error": "Token không hợp lệ"})
		return
	}

	claims, err := uh.authService.ParseRefresh(req.RefreshToken)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Refresh token không hợp lệ"})
		return
	}

	user, err := uh.repo.FindUserByID(claims.UserID)
	if err != nil || user == nil {
		c.JSON(404, gin.H{"error": "User không tồn tại"})
		return
	}

	access, err := uh.authService.GenerateAccessToken(user.UserID, user.UsersRole)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Không thể tạo access token"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"access_token": access,
	})
}

func (uh UserHandlers) GetAll(c *gin.Context) {
	users, err := uh.repo.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, users)
}

func (uh UserHandlers) CreateUser(c *gin.Context) {
	var user models.Users
	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}
	err := uh.repo.CreateUser(user)
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Thêm thành công",
		"data":    user,
	})
}

func (uh UserHandlers) UpdateUser(c *gin.Context) {
	var user models.Users

	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID không hợp lệ"})
		return
	}
	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON format: " + err.Error()})
		return
	}

	user, err = uh.repo.UpdateUser(ids, user)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, user)
}

func (uh UserHandlers) DeletePatient(c *gin.Context) {
	id := c.Param("id")
	ids, err := strconv.Atoi(id)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid id"})
		return
	}

	err = uh.repo.DeleteUser(ids)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, "Xóa thành công")
}
