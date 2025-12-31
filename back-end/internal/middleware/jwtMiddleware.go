package middleware

import (
	"ql-pkham/back-end/internal/config"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type JwtMiddleware struct {
	JWTSecret []byte
}

func NewJWTMiddleware(cfg *config.Config) *JwtMiddleware {
	return &JwtMiddleware{
		JWTSecret: []byte(cfg.JWTSecret),
	}
}

func (jm *JwtMiddleware) AuthMiddleware() gin.HandlerFunc {
	return func(ctx *gin.Context) {
		authHeader := ctx.GetHeader("Authorization")

		if authHeader == "" {
			ctx.JSON(401, gin.H{"error": "Thiếu Authorization header"})
			ctx.Abort()
			return
		}

		if len(authHeader) <= 7 || authHeader[:7] != "Bearer " {
			ctx.JSON(401, gin.H{"error": "Sai định dạng Bearer token"})
			ctx.Abort()
			return
		}

		tokenString := authHeader[7:]

		token, err := jwt.Parse(tokenString, func(t *jwt.Token) (interface{}, error) {
			if _, ok := t.Method.(*jwt.SigningMethodHMAC); !ok {
				return nil, jwt.ErrSignatureInvalid
			}

			return jm.JWTSecret, nil
		})

		if err != nil || !token.Valid {
			ctx.JSON(401, gin.H{"error": "Token không hợp lệ"})
			ctx.Abort()
			return
		}

		claims, ok := token.Claims.(jwt.MapClaims)
		if !ok {
			ctx.JSON(401, gin.H{"error": "Không đọc được claims"})
			ctx.Abort()
			return
		}

		userIDFloat, ok := claims["users_id"].(float64)
		if !ok {
			ctx.JSON(401, gin.H{"error": "Token không chứa users_id"})
			ctx.Abort()
			return
		}

		role, ok := claims["role"].(string)
		if !ok {
			ctx.JSON(401, gin.H{"error": "Token không chứa role"})
			ctx.Abort()
			return
		}

		ctx.Set("role", role)
		ctx.Set("users_id", int(userIDFloat))
		ctx.Next()
	}
}

func (jm *JwtMiddleware) RequireRole(role ...string) gin.HandlerFunc {
	return func(ctx *gin.Context) {
		userRole, exists := ctx.Get("role")

		for _, r := range role {
			if userRole == r {
				ctx.Next()
				return
			}
		}

		if !exists {
			ctx.JSON(403, gin.H{"error": "Truy cập bị từ chối"})
			ctx.Abort()
			return
		}

		ctx.JSON(403, gin.H{"error": "Bạn không có quyền truy cập"})
		ctx.Abort()
	}
}
