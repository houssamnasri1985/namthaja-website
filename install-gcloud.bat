@echo off
REM Google Cloud CLI Installation Script for Windows (Batch)
REM This script downloads and installs Google Cloud CLI

echo.
echo ========================================
echo   Google Cloud CLI Installation Script
echo ========================================
echo.

REM Check if gcloud is already installed
gcloud version >nul 2>&1
if %errorlevel% equ 0 (
    echo [WARNING] Google Cloud CLI is already installed!
    gcloud version
    echo.
    set /p update="Would you like to update to the latest version? (y/n): "
    if /i "%update%"=="y" (
        echo [INFO] Updating Google Cloud CLI...
        gcloud components update --quiet
        echo [SUCCESS] Google Cloud CLI updated successfully!
    )
    goto :end
)

echo [INFO] Starting Google Cloud CLI installation...

REM Check if running as Administrator
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] This script should be run as Administrator for best results.
    echo Right-click Command Prompt and select "Run as Administrator"
    echo.
    set /p continue="Continue anyway? (y/n): "
    if /i not "%continue%"=="y" (
        exit /b 1
    )
)

REM Download URL for Google Cloud CLI installer
set installerUrl=https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe
set tempPath=%TEMP%\GoogleCloudSDKInstaller.exe

echo [INFO] Downloading Google Cloud CLI installer...
echo URL: %installerUrl%

REM Download the installer using PowerShell
powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%installerUrl%' -OutFile '%tempPath%'}"

if not exist "%tempPath%" (
    echo [ERROR] Failed to download Google Cloud CLI installer.
    echo.
    echo Alternative installation methods:
    echo 1. Manual download: https://cloud.google.com/sdk/docs/install
    echo 2. Using Chocolatey: choco install gcloudsdk
    echo 3. Using Scoop: scoop install gcloud
    exit /b 1
)

echo [SUCCESS] Download completed!

REM Get file size
for %%A in ("%tempPath%") do set fileSize=%%~zA
set /a fileSizeMB=%fileSize% / 1048576
echo [INFO] Downloaded file size: %fileSizeMB% MB

REM Run the installer
echo [INFO] Starting Google Cloud CLI installation...
echo This may take a few minutes...

start /wait "" "%tempPath%"

if %errorlevel% neq 0 (
    echo [ERROR] Failed to run the installer.
    echo You can manually run the installer from: %tempPath%
    exit /b 1
)

echo [SUCCESS] Google Cloud CLI installation completed!

REM Clean up installer
del "%tempPath%" 2>nul
echo [INFO] Cleaned up installer file

REM Verify installation
echo [INFO] Verifying installation...

REM Refresh PATH (this may not work in current session)
set PATH=%PATH%;%PROGRAMFILES%\Google\Cloud SDK\google-cloud-sdk\bin

REM Wait a moment
timeout /t 2 /nobreak >nul

gcloud version >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] Google Cloud CLI installed successfully!
    echo.
    echo Installed version:
    gcloud version
    echo.
    
    echo [INFO] Initializing Google Cloud CLI...
    echo You will be prompted to authenticate and select a project.
    echo.
    set /p init="Would you like to initialize gcloud now? (y/n): "
    if /i "%init%"=="y" (
        gcloud init
        echo [SUCCESS] Google Cloud CLI initialized!
    ) else (
        echo.
        echo To initialize gcloud later, run:
        echo gcloud init
    )
    
    echo.
    echo [SUCCESS] Installation completed successfully!
    echo.
    echo [INFO] Next steps:
    echo 1. Run: gcloud init (if not done already)
    echo 2. Run: setup-gcp.ps1 (to set up your project)
    echo 3. Run: deploy-to-gcp.ps1 (to deploy your app)
) else (
    echo [WARNING] Google Cloud CLI may not be properly installed.
    echo Please restart your Command Prompt and try running 'gcloud version'
)

:end
echo.
echo Installation script completed!
pause
