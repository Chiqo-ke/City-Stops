# VS Code Alternative Setup

## Required Extensions:
1. **Ionic Extension** - Build Capacitor apps
2. **Android iOS Emulator** - Test without device
3. **Cordova Tools** - Mobile development
4. **React Native Tools** - If using RN

## Setup Commands:
```bash
# Install Capacitor CLI globally
npm install -g @capacitor/cli

# Build from VS Code terminal
npm run build
npx cap sync
npx cap run android

# No Android Studio GUI needed!
```

## VS Code Tasks (tasks.json):
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Build Android APK",
      "type": "shell",
      "command": "npm",
      "args": ["run", "cap:build:android"],
      "group": "build"
    }
  ]
}
```

## Advantages:
- Use familiar VS Code interface
- Integrated terminal commands
- No heavy IDE installation
- Faster development cycle
- Better for web developers
