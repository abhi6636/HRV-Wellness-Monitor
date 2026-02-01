# Web Interface Documentation

## Overview

When the Arduino is connected to a PC via USB, the HRV Wellness Monitor runs a Node.js web server that displays real-time heart rate, HRV metrics, and AI-powered wellness recommendations.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│ Sparetronic Uno R3 (CH340 Serial)                           │
│  └─> STSX0023 Pulse Sensor (A0) ──> Main sketch ──> JSON over Serial  │
└─────────────────────────────────────────────────────────────┘
                           │
                    USB (9600 baud)
                           │
        ┌──────────────────┴──────────────────┐
        │                                      │
   ┌────────────────────────────────────────────────┐
   │ Node.js Server (localhost:3000)                │
   │  ├─ Serial port auto-detection (CH340, 1a86)  │
   │  ├─ JSON parsing & forwarding                 │
   │  └─ Socket.io broadcast to clients            │
   └────────────────────────────────────────────────┘
        │
        └──> Web Browser (localhost:3000)
             ├─ Real-time HR chart (Chart.js)
             ├─ RMSSD display
             ├─ Status badge (Relaxed/Normal/Fatigued)
             └─ AI Recommendation text
```

## Data Flow

### Arduino → Serial (JSON Format)
Each measurement produces one JSON object per line (JSONL):

```json
{
  "hr": 72,
  "rmssd": 45.3,
  "status": "Normal"
}
```

- **hr**: Heart Rate (beats per minute)
- **rmssd**: Root Mean Square of Successive Differences (HRV metric, ms)
- **status**: Classification based on RMSSD variation

### Serial → Node.js Server
The server reads serial lines, parses JSON, and broadcasts to all connected web clients via Socket.io.

### Server → Web Client
Real-time WebSocket events update the display without page reload.

## Web Interface Features

### 1. **Real-Time Metrics Panel**
```
┌──────────────────────────┐
│ HRV Wellness Monitor     │
├──────────────────────────┤
│ Heart Rate: 72 bpm       │
│ RMSSD: 45.3              │
│ Status: Normal           │
└──────────────────────────┘
```

### 2. **Heart Rate Chart**
- Line graph showing HR over time (last 60 points)
- X-axis: Time (local clock)
- Y-axis: BPM (40–140 range)
- Auto-scales; oldest data points drop off

### 3. **Status Indicator**
- **Green badge**: Relaxed (RMSSD > 50)
- **Yellow badge**: Normal (20 ≤ RMSSD ≤ 50)
- **Red badge**: Fatigued/Stressed (RMSSD < 20)

### 4. **AI Recommendation Engine**
Simple heuristic-based recommendations:

| Status | Recommendation |
|--------|-----------------|
| **Relaxed** | "You look relaxed. Keep up with balanced breathing." |
| **Normal** | "Normal range. Consider short breathing exercises to improve HRV." |
| **Fatigued** | "Low HRV detected. Rest, hydrate, and avoid intense activity. Consider deep-breathing for 5 minutes." |

## Setup & Running

### Prerequisites
- Node.js v14+ installed
- Sparetronic Uno R3 connected to PC (serial port auto-detected)
- CH340 drivers installed (Windows)

### Steps

1. **Navigate to web folder:**
   ```powershell
   cd c:\Users\KAL EL\arduino-board-project\web
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Start the server:**
   ```powershell
   npm start
   ```
   
   Expected output:
   ```
   Auto-detected CH340 serial device: COM3
   Web UI running: http://localhost:3000
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Manual Serial Port Configuration

If auto-detection fails, set the port manually:

```powershell
$env:SERIAL_PORT="COM3"
npm start
```

Replace `COM3` with your actual COM port (check Device Manager on Sparetronic).

## API Reference

### Socket.io Events

#### `hrv` (Server → Client)
Emitted when a new measurement arrives.

**Payload:**
```json
{
  "hr": 72,
  "rmssd": 45.3,
  "status": "Normal"
}
```

**Handler (client-side):**
```javascript
socket.on('hrv', (data) => {
  console.log('HR:', data.hr, 'Status:', data.status);
});
```

## File Structure

```
web/
├── server.js          # Node.js + Express + Socket.io server
├── index.html         # Web client (HTML/CSS/JS)
├── package.json       # Dependencies
└── node_modules/      # Installed packages (after npm install)
```

## Performance & Latency

- **Serial polling**: ~100ms (9600 baud)
- **Socket.io broadcast**: <10ms (localhost)
- **Total end-to-end**: ~150ms (acceptable for real-time display)

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "No serial port found" | Ensure Sparetronic is connected; install CH340 drivers |
| "Port already in use" | Another app using port 3000; use `$env:PORT=3001; npm start` |
| Charts not updating | Check browser console (F12) for errors; verify Socket.io connection |
| Wrong COM port detected | Set `SERIAL_PORT` env var manually |
| Garbage data in console | Ensure Sparetronic sketch is programmed and running |

## Future Enhancements

- **Data export**: Download CSV of measurements
- **User accounts**: Store history per user
- **Advanced ML**: Use ML.js or TensorFlow.js for better classification
- **Mobile app**: React Native or Flutter version
- **Bluetooth**: Replace USB serial with Bluetooth module for wireless monitoring
