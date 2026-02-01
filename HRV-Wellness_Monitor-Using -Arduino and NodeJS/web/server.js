const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
// Fix for SerialPort v9 compat
const SerialPort = require('serialport');
const ReadlineParser = SerialPort.parsers.Readline;
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

// Serve static files from web directory
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;
const BAUD_RATE = 9600;

let serialPort = null;
let parser = null;

async function autoDetectPort() {
  try {
    const ports = await SerialPort.list();
    if (!ports || !Array.isArray(ports)) {
      console.log('\n⚠️  Serial port list unavailable');
      return null;
    }

    console.log('\n📋 Available ports:', ports.map(p => ({ port: p.path, description: p.description })));

    // Prefer CH340 devices (common on Sparetronic Uno R3 clone boards)
    for (const p of ports) {
      const m = (p.manufacturer || '').toLowerCase();
      const vid = (p.vendorId || '').toLowerCase();
      const pid = (p.productId || '').toLowerCase();
      if (m.includes('ch340') || vid === '1a86' || pid === '7523') {
        console.log('✓ Auto-detected CH340 device:', p.path);
        return p.path;
      }
    }

    // Fallback: look for common Arduino identifiers
    for (const p of ports) {
      const id = (p.manufacturer || '') + ' ' + (p.path || '');
      if (/arduino|usb|ftdi/i.test(id)) {
        console.log('✓ Found Arduino-like device:', p.path);
        return p.path;
      }
    }

    // Last resort: use first available port
    if (ports.length > 0) {
      console.log('✓ Using first available port:', ports[0].path);
      return ports[0].path;
    }
  } catch (e) {
    console.error('❌ Error listing ports:', e.message);
  }
  return null;
}

async function openSerialConnection(portPath) {
  try {
    console.log(`\n📡 Opening serial port: ${portPath}`);
    // Fix for SerialPort v9: new SerialPort(path, options)
    serialPort = new SerialPort(portPath, { baudRate: BAUD_RATE });

    serialPort.on('error', (err) => {
      console.error('❌ Serial port error:', err.message);
      serialPort = null;
      parser = null;
    });

    serialPort.on('close', () => {
      console.log('❌ Serial port closed');
      serialPort = null;
      parser = null;
      // Try to reconnect after 2 seconds
      setTimeout(async () => {
        console.log('🔄 Attempting to reconnect...');
        const newPort = await autoDetectPort();
        if (newPort) await openSerialConnection(newPort);
      }, 2000);
    });

    parser = serialPort.pipe(new ReadlineParser({ delimiter: '\n' }));

    parser.on('data', (line) => {
      line = line.trim();
      if (line) {
        try {
          const obj = JSON.parse(line);
          console.log('📊 HRV Data received:', obj);
          io.emit('hrv', obj);
        } catch (e) {
          console.log('📝 Raw serial data:', line);
          // Send IR data for real-time graph
          if (line.includes('IR Value:') && line.includes('Finger:')) {
            try {
              const irMatch = line.match(/IR Value:\s*(\d+)/);
              const fingerMatch = line.includes('Finger: YES');
              if (irMatch) {
                const irValue = parseInt(irMatch[1]);
                io.emit('irData', {
                  value: irValue,
                  finger: fingerMatch,
                  timestamp: Date.now()
                });
              }
            } catch (err) {
              // Ignore parsing errors
            }
          }
        }
      }
    });

    console.log(`✓ Connected @ ${BAUD_RATE} baud`);
    io.emit('serialConnected', { port: portPath, baudRate: BAUD_RATE });
  } catch (err) {
    console.error(`❌ Failed to open ${portPath}:`, err.message);
    serialPort = null;
    parser = null;
  }
}

(async () => {
  // Get port from environment or auto-detect
  const portPath = process.env.SERIAL_PORT || await autoDetectPort();

  if (!portPath) {
    console.log('\n⚠️  No Arduino detected on serial ports.');
    console.log('   To manually specify port:');
    console.log('   $env:SERIAL_PORT="COM3"');
    console.log('   npm start\n');
  } else {
    await openSerialConnection(portPath);
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 HRV Wellness Monitor Web UI`);
    console.log(`   http://localhost:${PORT}`);
    console.log(`\n📖 Open this URL in your browser\n`);
  });
})();

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log(`✓ Client connected: ${socket.id}`);

  // Notify client of current serial status
  if (serialPort && serialPort.isOpen) {
    socket.emit('serialConnected', { port: serialPort.path, baudRate: BAUD_RATE });
  } else {
    socket.emit('serialDisconnected');
  }

  socket.on('disconnect', () => {
    console.log(`✗ Client disconnected: ${socket.id}`);
  });

  socket.on('error', (err) => {
    console.error('Socket error:', err);
  });
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n⏹️  Shutting down...');
  if (serialPort && serialPort.isOpen) {
    serialPort.close(() => {
      console.log('Serial port closed');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
});

module.exports = { app, server, io };
