const powerMeter = {
    id: 'power-meter',
    title: 'ESP32 Smart Power Meter',
    subtitle: 'ESP32 power meter with a live desktop dashboard for voltage, current and power.',
    href: '/projects/power-meter',
    tags: ['ESP32', 'INA219', 'Processing'],
    heroImage: '/ESP32SmartMeterGUI.jpg', // 🖼️
    gallery: [
      { src: '/ESP32Wiring.jpeg', caption: 'Breadboard prototype' }, // 🖼️ add more
    ],
    blocks: {
      overviewText:
        'An ESP32 reads an INA219 current and voltage sensor over I2C and streams bus voltage, current and power over serial. A Processing dashboard plots the readings live, shows running energy and charge, logs every sample to CSV and alerts when the voltage crosses a threshold.',
      skillsTools: [
        { k: 'Skills', v: 'Embedded C/C++, I2C communication, serial communication, data acquisition, data logging, live data visualization' },
        { k: 'Tools', v: 'Arduino IDE, Adafruit INA219 library, Processing' },
        { k: 'Hardware', v: 'ESP32 development board, Adafruit INA219 current/voltage sensor (I2C on GPIO 20 and 19)' },
        { k: 'Interfaces', v: 'Serial link at 115200 baud to a Processing desktop dashboard with keyboard controls' },
      ],
      architectureNotes: [
        'I²C link between the ESP32 and the INA219 for bus voltage, shunt voltage, current and power.',
        'Firmware takes one reading per second (1 Hz) and prints it over serial.',
        'Processing dashboard parses each sample and plots voltage, current and power live, with running energy (mWh) and charge (mAh).',
        'Keyboard controls: start or stop CSV logging, pause, clear the graphs, reset energy and charge, switch units, and set a voltage threshold alert.',
      ],
      timeline: [
        'Wired the INA219 to the ESP32 on a breadboard.',
        'Wrote the firmware that reads the sensor and prints each sample over serial.',
        'Built the Processing dashboard: live graphs, energy and charge, unit switching.',
        'Added CSV logging and the voltage threshold alert.',
      ],
      risks: [
        'Sensor saturation at high load → add shunt options.',
        'Noise coupling → ground routing rework on next PCB.',
        'Next: faster sampling, OTA updates and a calibration step.',
      ],

      repo: 'therealMichaelD/ESP32_SmartMeter_Code',

    },
  }

  export default powerMeter
