window.PORTFOLIO_PROJECTS = [
  {
    id: "rc-car",
    title: "From CAD to a car that moves.",
    category: "Independent build",
    status: "Two physical builds",
    summary: "An independently designed chassis, printed mechanisms and bought-in electronics — refined through two builds to understand what happens when CAD becomes a working assembly.",
    role: "Chassis and mechanism design, 3D printing, mechanical assembly and practical development. The body was adapted from a downloaded model.",
    tools: ["Autodesk Inventor", "3D printing", "Rack-and-pinion steering", "Mechanical assembly", "RC electronics"],
    cover: "assets/rc-hero.webp",
    coverAlt: "The completed RC car on the workbench with its rear lights illuminated",
    sections: [
      {
        heading: "A reason to learn electronics",
        body: "I set myself this project because I wanted to make something that moved. I designed the chassis and mechanical layout in Autodesk Inventor, printed the parts and assembled the car around bought-in motors and radio-control electronics. The work brought together component fit, batteries, wiring, drive and steering in one small vehicle."
      },
      {
        heading: "What the first build revealed",
        body: "The first car showed me where fit and assembly needed more attention. Version two kept the same basic layout, but I enlarged the gear engaging with the steering rack so it could reach the rack without sitting as close to the chassis floor. Small guide walls beside the steering bar helped guide sideways movement and limit twisting."
      },
      {
        heading: "Small changes, more considered assembly",
        body: "I moved the motor mounting hole towards the centre so the motor could fit into the chassis cutout more easily. I also reduced the frame cutouts around the belt and pulley assembly to limit unwanted movement. V2 added headlights, rear lights and a horn. For the exterior, I scaled and modified an existing downloaded body model to fit my own chassis."
      },
      {
        heading: "What I would measure next",
        body: "Making the second car taught me how much clearance, guidance and careful assembly matter. My next idea is a higher steering angle for a drift-style car. Before changing the design again, I would measure steering travel, turning circle and repeatability under consistent conditions, so further development can be compared against a clear starting point."
      }
    ],
    gallery: [
      { src: "assets/rc-v2.webp", width: 1600, height: 738, alt: "Dylan's second RC car build with its adapted black body fitted and headlights illuminated", caption: "V2 with the adapted body fitted and headlights on." },
      { src: "assets/rc-cad.webp", width: 1600, height: 832, alt: "Autodesk Inventor model of the RC car chassis, drive and steering layout", caption: "My chassis and mechanical layout in Autodesk Inventor." },
      { src: "assets/rc-v1.webp", width: 1380, height: 637, alt: "The first assembled RC car build with exposed wiring and components", caption: "The first physical build, before the fit and guidance refinements." },
      { src: "assets/rc-steering.webp", width: 1600, height: 832, alt: "Top view of the revised RC car steering mechanism in CAD", caption: "Revised rack-and-pinion steering, with attention to clearance and guidance." },
      { src: "assets/rc-drive.webp", width: 1800, height: 831, alt: "Close-up photograph of the second RC car's motor, belt, pulleys and horn", caption: "The assembled drivetrain and horn: CAD decisions becoming physical details." }
    ],
    facts: []
  },
  {
    id: "greenpower",
    title: "Siemens F24 GreenPower Steering Wheel",
    category: "CAD & design",
    status: "CAD concept · not physically tested",
    summary: "A steering-wheel concept for a Siemens F24+ Greenpower car, developed around grip, control reach and the practical details of assembly.",
    role: "Concept development, ergonomic considerations, material comparisons, CAD assemblies and engineering drawings for Unit 9 Mechanical Design.",
    tools: ["Autodesk Inventor", "Concept sketching", "Ergonomics", "DFMA", "Engineering drawings"],
    cover: "assets/greenpower.webp",
    sections: [
      {
        heading: "Start with the person using it",
        body: "The coursework brief was to redesign a steering wheel for the Siemens F24+ Greenpower car, including accelerator, brake and horn controls. I explored different wheel shapes and accelerator ideas before developing an angled-handle design. Class hand-measurement data helped me consider grip size and how comfortably the driver could reach the controls."
      },
      {
        heading: "Design for making and assembly",
        body: "I compared materials and manufacturing options before proposing aluminium tubing for the frame. The design needed to leave room for the driver while remaining practical to make with accessible workshop processes. Thinking through assembly early helped me consider the position of joints, fasteners and control housings alongside the overall form."
      },
      {
        heading: "A separate accelerator housing",
        body: "I designed a clamp-on accelerator housing with a button and threaded holder. Standard M6 fasteners and clearance around the nut were intended to make assembly and adjustment easier. I modelled the component relationships and produced exploded views and drawings to explain how the assembly would fit together."
      }
    ],
    gallery: [
      { src: "assets/greenpower.webp", width: 1600, height: 1114, alt: "Rendered CAD view of the angled Greenpower steering-wheel concept with grips and controls", caption: "The assembled steering-wheel concept with angled grips and controls." },
      { src: "assets/greenpower-sketch.webp", width: 1651, height: 1173, alt: "Annotated hand drawing of the Greenpower steering-wheel concept", caption: "Early drawing work exploring the shape and arrangement of the controls." },
      { src: "assets/greenpower-front.webp", width: 1800, height: 936, alt: "Front CAD view of the completed Greenpower steering-wheel concept", caption: "Front view showing the relationship between the grips, frame and control housings." },
      { src: "assets/accelerator.webp", width: 1600, height: 1266, alt: "CAD model of a clamp-on accelerator button housing", caption: "The separate clamp-on accelerator housing." },
      { src: "assets/greenpower-drawing.webp", width: 1800, height: 1274, alt: "Exploded engineering drawing of the Greenpower steering-wheel assembly" }
    ],
    facts: []
  },
  {
    id: "wind-turbine",
    title: "Wind turbine CAD assembly",
    category: "CAD & design",
    status: "Digital coursework · CAD and animation",
    summary: "A multi-part wind turbine model, supported by component drawings, exploded views and animation that explain how its parts connect.",
    role: "Part modelling, assembly joints, technical drawings and animation from a supplied Unit 10 CAD coursework brief.",
    tools: ["Autodesk Inventor", "Lofted geometry", "Assembly joints", "Technical drawings", "CAD animation"],
    cover: "assets/turbine.webp",
    coverVideo: { src: "assets/turbine-presentation.mp4", poster: "assets/turbine-render.webp", label: "Wind turbine CAD presentation" },
    sections: [
      {
        heading: "Building the model",
        body: "I modelled the platform, mast, nacelle, hub, blades and badge using dimensioned sketches, extrusions, revolved features, patterns and fillets. Curved blade geometry called for spline profiles and lofts. I also explored table-driven mast dimensions, extending my experience beyond a single fixed part shape."
      },
      {
        heading: "Define how the parts connect",
        body: "I grounded the platform and positioned components using rigid and rotational joints, including the hub-to-nacelle connection. Considering these interfaces helped me move from individual components to an assembly that could be presented and animated coherently."
      },
      {
        heading: "Explain more than a render can show",
        body: "The drawing set includes component sheets, an overall assembly and exploded views. Orthographic, sectional, isometric and detail views communicate blade geometry, connections and the arrangement of the parts. I also created an exploded assembly animation and a separate Alpine scene with rotor rotation to present the model in different ways."
      },
      {
        heading: "What this project demonstrates",
        body: "This is digital coursework showing my modelling, assembly and drawing communication skills. The animations demonstrate the CAD model's presentation; I did not build a working turbine or test electrical output. The most valuable learning was how to make an assembly understandable from the overall arrangement down to each connection."
      }
    ],
    gallery: [
      { src: "assets/turbine.webp", width: 1800, height: 884, alt: "Exploded wind turbine CAD assembly with its components separated against a dark background", caption: "A frame from my exploded assembly animation." },
      { src: "assets/turbine-render.webp", width: 1049, height: 414, alt: "The wind turbine CAD model presented in an Alpine landscape", caption: "The digital turbine presented in an Alpine scene for rotor animation." },
      { src: "assets/turbine-drawing.webp", width: 1399, height: 987, alt: "Wind turbine assembly drawing with orthographic, sectional and detail views", caption: "The assembly sheet brings together the overall form and connection details." },
      { src: "assets/turbine-blade.webp", width: 1800, height: 1269, alt: "Dimensioned engineering drawing of the wind turbine's curved blade", caption: "A component drawing documenting the lofted blade geometry." }
    ],
    facts: [
      { value: "Unit 10", label: "CAD coursework" },
      { value: "Spline + loft", label: "Curved blade modelling" },
      { value: "Rigid + rotary", label: "Assembly joints" }
    ]
  },
  {
    id: "electronics",
    title: "LED LOVE",
    category: "Independent electronics project",
    status: "Built and tested",
    summary: "A single red light travels around a heart made from 22 LEDs. I started it as a gift for my girlfriend, then turned the prototype into a battery-powered board with an adjustable chase speed.",
    role: "I designed the PCB in KiCad, ordered the bare board from JLCPCB, hand-soldered the through-hole components and tested the finished sequence.",
    tools: ["KiCad", "Two-layer PCB routing", "Through-hole soldering", "Digital logic"],
    cover: "assets/led-chaser-working.webp",
    coverVideo: { src: "assets/led-chaser-cover.mp4?v=2", hdrSrc: "assets/led-chaser-cover-hdr.mp4", poster: "assets/led-chaser-cover.webp?v=2", label: "One red LED at a time lights up around the heart on the finished board", preview: true },
    demo: {
      heading: "Adjusting the chase speed",
      body: "The blue trimmer on the front sets how long each LED stays lit. In this clip I turn it while the board is running so you can see the pace change.",
      src: "assets/led-chaser-speed.mp4?v=2", hdrSrc: "assets/led-chaser-speed-hdr.mp4", poster: "assets/led-chaser-speed.webp?v=2", label: "Close-up of the running board as I adjust the blue speed trimmer"
    },
    sections: [
      {
        heading: "From loose components to a PCB",
        body: "I wired my first version from individual components. One NE555 timer supplied a steady clock as its timing capacitor charged and discharged. Two CD4017B decade counters handled the sequence. Each has ten outputs, and each time it receives a clock pulse its active output moves to the next pin. By wiring the LEDs in order around the heart, I could make the light appear to travel using just three chips.\n\nFor the finished board I wanted exactly 22 steps, with D1 lighting again immediately after D22. One option was a third decade counter and extra wiring to hand the sequence from chip to chip. I chose a binary counter and three decoders so I could assign the LEDs in groups of eight, eight and six, then use the next output to restart the chase. In KiCad I gave each LED its own numbered position and resistor and routed the connections on two copper layers. That fixed the shape of the heart and made it easier to trace an individual LED back to its driver."
      },
      {
        heading: "How the light moves",
        body: "Turning the blue trimmer changes how quickly the TLC555 timer pulses. Each pulse advances the 74HC393 binary counter. Count 0 lights D1 and count 21 lights D22. At count 22 the last decoder triggers the reset circuit. A 74HC14 Schmitt trigger shapes the reset pulse so the counter clears and D1 lights again. I put the trimmer and reset button along the bottom edge so I can reach them while watching the LEDs."
      },
      {
        heading: "Populating the board",
        body: "JLCPCB made the bare board from my layout. I soldered the resistors and chip sockets, then fitted the LEDs and remaining components. With the soldering finished, I seated the six chips in their sockets."
      },
      {
        heading: "Powering it up",
        body: "I superglued the battery holder to the back and soldered its leads to the board. With the batteries fitted, I watched the light travel around the heart, repeat the sequence and change pace as I turned the trimmer."
      }
    ],
    gallery: [
      { src: "assets/led-chaser-assembly.webp", width: 788, height: 1010, alt: "Partly assembled green PCB with six empty chip sockets, resistors and unfilled LED positions", caption: "Midway through soldering. The six chip sockets and resistors are in place, and the circular LED footprints are still empty." },
      { src: "assets/led-chaser-battery.webp", width: 741, height: 890, alt: "Back of the soldered PCB with a black battery holder and red and black leads", caption: "I fixed the battery holder to the back with superglue and soldered its two leads to the power pads." },
      { src: "assets/led-chaser-working.webp", width: 858, height: 1098, alt: "Front of the finished board with a red LED lit on the right-hand side of the heart", caption: "The finished board on battery power. The lit LED captures one step of the repeating chase." },
      { src: "assets/electronics.webp", width: 1379, height: 636, alt: "The original hand-built heart-shaped LED prototype held above a workbench", caption: "The original prototype, before I designed a printed circuit board." },
      { src: "assets/pcb-layout.webp", width: 1076, height: 1328, alt: "KiCad layout with the heart-shaped LED positions and routed copper tracks", caption: "The two-layer layout I sent for manufacture." },
      { src: "assets/pcb-render.webp", width: 966, height: 1131, alt: "KiCad 3D view of the board with 22 red LEDs arranged in a heart", caption: "The KiCad render I used to check the component layout before ordering." }
    ],
    facts: []
  },
  {
    id: "electrical",
    title: "Learning the electrical trade",
    category: "Electrical",
    status: "Qualification and supervised placement",
    summary: "Practical installation training and a domestic electrical placement, with attention to tidy work, electrical principles and the care needed in customers' homes.",
    role: "Electrical installation student at Hull College and work-experience placement student shadowing an electrician at The Gas Company UK Ltd.",
    tools: ["Cable routing", "Conduit & trunking", "Consumer-unit wiring", "Electrical principles"],
    cover: "assets/installation.webp",
    sections: [
      {
        heading: "Principles behind the work",
        body: "I completed the City & Guilds Level 2 Technical Certificate in Electrical Installation at Hull College in 2025, achieving Merit overall and Distinction in the theory exam. I especially enjoyed the electrical principles behind the practical work. My assessment included cable routing, conduit, trunking and consumer-unit wiring."
      },
      {
        heading: "Feedback I value",
        body: "In written placement feedback dated 27 January 2025, Electrical Supervisor Troy Oldridge noted that I was punctual every day and described my empathy in people's homes and conscientious approach. I want to build on that foundation through further engineering study and work experience, with a long-term interest in electrical and electronic engineering and robotics."
      }
    ],
    gallery: [
      { src: "assets/installation.webp", width: 1600, height: 738, alt: "Completed electrical installation assessment with conduit, accessories and a consumer unit mounted on a training wall", caption: "My final practical installation assessment at Hull College." },
      { src: "assets/consumer-unit.webp", width: 1036, height: 1800, alt: "Close-up of conductor routing inside the consumer unit from Dylan's practical electrical assessment", caption: "A closer look at conductor routing and arrangement in the consumer unit." }
    ],
    facts: []
  }
];
