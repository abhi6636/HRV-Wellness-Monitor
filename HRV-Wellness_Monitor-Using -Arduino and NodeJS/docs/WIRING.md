# HRV Wellness Monitor - Wiring Diagram

## Breadboard Layout (ASCII Schematic)

```
                    SPARETRONIC UNO R3 (ATmega328P, CH340)
                  ┌─────────────────────────────────────┐
                  │  USB (5V power + data to PC)         │
                  └─────────────────────────────────────┘
                            │
                ┌───────────┴────────────┐
                │                        │
         ╔══════════════════════════════════════╗
         ║       BREADBOARD (830 tie-points)    ║
         ╚══════════════════════════════════════╝
         
         Power Rails:
         ┌────────────────────────────────────────┐
         │ + 5V (red)  |  GND (black)             │
         └────────────────────────────────────────┘

I2C SENSOR (GY-MAX3010X):
  A4 [SDA] ────────> Sensor SDA (data)
  A5 [SCL] ────────> Sensor SCL (clock)
  VCC ──────────────> Sensor VCC (red)
  GND ──────────────> Sensor GND (black)

I2C LCD (1602A v5.5 with I2C Module):
  A4 [SDA] ────────> LCD I2C SDA (yellow)
  A5 [SCL] ────────> LCD I2C SCL (orange)
  5V  ──────────────> LCD 5V (red)
  GND ──────────────> LCD GND (black)

DIGITAL OUTPUTS (LEDs with current limiting):

  D2 [Button] ──────> Push Button ──> GND
              (with 100Ω pull-down, optional)

  D3 [Green] ───[1kΩ]──> Anode of Green LED ──> Cathode to GND
             (resistor limits current to ~5mA)

  D4 [Yellow] ──[1kΩ]──> Anode of Yellow LED ──> Cathode to GND
              (resistor limits current to ~5mA)

  D5 [Red] ─────[1kΩ]──> Anode of Red LED ──> Cathode to GND
           (resistor limits current to ~5mA)

  D6 [Buzzer] ──────> Positive pin of Active Buzzer ──> Negative to GND
              (5V piezo buzzer)

GY-MAX3010X SENSOR WIRING:
  VCC wire (5V/3.3V) ──> Breadboard +5V/3.3V rail
  GND wire (GND)     ──> Breadboard GND rail
  SDA wire (Data)    ──> Sparetronic A4
  SCL wire (Clock)   ──> Sparetronic A5

POWER DISTRIBUTION:
  5V rail: Sparetronic 5V ──> Breadboard +5V ──> [LCD, Buzzer, LEDs, Button]
  GND rail: Sparetronic GND ──> Breadboard GND ──> [All components return]
```

## Detailed Connection Table

| Sparetronic Pin | Component | Wire Color | Notes |
|-------------|-----------|-----------|-------|
| **5V** | Breadboard +5V | Red | Power all components |
| **GND** | Breadboard GND | Black | Ground return path |
| **A4** | Sensor SDA / LCD SDA | Yellow | Data line, I2C |
| **A5** | Sensor SCL / LCD SCL | Orange | Clock line, I2C |
| **A4** | LCD 1602A v5.5 I2C SDA | Yellow | Data line, I2C |
| **A5** | LCD 1602A v5.5 I2C SCL | Orange | Clock line, I2C |
| **D2** | Push Button | Green | Input, pulled high internally |
| **D3** | Green LED (1kΩ) | Green | Output, PWM capable |
| **D4** | Yellow LED (1kΩ) | Yellow | Output, PWM capable |
| **D5** | Red LED (1kΩ) | Red | Output, PWM capable |
| **D6** | Active Buzzer | Purple | Output, tone-capable pin |

## Step-by-Step Wiring Instructions

### 1. Power Rails Setup
- Insert Sparetronic Uno R3 on breadboard (left side, columns A–E)
- Connect 5V pin to red (positive) rail with red wire
- Connect GND pin to black (negative) rail with black wire
- Run power rails vertically along breadboard

### 2. GY-MAX3010X Pulse Sensor (I2C)
- VCC → +5V or +3.3V rail (depending on module)
- GND → GND rail
- SDA → Sparetronic A4 (shared with LCD)
- SCL → Sparetronic A5 (shared with LCD)

### 3. LCD 1602A v5.5 I2C Module
- VCC (red) → +5V rail
- GND (black) → GND rail
- SDA (yellow) → Sparetronic A4 (SDA)
- SCL (orange) → Sparetronic A5 (SCL)

### 4. Push Button (D2)
- One pin → Row connected to D2
- Other pin → GND rail (or via 100Ω to GND for debounce)

### 5. LEDs with Resistors (D3, D4, D5)
- For Green LED:
  - 1kΩ resistor anode → Row connected to D3
  - 1kΩ resistor cathode → Anode of Green LED
  - Green LED cathode → GND rail
- Repeat for Yellow (D4) and Red (D5)

### 6. Active Buzzer (D6)
- Positive pin → Row connected to D6
- Negative pin → GND rail

### 7. Final Checks
- ✓ All 5V connections use red wire
- ✓ All GND connections use black wire
- ✓ Resistors in series with LEDs
- ✓ No exposed wires touching
- ✓ USB cable connected to Sparetronic; CH340 recognized by OS

## Common Issues & Solutions

| Issue | Cause | Fix |
|-------|-------|-----|
| LCD shows garbage | I2C address wrong | Update `0x27` in code if needed; run I2C scanner |
| LEDs don't light | Polarity reversed | Long leg (anode) → D pin; short leg → GND |
| No pulse detection | Sensor I2C wires swapped | Verify SDA → A4, SCL → A5 |
| Button doesn't work | D2 not pulled high | Use internal pullup: `pinMode(2, INPUT_PULLUP)` |
| Buzzer silent | Buzzer polarity | Swap buzzer pins; some are not polarity-sensitive |
| Inconsistent readings | Loose connections | Reseat all breadboard jumpers; avoid bending |
