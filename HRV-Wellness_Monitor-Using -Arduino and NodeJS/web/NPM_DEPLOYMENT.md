# Node.js Web Server Deployment Guide

Complete setup and deployment instructions for the HRV Wellness Monitor web interface using Node.js + npm.

---

## 📋 Prerequisites Checklist

- [x] npm installed (`npm --version` confirms installation)
- [ ] Sparetronic Uno R3 connected via USB
- [ ] CH340 drivers installed (auto on Windows)
- [ ] Arduino sketch uploaded to Sparetronic
- [ ] STSX0023, LCD 1602A v5.5, and accessories wired

---

## 🚀 Quick Start (3 steps)

### Option A: Using Batch Script (Easiest for Windows)

```powershell
# From project root directory
.\start-web-server.bat
```

### Option B: Using PowerShell Script

```powershell
# From project root directory
.\start-web-server.ps1
```

### Option C: Manual Terminal Commands

```powershell
# Navigate to web directory
cd "c:\Users\KAL EL\arduino-board-project\web"

# Install dependencies (only needed first time)
npm install

# Start the server
npm start
```

---

## 📦 Installation Details

### Step 1: Install npm Dependencies

```powershell
cd web
npm install
```

This command:
- Reads `package.json`
- Downloads and installs express, socket.io, serialport packages
- Creates `node_modules/` folder (~200 MB)
- Generates `package-lock.json` for reproducible installs

**Expected output:**
```
npm WARN old lockfile package-lock.json
npm NOTICE 
npm NOTICE New minor version of npm available: 10.2.4 → 10.5.0
added 107 packages, and audited 108 packages in 12s
```

### Step 2: Start the Server

```powershell
npm start
```

This runs: `node server.js`

**Expected output:**
```
📋 Available ports:
   [
     { port: 'COM3', description: 'CH340 Serial COM Port' }
   ]

✓ Auto-detected CH340 device: COM3

📡 Opening serial port: COM3
✓ Connected @ 9600 baud

🚀 HRV Wellness Monitor Web UI
   http://localhost:3000

📖 Open this URL in your browser
```

---

## 🌐 Accessing the Dashboard

1. **Open browser**: Chrome, Firefox, Edge, or Safari
2. **Navigate to**: http://localhost:3000
3. **You should see**:
   - Real-time Heart Rate display (bpm)
   - RMSSD variability metric (ms)
   - Status badge (Relaxed/Normal/Fatigued)
   - Live line chart of HR readings
   - AI wellness recommendations

---

## 🔧 Configuration

### Manual Serial Port Specification

If auto-detection fails:

```powershell
# Set the COM port
$env:SERIAL_PORT="COM3"

# Start server
npm start
```

Or with batch file:
```batch
set SERIAL_PORT=COM4
npm start
```

### Changing Server Port

```powershell
# Run on port 8080 instead of 3000
$env:PORT=8080
npm start

# Then access at: http://localhost:8080
```

---

## 📊 Data Flow

```
SPARETRONIC (Runs main.ino)
     │
     │ Serial @ 9600 baud
     │ JSON: {"hr":72,"rmssd":45.2,"status":"Relaxed"}
     ▼
CH340 USB COM Port (e.g., COM3)
     │
     │ ReadlineParser reads JSON lines
     │
     ▼
server.js (Node.js)
     │
     │ Broadcasts via Socket.io
     │
     ▼
index.html (Browser Client)
     │
     │ Receives 'hrv' events
     │ Updates Chart.js and DOM
     │
     ▼
Dashboard Display
```

---

## ✅ Verification Checklist

- [ ] npm install completes without errors
- [ ] npm start detects CH340 serial port
- [ ] Serial connection established at 9600 baud
- [ ] Browser displays dashboard at http://localhost:3000
- [ ] "HRV Data received" appears in server console
- [ ] Dashboard chart updates with new readings
- [ ] Status badge changes color with HRV status

---

## 🐛 Troubleshooting

### Problem: "npm: command not found"
```powershell
# Verify Node.js is installed
node --version
npm --version

# If not found, install from https://nodejs.org/
# Choose LTS (Long Term Support) version
```

### Problem: "Error: ENOENT: no such file or directory"
```powershell
# Ensure you're in the web/ directory
cd "c:\Users\KAL EL\arduino-board-project\web"
ls  # Should show server.js, index.html, package.json

# Then run npm install again
npm install
```

### Problem: "Error: Cannot find module 'serialport'"
```powershell
# Reinstall dependencies
rm node_modules -Force -Recurse
npm install

# Or install serialport specifically
npm install serialport --save
```

### Problem: "No serial port found. Set SERIAL_PORT env var..."

**Check what ports are available:**
```powershell
# List all COM ports
Get-Content "HKLM:\HARDWARE\DEVICEMAP\SERIALCOMM"
# Or use Device Manager (Ports section)

# Manually specify the port
$env:SERIAL_PORT="COM3"
npm start
```

**If CH340 not detected:**
1. Download CH340 driver: https://www.wch.cn/download/ch341ser_exe.html
2. Run installer
3. Restart computer
4. Reconnect Sparetronic
5. Try npm start again

### Problem: "Dashboard shows 'Waiting for sensor...'"

**Check these in order:**
1. Serial Monitor (9600 baud) should show JSON lines from Sparetronic
2. Pulse sensor connected to **A0**
3. Arduino sketch successfully uploaded
4. START button pressed on breadboard
5. Server console shows "HRV Data received" messages

---

## 📁 Project Structure

```
arduino-board-project/
├── web/                          # Web server files (run npm here)
│   ├── server.js                 # Node.js + Express + Socket.io
│   ├── index.html                # Browser dashboard
│   ├── package.json              # npm configuration
│   ├── package-lock.json         # Dependency lock file
│   └── node_modules/             # Installed packages (created by npm install)
│
├── src/
│   └── main.ino                  # Arduino sketch (upload to board)
│
├── docs/
│   ├── COMPONENTS.md
│   ├── WIRING.md
│   ├── WEB_INTERFACE.md
│   └── diagrams/
│
├── platformio.ini                # PlatformIO build config
├── QUICKSTART.md                 # Quick start guide
├── start-web-server.bat          # Windows batch launcher
└── start-web-server.ps1          # Windows PowerShell launcher
```

---

## 📝 npm Commands Reference

```powershell
# Install dependencies (from web/ directory)
npm install

# Start the server
npm start

# Check installed packages
npm list

# Update specific package
npm install express@latest

# Clean install (remove node_modules and reinstall)
npm ci

# See what scripts are available
npm run
```

---

## 🔌 Serial Port Details

The server auto-detects Arduino devices in this priority:

1. **CH340 devices** (Sparetronic Uno R3 clone boards)
   - Manufacturer: "CH340 Serial"
   - VID: 1a86, PID: 7523

2. **Standard Arduino boards**
   - Contains "Arduino" in manufacturer/description

3. **FTDI devices**
   - Contains "FTDI" in manufacturer/description

4. **First available port** (fallback)

---

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11 (not recommended, may have issues)

---

## 📚 Related Documentation

- [QUICKSTART.md](../QUICKSTART.md) - Overall quick start guide
- [docs/COMPONENTS.md](../docs/COMPONENTS.md) - Hardware components
- [docs/WIRING.md](../docs/WIRING.md) - Wiring diagram and pin connections
- [docs/WEB_INTERFACE.md](../docs/WEB_INTERFACE.md) - Web API and Socket.io events
- [docs/LCD_ADDRESS_CONFIG.md](../docs/LCD_ADDRESS_CONFIG.md) - LCD I2C address configuration

---

## 🎯 Next Steps

1. Run `npm install` to install dependencies
2. Run `npm start` to start the web server
3. Open http://localhost:3000 in your browser
4. Press START on the Sparetronic
5. Watch real-time HRV data stream to your dashboard!

---

## 💡 Pro Tips

- **Keep terminal open**: The npm start terminal must stay open for the server to run
- **Ctrl+C to stop**: Press Ctrl+C in the terminal to stop the server
- **Auto-reload**: Dashboard automatically updates when new HRV data arrives
- **Demo mode**: If no hardware connected, dashboard shows demo data in browser console (uncomment `addSampleData()` call)
- **Port already in use**: If port 3000 is busy, set `$env:PORT=8080` and use that port instead

---

**Enjoy your HRV Wellness Monitor! 💚**
