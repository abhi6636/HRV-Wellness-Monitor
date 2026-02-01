# LCD I2C Address Configuration

## Default Address
The LCD 1602A v5.5 I2C module typically uses address **0x27**.

Current setting in `src/main.ino`:
```cpp
const byte LCD_I2C_ADDR = 0x27;
```

## Common I2C Addresses
- **0x27** — Most common (PCF8574 chip)
- **0x3F** — Alternative (some modules)

## If LCD Shows Garbage or Doesn't Display

### Step 1: Find Your LCD's Address
1. Upload the **I2C Scanner** sketch:
   ```bash
   # Comment out line in platformio.ini temporarily or use Arduino IDE
   # Upload src/i2c_scanner.ino to your Sparetronic
   ```

2. Open **Serial Monitor** (9600 baud) via VS Code or Arduino IDE
3. The scanner will show all detected I2C devices and their addresses

### Step 2: Update the Address
Once you find the address (e.g., `0x3F`), edit `src/main.ino`:

```cpp
const byte LCD_I2C_ADDR = 0x3F;  // Change 0x27 to your address
```

Then rebuild and upload.

## Troubleshooting

| Symptom | Likely Cause | Solution |
|---------|-------------|----------|
| Blank LCD | Wrong I2C address | Run I2C scanner |
| LCD shows garbage | Contrast setting | Adjust potentiometer on I2C module |
| No cursor/no backlight | I2C connection loose | Reseat jumpers on breadboard |
| "No I2C device found" | Wiring error | Check SDA (A4) and SCL (A5) connections |

## I2C Wiring Check (Sparetronic Uno R3)

```
LCD 1602A v5.5 I2C Module    →    Sparetronic Uno R3
─────────────────────────────────────────────────────
VCC (red)                    →    5V
GND (black)                  →    GND
SDA (yellow)                 →    A4
SCL (orange)                 →    A5
```

All four wires must be connected for I2C to work.
