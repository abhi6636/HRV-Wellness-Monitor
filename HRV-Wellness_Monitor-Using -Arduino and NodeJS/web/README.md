# HRV Wellness Monitor using Arduino Board and Nodejs Quick Start

## Running the Web Dashboard

#### Using Node.js (if installed):
```powershell
cd web
npm install
npm start
# Then open: http://localhost:3000
```

## Dashboard Features

### 📊 Real-Time Metrics
- **Heart Rate (bpm)**: Current beats per minute
- **RMSSD (ms)**: Root Mean Square of Successive Differences (HRV metric)
- **Status**: Classification (Relaxed / Normal / Fatigued)

### 📈 Heart Rate Trend
- Real-time line chart showing last 60 heart rate readings
- Auto-updates every measurement (~15 seconds)
- Color-coded for easy visualization

### 🤖 AI Wellness Recommendation
Personalized recommendations based on your HRV status:
- **Relaxed** (RMSSD > 50ms): Balanced nervous system - maintain your routine
- **Normal** (20-50ms RMSSD): Moderate HRV - consider breathing exercises
- **Fatigued** (RMSSD < 20ms): Stress/fatigue detected - rest and recover

### 🎯 Status Indicator
Visual badge showing your current wellness status with color coding:
- 🟢 **Green**: Relaxed
- 🟡 **Yellow**: Normal
- 🔴 **Red**: Fatigued

## Testing Without Hardware

### Demo Mode
Open the browser console (F12) and run:
```javascript
addSampleData()
```

This will add random sample data to test the dashboard visualization.

## Connecting Your Sparetronic

1. **Upload the sketch** to your Sparetronic Uno R3:
   ```bash
   platformio run --target upload
   ```

2. **Start your measurement**:
   - Press the START/RESET button on your device
   - Place your finger on the STSX0023 pulse sensor
   - Wait ~15 seconds for measurement to complete

3. **View results**:
   - Results display on the LCD and LEDs immediately
   - Data is also sent via Serial (9600 baud)
   - Dashboard will update when serial connection is established

## Serial Data Integration

The Arduino sends JSON data over serial (9600 baud):
```json
{"hr":72,"rmssd":45.3,"status":"Normal"}
```

To capture this data in the web dashboard:

### Using Node.js + Socket.io:
```bash
npm install
npm start
```
(See `server.js` for Socket.io configuration)

### Using Python + Flask:
```bash
pip install flask flask-socketio python-socketio python-socketio[client] pyserial
python server.py
```

### Manual Serial Monitor:
```bash
platformio device monitor
```

## Browser Compatibility

- ✓ Chrome/Edge 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Mobile browsers (responsive design)

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Dashboard loads but no data | Arduino must be connected and sketch uploaded |
| "No I2C device found" on LCD | Run I2C scanner: `examples/i2c_scanner.ino` |
| Port already in use (Node/Python) | Change port: `PORT=3001 npm start` |
| Blank LCD display | Adjust contrast potentiometer on I2C module |

## File Structure

```
web/
├── index.html          # Main dashboard (standalone HTML)
├── server.js           # Node.js + Express + Socket.io server
├── server.py           # Python + Flask + Socket.io server (alternative)
├── simple_server.py    # Basic Python HTTP server
├── package.json        # Node.js dependencies
└── README.md           # This file
```

## Support

For wiring and hardware issues, see:
- [docs/WIRING.md](../docs/WIRING.md)
- [docs/COMPONENTS.md](../docs/COMPONENTS.md)

For troubleshooting, check:
- [docs/LCD_ADDRESS_CONFIG.md](../docs/LCD_ADDRESS_CONFIG.md)


Project Created by Abhinand