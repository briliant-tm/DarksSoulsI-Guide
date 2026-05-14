import { Router, Request, Response } from 'express';
import { UserService, RefreshTokenService } from '../services/userService';
import { TokenService } from '../services/tokenService';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

interface RegisterRequest extends Request {
  body: {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
  };
}

interface LoginRequest extends Request {
  body: {
    emailOrUsername: string;
    password: string;
  };
}

interface RefreshRequest extends Request {
  body: {
    refreshToken: string;
  };
}

// Register
router.post('/register', async (req: RegisterRequest, res: Response) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      res.status(400).json({
        success: false,
        error: 'Missing required fields',
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (password !== confirmPassword) {
      res.status(400).json({
        success: false,
        error: 'Passwords do not match',
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({
        success: false,
        error: 'Password must be at least 6 characters',
        timestamp: new Date().toISOString()
      });
      return;
    }

    if (username.length < 3) {
      res.status(400).json({
        success: false,
        error: 'Username must be at least 3 characters',
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Create user
    const user = await UserService.create({
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password
    });

    // Generate tokens
    const accessToken = TokenService.generateAccessToken(user.id, user.email, user.username);
    const refreshToken = TokenService.generateRefreshToken(user.id, user.email, user.username);
    
    // Store refresh token
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    RefreshTokenService.create(user.id, expiresAt);

    res.status(201).json({
      success: true,
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          createdAt: user.createdAt
        },
        accessToken,
        refreshToken,
        expiresIn: TokenService.getExpiryTime('access')
      },
      message: 'User registered successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Register error:', error);
    
    if (error.message.includes('already exists')) {
      res.status(400).json({
        success: false,
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return;
    }

    res.status(500).json({
      success: false,
      error: 'Registration failed',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Login
router.post('/login', async (req: LoginRequest, res: Response) => {
  try {
    const { emailOrUsername, password } = req.body;

    if (!emailOrUsername || !password) {
      res.status(400).json({
        success: false,
        error: 'Email/username and password are required',
        timestamp: new Date().toISOString()
      });
      return;
    }

    const user = await UserService.authenticate(emailOrUsername, password);

    if (!user) {
      res.status(401).json({
        success: false,
        error: 'Invalid credentials',
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Generate tokens
    const accessToken = TokenService.generateAccessToken(user.id, user.email, user.username);
    const refreshToken = TokenService.generateRefreshToken(user.id, user.email, user.username);
    
    // Store refresh token
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    RefreshTokenService.create(user.id, expiresAt);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          createdAt: user.createdAt
        },
        accessToken,
        refreshToken,
        expiresIn: TokenService.getExpiryTime('access')
      },
      message: 'Login successful',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Login error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Login failed',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Refresh token
router.post('/refresh', (req: RefreshRequest, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({
        success: false,
        error: 'Refresh token is required',
        timestamp: new Date().toISOString()
      });
      return;
    }

    const payload = TokenService.verifyRefreshToken(refreshToken);

    if (!payload) {
      res.status(401).json({
        success: false,
        error: 'Invalid or expired refresh token',
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Verify refresh token in database
    const isValid = RefreshTokenService.verify(payload.userId, refreshToken);

    if (!isValid) {
      res.status(401).json({
        success: false,
        error: 'Refresh token not found or expired',
        timestamp: new Date().toISOString()
      });
      return;
    }

    // Generate new access token
    const newAccessToken = TokenService.generateAccessToken(
      payload.userId,
      payload.email,
      payload.username
    );

    res.json({
      success: true,
      data: {
        accessToken: newAccessToken,
        expiresIn: TokenService.getExpiryTime('access')
      },
      message: 'Token refreshed successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Refresh error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Token refresh failed',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Logout
router.post('/logout', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    if (req.user?.userId) {
      RefreshTokenService.revokeAll(req.user.userId);
    }

    res.json({
      success: true,
      message: 'Logout successful',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Logout error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Logout failed',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Get current user
router.get('/me', authMiddleware, (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Unauthorized',
        timestamp: new Date().toISOString()
      });
      return;
    }

    const user = UserService.findById(req.user.userId);

    if (!user) {
      res.status(404).json({
        success: false,
        error: 'User not found',
        timestamp: new Date().toISOString()
      });
      return;
    }

    res.json({
      success: true,
      data: {
        user
      },
      message: 'User retrieved successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Get user error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Failed to get user',
      message: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
