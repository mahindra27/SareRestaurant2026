@echo off
REM Quick Setup Script for Segambut Akka Curry House Website (Windows)

echo ============================================================
echo 🍛 Setting up Segambut Akka Curry House Website...
echo ============================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

echo ✅ Python found
python --version
echo.

REM Create virtual environment
echo 📦 Creating virtual environment...
python -m venv venv
if errorlevel 1 (
    echo ❌ Failed to create virtual environment
    pause
    exit /b 1
)

REM Activate virtual environment
echo 🔄 Activating virtual environment...
call venv\Scripts\activate.bat

REM Upgrade pip
echo 📦 Upgrading pip...
python -m pip install --upgrade pip

REM Install requirements
echo 📥 Installing dependencies...
pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file from template...
    copy .env.example .env
    echo ⚠️  Please edit .env file with your configuration!
)

echo.
echo ============================================================
echo ✅ Setup complete!
echo ============================================================
echo.
echo 📚 Next steps:
echo 1. Edit .env file with your configuration
echo 2. Activate virtual environment: venv\Scripts\activate
echo 3. Run the application: python app.py
echo 4. Open browser: http://localhost:5000
echo.
echo 🎉 Happy coding!
echo.
pause
