/*
  All text on the site lives here. Edit this file, then run "npm run build"
  (or push to main and let GitHub Actions build it).
  Fields left as '' are hidden on the page and in the PDF.
*/
const IMG = './Asset/img/';

export default {
  name: 'Guntur Sulistyo',
  headline: 'Electrical Engineering, focused on FPGA, embedded systems, and power electronics',
  location: 'Yogyakarta, Indonesia',
  portrait: IMG + 'portrait.webp',
  portraitAlt: 'Guntur Sulistyo in a white shirt and grey plaid vest',
  cv: './Asset/Guntur-Sulistyo-CV.pdf',

  contact: {
    email: 'guntursulistyo18@gmail.com',
    linkedin: { label: 'linkedin.com/in/guntur-sulistyo', url: 'https://www.linkedin.com/in/guntur-sulistyo' },
    github: { label: 'github.com/Grsliy', url: 'https://github.com/Grsliy' }
  },

  glance: [
    ['Education', 'Electrical Engineering, Universitas Gadjah Mada, 2022–2026'],
    ['Current role', 'Laboratory Assistant, Power Electronics Laboratory'],
    ['Looking for', 'Roles in FPGA and embedded systems, power electronics, and energy'],
    ['Languages', 'Indonesian, English']
  ],

  experience: {
    title: 'Experience',
    committees: 'Student Activities',
    // The row that holds the entries marked committee: true
    group: { title: 'Student Activities', place: 'PKM team and three student committees', when: '2022 – 2024' },
    roles: [
      {
        title: 'Laboratory Assistant',
        place: 'Power Electronics Laboratory, Universitas Gadjah Mada',
        when: 'Present',
        points: [
          'Build real-time test benches for three-phase inverters, so control software can be tested without a physical inverter.',
          'Checked the first test bench against hand calculations. Period, phase, and amplitude all matched.',
          'Build tools for the lab, including an RFID visitor logbook and an instrument that measures magnetic cores.'
        ]
      },
      {
        title: 'Research Contributor, P2M Grant',
        place: 'Inverter simulation models, Universitas Gadjah Mada',
        when: '2026',
        points: [
          'Worked on inverter models in a standard format, so one model can be reused in several simulation programs.',
          'Co-created two registered copyrights, for the inverter current control and voltage control programs, held by the university.'
        ]
      },
      {
        title: 'Teaching Assistant, Vectors and Matrices',
        place: 'Department of Electrical and Information Engineering, Universitas Gadjah Mada',
        when: '2026',
        points: ['Prepared quizzes and answer keys, and graded homework and quizzes for one class.']
      },
      {
        title: 'Team Lead, Team NaS',
        place: 'Hackathon Deeptech 2026, ICDeC ITB Innovation Park',
        when: 'October 2026',
        points: ['Led the team. Our proposal was selected for the onsite round, where we built a chip design that detects tampered battery records.']
      },
      {
        title: 'Intern (Kerja Praktik)',
        place: 'PT Mandau Cipta Tenaga Nusantara (MCTN), PLN Group',
        when: 'Jan – Feb 2025',
        points: ['Analyzed the power system in ETAP, mainly with load flow studies.']
      },
      // Student committees. committee: true keeps them out of the work and lab count in the hero.
      // short is their one line in the PDF.
      // A committee joined in more than one year is one entry, newest role first.
      {
        title: 'Student Creativity Program (PKM)', committee: true, short: 'PKM 2023, electronics and backend',
        place: 'Universitas Gadjah Mada',
        when: 'Feb – Oct 2023',
        points: ['Handled the electronics and the backend of the team project.']
      },
      {
        title: 'Vice Head, Media and Documentation Division', committee: true, short: 'SIMULTAN 2023 and 2024, media and documentation staff then vice head',
        place: 'SIMULTAN 2024. Staff of the same division (DDD) in 2023',
        when: 'Dec 2022 – Jan 2024',
        points: ['2024, vice head: coordinated the creative content and scheduled each post.', '2023, staff: managed the social media accounts and designed content.']
      },
      {
        title: 'Secretariat Staff, Technocorner', committee: true, short: 'Technocorner 2023 and 2024, secretariat staff',
        place: 'Department of Electrical and Information Engineering, UGM. 2023 and 2024',
        when: 'Nov 2022 – Jul 2024',
        points: ['Both years: the contact point between participants and the committee, and kept the participant data.']
      },
      {
        title: 'Staff, Engineering Charity Day Division', committee: true, short: 'Qurban Teknik (QURTEK) 2023, Engineering Charity Day staff',
        place: 'Qurban Teknik (QURTEK) 2023, Faculty of Engineering, UGM',
        when: 'Jun – Jul 2023',
        points: ['Collected and managed donations, and listed the supplies needed for aid distribution.']
      }
    ]
  },

  projects: {
    title: 'Projects',
    status: { done: 'Completed', prototype: 'Prototype', progress: 'In progress' },
    result: 'Result',
    technical: 'Technical details',
    // Cards appear in this order. category feeds the filter buttons. image is the card picture.
    items: [
      {
        id: 'hil-rl', category: 'FPGA', image: IMG + 'hil-rl-scope-dark.webp', status: 'done', year: '2026', kind: 'Laboratory project',
        title: 'Real-Time Test Bench for Inverter Controllers',
        formal: 'FPGA hardware-in-the-loop (HIL) for a three-phase inverter with an RL load',
        summary: 'A low-cost bench where an FPGA chip imitates an inverter and its load in real time. The controller behaves as if it were connected to real equipment.',
        result: 'The measured currents matched hand calculations for period, phase shift, and amplitude.',
        skills: ['FPGA (Verilog)', 'STM32', 'Oscilloscope testing'],
        points: [
          'Plant model of a three-phase inverter with an RL load runs on a Digilent Cmod S7-25.',
          'An STM32F401 generates three SPWM signals. The FPGA computes ia, ib, and ic and sends them back over SPI, and the STM32 forwards them to a PC over UART.',
          'The current waveforms can also be checked directly on an oscilloscope.'
        ],
        specs: [['My role', 'Designed, built, and tested it'], ['Plant', 'Cmod S7-25 (Spartan-7)'], ['Controller', 'STM32F401'], ['Link', 'PWM lines + SPI'], ['Control', 'Open-loop SPWM']],
        figures: [
          [IMG + 'hil-rl-scope.webp', 'Three-phase plant currents measured on the oscilloscope.'],
          [IMG + 'hil-rl-telemetry.webp', 'The same currents received over SPI and UART, plotted against the predicted peak.'],
          [IMG + 'hil-rl-bench.webp', 'Cmod S7-25 and STM32 wired on the bench.']
        ],
        links: []
      },
      {
        id: 'hil-gfl', category: 'FPGA', image: IMG + 'hil-gfl-rtbox.webp', status: 'progress', year: '2026', kind: 'Laboratory team project, project assistant',
        title: 'Test Bench for Grid-Connected Inverters',
        formal: 'FPGA hardware-in-the-loop (HIL) for a grid-following inverter',
        summary: 'The next version of the test bench adds a simulated electricity grid, so controllers for solar and battery inverters can be tested the same way.',
        result: 'The FPGA model matches its software reference exactly and meets the timing requirement for its 10 MHz clock.',
        skills: ['FPGA (Verilog)', 'Python', 'PLECS'],
        points: [
          'Plant model derived in continuous and discrete form (forward Euler, 100 ns step) as the basis for the RTL.',
          'The plant RTL matches a Python verification model bit for bit and meets timing at 10 MHz.',
          'The SPI link between a PLECS RT Box 2 and the FPGA is tested on hardware at 1 MHz.',
          'Control runs on an STM32 NUCLEO-G474RE and is added step by step. A PLECS model serves as the reference for final results.'
        ],
        specs: [['My role', 'Project assistant'], ['Plant', 'Nexys A7-100T'], ['Controller', 'NUCLEO-G474RE'], ['Step', '100 ns'], ['Clock', '10 MHz']],
        figures: [
          [IMG + 'hil-gfl-rtbox.webp', 'Nexys A7-100T wired to a PLECS RT Box 2 through its digital breakout board.'],
          [IMG + 'hil-gfl-nexys.webp', 'The Nexys A7-100T FPGA board of this test bench.'],
          [IMG + 'hil-gfl-pwm.webp', 'PWM with deadtime, measured on the oscilloscope.']
        ],
        links: []
      },
      {
        id: 'firmware', category: 'Embedded', image: IMG + 'firmware-spwm.webp', status: 'progress', year: '2026', kind: 'Laboratory team project, project assistant',
        title: 'STM32 Control Firmware for the Test Bench',
        formal: 'PLL and dq current control on an STM32 NUCLEO-G474RE, tested against an FPGA inverter model',
        summary: 'An inverter that feeds the grid has to follow the grid voltage and deliver the current it is asked for. This firmware does both, and it is tested against the FPGA model of an inverter instead of real power hardware.',
        result: 'With the FPGA inverter model, the current loop held 9.98 A for a 10 A reference, 0.8° from the grid voltage.',
        skills: ['STM32 (C)', 'Current control', 'MCUViewer'],
        points: [
          'Built about 20 small test projects in sequence, from PWM and SPWM through SPI and abc-dq transforms to the PLL and the current loop. SPWM, transforms, PI, PLL, and current control live in one shared library.',
          'An SRF-PLL locks to the grid voltage that the FPGA sends over SPI. Measured: v_d 311.0 V and v_q 0.04 V, for 311 V and 0 V expected.',
          'The dq current loop has a PI controller on each axis, ωL decoupling, and grid-voltage feedforward, tuned for a 200 Hz bandwidth with 68° phase margin.',
          'Against a PLECS RT Box model, the PLL replaced the RT Box angle without changing the current step: 10.07 A in both cases, with rise times of 3.18 and 3.22 ms.'
        ],
        specs: [['My role', 'Wrote and tested the firmware'], ['Board', 'NUCLEO-G474RE'], ['Switching', '10 kHz, 1 µs deadtime'], ['Link to FPGA', 'SPI'], ['Monitoring', 'MCUViewer']],
        figures: [
          [IMG + 'firmware-current-loop.webp', 'MCUViewer during the current-loop test with the FPGA model. The table shows i_d near its 10 A reference, and the plot shows grid voltage v_ga with phase current i_a.'],
          [IMG + 'firmware-pll.webp', 'MCUViewer with the PLL locked: v_pd at 311.0 V and v_pq near zero, with the grid voltages and currents from the FPGA.'],
          [IMG + 'firmware-spwm.webp', 'Three-phase SPWM from the NUCLEO-G474RE on the oscilloscope, one of the early test projects.']
        ],
        links: []
      },
      {
        id: 'cordic', category: 'FPGA', image: IMG + 'cordic-rtbox-cmod.webp', status: 'done', year: '2026', kind: 'Laboratory project',
        title: 'Sine and Coordinate Transforms on FPGA',
        formal: 'CORDIC sine and cosine with Clarke-Park transforms in Verilog, tested on a Cmod S7-25 with a PLECS RT Box 2',
        summary: 'Inverter control needs sine and cosine of the grid angle at every control step. These Verilog modules compute them on an FPGA in a few clock cycles, together with the conversion to rotating coordinates.',
        result: 'On hardware, v_d and v_q from the FPGA stayed within 0.047 V of the PLECS reference, three least significant bits.',
        skills: ['Verilog', 'Fixed-point design', 'PLECS RT Box'],
        points: [
          'Modules: sincos with a 15-stage CORDIC (2 clocks), abc_to_dq (4 clocks), dq_to_abc (5 clocks), vdq_feedforward, and an SPI peripheral, all at 10 MHz.',
          'Each module has a testbench. The largest sine or cosine error over 0–360° is 1.05 × 10⁻⁴.',
          'In an open-loop test the FPGA acted as an inverter feeding the grid model in the RT Box. The grid current reached 10.00 A for a 10 A reference, within 0.002 A.',
          'The design and tests are written up as a guidebook in Indonesian, listed under Publications.'
        ],
        specs: [['My role', 'Wrote the modules and ran the tests'], ['Board', 'Cmod S7-25'], ['Clock', '10 MHz'], ['Tested with', 'PLECS RT Box 2']],
        figures: [
          [IMG + 'cordic-rtbox-cmod.webp', 'Cmod S7-25 connected to the RT Box 2 through its digital breakout board.'],
          [IMG + 'cordic-vdq.webp', 'v_d and v_q computed by the FPGA from the RT Box grid voltage: 311 V and 0 V, as designed. Axis labels are in Indonesian.'],
          [IMG + 'cordic-idq.webp', 'Open-loop test: grid current in dq coordinates, 10 A on d and 0 on q. Axis labels are in Indonesian.']
        ],
        links: []
      },
      {
        id: 'inverter-test', category: 'Power Electronics', image: IMG + 'inverter-boards.webp', status: 'progress', year: '2026', kind: 'Laboratory project',
        title: 'Open-Loop Testing of a Lab Inverter',
        formal: 'Three-phase two-level IGBT inverter with LC filters and a wye resistive load, controlled by a NUCLEO-G474RE',
        summary: 'Before a lab inverter runs closed-loop control, its switching, sensors, and output have to agree with calculation. These tests check that at a safe 30 V.',
        result: 'At 30 V DC with a 20.2 Ω load, the measured voltage-to-current ratio was 20.1 Ω, and the current led the voltage by 2.3° against 1.7° calculated.',
        skills: ['STM32 (C)', 'Sensor calibration', 'Python'],
        points: [
          'Wrote the open-loop firmware: SPWM at m = 0.8 and 50 Hz, 10 kHz switching with 1 µs deadtime, and a soft start.',
          'Calibrated the six channels of a Taraz USM-3IV sensor with linear regression. All six are within the 1% accuracy of the datasheet.',
          'Fitted sine waves to oscilloscope CSV data in Python for peak, phase, and harmonics. Voltage and current both measured 17% below calculation, possibly from IGBT drop and deadtime or from the sensor output scale.',
          'Found a reversed current-sensor polarity on phase a. After the wire was turned around, the three phase currents were 120° apart with equal amplitude.'
        ],
        specs: [['My role', 'Wrote the firmware and ran the tests'], ['Control', 'NUCLEO-G474RE, IR2110 drivers'], ['Power stage', 'Six IGBTs, LC filter per phase'], ['Test', '30 V DC, 20.2 Ω and 15 Ω']],
        figures: [
          [IMG + 'inverter-boards.webp', 'Control board, power board with heatsink, filter inductors, USM-3IV sensor, and load resistors.'],
          [IMG + 'inverter-bench.webp', 'Test bench with GW Instek GPD-3303S supplies and a GDS-3154 oscilloscope.'],
          [IMG + 'inverter-pwm.webp', 'Complementary STM32 PWM at 10.04 kHz with about 1 µs deadtime.'],
          [IMG + 'inverter-currents.webp', 'The three phase currents after the sensor polarity fix, 120° apart.']
        ],
        links: []
      },
      {
        id: 'fmu', category: 'Power Electronics', image: IMG + 'fmu-simulink.webp', status: 'progress', year: '2026', kind: 'Research grant',
        title: 'Reusable Inverter Models Across Simulation Software',
        formal: 'Functional Mock-up Unit (FMU) models of a three-phase inverter',
        summary: 'Inverter models in a standard format, so a model made in one simulation program can run in another.',
        result: 'Seven FMUs from three inverter models were tested in PLECS and MATLAB/Simulink. Two copyrights registered in 2026.',
        skills: ['PLECS', 'OpenModelica', 'MATLAB/Simulink'],
        points: [
          'Three inverter models: an open-loop SPWM inverter, a grid-following inverter with PLL and a dq current loop, and a grid-forming inverter with a voltage loop around the current loop.',
          'The control is exported without the power circuit, so the same control FMU can drive an inverter built in another program.',
          'Models are exported from PLECS and OpenModelica under the FMI standard, then imported and tested in other tools.',
          'Registered copyrights, computer programs: “FMU-Based Current Control System for a Three-Phase Inverter”, record 001478933, and “FMU-Based Voltage Control System for a Three-Phase Inverter”, record 001571895 (2026), co-created, held by Universitas Gadjah Mada.'
        ],
        specs: [['My role', 'Research contributor'], ['Standard', 'FMI'], ['Tools', 'PLECS, OpenModelica, Simulink'], ['Copyright', '001478933, 001571895']],
        figures: [
          [IMG + 'fmu-gfl-circuit.webp', 'Grid-following control FMU from OpenModelica, connected to an inverter and grid built in PLECS.'],
          [IMG + 'fmu-gfl-result.webp', 'Grid voltage (top) and inverter current (bottom) in PLECS. The current reaches its 10 A reference within the first cycle.'],
          [IMG + 'fmu-simulink.webp', 'Three-phase current of the simple inverter FMU in MATLAB/Simulink, with the same 5 A peak as the native PLECS model.']
        ],
        links: []
      },
      {
        id: 'thesis', category: 'Power Electronics', image: IMG + 'cover-thesis.svg', status: 'done', year: '2026', kind: 'Bachelor thesis',
        title: 'Current Quality of a Grid-Connected Inverter',
        formal: 'Analysis of Filter Inductor Saturation Effects on the Output Current Quality of a Grid-Connected Three-Phase Inverter',
        summary: 'Inverter filters lose effectiveness at high current, which distorts the electricity sent to the grid. I simulated the effect and measured how much a control system can correct it.',
        result: 'In simulation, current control cut low-order distortion by 85 to 96% while the current stayed below the saturation point.',
        skills: ['LTspice', 'Circuit modeling', 'Data analysis'],
        points: [
          'Modeled a sendust powder-core inductor (KS250-060A-HF) as a nonlinear element in LTspice, using the flux-linkage versus current curve from its datasheet.',
          'Compared it with an ideal inductor across injection current and DC-link voltage, in open loop and with closed-loop current control.',
          'At about 10.75 A fundamental, the inductance near the current peak drops from 4.85 mH to about 1.85 mH, and low-order current THD rises from 0.35% to 1.31%, led by the fifth harmonic.',
          'Closed-loop control cuts low-order THD by 85–96% while the current stays below the saturation current (about 9.08 A). The reduction falls to about 49% at 21.38 A.'
        ],
        specs: [['My role', 'Author'], ['Tool', 'LTspice'], ['Core', 'KS250-060A-HF'], ['THD at 10.75 A', '0.35% → 1.31%'], ['Defended', '2026']],
        figures: [
          [IMG + 'thesis-chart.svg', 'Distortion in the current sent to the grid, without and with control.'],
          [IMG + 'thesis-thd.webp', 'Low-order THD versus injection current: open loop, closed loop, and ideal inductor.'],
          [IMG + 'thesis-saturation.webp', 'Output current with an ideal inductor and with the saturating model.']
        ],
        links: []
      },
      {
        id: 'logbook', category: 'Embedded', image: IMG + 'logbook-prototype.webp', status: 'prototype', year: '2026', kind: 'Laboratory tool',
        title: 'RFID Visitor Logbook',
        formal: 'ESP32-C3 card reader with a Google Sheets record',
        summary: 'Registered visitors tap a card at the lab door instead of signing a paper guest book. Each visit is saved to an online spreadsheet.',
        result: 'The prototype reads cards, greets visitors by name, and records visits without a computer at the door.',
        skills: ['ESP32', 'PCB design (KiCad)', 'Google Apps Script'],
        points: [
          'An ESP32-C3 reads the card through an MFRC522 and posts the UID over HTTPS to Google Apps Script, which matches it and logs the time in a Google Sheet.',
          'An OLED greets the visitor by name or flags an unregistered card, with green and red LEDs.',
          'Single-sided 46 × 48 mm PCB in KiCad, laid out for toner transfer, and a 3D-printed case.'
        ],
        specs: [['My role', 'Designed and built it'], ['MCU', 'ESP32-C3'], ['Reader', 'MFRC522'], ['Backend', 'Google Apps Script'], ['PCB', '46 × 48 mm']],
        figures: [
          [IMG + 'logbook-welcome.webp', 'Welcome screen after a registered tap.'],
          [IMG + 'logbook-prototype.webp', 'Breadboard prototype: ESP32-C3 SuperMini, RC522 reader, and OLED.']
        ],
        links: [['Earlier version on GitHub', 'https://github.com/Grsliy/Tapping-system-for-laboratory']]
      },
      {
        id: 'hipovest', category: 'Embedded', image: IMG + 'hipovest-jacket-card.webp', status: 'prototype', year: '2025', kind: 'Capstone team project, five students',
        title: 'HipoVest: Hypothermia Warning Jacket',
        formal: 'Wearable that detects early hypothermia in mountain hikers and reports to the base camp over LoRa, capstone design B-03',
        summary: 'Hikers caught in the cold can lose body heat before they notice it. This jacket measures body temperature, warms the wearer, and sends the hiker’s condition and location to the rescue post.',
        result: 'On the prototype, a body reading of 33.1 °C showed as mild hypothermia on the jacket display, and the emergency button sent an SOS to the receiver.',
        skills: ['STM32 (C)', 'LoRa', 'GPS'],
        points: [
          'An STM32 reads an LM35 at the armpit, a NEO-6M GPS module, and an emergency button, and shows the status on a 16×2 I2C LCD.',
          'Body temperature, hypothermia level, and position go over LoRa (E32-900T) to a receiver at the base camp, which feeds a web dashboard.',
          'Teammates designed the fuzzy-logic level classification and the fuzzy-PID control of the heating pads, and built the dashboard.',
          'Runs from a 5000 mAh power bank for 3 to 6 hours, depending on how hard the pads heat. Shown at the capstone exhibition at GIK UGM in November 2025.'
        ],
        specs: [['My role', 'Electronics, STM32 firmware, LoRa and GPS link'], ['MCU', 'STM32'], ['Sensors', 'LM35, NEO-6M GPS'], ['Radio', 'LoRa E32-900T'], ['Power', '5000 mAh power bank']],
        figures: [
          [IMG + 'hipovest-jacket.webp', 'The jacket, with the 16×2 LCD on the chest.'],
          [IMG + 'hipovest-enclosure.webp', 'Control box in the jacket pocket, with the LoRa antenna, power switch, and emergency button.'],
          [IMG + 'hipovest-level.webp', 'Jacket display: body 33.1 °C, heating pad 40.9 °C, level “Ringan” (mild).'],
          [IMG + 'hipovest-sos.webp', 'Display after the emergency button is pressed: “Emergency ON! SOS terkirim” (SOS sent).'],
          [IMG + 'hipovest-diagram.webp', 'System overview from the team guidebook: jacket, LoRa receiver, and web monitoring.']
        ],
        links: []
      },
      {
        id: 'sebatt', category: 'FPGA', image: IMG + 'cover-sebatt.svg', status: 'prototype', year: '2026', kind: 'Hackathon team project, team lead',
        title: 'SeBatt: Tamper Detection for EV Batteries',
        formal: 'Secure battery identity chip, Hackathon Deeptech 2026, IoT track',
        summary: 'A chip design that signs each battery reading, so a battery swap station can tell whether the record was edited.',
        result: 'All 26 simulation tests of the authentication chain passed.',
        skills: ['Verilog', 'Hardware security', 'Python'],
        points: [
          'Each periodic voltage sample gets a counter value that can only increase and an HMAC-SHA-256 tag, so edited, deleted, or inserted samples fail the check at the station.',
          'All IP is plain Verilog/SystemVerilog with no vendor IP or soft processor: I2C reader for an ADS1115 ADC, HMAC-SHA-256, a ring-oscillator PUF key path, and a UART link to a Python station emulator.',
          'The authentication chain passes 26 of 26 cocotb simulation tests. Bitstreams are built for a Cmod S7 and a Kria KV260.'
        ],
        specs: [['My role', 'Team lead'], ['HDL', 'Verilog/SystemVerilog'], ['Crypto', 'HMAC-SHA-256'], ['Tests', '26/26 cocotb'], ['Boards', 'Cmod S7, KV260']],
        figures: [],
        links: []
      },
      {
        id: 'bh', category: 'Power Electronics', image: IMG + 'cover-bh.svg', status: 'progress', year: '2026', kind: 'Laboratory instrument',
        title: 'Measuring Instrument for Magnetic Cores',
        formal: 'B-H curve tracer for toroidal cores',
        summary: 'A single unit that tests the magnetic cores used in inductors and transformers and plots their behavior. Currently in design.',
        result: '',
        skills: ['Circuit design', 'STM32', 'Python'],
        points: [
          'Two-winding method with sine excitation, designed for up to 1 kHz and up to 10 A peak primary current.',
          'Excitation from a 100 kHz PWM full bridge with an LC filter, on a DC bus of up to 48 V.',
          'An STM32F401 regulates the excitation in closed loop so B stays sinusoidal at the set peak. Raw data goes over USB to Python for loop plots and core parameters.'
        ],
        specs: [['My role', 'Designing it'], ['Excitation', 'up to 1 kHz'], ['Current', 'up to 10 A peak'], ['Controller', 'STM32F401']],
        figures: [],
        links: []
      },
      {
        id: 'elday', category: 'Power Electronics', image: IMG + 'elday-scope.webp', status: 'done', year: '2025', kind: 'Course final project',
        title: 'MOSFET Gate Driver and SPWM Inverters',
        formal: 'Device switching and SPWM inverters',
        summary: 'Final project for a power electronics course, from a single MOSFET switching a load to a complete three-phase inverter with a filter.',
        result: 'In simulation, the totem-pole driver cut the turn-off delay at a 10 Ω gate resistor from 208 ns to 155 ns, and the bench measurements on the perfboard circuit followed the same trend.',
        skills: ['LTspice', 'PLECS'],
        points: [
          'Low-side MOSFET switching (IRFZ44N) with and without a BD139/BD140 totem-pole gate driver, simulated in LTspice at gate resistors of 10 Ω and 100 Ω.',
          'Built the same circuit on perfboard and measured gate-source and drain-source voltage on the oscilloscope.',
          'Half-bridge, full-bridge, and three-phase SPWM inverters in PLECS, compared in the time domain and by FFT across modulation indices.',
          'Second-order LC output filter of 5 mH and 20 µF, with a 500 Hz cutoff against a 10 kHz carrier.'
        ],
        specs: [['My role', 'Individual project: simulations, circuit build, and measurements'], ['Tools', 'LTspice, PLECS'], ['MOSFET', 'IRFZ44N'], ['Carrier', '10 kHz'], ['Filter', 'LC, 5 mH and 20 µF']],
        figures: [
          [IMG + 'elday-scope.webp', 'Gate-source (yellow) and drain-source (blue) voltage on the oscilloscope, totem-pole driver with a 100 Ω gate resistor.'],
          [IMG + 'elday-board.webp', 'The low-side switch and totem-pole driver on perfboard.'],
          [IMG + 'elday-switching-chart.webp', 'Simulated switching time and energy against gate resistance, low-side and totem-pole.'],
          [IMG + 'elday-three-phase.webp', 'Line-to-neutral output of the three-phase SPWM inverter in PLECS.'],
          [IMG + 'elday-lc-filter.webp', 'Half-bridge output after the LC filter.']
        ],
        links: [['Repository', 'https://github.com/Grsliy/ELDAY_PowerElectronics_FinalProject_2025']]
      }
    ]
  },

  // group: one of the ids in groups. The page shows a tab for each group that has at least one item, in this order.
  // project: id of the project that opens on click. Leave it out when there is none.
  // copyright: registered, process, or planned. Use registered only when the certificate has been issued.
  // Patent: until the application is filed, show only the general title and the status. Do not describe the invention.
  // pdf: one-line note for the PDF. Without it the item is left out there, as the thesis is already under Education.
  publications: {
    title: 'Publications and Writing',
    all: 'All',
    groups: [['journal', 'Journal'], ['conference', 'Conference'], ['patent', 'Patent'], ['copyright', 'Copyright'], ['book', 'Books'], ['thesis', 'Thesis']],
    copyright: { registered: 'Registered copyright', process: 'Copyright in process', planned: 'Copyright planned' },
    items: [
      { group: 'thesis', kind: 'Bachelor thesis', status: 'Defended', year: '2026', cover: ['FILTER', 'SATURATION'], image: IMG + 'pub-thesis.svg', project: 'thesis',
        title: 'Analysis of Filter Inductor Saturation Effects on the Output Current Quality of a Grid-Connected Three-Phase Inverter',
        text: 'Universitas Gadjah Mada.' },
      { group: 'copyright', kind: 'Guidebook', status: 'Manuscript complete', copyright: 'registered', year: '2026', image: IMG + 'book-current.webp', project: 'fmu',
        title: 'FMU-Based Current Control System for a Three-Phase Inverter',
        text: 'Co-author. Steps from an OpenModelica model to an FMU that runs in other simulation software. Copyright record 001478933. In Indonesian.',
        pdf: 'Guidebook in Indonesian, co-author. Registered copyright, record 001478933.' },
      { group: 'copyright', kind: 'Guidebook', status: 'Manuscript complete', copyright: 'registered', year: '2026', image: IMG + 'book-voltage.webp', project: 'fmu',
        title: 'FMU-Based Voltage Control System for a Three-Phase Inverter',
        text: 'Co-author. The second guide, for an inverter that sets its own voltage. Copyright record 001571895. In Indonesian.',
        pdf: 'Guidebook in Indonesian, co-author. Registered copyright, record 001571895.' },
      { group: 'copyright', kind: 'Guidebook', status: 'Manuscript complete', copyright: 'process', year: '2026', image: IMG + 'book-cordic.webp', project: 'cordic',
        title: 'Implementation of CORDIC and the Clarke-Park Transformation on FPGA with Verilog',
        text: 'Co-author. Computing sine, cosine, and coordinate transforms for inverter control, tested on a Cmod S7-25 board. In Indonesian.',
        pdf: 'Guidebook in Indonesian, co-author. Copyright registration in process.' },
      { group: 'copyright', kind: 'Guidebook', status: 'Manuscript in progress', copyright: 'planned', year: '2026', cover: ['FPGA', 'PLANT MODEL'], image: IMG + 'pub-model.svg', project: 'hil-gfl',
        title: 'FPGA-Based Discrete Model of a Grid-Connected Inverter for Testing STM32 Control Systems',
        text: 'Second author. In Indonesian.' },
      { group: 'book', kind: 'Textbook', status: 'Draft', year: '2026', cover: ['INVERTER', 'TEXTBOOK'], image: IMG + 'pub-textbook.svg',
        title: 'Inverter: Topology, Modulation, Modeling, and Control',
        text: 'In Indonesian.' }
    ]
  },

  skills: {
    title: 'Skills',
    groups: [
      ['Simulation and modeling', ['PLECS', 'LTspice', 'MATLAB/Simulink', 'OpenModelica', 'FMI/FMU co-simulation', 'ETAP']],
      ['Embedded and FPGA', ['Verilog', 'AMD Vivado', 'STM32', 'ESP32', 'cocotb']],
      ['Hardware and testing', ['KiCad PCB design', 'PLECS RT Box', 'Hardware-in-the-loop (HIL)']],
      ['Programming and documentation', ['Python', 'Git and GitHub', 'LaTeX']]
    ]
  },

  education: {
    title: 'Education',
    degree: 'Bachelor of Engineering (S.T.), Electrical Engineering',
    school: 'Universitas Gadjah Mada, Yogyakarta',
    years: '2022–2026',
    thesis: 'Thesis: Analysis of Filter Inductor Saturation Effects on the Output Current Quality of a Grid-Connected Three-Phase Inverter. Defended in 2026.',
    training: ['Magatrika Proteus Training (circuit simulation)', 'Department of Electrical and Information Engineering, UGM', 'Mar – Jun 2024'],
    recognition: 'Recognition',
    items: [
      ['Registered copyright, computer program', 'FMU-Based Current Control System for a Three-Phase Inverter. Co-creator, record 001478933, held by Universitas Gadjah Mada.', '2026'],
      ['Registered copyright, computer program', 'FMU-Based Voltage Control System for a Three-Phase Inverter. Co-creator, record 001571895, held by Universitas Gadjah Mada.', '2026'],
      ['Selected for the onsite round, Hackathon Deeptech 2026', 'Team NaS, ICDeC ITB Innovation Park.', '2026']
    ]
  },

  // Text of the web page. The sections above feed both the page and the PDF.
  site: {
    motionKey: 'gs-motion',
    wordmark: 'GUNTUR',
    homeAria: 'Guntur Sulistyo, home',
    nav: [['portfolio', 'Work'], ['publications', 'Publications'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']],
    home: 'Home',
    letsTalk: 'Let’s talk',
    fallback: { mark: 'G.', text: 'Preview not available' },

    hero: {
      topline: ['GUNTUR SULISTYO', 'POWER ELECTRONICS · FPGA · EMBEDDED'],
      status: 'LABORATORY ASSISTANT · UGM',
      title: 'PORTFOLIO',
      hello: 'Hello, I’m',
      name: 'GUNTUR',
      roleLines: ['ELECTRICAL', 'ENGINEERING'],
      description: 'I work on FPGAs, microcontrollers, and power electronics, mostly for inverter control.',
      cta: 'See my work',
      location: 'YOGYAKARTA, INDONESIA',
      manifesto: ['Simulate it. Build it.', 'Measure it.'],
      stats: { projects: ['SELECTED', 'PROJECTS'], roles: ['WORK & LAB', 'ROLES'], guidebooks: 'GUIDEBOOKS' },
      cv: 'DOWNLOAD CV',
      reel: ['VIEW THESIS PROJECT', 'GRID INVERTER'],
      scroll: 'SCROLL TO DISCOVER',
      edition: 'SELECTED WORK / 2025–2026'
    },

    rail: { all: 'SHOW ALL', slide: 'SLIDE VIEW' },

    work: {
      eyebrow: 'SELECTED WORK',
      title: 'PROJECTS',
      all: 'All', search: 'Search', placeholder: 'Keyword…', reset: 'Reset search',
      types: { set: 'IMAGE SET', diagram: 'DIAGRAM', image: 'PHOTO' }
    },

    // Parts of the lab inverter, cut out of one bench photo. box is the part's place in that photo (2016 × 1512 px).
    // spot is where it goes in the parts view: centre x, centre y, and width, in % of the stage.
    exploded: {
      eyebrow: 'A LOOK INSIDE THE HARDWARE',
      title: ['ONE INVERTER,', 'FIVE PARTS.'],
      text: 'The three-phase inverter from my open-loop tests, cut out of one bench photo. Scroll to lay the parts out in the order the power flows through them.',
      project: 'inverter-test',
      button: 'VIEW THE TEST PROJECT',
      toggle: ['SHOW THE PARTS', 'SHOW THE BENCH'],
      credit: ['Photo from the lab bench, December 2026', 'Open-loop test at 30 V DC'],
      parts: [
        { id: 'control', name: 'Control board', text: 'NUCLEO-G474RE and three IR2110 gate drivers. Runs my open-loop SPWM firmware.', box: [0, 800, 425, 1295], spot: [14, 68, 24] },
        { id: 'power', name: 'Power board', text: 'Six IGBTs on one heatsink, switching the 30 V DC bus at 10 kHz.', box: [225, 255, 835, 780], spot: [37, 32, 30] },
        { id: 'filter', name: 'LC filter', text: 'About 5 mH and 4.73 µF per phase. Smooths the switched voltage into a sine wave.', box: [735, 280, 1145, 750], spot: [57, 70, 21] },
        { id: 'sensor', name: 'Sensor board', text: 'Taraz USM-3IV with three isolated voltage and three current channels, calibrated within 1%.', box: [1180, 720, 1695, 1055], spot: [78, 34, 25] },
        { id: 'load', name: 'Load', text: 'Power resistors in wye, tested at 20.2 Ω and 15 Ω per phase.', box: [1515, 225, 2016, 635], spot: [86, 72, 22] }
      ]
    },

    publications: { eyebrow: 'GUIDEBOOKS, BOOKS & THESIS', title: 'PUBLICATIONS & WRITING', view: 'View the project' },

    about: {
      eyebrow: 'ABOUT',
      title: ['FROM SIMULATION', 'TO THE ', 'TEST BENCH.'],
      text: 'I studied Electrical Engineering at Universitas Gadjah Mada, where I defended my thesis in 2026, and I am an assistant at its Power Electronics Laboratory. Most of my work is on inverters, which turn direct current into the alternating current used by the grid.',
      panelHeading: 'EDUCATION & SKILLS',
      eduLabel: 'EDUCATION',
      toolkitLabel: 'TOOLKIT',
      processHeading: 'FROM PROBLEM TO MEASUREMENT',
      process: [
        ['01', 'DEFINE', 'Start from a real need, such as testing control code without risking a real inverter.'],
        ['02', 'MODEL', 'Simulate the candidate designs and choose the one that meets the target.'],
        ['03', 'BUILD', 'Turn the chosen design into HDL, microcontroller firmware, or a circuit board.'],
        ['04', 'TEST', 'Measure the real signals and check them against the simulation and hand calculations.'],
        ['05', 'DOCUMENT', 'Record the method and results so others can repeat the work.']
      ],
      quote: { lines: ['Simulate it first,', 'then build it,'], em: ['then check it', 'on the scope.'], sign: 'Guntur', bottom: ['LET’S BUILD', 'THE NEXT CONVERTER.'] }
    },

    journey: {
      eyebrow: 'EXPERIENCE',
      title: 'WORK, LAB & TEAMS',
      resume: 'DOWNLOAD CV',
      milestonesEyebrow: 'A FEW MILESTONES',
      milestonesTitle: ['FROM THE LAB.', 'TO THE BENCH.'],
      milestones: [['Thesis defended', 'Filter inductor saturation, 2026', 'thesis'], ['First HIL test bench validated', 'FPGA and STM32, 2026', 'hil-rl'], ['Two copyrights registered', 'FMU current and voltage control, 2026', 'fmu'], ['Selected for a hackathon onsite round', 'Hackathon Deeptech, 2026', 'sebatt'], ['RFID logbook prototype', 'ESP32-C3, 2026', 'logbook']]
    },

    contact: {
      eyebrow: 'CONTACT',
      title: ['LET’S WORK', 'TOGETHER'],
      text: 'I am open to roles in FPGA and embedded systems, power electronics, and energy.',
      ctaEmail: 'SEND AN EMAIL', ctaLinkedin: 'MESSAGE ME ON LINKEDIN', copy: 'COPY EMAIL ADDRESS', copied: 'COPIED TO CLIPBOARD',
      card: { project: 'hil-rl', top: ['GUNTUR', 'FPGA / STM32'], title: ['REAL-TIME', 'TEST BENCH.'], caption: 'OPEN THE TEST BENCH PROJECT.', aria: 'Open the test bench project' }
    }
  },

  // Text used only in the PDF
  pdf: {
    summary: 'Laboratory assistant at the Power Electronics Laboratory, Universitas Gadjah Mada, with a thesis on inverter current quality defended in 2026. Experienced in FPGA design, STM32 firmware, and inverter simulation with PLECS and LTspice. Open to roles in FPGA and embedded systems, power electronics, and energy.',
    projects: ['thesis', 'hil-rl', 'hil-gfl', 'fmu', 'sebatt', 'logbook']
  }
};
