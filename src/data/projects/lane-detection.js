// src/data/projects/lane-detection.js
const laneDetection = {
  id: 'lane-detection',
  title: 'Road Lane Line Detection',
  subtitle: 'Classical computer vision in MATLAB that finds and tracks lane boundaries in driving video.',
  href: '/projects/lane-detection',
  tags: ['Computer Vision', 'Image Processing', 'MATLAB', 'Tracking'],

  heroImage: '/lanedetection/lane-detection-card.jpg',
  heroCaption: 'Pipeline output on a driving clip: detected boundaries in red, drivable lane shaded green',
  gallery: [
    { src: '/lanedetection/stages.png', caption: 'Pipeline stages on an illustrative frame: input, contrast enhancement, lane pixels in the region of interest, fitted lanes' },
    { src: '/lanedetection/pipeline.png', caption: 'The full pipeline: pre-processing, feature extraction, detection and fitting, tracking' },
    { src: '/lanedetection/clahe.png', caption: 'CLAHE: split into tiles, equalize each with a clip limit' },
    { src: '/lanedetection/roi.png', caption: 'Trapezoidal region of interest (corners as fractions of frame width and height)' },
    { src: '/lanedetection/curve-fit.png', caption: 'Same Hough points: a straight fit cuts across the bend, a quadratic follows it' },
  ],

  blocks: {
    overviewText:
      'My final project for ENGS 111: Digital Image Processing at Dartmouth (June 2026). A MATLAB pipeline that locates the left and right boundaries of the lane in forward-facing dashcam video and draws them back onto every frame, with the drivable region shaded between them. It uses only classical image processing: no machine learning and no training data, so every step can be inspected.',

    problem:
      'Lane-keeping assist and lane-departure warning start from one question: where are the boundaries of my lane? Classical pipelines are fast and interpretable but get thrown off by shadows, faded or dashed paint, curves and roadside clutter, and on video a single bad frame makes the overlay jump. The goal was a detector that follows curved lanes and stays steady from frame to frame using only course techniques.',

    approach:
      'Detection runs on every frame in three stages: clean the image (grayscale, CLAHE, Gaussian blur), find the lane pixels (Canny edges fused with HSV white and yellow masks inside a trapezoidal region of interest), and fit each boundary as a quadratic from Hough-transform segments. A tracking layer then decides which fits to trust across frames before anything is drawn.',

    keyWork: [
      'Fused edge and color evidence: keep edges that are also lane-colored, plus the outline of the color mask itself, so faded paint too weak for Canny still registers.',
      'Fit each boundary as x = a·t² + b·t + c in a normalized vertical coordinate, which avoids infinite slopes and keeps least squares well conditioned.',
      'Rejected outlier points against a preliminary line fit, and used the quadratic only when at least 6 points span 35% of the region; otherwise fall back to a straight line.',
      'Plausibility gate: reject fits that are too curved, too slanted, off-screen or on the wrong side.',
      'Consistency gate: reject a fit whose bottom position jumps more than 6% of the frame width, with a tolerance that grows the longer a line has been lost.',
      'Exponential smoothing of the whole curve (α = 0.8), a 12-frame lost-track timeout, and prediction of a missing boundary from its partner using a running lane-width estimate.',
    ],

    results: [
      'Straight road in good light: accurate and stable (rated Excellent).',
      'Gentle curves and dashed markings: the quadratic follows the bend and the fallback holds the dashed side (Good).',
      'Shadows and faded paint: gating holds steady with occasional brief loss (Fair).',
      'Sharp curves, junctions, night and glare are out of scope for a classical method (Limited to Poor).',
      'Versus an earlier straight-line version with no gating, the tracking layer removed the flicker and sudden jumps: stability came from model-level gating, not per-pixel tuning.',
    ],

    skillsTools: [
      { k: 'Skills', v: 'Computer vision, image processing, edge detection, Hough transform, least-squares curve fitting, temporal tracking and gating' },
      { k: 'Tools', v: 'MATLAB (Image Processing Toolbox, Computer Vision Toolbox)' },
      { k: 'Next steps', v: "Bird's-eye view with sliding-window fits for sharp curves, adaptive color thresholds, a Kalman filter in place of the heuristic gates" },
    ],

    demoVideoUrl: '/lanedetection/lane-detection-demo.mp4',
    demoPosterUrl: '/lanedetection/lane-detection-poster.jpg',
    demoCaption: 'Output of the pipeline on a 15-second driving clip: detected boundaries in red, drivable lane shaded green.',
    pdfUrl: '/lanedetection/ENGS111_Lane_Detection_Report.pdf',
    repo: 'therealMichaelD/engs111-lane-detection',
  },
}

export default laneDetection
