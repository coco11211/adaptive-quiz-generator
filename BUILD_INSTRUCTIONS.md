# Build Instructions for Windows 11

This guide provides step-by-step instructions for building the Adaptive Quiz Generator application for Windows 11.

## Prerequisites

### Required Software

1. **Node.js** (v18.x or later)
   - Download from: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/
   - Verify installation:
     ```bash
     git --version
     ```

3. **Windows SDK** (for production builds)
   - Included with Visual Studio or Windows 10/11 SDK
   - Required for code signing (optional)

### System Requirements

- Windows 11 64-bit
- 8 GB RAM minimum
- 2 GB free disk space
- PowerShell or Command Prompt

## Step 1: Get the Source Code

### Option A: Clone from Git
```bash
git clone https://github.com/yourusername/adaptive-quiz-generator.git
cd adaptive-quiz-generator
```

### Option B: Download ZIP
1. Download the source code as ZIP
2. Extract to a folder
3. Open terminal in that folder

## Step 2: Install Dependencies

Open PowerShell or Command Prompt in the project directory:

```bash
npm install
```

This will install all required dependencies including:
- Electron
- React
- TypeScript
- Vite
- Electron Builder
- And all other dependencies

**Note**: If you encounter permission errors, run as Administrator.

## Step 3: Configure the Build (Optional)

### Add Custom Icon

1. Create or obtain a 512x512 PNG icon
2. Save it as `build/icon.png`
3. Electron Builder will automatically convert it to .ico

### Modify App Details

Edit `package.json` to customize:
- App name
- Version
- Author
- Description

```json
{
  "name": "adaptive-quiz-generator",
  "version": "1.0.0",
  "description": "Your custom description",
  "author": "Your Name"
}
```

## Step 4: Build the Application

### Development Build (for testing)

```bash
npm run build:dir
```

This creates an unpacked directory in `release/win-unpacked/` that you can test.

### Production Build (installers)

```bash
npm run build:win
```

This creates:
1. **NSIS Installer** - `release/Adaptive Quiz Generator-1.0.0-x64.exe`
2. **Portable Version** - `release/Adaptive Quiz Generator-1.0.0-x64.exe`

### Build Steps Breakdown

The build process consists of:

1. **Renderer Build** (`npm run build:renderer`)
   - Compiles React/TypeScript code
   - Bundles with Vite
   - Outputs to `dist/`

2. **Electron Build** (`npm run build:electron`)
   - Compiles Electron main process
   - Compiles TypeScript
   - Outputs to `dist-electron/`

3. **Package** (`npm run package`)
   - Uses Electron Builder
   - Creates Windows installer
   - Outputs to `release/`

## Step 5: Test the Build

### Test Unpacked Version

```bash
cd release/win-unpacked
"Adaptive Quiz Generator.exe"
```

### Test Installer

1. Run the installer: `release/Adaptive Quiz Generator-1.0.0-x64.exe`
2. Follow installation wizard
3. Launch from Start Menu

## Build Configurations

### NSIS Installer Options

The NSIS installer (default) provides:
- Custom installation directory
- Start Menu shortcuts
- Desktop shortcut
- Uninstaller
- Admin privileges handling

Configure in `package.json`:

```json
"nsis": {
  "oneClick": false,
  "allowToChangeInstallationDirectory": true,
  "createDesktopShortcut": true,
  "createStartMenuShortcut": true,
  "shortcutName": "Adaptive Quiz Generator"
}
```

### Portable Build

To create only a portable version:

```json
"win": {
  "target": ["portable"]
}
```

## Advanced Build Options

### Code Signing (Optional)

For production releases, sign your installer:

1. Obtain a code signing certificate
2. Add to build configuration:

```json
"win": {
  "certificateFile": "path/to/certificate.pfx",
  "certificatePassword": "your-password"
}
```

### Multi-Architecture Build

To build for both x64 and ARM:

```json
"win": {
  "target": {
    "target": "nsis",
    "arch": ["x64", "arm64"]
  }
}
```

### Auto-Update Configuration

To enable auto-updates:

1. Set up a release server
2. Configure in `package.json`:

```json
"publish": {
  "provider": "github",
  "owner": "yourusername",
  "repo": "adaptive-quiz-generator"
}
```

## Troubleshooting

### Build Fails with "Cannot find module"

**Solution**:
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Electron Binary Download Fails

**Solution**:
```bash
# Set proxy if needed
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080

# Or use different registry
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
```

### TypeScript Compilation Errors

**Solution**:
```bash
# Check for errors
npm run type-check

# Fix common issues
npm install --save-dev @types/node @types/react @types/react-dom
```

### Build Size Too Large

**Solution**:
- Remove unused dependencies
- Use production builds
- Enable compression in `package.json`:

```json
"compression": "maximum"
```

### Installer Not Working

**Solution**:
- Run as Administrator
- Disable antivirus temporarily
- Check Windows Event Viewer for errors
- Ensure .NET Framework is installed

## Build Optimization

### Reduce Build Time

1. **Use incremental builds**:
   ```bash
   npm run build:renderer
   # Only rebuild Electron if changed
   npm run build:electron
   npm run package
   ```

2. **Enable caching**:
   ```json
   "electronBuilderConfig": {
     "buildCacheDir": ".electron-builder-cache"
   }
   ```

### Reduce Bundle Size

1. **Tree shaking**: Automatically enabled with Vite
2. **Code splitting**: Configure in `vite.config.ts`
3. **Compression**: Enable in Electron Builder config

## Distribution

### Create Release Package

```bash
# Build
npm run build:win

# Package contents
cd release
zip adaptive-quiz-generator-v1.0.0.zip "Adaptive Quiz Generator-1.0.0-x64.exe"
```

### Upload to Release Platform

Options:
- GitHub Releases
- Microsoft Store
- Your own website
- Cloud storage (Google Drive, Dropbox)

### Create Installer Checksum

```powershell
# In PowerShell
Get-FileHash "Adaptive Quiz Generator-1.0.0-x64.exe" -Algorithm SHA256
```

Include this hash in your release notes.

## Continuous Integration (CI)

### GitHub Actions Example

Create `.github/workflows/build.yml`:

```yaml
name: Build Windows App

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: windows-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'

    - name: Install dependencies
      run: npm install

    - name: Build
      run: npm run build:win

    - name: Upload artifact
      uses: actions/upload-artifact@v3
      with:
        name: windows-installer
        path: release/*.exe
```

## Version Management

### Update Version

```bash
# Update version in package.json
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0
```

### Create Release

1. Update version
2. Update CHANGELOG.md
3. Build application
4. Create Git tag
5. Push and create release

```bash
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

## Performance Tips

### Build Performance

- Use SSD for build directory
- Increase Node.js memory: `NODE_OPTIONS=--max-old-space-size=4096`
- Close unnecessary applications during build
- Use wired internet connection for faster downloads

### Runtime Performance

- Enable hardware acceleration in Electron
- Minimize app startup time
- Use lazy loading for components
- Optimize images and assets

## Support

If you encounter issues:

1. Check this document
2. Review GitHub Issues
3. Check Electron Builder documentation
4. Check Vite documentation

## Useful Commands

```bash
# Clean build
npm run clean  # If script exists, or manually:
rm -rf dist dist-electron release

# Type checking
npm run type-check

# Linting
npm run lint

# Development mode
npm run dev

# Build steps individually
npm run build:renderer
npm run build:electron
npm run package
```

## Next Steps

After building:

1. Test on clean Windows 11 machine
2. Test installation process
3. Verify all features work
4. Check for errors in console
5. Create release notes
6. Distribute to users

## Additional Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [Electron Builder Documentation](https://www.electron.build/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [React Documentation](https://react.dev/)

---

**Happy Building!** 🚀
