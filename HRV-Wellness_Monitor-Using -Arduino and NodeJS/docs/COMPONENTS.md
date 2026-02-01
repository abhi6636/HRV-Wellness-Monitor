# HRV Wellness Monitor - Component List & Specifications

## Core Components

| Component | Qty | Specifications | Notes |
|-----------|-----|-----------------|-------|
| **Sparetronic Uno R3** | 1 | ATmega328P, 5V, CH340 USB chip | Microcontroller, 14 digital I/O, 6 analog |
| **GY-MAX3010X Pulse Sensor** | 1 | I2C heart rate and Pulse Oximetry sensor | Digital sensor, communicates via I2C |
| **LCD 1602A v5.5** | 1 | 16×2 character LCD with I2C module | Address: 0x27 (default), 5V operation |
| **Push Button** | 1 | Tactile momentary switch, normally open | For Start/Reset measurement |
| **LEDs** | 3 | 5mm, ~20mA forward current | Green (Relaxed), Yellow (Normal), Red (Fatigued) |
| **Resistors (1kΩ)** | 3 | 1/4W, ±5% tolerance | Current limiting for LEDs |
| **Resistor (100Ω)** | 1 | 1/4W, ±5% tolerance | Optional pull-down/debounce for button |
| **Active Buzzer** | 1 | 5V piezo, ~85dB @ 10cm | Alarm for Fatigued status (Red LED) |
| **Breadboard** | 1 | Full-size, 830 tie points | For prototyping and connections |
| **Jumper Wires** | 20+ | Male-to-male, assorted colors | Signal and power distribution |
| **USB Cable** | 1 | Type-A to Type-B | Programming and power (5V) |
| **USB Power Adapter** | 1 | 5V/2A minimum | Alternative to laptop power |

## Pin Mapping

```
Arduino Uno R3 Pin Configuration:
====================================

ANALOG INPUTS (ADC):
  A4/A5 → Pulse Sensor (I2C SDA/SCL)

DIGITAL I/O:
  D2  → Push Button (Start/Reset) [INPUT_PULLUP]
  D3  → Green LED (Relaxed status)
  D4  → Yellow LED (Normal status)
  D5  → Red LED (Fatigued status)
  D6  → Active Buzzer (tone output)

I2C INTERFACE (for LCD 1602A):
  A4 (SDA) → LCD I2C SDA (data)
  A5 (SCL) → LCD I2C SCL (clock)

POWER:
  5V  → Breadboard power rail
  GND → Breadboard ground rail
```

## Power Budget

| Component | Current | Voltage | Notes |
|-----------|---------|---------|-------|
| Arduino Uno | ~50mA | 5V | Logic and microcontroller |
| Pulse Sensor (MAX30102) | ~1mA | 5V/3.3V | Digital I2C sensor |
| LCD 1602A (backlit) | ~50mA | 5V | Via I2C module |
| Green LED (20mA + 1kΩ) | ~20mA | 5V | Low brightness, safe |
| Yellow LED (20mA + 1kΩ) | ~20mA | 5V | Low brightness, safe |
| Red LED (20mA + 1kΩ) | ~20mA | 5V | Low brightness, safe |
| Active Buzzer (intermittent) | ~30mA | 5V | Only during alerts |
| **Total (all on)** | ~195mA | 5V | USB provides 500mA–2A ✓ |

USB power is sufficient; no external PSU required (unless running large displays).

## Component Sources

- **Sparetronic Uno R3**: Widely available electronics retailers; uses CH340 USB chip
- **GY-MAX3010X Pulse Sensor**: Available as MAX30102 or MAX30100 modules
- **LCD 1602A I2C**: Common on AliExpress, Amazon
- **Breadboard & Wires**: Standard electronics kits
- **Resistors & LEDs**: Assorted electronics kits

## Hardware Assembly Checklist

- [ ] Mount Sparetronic Uno R3 on breadboard
- [ ] Connect USB cable to Arduino (CH340 drivers installed on PC)
- [ ] Wire GY-MAX3010X Pulse Sensor to I2C (SDA → A4, SCL → A5, VCC, GND)
- [ ] Wire LCD 1602A v5.5 I2C (SDA → A4, SCL → A5, 5V, GND)
- [ ] Wire Push Button to D2 (with pull-up resistor 100Ω optional)
- [ ] Wire Green LED + 1kΩ to D3 (anode → D3, cathode → GND)
- [ ] Wire Yellow LED + 1kΩ to D4 (anode → D4, cathode → GND)
- [ ] Wire Red LED + 1kΩ to D5 (anode → D5, cathode → GND)
- [ ] Wire Active Buzzer to D6 (positive → D6, negative → GND)
- [ ] Double-check all connections before powering
