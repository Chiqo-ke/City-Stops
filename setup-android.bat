@echo off
echo Setting up CityStop Android App...
echo.

echo Step 1: Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing dependencies!
    pause
    exit /b 1
)

echo.
echo Step 2: Building the web app...
call npm run build
if %errorlevel% neq 0 (
    echo Error building web app!
    pause
    exit /b 1
)

echo.
echo Step 3: Initializing Capacitor...
call npx cap init "CityStop" "com.citystop.app" --web-dir=out
if %errorlevel% neq 0 (
    echo Error initializing Capacitor!
    pause
    exit /b 1
)

echo.
echo Step 4: Adding Android platform...
call npm run cap:add:android
if %errorlevel% neq 0 (
    echo Error adding Android platform!
    pause
    exit /b 1
)

echo.
echo Step 5: Syncing project...
call npm run cap:sync
if %errorlevel% neq 0 (
    echo Error syncing project!
    pause
    exit /b 1
)

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Run: npm run cap:open:android
echo 2. This will open Android Studio
echo 3. Build and run your app!
echo.
echo For detailed instructions, see ANDROID_SETUP.md
echo.
pause
