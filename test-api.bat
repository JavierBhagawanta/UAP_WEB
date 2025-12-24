@echo off
REM API Testing Script untuk JB14 GYM & FITNESS (Windows)
REM Pastikan curl sudah terinstall (Windows 10+ sudah include curl)

setlocal enabledelayedexpansion

set API_BASE=http://localhost:8000/api
set TOKEN=
set USER_EMAIL=

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║  JB14 GYM & FITNESS - API Testing Script                 ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

REM 1. TEST REGISTER
echo 📝 1. Testing REGISTER...
echo ---

REM Generate unique email dengan timestamp
for /f "tokens=2-4 delims=/ " %%a in ('date /t') do (set mydate=%%c%%a%%b)
for /f "tokens=1-2 delims=/:" %%a in ('time /t') do (set mytime=%%a%%b)
set USER_EMAIL=testuser%mydate%%mytime%@test.com

echo Testing dengan email: %USER_EMAIL%

curl -s -X POST %API_BASE%/register ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Test User\", \"email\": \"%USER_EMAIL%\", \"password\": \"password123\" }"

echo.
echo.

REM 2. TEST LOGIN
echo 🔐 2. Testing LOGIN...
echo ---

for /f %%a in ('curl -s -X POST %API_BASE%/login ^
  -H "Content-Type: application/json" ^
  -d "{ \"email\": \"%USER_EMAIL%\", \"password\": \"password123\" }" ^
  ^| findstr /r "access_token"') do (
  set TOKEN=%%a
)

echo Login response diterima
echo.

REM 3. TEST ME (GET CURRENT USER)
echo 👤 3. Testing GET CURRENT USER (ME)...
echo ---

curl -s -X GET %API_BASE%/me ^
  -H "Authorization: Bearer %TOKEN%"

echo.
echo.

REM 4. TEST LOGOUT
echo 🚪 4. Testing LOGOUT...
echo ---

curl -s -X POST %API_BASE%/logout ^
  -H "Authorization: Bearer %TOKEN%"

echo.
echo.

echo ╔═══════════════════════════════════════════════════════════╗
echo ║  ✅ Testing completed! Check responses above              ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

pause
