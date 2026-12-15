/*
  All text on the site lives here. Edit this file, then run "npm run build"
  (or push to main and let GitHub Actions build it).
  Fields left as '' are hidden on the page.
*/
const IMG = './Asset/img/';

export default {
  name: ['GUNTUR', 'SULISTYO'],
  fullName: 'Guntur Sulistyo',
  partNo: 'GS-2022',
  rev: 'REV 2026.12',
  role: 'Electrical Engineering · Power Electronics Laboratory, UGM',
  location: 'Yogyakarta, Indonesia',
  portrait: IMG + 'portrait.webp',
  portraitAlt: 'Guntur Sulistyo in a white shirt and grey plaid vest',

  contact: {
    email: '',
    github: { label: 'github.com/Grsliy', url: 'https://github.com/Grsliy' },
    linkedin: { label: 'linkedin.com/in/guntur-sulistyo', url: 'https://www.linkedin.com/in/guntur-sulistyo' }
  },

  nav: [['overview', 'Overview'], ['pinout', 'Skills'], ['timing', 'Experience'], ['applications', 'Projects'], ['characteristics', 'Results'], ['ordering', 'Contact']],

  hero: {
    meta: ['ELECTRICAL ENGINEERING', 'UNIVERSITAS GADJAH MADA', 'YOGYAKARTA, ID'],
    lead: 'Final-year electrical engineering student at Universitas Gadjah Mada and assistant at its Power Electronics Laboratory. I model, control, and test power converters, mostly on FPGAs and STM32 microcontrollers.',
    features: [
      'FPGA hardware-in-the-loop for three-phase inverters, validated against hand calculations',
      'Thesis on filter-inductor saturation in a grid-connected inverter, defended in 2026',
      'Co-creator of a registered copyright for an FMU-based inverter current controller',
      'Verilog, STM32, PLECS, LTspice, Python'
    ],
    ctaPrimary: 'See projects',
    ctaPrint: 'Print CV',
    scope: { title: 'PLANT CURRENTS', timebase: '5 ms/div', channels: [['CH1', 'ia'], ['CH2', 'ib'], ['CH3', 'ic'], ['CH4', 'SPWM a']] }
  },

  overview: {
    eyebrow: '01',
    title: 'General Description',
    text: [
      'Most of my work is on inverters: modeling them, controlling them, and testing the controller before it reaches real hardware.',
      'My main lab project runs an inverter’s power stage as a real-time model on an FPGA, written in Verilog, while an STM32 drives it with the same PWM and SPI signals it would use on a real converter. I like work that moves between simulation and the bench, from a model or a firmware build to a waveform on the oscilloscope.'
    ],
    facts: [
      ['Based in', 'Yogyakarta, Indonesia'],
      ['Focus', 'Power electronics, FPGA, embedded systems'],
      ['Languages', 'Indonesian, English']
    ],
    education: {
      label: 'Education',
      degree: 'Bachelor of Engineering (S.T.), Electrical Engineering',
      school: 'Universitas Gadjah Mada, Yogyakarta',
      years: '2022 – 2026',
      thesis: 'Thesis: Analysis of Filter Inductor Saturation Effects on the Output Current Quality of a Grid-Connected Three-Phase Inverter'
    }
  },

  pinout: {
    eyebrow: '02',
    title: 'Pin Configuration',
    note: 'Skills as pins of a 14-pin package. Hover or focus a row to find the pin.',
    chip: ['GS-2022', 'SKILLS'],
    sides: ['HARDWARE & FIRMWARE', 'SIMULATION & SOFTWARE'],
    // pins 1-7 run down the left side, 8-14 run up the right side
    pins: [
      ['VERILOG', 'HDL', 'FPGA plant models for HIL, SeBatt chip IP'],
      ['VIVADO', 'TOOL', 'Synthesis and timing on Cmod S7-25 and Nexys A7-100T'],
      ['STM32', 'MCU', 'F401 and G474: SPWM, SPI, ADC, closed-loop excitation'],
      ['ESP32', 'MCU', 'ESP32-C3 for the RFID lab logbook'],
      ['KICAD', 'PCB', 'Single-sided logbook board, 46 × 48 mm'],
      ['RT BOX', 'HIL', 'PLECS RT Box 2 for SPI link and HIL tests'],
      ['BENCH', 'LAB', 'Oscilloscope measurement, breadboard prototyping'],
      ['LATEX', 'DOC', 'Thesis and the inverter textbook draft'],
      ['COCOTB', 'VERIF', 'Python testbenches for the SeBatt RTL'],
      ['PYTHON', 'SW', 'Bit-exact verification models, data processing'],
      ['MODELICA', 'SIM', 'OpenModelica models and FMU export (FMI)'],
      ['SIMULINK', 'SIM', 'MATLAB/Simulink FMU import tests'],
      ['LTSPICE', 'SIM', 'Nonlinear inductor model, gate-driver circuits'],
      ['PLECS', 'SIM', 'Inverter and grid models, reference results']
    ]
  },

  timing: {
    eyebrow: '03',
    title: 'Timing Diagram',
    note: 'Roles, then dated milestones from December 2025 to December 2026.',
    roles: [
      {
        title: 'Laboratory Assistant',
        place: 'Power Electronics Laboratory, DTETI UGM',
        when: 'Current',
        points: [
          'Builds FPGA-based hardware-in-the-loop rigs for three-phase inverters, from the RL-load version to a grid-following one.',
          'Builds lab tools, including an RFID visitor logbook and a B-H curve tracer for magnetic cores.'
        ]
      },
      {
        title: 'Research Contributor, P2M Grant',
        place: 'FMU models of a three-phase inverter',
        when: '2026',
        points: [
          'Inverter models packaged as FMUs so the same model runs in PLECS, OpenModelica, and MATLAB/Simulink.',
          'Co-creator of the registered copyright “FMU-Based Current Control System for a Three-Phase Inverter” (record 001478933, held by UGM).'
        ]
      },
      {
        title: 'Teaching Assistant, Vectors and Matrices',
        place: 'Class A, DTETI UGM',
        when: '2026',
        points: ['Prepared quizzes and answer keys, and graded homework and quizzes.']
      },
      {
        title: 'Hackathon Participant, Team NaS',
        place: 'Hackathon Deeptech 2026, ICDeC ITB Innovation Park',
        when: 'Oct 2026',
        points: ['Mini proposal passed selection for the onsite round. Built the SeBatt secure battery chip in Verilog with the team.']
      }
    ],
    start: [2025, 12],
    end: [2026, 12],
    lanes: ['THESIS', 'RESEARCH', 'TEACHING', 'EVENTS', 'PROJECTS'],
    events: [
      { lane: 'PROJECTS', from: [2025, 12], label: 'Power electronics final project on GitHub' },
      { lane: 'THESIS', from: [2026, 8], label: 'Thesis submitted for defense' },
      { lane: 'RESEARCH', from: [2026, 8], label: 'FMU current controller published, copyright filed' },
      { lane: 'RESEARCH', from: [2026, 9], label: 'HIL with RL load validated on hardware' },
      { lane: 'TEACHING', from: [2026, 9], to: [2026, 12], label: 'TA, Vectors and Matrices' },
      { lane: 'EVENTS', from: [2026, 10], label: 'Hackathon Deeptech 2026, 21–23 Oct' },
      { lane: 'THESIS', from: [2026, 11], label: 'Thesis revisions completed' }
    ]
  },

  applications: {
    eyebrow: '04',
    title: 'Application Information',
    note: 'Projects, each marked with its status the way a datasheet marks a part.',
    all: 'All',
    status: {
      production: ['PRODUCTION DATA', 'Done and validated'],
      sample: ['ENGINEERING SAMPLE', 'Working prototype, parts validated'],
      preview: ['PRODUCT PREVIEW', 'In design or in progress']
    },
    open: 'Details',
    close: 'Close',
    specs: 'Key specifications',
    projects: [
      {
        id: 'thesis', status: 'production', year: '2026', kind: 'Bachelor thesis',
        tags: ['Power electronics', 'Research'],
        title: 'Filter Inductor Saturation in a Grid-Connected Inverter',
        summary: 'How a saturating L-filter inductor distorts the output current of a three-phase grid-connected inverter, and how much closed-loop current control can recover.',
        points: [
          'Modeled a sendust powder-core inductor (KS250-060A-HF) as a nonlinear element in LTspice, using the flux-linkage versus current curve from its datasheet.',
          'Compared it with an ideal inductor across injection current and DC-link voltage, in open loop and with closed-loop current control.',
          'At about 10.75 A fundamental, the inductance near the current peak drops from 4.85 mH to about 1.85 mH, and low-order current THD rises from 0.35% to 1.31%, led by the fifth harmonic.',
          'Closed-loop control cuts low-order THD by 85–96% while the current stays below the saturation current (about 9.08 A). The reduction falls to about 49% at 21.38 A.'
        ],
        specs: [['Tool', 'LTspice'], ['Core', 'KS250-060A-HF'], ['THD at 10.75 A', '0.35% → 1.31%'], ['Defended', '2026']],
        figures: [
          [IMG + 'thesis-thd.webp', 'Low-order THD versus injection current: open loop, closed loop, and ideal inductor.'],
          [IMG + 'thesis-saturation.webp', 'Output current with an ideal inductor and with the saturating model.']
        ],
        links: []
      },
      {
        id: 'hil-rl', status: 'production', year: '2026', kind: 'Lab project',
        tags: ['FPGA', 'Embedded', 'Power electronics'],
        title: 'FPGA Hardware-in-the-Loop: Three-Phase Inverter with RL Load',
        summary: 'A low-cost HIL rig. An FPGA runs the inverter and load model in real time, and an STM32 drives it with SPWM the way it would drive a real inverter.',
        points: [
          'Plant model of a three-phase inverter with an RL load runs on a Digilent Cmod S7-25.',
          'An STM32F401 generates three SPWM signals. The FPGA computes ia, ib, and ic and sends them back over SPI, and the STM32 forwards them to a PC over UART.',
          'The FPGA also outputs the currents as PWM through RC filters, so the waveforms can be checked directly on an oscilloscope.',
          'Validated end to end: HIL currents match hand calculations for period, phase shift, and amplitude.'
        ],
        specs: [['Plant', 'Cmod S7-25 (Spartan-7)'], ['Controller', 'STM32F401'], ['Link', 'PWM lines + SPI'], ['Control', 'Open-loop SPWM']],
        figures: [
          [IMG + 'hil-rl-scope.webp', 'Three-phase plant currents from the FPGA’s analog outputs.'],
          [IMG + 'hil-rl-telemetry.webp', 'The same currents received over SPI and UART, plotted against the predicted peak.'],
          [IMG + 'hil-rl-bench.webp', 'Cmod S7-25 and STM32 wired on the bench.']
        ],
        links: []
      },
      {
        id: 'hil-gfl', status: 'sample', year: '2026', kind: 'Lab team project',
        tags: ['FPGA', 'Power electronics'],
        title: 'FPGA HIL for a Grid-Following Inverter',
        summary: 'The grid-connected version of the HIL rig. The inverter and grid run on a Nexys A7-100T, the controller runs on an STM32 NUCLEO-G474RE, and control is added step by step.',
        points: [
          'Plant model derived in continuous and discrete form (forward Euler, 100 ns step) as the basis for the RTL.',
          'The plant RTL matches a Python verification model bit for bit and meets timing at 10 MHz.',
          'The SPI link between a PLECS RT Box 2 and the FPGA is tested on hardware at 1 MHz.',
          'A PLECS model serves as the reference for comparing final results.'
        ],
        specs: [['Plant', 'Nexys A7-100T'], ['Controller', 'NUCLEO-G474RE'], ['Step', '100 ns'], ['Clock', '10 MHz']],
        figures: [[IMG + 'hil-gfl-pwm.webp', 'PWM with deadtime, measured on the oscilloscope.']],
        links: []
      },
      {
        id: 'fmu', status: 'sample', year: '2026', kind: 'P2M research grant',
        tags: ['Power electronics', 'Research'],
        title: 'FMU Inverter Models for PLECS, OpenModelica, and Simulink',
        summary: 'Three-phase inverter models packaged as Functional Mock-up Units under the FMI standard, so one model runs across simulation tools.',
        points: [
          'Models range from an open-loop SPWM inverter to a grid-following inverter with PLL, P/Q control, and a dq current loop.',
          'Models are exported from PLECS and OpenModelica, then imported and tested in the other tools.',
          'Registered copyright, computer program: “FMU-Based Current Control System for a Three-Phase Inverter”, record 001478933 (2026), co-created, held by Universitas Gadjah Mada.'
        ],
        specs: [['Standard', 'FMI'], ['Tools', 'PLECS, OpenModelica, Simulink'], ['Copyright', '001478933']],
        figures: [],
        diagram: ['PLECS', 'FMU', 'Modelica', 'Simulink'],
        links: []
      },
      {
        id: 'sebatt', status: 'sample', year: '2026', kind: 'Hackathon, team NaS',
        tags: ['FPGA', 'Embedded'],
        title: 'SeBatt: Secure Battery Identity Chip',
        summary: 'A chip for EV battery packs that signs each voltage sample, so a swap station can tell whether the pack’s voltage history was edited.',
        points: [
          'Hackathon Deeptech 2026: Designing Chips for Real-World Impact, IoT track, ICDeC ITB Innovation Park, 21–23 October 2026. The mini proposal passed selection.',
          'Each periodic voltage sample gets a counter value that can only increase and an HMAC-SHA-256 tag, so edited, deleted, or inserted samples fail the check at the station.',
          'All IP is plain Verilog/SystemVerilog with no vendor IP or soft processor: I2C reader for an ADS1115 ADC, HMAC-SHA-256, a ring-oscillator PUF key path, and a UART link to a Python station emulator.',
          'The authentication chain passes 26 of 26 cocotb simulation tests. Bitstreams are built for a Cmod S7 and a Kria KV260.'
        ],
        specs: [['HDL', 'Verilog/SystemVerilog'], ['Crypto', 'HMAC-SHA-256'], ['Tests', '26/26 cocotb'], ['Boards', 'Cmod S7, KV260']],
        figures: [],
        diagram: ['ADC', 'HMAC', 'PUF', 'UART'],
        links: []
      },
      {
        id: 'logbook', status: 'sample', year: '2026', kind: 'Lab tool',
        tags: ['Embedded'],
        title: 'RFID Visitor Logbook for the Lab',
        summary: 'Registered visitors tap an RFID card at the lab door instead of signing a paper guest book.',
        points: [
          'An ESP32-C3 reads the card through an MFRC522 and posts the UID over HTTPS to Google Apps Script, which matches it and logs the time in a Google Sheet.',
          'An OLED greets the visitor by name or flags an unregistered card, with green and red LEDs, so the unit runs at the door without a PC.',
          'Single-sided 46 × 48 mm PCB in KiCad, laid out for toner transfer, and a 3D-printed case.'
        ],
        specs: [['MCU', 'ESP32-C3'], ['Reader', 'MFRC522'], ['Backend', 'Google Apps Script'], ['PCB', '46 × 48 mm']],
        figures: [
          [IMG + 'logbook-prototype.webp', 'Breadboard prototype: ESP32-C3 SuperMini, RC522 reader, and OLED.'],
          [IMG + 'logbook-welcome.webp', 'Welcome screen after a registered tap.']
        ],
        links: [['Earlier version on GitHub', 'https://github.com/Grsliy/Tapping-system-for-laboratory']]
      },
      {
        id: 'bh', status: 'preview', year: '2026', kind: 'Lab instrument',
        tags: ['Power electronics', 'Embedded'],
        title: 'B-H Curve Tracer for Toroidal Cores',
        summary: 'An instrument for measuring the hysteresis loop of inductor and transformer cores, with excitation, control, acquisition, and display in one unit.',
        points: [
          'Two-winding method with sine excitation up to 1 kHz and primary current up to 10 A peak.',
          'Excitation from a 100 kHz PWM full bridge with an LC filter, on a DC bus of up to 48 V.',
          'An STM32F401 regulates the excitation in closed loop so B stays sinusoidal at the set peak. Raw data goes over USB to Python for loop plots and core parameters.'
        ],
        specs: [['Excitation', 'up to 1 kHz'], ['Current', 'up to 10 A peak'], ['Controller', 'STM32F401']],
        figures: [],
        diagram: ['BRIDGE', 'CORE', 'ADC', 'PC'],
        links: []
      },
      {
        id: 'elday', status: 'production', year: '2025', kind: 'Course final project',
        tags: ['Power electronics'],
        title: 'Switching and SPWM Inverter Simulations',
        summary: 'Final project for a power electronics course, covering device switching up to filtered inverter output.',
        points: [
          'MOSFET switching with a totem-pole gate driver in LTspice.',
          'Single-phase and three-phase SPWM inverters in PLECS, with FFT analysis and a second-order LC filter design.'
        ],
        specs: [['Tools', 'LTspice, PLECS']],
        figures: [],
        diagram: ['GATE', 'SPWM', 'FFT', 'LC'],
        links: [['Repository', 'https://github.com/Grsliy/ELDAY_PowerElectronics_FinalProject_2025']]
      },
      {
        id: 'book', status: 'preview', year: '2026', kind: 'Writing',
        tags: ['Research'],
        title: 'Inverter Textbook (Draft)',
        summary: 'Indonesian-language undergraduate textbook “Inverter: Topology, Modulation, Modeling, and Control”. Draft in progress.',
        points: [],
        specs: [['Format', 'LaTeX'], ['Status', 'Draft']],
        figures: [],
        diagram: ['TOPOLOGY', 'PWM', 'MODEL', 'CONTROL'],
        links: []
      }
    ]
  },

  characteristics: {
    eyebrow: '05',
    title: 'Electrical Characteristics',
    note: 'Values measured or simulated in the projects above. Ref. points to the project.',
    head: ['Parameter', 'Symbol', 'Conditions', 'Value', 'Unit', 'Ref.'],
    rows: [
      ['Filter inductance near current peak', 'L_pk', 'Saturating model, I₁ ≈ 10.75 A (ideal: 4.85 mH)', '1.85', 'mH', 'thesis'],
      ['Low-order current THD, 2nd–50th', 'THD_LO', 'I₁ ≈ 10.75 A, ideal → saturating', '0.35 → 1.31', '%', 'thesis'],
      ['THD reduction by closed-loop control', 'ΔTHD', 'I₁ below I_sat ≈ 9.08 A', '85–96', '%', 'thesis'],
      ['HIL plant time step', 'h', 'Forward Euler, grid-following plant', '100', 'ns', 'hil-gfl'],
      ['FPGA plant clock, timing met', 'f_clk', 'Nexys A7-100T', '10', 'MHz', 'hil-gfl'],
      ['SPI link, RT Box 2 to FPGA', 'f_SPI', 'Tested on hardware', '1', 'MHz', 'hil-gfl'],
      ['RTL simulation tests passed', '—', 'SeBatt authentication chain, cocotb', '26/26', '—', 'sebatt']
    ]
  },

  ordering: {
    eyebrow: '06',
    title: 'Ordering Information',
    code: [['GS', 'Guntur Sulistyo'], ['2022', 'Entry year'], ['EE', 'Electrical Engineering'], ['UGM', 'Universitas Gadjah Mada']],
    text: 'Open to internships and roles in power electronics, embedded systems, and energy.',
    print: 'Print or save as PDF'
  },

  revisions: {
    title: 'Revision History',
    rows: [['2026.12', 'December 2026', 'Initial web release.']]
  }
};
