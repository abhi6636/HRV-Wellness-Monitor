# 🎯 Getting Started - HRV Wellness Monitor

Complete step-by-step guide to get your HRV Wellness Monitor running after copying the project to your computer.

---


### Hardware
- **Sparetronic Uno R3** (Arduino clone with CH340 USB chip)
- **USB cable** to connect Sparetronic to your computer
- **STSX0023** pulse sensor (already wired)
- **LCD 1602A v5.5** display (already wired)
- **LEDs, buzzer, button** (already wired)
- **Breadboard with connections** (already set up)

### Software (Will be installed in this guide)
- **Node.js** + **npm** (required for web server)
- **PlatformIO** (to upload Arduino sketch) - *likely already installed if you received this project*
- **Web browser** (Chrome, Firefox, Safari, or Edge)

---

## ⚡ Quick Start (5 minutes)

If you've already done this before, here's the ultra-quick version:

```powershell
# 1. Connect Sparetronic via USB

# 2. Upload sketch (if you have PlatformIO)
cd "c:\path\to\arduino-board-project"
platformio run --target upload

# 3. Start web server
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
cd web
npm start

# 4. Open browser
# http://localhost:3000

# 5. Press START button on Sparetronic
```

---


### STEP 1: Check Your Computer

#### 1a. Verify Node.js is Installed

Open **PowerShell** (Windows key + R, type `powershell`, press Enter):

```powershell
node --version
npm --version
```

**If you see version numbers** (like `v18.17.0` and `11.6.2`):
- ✅ Node.js is already installed
- Skip to **STEP 2**

**If you see "command not found":**
- ❌ Node.js needs to be installed
- Go to: https://nodejs.org/
- Click **"Download LTS"** (Long Term Support)
- Run the installer and follow instructions
- Restart your computer
- Run the version check again

#### 1b. Verify PlatformIO is Installed

```powershell
platformio --version
```

**If you see a version number** (like `6.1.11`):
- ✅ PlatformIO is already installed
- Go to **STEP 2**

**If you see "command not found":**
- PlatformIO needs to be installed
- Open **Visual Studio Code**
- Go to **Extensions** (left sidebar or Ctrl+Shift+X)
- Search for "PlatformIO IDE"
- Click **Install**
- Wait for installation to complete
- Restart VS Code

---

### STEP 2: Connect Your Sparetronic Board

#### 2a. Plug In the USB Cable

1. Take the **USB cable** that came with your Sparetronic
2. Connect one end to the **Sparetronic board**
3. Connect the other end to a **USB port on your computer**
4. Wait 5-10 seconds for Windows to recognize the device

#### 2b. Verify Connection

**Open Device Manager:**
- Windows key + X
- Click **Device Manager**
- Look for **Ports (COM & LPT)**
- You should see something like:
  - `COM3 (CH340 Serial COM Port)` - or another COM number

**If you see it:** ✅ Your board is connected. Go to **STEP 3**.

**If you don't see it:**
- The CH340 driver might not be installed
- Download from: https://sparks.gogo.co.nz/ch340.html
- Run the installer
- Restart your computer
- Reconnect the USB cable
- Check Device Manager again

**Note the COM port number** (e.g., COM3, COM4, etc.) - you'll need it later.

---

### STEP 3: Install npm Dependencies

npm is Node.js's package manager. It will download all the required software libraries.

#### 3a. Open PowerShell

- Windows key + R
- Type: `powershell`
- Press Enter

#### 3b. Navigate to the Project

```powershell
cd "c:\path\to\arduino-board-project\web"
```
### STEP 4: Upload Arduino Sketch to Board

The Arduino sketch is the program that runs on your Sparetronic board.

#### 4a. Open the Project in VS Code

- Open **Visual Studio Code**
- File → Open Folder
- Navigate to and select your `arduino-board-project` folder
- Click **Select Folder**

#### 4b. Upload the Sketch

**Option A: Using VS Code with PlatformIO**
- Click the **PlatformIO** icon (alien head icon on left sidebar)
- Click **Upload** button (or right-click the project → Upload)

**Option B: Using PowerShell**
```powershell
cd "c:\path\to\arduino-board-project"
platformio run --target upload
```

#### 4c: Verify Upload

You should see output ending with:
```
✓ SUCCESS ✓ Uploading .pio/build/uno/firmware.elf
```

**If you get an error about the COM port:**

Option 1 - Try specifying the port manually:
```powershell
platformio run --target upload --upload-port COM3
```
(Replace `COM3` with the port number you found in Device Manager)

Option 2 - Reset the board:
- Press the **RESET** button on the Sparetronic (small button)
- Immediately try uploading again

---

### STEP 5: Start the Web Server

The web server runs on your computer and displays the dashboard in your web browser.

#### 5a: Open PowerShell

- Windows key + R
- Type: `powershell`
- Press Enter

#### 5b: Add Node.js to PATH (Important!)

This is needed if npm isn't recognized:

```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
```

#### 5c: Navigate to Web Folder

```powershell
cd "c:\path\to\arduino-board-project\web"
```

#### 5d: Start the Server

```powershell
npm start
```

#### 5e: What You'll See

The terminal should display:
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

**If you see "No serial port found":**
- Make sure Sparetronic is still plugged in
- Check Device Manager (Windows key + X → Device Manager)
- Or manually specify the port:
  ```powershell
  $env:SERIAL_PORT="COM3"
  npm start
  ```
  (Replace `COM3` with your actual port from Device Manager)

---

### STEP 6: Open the Web Dashboard

#### 6a: Open Your Web Browser

- Chrome, Firefox, Safari, or Edge
- Go to: **http://localhost:3000**

#### 6b: You Should See

A dashboard with:
- A real-time heart rate graph (empty at first)
- Display boxes for Heart Rate, RMSSD, and Status
- A "Waiting for sensor..." message
- Color indicators (green, yellow, red)

#### 6c: Start a Measurement

Look at your breadboard. Find the button connected to **D2**:
- **Press the START button**
- The Sparetronic will start measuring for 15 seconds
- You'll see values appear on the dashboard
- The graph will start updating

**What to place your finger on:**
- Touch the **red LED** or the **pulse sensor** gently with your finger
- Keep it there while it's measuring
- The sensor reads your pulse through your skin

---

### STEP 7: View Your Results

After 15 seconds of measurement, the dashboard will show:

#### Heart Rate (HR)
- Your pulse in beats per minute (bpm)
- Normal range: 60-100 bpm at rest

#### RMSSD
- Heart rate variability in milliseconds (ms)
- Higher = more relaxed
- Lower = more stressed

#### Status
- 🟢 **Relaxed** - RMSSD > 50ms (excellent relaxation)
- 🟡 **Normal** - RMSSD 20-50ms (normal state)
- 🔴 **Fatigued** - RMSSD < 20ms (stressed/fatigued)

#### Wellness Recommendations
- AI-generated tips based on your current status
- Suggestions for improving your HRV

---

## 🛑 Stopping the Server

When you're done:

**In the PowerShell terminal where npm is running:**
- Press **Ctrl + C**
- You'll see "Shutting down..."
- The server will stop

---

## 🐛 Troubleshooting

### Problem: "npm: command not found"

**Solution:**
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
npm start
```

If this still doesn't work, Node.js may not be installed. See **STEP 1a**.

---

### Problem: "No serial port found"

**Causes & Solutions:**

1. **Sparetronic not connected**
   - Check USB cable is plugged in
   - Try a different USB port on your computer

2. **CH340 driver not installed**
   - Download: https://www.wch.cn/download/ch341ser_exe.html
   - Run installer
   - Restart computer
   - Reconnect Sparetronic

3. **Port not auto-detected**
   - Open Device Manager (Windows key + X)
   - Note the COM port (e.g., COM3)
   - Run: `$env:SERIAL_PORT="COM3"` (replace COM3 with your port)
   - Then: `npm start`

---

### Problem: "Port 3000 already in use"

**Solution:**
```powershell
$env:PORT = 8080
npm start
```

Then use: `http://localhost:8080` instead of `:3000`

---

### Problem: Arduino upload fails

**Try these steps in order:**

1. **Check the COM port:**
   - Device Manager (Windows key + X)
   - Note the port number
   - Run: `platformio run --target upload --upload-port COM3`

2. **Reset the board:**
   - Press the RESET button on Sparetronic
   - Immediately try uploading again

3. **Try different USB port:**
   - Unplug from current USB port
   - Plug into a different USB port on your computer
   - Try uploading again

4. **Reinstall drivers:**
   - Download CH340 drivers: https://www.wch.cn/download/ch341ser_exe.html
   - Run installer
   - Restart computer
   - Try uploading again

---

### Problem: Dashboard shows "Waiting for sensor..."

**This means:** Arduino is connected but not sending data.

**Solutions (check in order):**

1. **Press the START button**
   - Button connected to D2 on breadboard
   - Hold it for 1-2 seconds
   - Wait 15 seconds for measurement
   - Dashboard should update

2. **Verify Arduino sketch was uploaded**
   - Terminal should have shown "SUCCESS ✓" message
   - If not, re-upload (see **STEP 4**)

3. **Check pulse sensor connection**
   - Verify wire from pulse sensor connects to **A0**
   - Check connection is not loose
   - Try gently wiggling the wire

4. **Check Serial Monitor**
   - Open VS Code
   - Go to PlatformIO → Monitoring
   - Set baud rate to **9600**
   - Press START button
   - Should see JSON output like: `{"hr":72,"rmssd":45.2,"status":"Relaxed"}`
   - If not, there's a wiring issue

5. **Verify web server is running**
   - PowerShell terminal should show "HRV Web UI running at: http://localhost:3000"
   - If not, restart the server (see **STEP 5**)

---

### Problem: LCD shows garbage characters

**Solution:**

1. Upload the I2C scanner sketch:
   - Open `examples/i2c_scanner.ino` in VS Code
   - Upload to Sparetronic
   - Open Serial Monitor (9600 baud)
   - Look for address like `0x27` or `0x3F`

2. Update the address in main.ino:
   - Line 18: `#define LCD_ADDRESS 0x27`
   - Change `0x27` to the address you found
   - Re-upload the sketch

---

### Problem: "Cannot find module 'serialport'"

**Solution:**
```powershell
cd "c:\path\to\arduino-board-project\web"
npm install serialport --save
npm start
```

---

## 📁 Project Structure Quick Reference

```
arduino-board-project/
│
├─ src/main.ino                 ← Arduino program (upload to board)
│
├─ web/                         ← Web server files
│  ├─ server.js                 (Node.js server)
│  ├─ index.html                (Web dashboard)
│  ├─ package.json              (npm config)
│  └─ node_modules/             (installed packages)
│
├─ docs/                        ← Documentation
│  ├─ COMPONENTS.md             (hardware specs)
│  ├─ WIRING.md                 (wiring diagram)
│  └─ diagrams/                 (visual schematics)
│
├─ GETTING_STARTED.md           ← YOU ARE HERE
├─ QUICKSTART.md                (quick reference)
├─ START_HERE.md                (npm setup)
└─ platformio.ini               (build config)
```

---

## ✅ Verification Checklist

Before you start, make sure you have:

- [ ] Project folder copied to your computer
- [ ] Node.js installed (check with `node --version`)
- [ ] PlatformIO installed (in VS Code)
- [ ] Sparetronic connected via USB
- [ ] CH340 drivers installed (Device Manager shows COM port)
- [ ] Web folder has `node_modules` (or you've run `npm install`)

Before pressing START:

- [ ] Terminal shows "HRV Web UI running at: http://localhost:3000"
- [ ] Browser shows dashboard at http://localhost:3000
- [ ] Dashboard shows "Waiting for sensor..." message
- [ ] Sparetronic is connected via USB

---

## 🎯 Your First Run - Summary

1. **Connect hardware** - Plug in Sparetronic via USB
2. **Upload sketch** - `platformio run --target upload`
3. **Install npm** - `npm install` (in web folder)
4. **Start server** - `npm start` (in web folder)
5. **Open browser** - http://localhost:3000
6. **Press START button** - On the breadboard
7. **Watch the data** - Dashboard updates in real-time!

---

## 📚 Need More Help?

- **Quick reference**: See [QUICKSTART.md](QUICKSTART.md)
- **npm details**: See [START_HERE.md](START_HERE.md)
- **Hardware wiring**: See [docs/WIRING.md](docs/WIRING.md)
- **Hardware specs**: See [docs/COMPONENTS.md](docs/COMPONENTS.md)
- **Web interface**: See [docs/WEB_INTERFACE.md](docs/WEB_INTERFACE.md)

---

## 💡 Pro Tips

1. **Keep the terminal open** - Don't close the PowerShell window while npm is running
2. **Ctrl+C stops it** - Press Ctrl+C to stop the web server
3. **Auto-reload** - Dashboard updates automatically when new data arrives
4. **Multiple browsers** - You can open multiple browser windows for the same dashboard
5. **Mobile access** - Use your computer's IP address to access from a phone:
   - Find IP: Run `ipconfig` in PowerShell
   - Access from phone: `http://192.168.1.XXX:3000` (replace with your IP)

---

## 🎊 That's It!

You now have:
✅ Arduino sketch running on your Sparetronic  
✅ Node.js web server on your computer  
✅ Beautiful web dashboard for HRV monitoring  
✅ Real-time heart rate and wellness tracking  

**Enjoy your HRV Wellness Monitor!** 💚

---

## 📞 Quick Command Reference

**Add Node.js to PATH (if npm not found):**
```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
```

**Install npm packages:**
```powershell
cd "c:\path\to\arduino-board-project\web"
npm install
```

**Start web server:**
```powershell
npm start
```

**Upload Arduino sketch:**
```powershell
cd "c:\path\to\arduino-board-project"
platformio run --target upload
```

**Upload to specific COM port:**
```powershell
platformio run --target upload --upload-port COM3
```

**Stop web server:**
```
Ctrl + C (in PowerShell terminal)
```

---

**Still stuck?** Re-read the section that matches your problem in the **Troubleshooting** section above.
