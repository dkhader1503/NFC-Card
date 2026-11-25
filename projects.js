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
      { src: "assets/rc-v2.webp", alt: "Dylan's second RC car build with its adapted black body fitted and headlights illuminated", caption: "V2 with the adapted body fitted and headlights on." },
      { src: "assets/rc-cad.webp", alt: "Autodesk Inventor model of the RC car chassis, drive and steering layout", caption: "My chassis and mechanical layout in Autodesk Inventor." },
      { src: "assets/rc-v1.webp", alt: "The first assembled RC car build with exposed wiring and components", caption: "The first physical build, before the fit and guidance refinements." },
      { src: "assets/rc-steering.webp", alt: "Top view of the revised RC car steering mechanism in CAD", caption: "Revised rack-and-pinion steering, with attention to clearance and guidance." },
      { src: "assets/rc-drive.webp", alt: "Close-up photograph of the second RC car's motor, belt, pulleys and horn", caption: "The assembled drivetrain and horn: CAD decisions becoming physical details." }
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
      { src: "assets/greenpower.webp", alt: "Rendered CAD view of the angled Greenpower steering-wheel concept with grips and controls", caption: "The assembled steering-wheel concept with angled grips and controls." },
      { src: "assets/greenpower-sketch.webp", alt: "Annotated hand drawing of the Greenpower steering-wheel concept", caption: "Early drawing work exploring the shape and arrangement of the controls." },
      { src: "assets/greenpower-front.webp", alt: "Front CAD view of the completed Greenpower steering-wheel concept", caption: "Front view showing the relationship between the grips, frame and control housings." },
      { src: "assets/accelerator.webp", alt: "CAD model of a clamp-on accelerator button housing", caption: "The separate clamp-on accelerator housing." },
      { src: "assets/greenpower-drawing.webp", alt: "Exploded engineering drawing of the Greenpower steering-wheel assembly" }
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
      { src: "assets/turbine.webp", alt: "Exploded wind turbine CAD assembly with its components separated against a dark background", caption: "A frame from my exploded assembly animation." },
      { src: "assets/turbine-render.webp", alt: "The wind turbine CAD model presented in an Alpine landscape", caption: "The digital turbine presented in an Alpine scene for rotor animation." },
      { src: "assets/turbine-drawing.webp", alt: "Wind turbine assembly drawing with orthographic, sectional and detail views", caption: "The assembly sheet brings together the overall form and connection details." },
      { src: "assets/turbine-blade.webp", alt: "Dimensioned engineering drawing of the wind turbine's curved blade", caption: "A component drawing documenting the lofted blade geometry." }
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
    category: "Electronics",
    status: "PCB designed · awaiting manufacture",
    summary: "A personal electronics project developed from an individual-component prototype into a two-layer KiCad PCB, designed for a 22-step light sequence with adjustable speed.",
    role: "Circuit prototyping, KiCad component placement, two-layer track routing and 3D board review. Supporting electrical work includes a home cable-containment proposal.",
    tools: ["KiCad", "PCB layout", "Two-layer routing", "Circuit prototyping", "TLC555 timing", "3D board review"],
    cover: "assets/pcb-render.webp",
    sections: [
      {
        heading: "From a personal gift to a design project",
        body: "I started the heart-shaped LED chaser as a gift for my girlfriend and a way to learn more about electronics. I prototyped it from individual components using NE555 timers and CD4017 decade counters. Building the prototype made me think about where each LED and resistor would sit on a board of my own, so I took the heart shape into KiCad."
      },
      {
        heading: "A two-layer board built around the LEDs",
        body: "I designed the PCB for a single light to travel around the heart, from D1 to D22 and back to D1. The LED positions were my starting point. Once the outline looked right, I placed a current-limiting resistor beside each LED and routed the copper tracks back to the control chips. KiCad's 3D view let me review the component positions on the board."
      },
      {
        heading: "How the heart lights up",
        body: "The PCB design uses a TLC555 timer to set the pace. Each pulse advances a binary counter, and three decoders select the LED for that step. The speed trimmer changes the interval between pulses. I placed the trimmer and reset button along the bottom edge so I could reach them without covering the display."
      },
      {
        heading: "The next step is to make the board",
        body: "The PCB is designed and reviewed in KiCad. My next step is to order it from a manufacturer, assemble the components and test the sequence. The layout and 3D images show the digital design; the board has not yet been manufactured, assembled or tested."
      }
    ],
    gallery: [
      { src: "assets/pcb-render.webp", alt: "KiCad 3D render of the proposed LED chaser PCB with red LEDs arranged in a heart and controls along the lower edge", caption: "A 3D board review in KiCad, before manufacture and assembly." },
      { src: "assets/pcb-layout.webp", alt: "Two-layer KiCad PCB layout for a heart-shaped 22-step LED chaser, showing component placement and routed copper tracks", caption: "The routed two-layer PCB layout, designed for a D1 to D22 light sequence." },
      { src: "assets/electronics.webp", alt: "The original heart-shaped LED chaser prototype held above a workbench during assembly", caption: "The individual-component prototype that led to the PCB design." }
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
      { src: "assets/installation.webp", alt: "Completed electrical installation assessment with conduit, accessories and a consumer unit mounted on a training wall", caption: "My final practical installation assessment at Hull College." },
      { src: "assets/consumer-unit.webp", alt: "Close-up of conductor routing inside the consumer unit from Dylan's practical electrical assessment", caption: "A closer look at conductor routing and arrangement in the consumer unit." }
    ],
    facts: []
  }
];
