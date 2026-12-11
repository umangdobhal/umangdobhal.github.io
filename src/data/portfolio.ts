export type ProjectMedia =
  | { type: 'image'; src: string; alt: string; fit?: 'cover' | 'contain' }
  | { type: 'video'; src: string; poster: string; alt: string };

export interface Project {
  title: string;
  shortDesc: string;
  problem: string;
  approach: string;
  result: string;
  tech: string[];
  media?: ProjectMedia;
  note?: string;
  links: { code?: string; paper?: string; demo?: string };
}

export interface Publication {
  title: string;
  /** Author names as printed. Mark equal-contribution authors with a trailing "*". */
  authors: string[];
  conference: string;
  fullConference: string;
  abstract: string;
  contribution: string;
  highlight?: string;
  /** DOI or publisher URL. Leave as an empty string until the DOI is issued. */
  link: string;
}

export const portfolioData = {
  name: "Umang Dobhal",
  /** Short name used to bold your name in author lists. */
  authorName: "U. Dobhal",
  title: "Support Researcher · Wearable Sensing · Human Activity Recognition",
  location: "Fukuoka, Japan",
  email: "umangdobhal03@gmail.com",
  linkedin: "https://www.linkedin.com/in/umangdobhal/",
  github: "https://github.com/umangdobhal",
  scholar: "https://scholar.google.com/citations?hl=en&user=8YK7a9UAAAAJ",
  // TODO(Umang): paste your ORCID URL, e.g. "https://orcid.org/0000-0000-0000-0000"
  orcid: "https://orcid.org/0009-0004-9450-3668",
  lastUpdated: "December 2026",
  tagline: "I build machine-learning systems that understand human activity from wearable and multimodal sensor data.",
  about: "I am a Support Researcher at Kyushu Institute of Technology working on wearable and multimodal sensing, time-series machine learning, and human-centered AI for healthcare, elderly care, and everyday activity. My work spans the full pipeline, from processing sensor data to building models that generalize to people they have never seen, and synthetic data generation is one of the tools I use to make small, imbalanced sensor datasets go further. I hold a Master of Engineering in Human Intelligence Systems, have published at UbiComp/ISWC (HASCA 2024–2026), UCAmI 2025, and Activity and Behavior Computing 2026.",

  researchInterests: [
    "Human activity recognition from wearable and multimodal sensors",
    "User-independent generalization and test-time adaptation",
    "Human-Computer Interaction (HCI)",
  ],

  news: [
    { date: "2026-10", text: "Started as Support Researcher at Kyushu Institute of Technology" },
    { date: "2026-10", text: "Won 1st place in the 3rd WEAR Dataset Challenge at HASCA @ UbiComp/ISWC 2026 (Shanghai)" },
    { date: "2026-10", text: "Presented two papers at HASCA @ UbiComp/ISWC 2026: WEAR Challenge and SHL Recognition Challenge" },
    { date: "2026-09", text: "Graduated with an M.Eng. in Human Intelligence Systems, Kyushu Institute of Technology" },
    { date: "2026-08", text: "Defended my master's thesis on synthetic data generation for human activity recognition" },
  ],

  honors: [
    { title: "1st Place, 3rd WEAR Dataset Challenge", detail: "HASCA @ UbiComp/ISWC 2026, Shanghai (Team VedaNam Coders)", year: "2026" },
    { title: "5th Place, 2nd WEAR Dataset Challenge", detail: "HASCA @ UbiComp/ISWC 2025, Espoo (Team VedaNam Coders)", year: "2025" },
    { title: "JASSO Honors Scholarship", detail: "Japan Student Services Organization", year: "2024" },
  ],

  experience: [
    {
      role: "Support Researcher",
      organization: "Kyushu Institute of Technology",
      location: "Kitakyushu, Japan",
      duration: "10/2026 - Present",
      points: [
        "Developing facial and vocal expression analysis for an adaptive conversational-AI prototype in a university startup project, contributing to a smartphone-ready system that generates evidence-linked reports.",
        "Contributing to a publicly funded care-research project, supporting multimodal sensor and care-record data collection and analysis at elderly-care and home-nursing sites."
      ]
    },
    {
      role: "Research Intern",
      organization: "SozoLab, Kyushu Institute of Technology",
      location: "Kitakyushu, Japan",
      duration: "02/2024 - 04/2024",
      points: [
        "Developed an LLM-based pipeline to generate synthetic skeleton data for nurse activity recognition, improving classification performance on imbalanced medical datasets.",
        "Designed and evaluated a novel synthetic data generation methodology; extracted keypoint features via YOLOv7 and validated synthetic quality using the Kolmogorov–Smirnov test."
      ]
    },
    {
      role: "Software Trainee Intern",
      organization: "MindIT Systems",
      location: "New Delhi, India",
      duration: "07/2023 - 09/2023",
      points: [
        "Automated web testing using Selenium and Python, reducing manual testing effort and improving regression testing efficiency.",
        "Identified and reported critical defects, contributing to improved software reliability and QA workflow."
      ]
    }
  ],

  education: [
    {
      degree: "Master of Engineering in Human Intelligence Systems",
      institution: "Kyushu Institute of Technology",
      location: "Kitakyushu, Japan",
      duration: "Oct 2024 – Sept 2026",
      gpa: "3.806 / 4.00",
      thesis: "Synthetic Data Generation for Human Activity Recognition: From Large Language Models to Temporal Diffusion Models"
    },
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Dronacharya College of Engineering",
      location: "Gurugram, India",
      duration: "Aug 2020 – Jun 2024",
    }
  ] as { degree: string; institution: string; location: string; duration: string; gpa?: string; thesis?: string }[],

  projects: [
    {
      title: "Know Your Subject: Per-Subject Adaptation and Transductive Structural Priors for Multimodal Activity Recognition (WEAR Challenge, 1st Place)",
      shortDesc: "Winning pipeline for the 3rd WEAR Dataset Challenge: 19-class activity recognition on people never seen in training.",
      problem: "Classify 1-second windows from one limb's accelerometer plus a frozen egocentric-video embedding into 19 activities, for 4 test participants who are disjoint from the 22 training participants.",
      approach: "I built the LightGBM branch of the pipeline: a binary null→active classifier that separates the rest (null) class from the 18 exercises, forming the first stage of the cascade that is blended with the team's 3-head multimodal network. The full stack adds gravity-canonicalized preprocessing and transductive per-subject adaptation (AdaBN, cross-limb kNN smoothing, Sinkhorn optimal-transport label correction with SeLa).",
      result: "Public macro-F1 of 0.85886 and 1st place; the per-window core alone reaches ≈0.79.",
      tech: ["Python", "LightGBM", "PyTorch", "Reservoir Computing", "Optimal Transport", "VideoMAEv2"],
      media: { type: 'image', src: "/media/wear-pipeline.webp", alt: "Pipeline diagram: per-window core (gravity-canonicalization, LightGBM cascade and 3-head network, blended) followed by per-subject post-hoc steps (AdaBN, cross-limb kNN, Sinkhorn marginal, SeLa) reaching public macro-F1 0.85886", fit: 'contain' },
      note: "Team project with Tu Truong Huynh (equal contribution).",
      links: {}
    },
    {
      title: "Frozen Foundation Model for Transportation Mode Recognition (SHL Challenge)",
      shortDesc: "User-independent transportation-mode recognition from smartphone motion data, built on a frozen time-series foundation model.",
      problem: "Label 5-second windows of 9-channel phone motion data as one of 8 modes (Still, Walk, Run, Bike, Car, Bus, Train, Subway), training on a single user and testing on different, unseen users.",
      approach: "Frozen Mantis embeddings plus 162 hand-crafted spectral features, a Foot/Vehicle/Rail hierarchy with a LightGBM router and calibrated soft routing, ensembled with a 1D-CNN on the raw signal and per-class threshold tuning.",
      result: "Validation macro-F1 improved from 0.701 (flat baseline) to 0.774, with the largest gains on Bus, Run, and Car.",
      tech: ["Python", "PyTorch", "Mantis", "LightGBM", "1D-CNN", "Time-Series Foundation Models"],
      media: { type: 'image', src: "/media/shl-pipeline.webp", alt: "Two-level hierarchy: raw windows split into normalised Mantis embeddings and hand-crafted magnitude features, routed by a LightGBM Foot/Vehicle/Rail router to per-group MLPs, combined with calibrated soft routing into 8 class labels", fit: 'contain' },
      note: "Team project with Tu Truong Huynh (equal contribution).",
      links: { paper: "https://doi.org/10.1145/3798063.3842616" }
    },
    {
      title: "GazeLab: Gaze-Interaction Reaction Game for Apple Vision Pro",
      shortDesc: "visionOS look-and-pinch reaction game that doubles as a behavioral data collection tool for HCI research.",
      problem: "Measuring how quickly people acquire targets with gaze and pinch in 3D needs controlled, repeatable trials and clean per-trial logs, which off-the-shelf XR apps don't provide.",
      approach: "Targets spawn at random head-relative 3D positions (0.7–1.5 m depth) in 30-second sessions and are acquired by looking and pinching. Each trial logs 3D position, head yaw/pitch, and reaction time; sessions end with a 6×6 spatial heatmap of hit rate and mean reaction time, with CSV export.",
      result: "Per-trial logging of 3D position, head pose, and reaction time, supporting studies of visual eccentricity, Fitts' Law in gaze-based XR, and fatigue/learning curves.",
      tech: ["Swift", "SwiftUI", "RealityKit", "visionOS"],
      links: { code: "https://github.com/umangdobhal/GazeLab" }
    },
    {
      title: "Real-Time Sign Language Recognition on Apple Vision Pro",
      shortDesc: "Offline visionOS app that collects labelled hand-tracking data and recognizes signs on-device in real time, as text or speech.",
      problem: "Communication between sign-language users and non-signers needs a translator. Vision Pro already tracks both hands, so signs could be recognized fully on-device, with no network, and turned into text or speech.",
      approach: "I built the main Swift application, used both to collect data and to run the final models. Its guided collection mode records 27 joints per hand plus head pose at 30 fps into auto-labelled 3-second windows (warm-up pass, Keep/Redo per sign, one crash-safe CSV per subject). I then integrated my teammates' CNN and LightGBM models via Core ML, with Swift preprocessing matching their Python pipelines, running both side by side on a rolling 90-frame window with confidence gating and speech output.",
      result: "6 classes (Hello, Thank You, Yes, No, Help, Rest) recognized live and offline on Vision Pro; LightGBM reaches 80.8% accuracy / 0.806 macro-F1 (leave-one-subject-out), with bit-exact Core ML parity.",
      tech: ["Swift", "SwiftUI", "visionOS", "ARKit Hand Tracking", "Core ML", "coremltools", "LightGBM", "Temporal CNN"],
      note: "Team project: the CNN and LightGBM models were provided by teammates (Aoi and Kuwano); I built the app and integrated them.",
      media: { type: 'video', src: "/media/signlang-demo.mp4", poster: "/media/signlang-poster.webp", alt: "Screen recording from Apple Vision Pro: the Sign Language Recorder window shows CNN and LightGBM predictions such as Hello, Yes and No as the user signs" },
      links: {code: "https://github.com/umangdobhal/SignLangauageRecognition"}
    },
    {
      title: "Smart Water Contamination Detection System",
      shortDesc: "End-to-end IoT water monitoring system with automated anomaly detection and response on edge hardware.",
      problem: "Threshold-based water monitoring needs manual tuning per sensor, misses unusual patterns that stay within limits, and leaves contaminated water in the tank until someone intervenes.",
      approach: "I connected every component into one working system: pH and TDS sensors (via an Arduino Nano ADC) → Jetson Nano → the reservoir-computing anomaly detector → a relay-driven valve that drains the main tank into a second tank, plus the Streamlit dashboard and LINE alerts. I also collected the sensor data used to train and evaluate the detector.",
      result: "96.33% anomaly F1-score (95.97% overall accuracy, 100% anomaly recall).",
      tech: ["Jetson Nano", "Python", "Reservoir Computing", "Optuna", "Streamlit", "IoT"],
      media: { type: 'image', src: "/media/smartwater-rig.webp", alt: "Prototype rig: Jetson Nano, relay module and motorised valve under a water tank, with pH and TDS sensor wiring" },
      note: "Team project (5 members), AI Seminar 2025, Kyushu Institute of Technology.",
      links: { code: "https://github.com/umangdobhal/smart-water-detection" }
    }
  ] as Project[],

  publications: [
    {
      title: "Frozen Foundation Model with Hierarchical Routing for User-Independent Transportation Mode Recognition",
      authors: ["U. Dobhal*", "T. T. Huynh*", "C. Garcia", "H. Tanaka", "S. Inoue"],
      conference: "UbiComp/ISWC 2026",
      fullConference: "UbiComp/ISWC 2026 (HASCA Workshop – SHL Recognition Challenge)",
      abstract: "Proposed a hierarchical Foot/Vehicle/Rail classification pipeline built on a frozen Mantis time-series foundation model, combining calibrated soft routing, hand-crafted spectral features, and a lightweight 1D-CNN ensemble for user-independent transportation mode recognition.",
      contribution: "Improved validation macro-F1 from 0.701 to 0.774 over the flat baseline, with the largest gains on Bus, Run, and Car, and showed the frozen representation is largely user-invariant.",
      highlight: "Foundation Models for Transportation Mode Recognition",
      link: "https://doi.org/10.1145/3798063.3842616"
    },
    {
      title: "Know Your Subject: Per-Subject Adaptation and Transductive Structural Priors for Multimodal Activity Recognition",
      authors: ["T. T. Huynh*", "U. Dobhal*", "C. Garcia", "S. Inoue", "H. Tanaka"],
      conference: "UbiComp/ISWC 2026",
      fullConference: "UbiComp/ISWC 2026 (HASCA Workshop – 3rd WEAR Dataset Challenge)",
      abstract: "Combined gravity-canonicalized inertial preprocessing, a LightGBM null→active cascade, and a shallow multimodal network with a transductive per-subject block (AdaBN, cross-limb kNN smoothing, and Sinkhorn optimal-transport label correction) for cross-subject activity recognition.",
      contribution: "Reached a public macro-F1 of 0.85886, with ablations showing which adaptation strategies generalize to unseen subjects.",
      highlight: "1st Place in 3rd WEAR Challenge",
      // TODO(Umang): add the DOI URL once issued, e.g. "https://doi.org/10.1145/..."
      link: ""
    },
    {
      title: "Lunar Temperature Reconstruction During Sensor Downtime Using ChaSTE Time-Series",
      authors: ["U. Dobhal", "C. Garcia", "S. Inoue"],
      conference: "SMOPS 2026",
      fullConference: "Spacecraft Mission Operations Conference (SMOPS 2026)",
      abstract: "Introduced a data-driven framework using BiLSTM to reconstruct missing temperature records for the ChaSTE instrument aboard Chandrayaan-3, emphasizing cross-sensor gradients for subsurface layering.",
      contribution: "Achieved superior validation MAE of 0.167, enabling robust reconstruction in nonlinear heating phases for future lunar missions.",
      highlight: "Currently under review for journal publication at Acta Astronautica.",
      // TODO(Umang): add the DOI URL once the journal version is published
      link: ""
    },
    {
      title: "Extending Tabular Denoising Diffusion Probabilistic Models for Time-Series Data Generation",
      authors: ["U. Dobhal", "C. Garcia", "S. Inoue"],
      conference: "ABC 2026",
      fullConference: "8th International Conference on Activity and Behavior Computing (ABC)",
      abstract: "Proposed a temporal extension of TabDDPM, introducing sequence awareness through lightweight temporal adapters and context-aware embedding modules.",
      contribution: "Enhanced temporal realism, diversity, and coherence in synthetic sequences compared to baseline techniques.",
      highlight: "Diffusion-based Time-Series Data Generation",
      link: "https://www.jstage.jst.go.jp/article/ijabc/2026/1/2026_139/_article/-char/en"
    },
    {
      title: "Sample Selection Strategy for Synthetic Data Generation on Gesture Phase Recognition",
      authors: ["U. Dobhal", "C. Garcia", "S. Inoue"],
      conference: "UCAmI 2025",
      fullConference: "17th International Conference on Ubiquitous Computing and Ambient Intelligence",
      abstract: "Developed a post-processing strategy using TabDDPM for synthetic time-series generation, achieving 66% accuracy and 61.31 Mahalanobis Distance on the UCI Gesture Phase Segmentation dataset.",
      contribution: "Outperformed SMOTE and Random Sampling baselines with improved sample diversity and distributional quality.",
      highlight: "Filtering Strategy for Synthetic Time-Series Data",
      link: "https://link.springer.com/chapter/10.1007/978-3-032-16995-2_21"
    },
    {
      title: "Two-Stage Reservoir Computing for Sensor-Specific Activity Recognition Using the WEAR Inertial Dataset",
      authors: ["T. T. Huynh*", "U. Dobhal*", "C. Garcia", "H. Tanaka", "S. Inoue"],
      conference: "UbiComp/ISWC 2025",
      fullConference: "ACM UbiComp 2025 (HASCA Workshop – WEAR Challenge)",
      abstract: "Engineered a two-stage Reservoir Computing pipeline with CNNs achieving a 0.52888 test macro F1-score, securing 5th place in the competition.",
      contribution: "Demonstrated robustness to noise and generalization to unseen participants through a merged-limb approach.",
      highlight: "Top-5 in WEAR Challenge",
      link: "https://doi.org/10.1145/3714394.3756190"
    },
    {
      title: "Synthetic Skeleton Data Generation using Large Language Model for Nurse Activity Recognition",
      authors: ["U. Dobhal", "C. Garcia", "S. Inoue"],
      conference: "UbiComp/ISWC 2024",
      fullConference: "ACM UbiComp 2024 – HASCA (Human Activity Sensing Corpus and Applications)",
      abstract: "Proposed an LLM-based synthetic skeleton data generation method addressing class imbalance in medical activity recognition tasks.",
      contribution: "Improved classification accuracy over traditional augmentation techniques (SMOTE, rotation, scaling), particularly for Endotracheal Suctioning detection.",
      highlight: "LLM-based Healthcare AI Data Generation",
      link: "https://doi.org/10.1145/3675094.3678445"
    }
  ] as Publication[],

  skills: [
    {
      category: "Sensing & HAR",
      items: ["Wearable / IMU Sensing", "Multimodal Fusion", "Human Activity Recognition", "Time-series Analysis", "Anomaly Detection", "Test-Time Adaptation"]
    },
    {
      category: "ML / DL",
      items: ["PyTorch", "Scikit-learn", "LightGBM", "Time-Series Foundation Models", "Diffusion Models", "LLMs for Data Generation", , "YOLOv7"]
    },
    {
      category: "Spatial Computing",
      items: ["Swift", "SwiftUI", "RealityKit", "visionOS"]
    },
    {
      category: "Edge / IoT",
      items: ["Jetson Nano", "Sensor Integration", "IoT Pipelines"]
    },
    {
      category: "Languages & Data",
      items: ["Python", "C++", "NumPy", "Pandas", "SciPy", "MySQL", "Git"]
    },
    {
      category: "Visualization",
      items: ["Matplotlib", "Seaborn", "Plotly", "Dash", "Streamlit", "Power BI", "Tableau"]
    }
  ]
};
