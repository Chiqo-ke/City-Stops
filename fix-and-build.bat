@echo off
echo 🔧 Fixing CityStop Android Build Issues...
echo.

echo Step 1: Creating static build...
node build-static.js
if %errorlevel% neq 0 (
    echo ❌ Error creating static build!
    pause
    exit /b 1
)

echo.
echo Step 2: Checking Java installation...
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java not found! Please install Java JDK 11+
    echo.
    echo Download from: https://adoptium.net/
    echo Or install with: choco install openjdk11
    echo.
    pause
    exit /b 1
) else (
    echo ✅ Java found!
)

echo.
echo Step 3: Syncing Capacitor...
call npm run cap:sync
if %errorlevel% neq 0 (
    echo ❌ Error syncing Capacitor!
    pause
    exit /b 1
)

echo.
echo Step 4: Building Android APK...
call npx cap run android
if %errorlevel% neq 0 (
    echo ❌ Error building Android APK!
    echo Check that Java JDK is properly installed and JAVA_HOME is set
    pause
    exit /b 1
)

echo.
echo 🎉 Build complete!
pause
