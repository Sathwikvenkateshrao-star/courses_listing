# Authentication Setup Guide

## Backend Setup

### 1. Install Dependencies

```bash
cd JJA_project/backend
pip install -r requirements.txt
```

### 2. Run Migrations

```bash
python manage.py migrate
```

### 3. Create Superuser (Optional)

```bash
python manage.py createsuperuser
```

### 4. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Set application type to "Web application"
6. Add authorized JavaScript origins:
   - `http://localhost:5173`
   - `http://127.0.0.1:5173`
7. Add authorized redirect URIs:
   - `http://localhost:5173`
   - `http://127.0.0.1:5173`
8. Copy the Client ID and Client Secret

### 5. Configure Environment Variables

**Note:** Your Django `SECRET_KEY` is already configured in `settings.py` (line 23). You can use the existing one for development, or generate a new one for production.

**For Development:** You can use the existing SECRET_KEY in `settings.py`:
```python
SECRET_KEY = "django-insecure-p1h=$v+%okvyv14%ctquyg-tek#7vt#j)y%4=sbh7kb3xjzc)n"
```

**For Production:** Generate a new secure SECRET_KEY using one of these methods:

**Method 1: Using Django's get_random_secret_key()**
```python
# In Python shell or Django shell
from django.core.management.utils import get_random_secret_key
print(get_random_secret_key())
```

**Method 2: Using Python's secrets module**
```python
import secrets
print(secrets.token_urlsafe(50))
```

**Method 3: Online generator**
Visit: https://djecrety.ir/ (generates a secure Django secret key)

**Google OAuth Configuration:**

Update `settings.py` directly in the `SOCIALACCOUNT_PROVIDERS` section (around line 115-117):

```python
SOCIALACCOUNT_PROVIDERS = {
    "google": {
        "SCOPE": [
            "profile",
            "email",
        ],
        "AUTH_PARAMS": {
            "access_type": "online",
        },
        "APP": {
            "client_id": "YOUR_GOOGLE_CLIENT_ID_HERE",  # Replace with your Client ID
            "secret": "YOUR_GOOGLE_CLIENT_SECRET_HERE",  # Replace with your Client Secret
            "key": "",
        },
    }
}
```

Or create a `.env` file in `JJA_project/backend/myproject/` and use `python-decouple` or `django-environ` to load it (requires additional setup).

## Frontend Setup

### 1. Install Dependencies

Dependencies are already in package.json. Run:

```bash
cd frontend/jnana_jyothi
npm install
```

### 2. Configure Google OAuth

Create a `.env` file in `frontend/jnana_jyothi/`:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

Or update the Login/Register components to use your Client ID directly.

## Features

- ✅ User registration with password hashing (Django's built-in PBKDF2)
- ✅ User login with JWT tokens
- ✅ Google OAuth authentication
- ✅ Protected routes
- ✅ Token refresh mechanism
- ✅ Automatic token injection in API requests
- ✅ User session management

## API Endpoints

- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login user
- `POST /api/auth/logout/` - Logout user
- `GET /api/auth/user/` - Get current user (requires auth)
- `POST /api/auth/google/` - Google OAuth authentication
- `POST /api/auth/token/refresh/` - Refresh access token

## Security Features

- Passwords are automatically hashed using Django's PBKDF2 algorithm
- JWT tokens with expiration
- Token refresh mechanism
- CORS configured for security
- CSRF protection enabled

