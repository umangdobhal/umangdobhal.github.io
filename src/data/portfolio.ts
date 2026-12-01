export const portfolioData = {
  name: "Umang Dobhal",
  title: "Support Researcher | Machine Learning | Human Activity Recognition",
  location: "Fukuoka, Japan",
  email: "umangdobhal03@gmail.com",
  linkedin: "https://www.linkedin.com/in/umangdobhal/",
  github: "https://github.com/umangdobhal",
  tagline: "Building intelligent systems using data, machine learning, and real-world sensor insights.",
  about: "Support Researcher at Kyushu Institute of Technology, with a Master of Engineering in Human Intelligence Systems. I specialize in synthetic data generation, time-series learning, and multimodal sensing for human-centered AI, with applications in healthcare, elderly care, and wearable computing. I have published peer-reviewed research at ACM UbiComp/ISWC (HASCA 2024–2026), UCAmI 2025, and Activity and Behavior Computing 2026, and my team won 1st place in the 3rd WEAR Dataset Challenge at UbiComp/ISWC 2026. I enjoy building end-to-end ML pipelines, from data collection and preprocessing to modeling and evaluation, on complex, real-world data.",

  experience: [
    {
      role: "Support Researcher",
      organization: "Kyushu Institute of Technology",
      location: "Kitakyushu, Japan",
      duration: "10/2026 - Present",
      points: [
        "Develop facial and vocal expression analysis for an adaptive conversational-AI prototype in a university startup project, contributing to a smartphone-ready system that generates evidence-linked reports.",
        "Contribute to a publicly funded care-research project, supporting multimodal sensor and care-record data collection and analysis at elderly-care and home-nursing sites."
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
      percentage: "75%"
    }
  ],
  
  projects: [
    {
      title: "Smart Water Contamination Detection System",
      shortDesc: "End-to-end IoT water monitoring system with automated anomaly detection on edge hardware.",
      fullDesc: "Designed and implemented an end-to-end IoT-based water monitoring system on a Jetson Nano, integrating pH and TDS sensors with ADC calibration, noise normalization, and real-time multi-sensor synchronization. Developed a reconstructive anomaly detection model using Reservoir Computing, enabling early detection of contamination events with automated pump-based drainage and remote alert notifications.",
      tech: ["Jetson Nano", "Python", "Reservoir Computing", "IoT", "Edge AI"],
      results: "Achieved 96.33% F1-score in anomaly detection.",
      link: "https://github.com/umangdobhal/smart-water-detection"
    },
    {
      title: "Kyushu River Discharge Forecasting with Spatiotemporal GNN",
      shortDesc: "7-day river discharge forecasting across 10 gauging stations using graph neural networks.",
      fullDesc: "Built a Spatiotemporal GNN combining a GRU temporal encoder with a GCN layer to forecast daily river discharge 7 days ahead across 10 gauging stations in Kyushu. Designed a controlled ablation study isolating the contribution of river network topology, finding that at daily resolution the GRU temporal encoder subsumes graph message-passing — a result with direct implications for model design in hydrology applications.",
      tech: ["PyTorch", "Graph Neural Networks", "GRU", "GCN", "Streamlit"],
      results: "Achieved 25% lower MAE than persistence and climatology baselines.",
      link: "https://github.com/umangdobhal/kyushu-river-stgnn"
    },
    {
      title: "GazeLab: Gaze-Interaction Reaction Game for Apple Vision Pro",
      shortDesc: "visionOS look-and-pinch reaction game that doubles as a behavioral data collection tool for HCI research.",
      fullDesc: "Built a spatial computing reaction game for Apple Vision Pro where targets spawn at random 3D positions (0.7–1.5 m depth) and are acquired by looking and pinching. Each trial logs head-relative 3D target position, head yaw/pitch, and reaction time, with CSV export for analysis. Sessions end with a 6×6 spatial heatmap of hit rate and mean reaction time, supporting research on visual eccentricity effects, Fitts' Law in gaze-based XR, and fatigue/learning curves.",
      tech: ["Swift", "SwiftUI", "RealityKit", "visionOS"],
      results: "Per-trial logging of 3D position, head pose, and reaction time with CSV export and spatial heatmap analytics.",
      link: "https://github.com/umangdobhal/GazeLab"
    }
  ],
  
  publications: [
    {
      title: "Frozen Foundation Model with Hierarchical Routing for User-Independent Transportation Mode Recognition",
      conference: "UbiComp/ISWC 2026",
      fullConference: "ACM UbiComp/ISWC 2026 (HASCA Workshop – SHL Recognition Challenge)",
      abstract: "Proposed a hierarchical Foot/Vehicle/Rail classification pipeline built on a frozen Mantis time-series foundation model, combining calibrated soft routing, hand-crafted spectral features, and a lightweight 1D-CNN ensemble for user-independent transportation mode recognition.",
      contribution: "Improved validation macro-F1 from 0.701 to 0.774 over the flat baseline, with the largest gains on Bus, Run, and Car, and showed the frozen representation is largely user-invariant.",
      highlight: "Foundation Models for Transportation Mode Recognition",
      link: "DOI not issued yet"
    },
    {
      title: "Know Your Subject: Per-Subject Adaptation and Transductive Structural Priors for Multimodal Activity Recognition",
      conference: "UbiComp/ISWC 2026",
      fullConference: "ACM UbiComp/ISWC 2026 (HASCA Workshop – 3rd WEAR Dataset Challenge)",
      abstract: "Combined gravity-canonicalized inertial preprocessing, a LightGBM null→active cascade, and a shallow multimodal network with a transductive per-subject block (AdaBN, cross-limb kNN smoothing, and Sinkhorn optimal-transport label correction) for cross-subject activity recognition.",
      contribution: "Reached a public macro-F1 of 0.85886, with ablations showing which adaptation strategies generalize to unseen subjects.",
      highlight: "1st Place in 3rd WEAR Challenge",
      link: "DOI not issued yet"
    },
    {
      title: "Lunar Temperature Reconstruction During Sensor Downtime Using ChaSTE Time-Series",
      conference: "SMOPS 2026",
      fullConference: "International Conference on Spacecraft Mission Operations (SMOPS)",
      abstract: "Introduced a data-driven framework using BiLSTM to reconstruct missing temperature records for the ChaSTE instrument aboard Chandrayaan-3, emphasizing cross-sensor gradients for subsurface layering.",
      contribution: "Achieved superior validation MAE of 0.167, enabling robust reconstruction in nonlinear heating phases for future lunar missions.",
      highlight: "Lunar Data Reconstruction",
      link: "DOI not issued yet"
    },
    {
      title: "Extending Tabular Denoising Diffusion Probabilistic Models for Time-Series Data Generation",
      conference: "ABC 2026",
      fullConference: "8th International Conference on Activity and Behavior Computing (ABC)",
      abstract: "Proposed a temporal extension of TabDDPM, introducing sequence awareness through lightweight temporal adapters and context-aware embedding modules.",
      contribution: "Enhanced temporal realism, diversity, and coherence in synthetic sequences compared to baseline techniques.",
      highlight: "Diffusion-based Time-Series Data Generation",
      link: "https://www.jstage.jst.go.jp/article/ijabc/2026/1/2026_139/_article/-char/ja"
    },
    {
      title: "Sample Selection Strategy for Synthetic Data Generation on Gesture Phase Recognition",
      conference: "UCAmI 2025",
      fullConference: "17th International Conference on Ubiquitous Computing and Ambient Intelligence",
      abstract: "Developed a post-processing strategy using TabDDPM for synthetic time-series generation, achieving 66% accuracy and 61.31 Mahalanobis Distance on the UCI Gesture Phase Segmentation dataset.",
      contribution: "Outperformed SMOTE and Random Sampling baselines with improved sample diversity and distributional quality.",
      highlight: "Filtering Strategy for Synthetic Time-Series Data",
      link: "https://link.springer.com/chapter/10.1007/978-3-032-16995-2_21"
    },
    {
      title: "Two-Stage Reservoir Computing for Sensor-Specific Activity Recognition Using WEAR Inertial Dataset",
      conference: "UbiComp/ISWC 2025",
      fullConference: "ACM UbiComp 2025 (HASCA Workshop – WEAR Challenge)",
      abstract: "Engineered a two-stage Reservoir Computing pipeline with CNNs achieving a 0.52888 test macro F1-score, securing 5th place in the competition.",
      contribution: "Demonstrated robustness to noise and generalization to unseen participants through a merged-limb approach.",
      highlight: "Top-5 in WEAR Challenge",
      link: "https://dl.acm.org/doi/10.1145/3714394.3756190"
    },
    {
      title: "Synthetic Skeleton Data Generation using LLM for Nurse Activity Recognition",
      conference: "UbiComp/ISWC 2024",
      fullConference: "ACM UbiComp 2024 – HASCA (Human Activity Sensing Corpus and Applications)",
      abstract: "Proposed an LLM-based synthetic skeleton data generation method addressing class imbalance in medical activity recognition tasks.",
      contribution: "Improved classification accuracy over traditional augmentation techniques (SMOTE, rotation, scaling), particularly for Endotracheal Suctioning detection.",
      highlight: "LLM-based Healthcare AI Data Generation",
      link: "https://dl.acm.org/doi/10.1145/3675094.3678445"
    }
  ],
  
  skills: [
    {
      category: "Programming",
      items: ["Python", "C++"]
    },
    {
      category: "ML / DL",
      items: ["PyTorch", "Scikit-learn", "YOLOv7", "SciPy", "Diffusion Models"]
    },
    {
      category: "Data",
      items: ["NumPy", "Pandas", "Time-series Analysis", "Anomaly Detection"]
    },
    {
      category: "Tools & Software",
      items: ["Power BI", "Tableau", "Plotly", "Seaborn", "Matplotlib", "Dash", "Git", "VS Code", "Jupyter Lab", "MySQL", "Unity Engine"]
    }
  ]
};
