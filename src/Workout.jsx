
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FilesetResolver,
  PoseLandmarker,
  DrawingUtils
} from "@mediapipe/tasks-vision";

function Workout() {
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const animationRef = useRef(null);
  const squatState = useRef("up");

  const [reps, setReps] = useState(0);
  const [target] = useState(30);
  const [phase, setPhase] = useState("Ready");
  const [feedback, setFeedback] = useState("Start your workout");
  const [status, setStatus] = useState("Camera not started");
  const [loading, setLoading] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [workoutFinished, setWorkoutFinished] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [duration, setDuration] = useState(0);

  const calculateAngle = (a, b, c) => {
    const radians =
      Math.atan2(c.y - b.y, c.x - b.x) -
      Math.atan2(a.y - b.y, a.x - b.x);

    let angle = Math.abs(radians * 180 / Math.PI);

    if (angle > 180) {
      angle = 360 - angle;
    }

    return angle;
  };

  const detectSquat = (landmarks) => {
    const leftHip = landmarks[23];
    const leftKnee = landmarks[25];
    const leftAnkle = landmarks[27];

    const rightHip = landmarks[24];
    const rightKnee = landmarks[26];
    const rightAnkle = landmarks[28];

    const points = [
      leftHip, leftKnee, leftAnkle,
      rightHip, rightKnee, rightAnkle
    ];

    const visible = points.every(
      point => point && (point.visibility ?? 0) > 0.5
    );

    if (!visible) {
      setFeedback("Keep your full body visible");
      return;
    }

    const leftAngle = calculateAngle(
      leftHip, leftKnee, leftAnkle
    );

    const rightAngle = calculateAngle(
      rightHip, rightKnee, rightAnkle
    );

    const kneeAngle = (leftAngle + rightAngle) / 2;

    if (kneeAngle < 120 && squatState.current === "up") {
      squatState.current = "down";
      setPhase("Squat Down");
      setFeedback("Good! Now stand up");
    }

    if (kneeAngle > 150 && squatState.current === "down") {
      squatState.current = "up";
      setReps(previous => previous + 1);
      setPhase("Standing");
      setFeedback("Great! One rep completed");
    }
  };

  const startWorkout = async () => {
    try {
      setLoading(true);
      setStatus("Loading AI model...");
      setFeedback("Please wait...");

      setReps(0);
      setDuration(0);
      setWorkoutFinished(false);
      squatState.current = "up";

      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      const landmarker = await PoseLandmarker.createFromOptions(
        vision,
        {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
            delegate: "GPU"
          },
          runningMode: "VIDEO",
          numPoses: 1
        }
      );

      landmarkerRef.current = landmarker;

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: 640,
          height: 480
        },
        audio: false
      });

      streamRef.current = stream;

      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      setStartTime(Date.now());
      setCameraOn(true);
      setStatus("AI Pose Detection Active");
      setFeedback("Stand straight to begin");
      setLoading(false);

      const detect = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        if (
          video &&
          canvas &&
          video.readyState >= 2 &&
          landmarkerRef.current
        ) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;

          const results = landmarkerRef.current.detectForVideo(
            video,
            performance.now()
          );

          const ctx = canvas.getContext("2d");

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          if (results.landmarks?.length > 0) {
            const drawingUtils = new DrawingUtils(ctx);

            for (const landmarks of results.landmarks) {
              drawingUtils.drawConnectors(
                landmarks,
                PoseLandmarker.POSE_CONNECTIONS,
                { color: "#35a66f", lineWidth: 4 }
              );

              drawingUtils.drawLandmarks(landmarks, {
                color: "#ffffff",
                lineWidth: 2,
                radius: 4
              });

              detectSquat(landmarks);
            }
          } else {
            setFeedback("Move into camera frame");
          }
        }

        animationRef.current = requestAnimationFrame(detect);
      };

      detect();

    } catch (error) {
      console.error(error);
      setLoading(false);
      setStatus("Unable to start workout");
      setFeedback(error.message || "Please try again");
    }
  };

  // Stop workout and save history
  const stopWorkout = () => {
    if (startTime) {
      const completedDuration = Math.floor(
        (Date.now() - startTime) / 1000
      );

      setDuration(completedDuration);

      const workoutRecord = {
        reps: reps,
        duration: completedDuration,
        date: new Date().toLocaleDateString()
      };

      const previousHistory = JSON.parse(
        localStorage.getItem("workoutHistory") || "[]"
      );

      const updatedHistory = [
        workoutRecord,
        ...previousHistory
      ];

      localStorage.setItem(
        "workoutHistory",
        JSON.stringify(updatedHistory)
      );

      setWorkoutFinished(true);
    }

    cancelAnimationFrame(animationRef.current);

    streamRef.current?.getTracks().forEach(track => {
      track.stop();
    });

    streamRef.current = null;

    landmarkerRef.current?.close();
    landmarkerRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOn(false);
    setStatus("Workout completed");
    setFeedback("Great effort! Keep going");
    setPhase("Finished");
    setStartTime(null);
  };

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animationRef.current);

      streamRef.current?.getTracks().forEach(track => {
        track.stop();
      });

      landmarkerRef.current?.close();
    };
  }, []);

  const remaining = Math.max(target - reps, 0);
  const percentage = Math.min((reps / target) * 100, 100);

  return (
    <div className="workout-page">
      <div className="workout-container">

        <p className="setup-label">KINETIQ AI WORKOUT</p>

        <h1>Move Better. Train Smarter.</h1>

        <p className="setup-description">
          Your personal AI squat trainer.
        </p>

        <div className="camera-box">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
          />
          <canvas ref={canvasRef} />
        </div>

        <p className="workout-status">{status}</p>

        {!workoutFinished && (
          <>
            <div className="rep-counter">
              <div>
                <h2>{reps}</h2>
                <p>Completed</p>
              </div>

              <div>
                <h2>{remaining}</h2>
                <p>Remaining</p>
              </div>

              <div>
                <h2>{target}</h2>
                <p>Target</p>
              </div>
            </div>

            <div className="workout-progress">
              <div
                className="workout-progress-fill"
                style={{ width: `${percentage}%` }}
              />
            </div>

            <h3>{phase}</h3>
            <p>{feedback}</p>

            <div className="workout-actions">
              <button
                className="setup-button"
                onClick={startWorkout}
                disabled={loading || cameraOn}
              >
                {loading
                  ? "Loading AI..."
                  : cameraOn
                  ? "Workout Running"
                  : "Start AI Workout"}
              </button>

              <button
                className="dashboard-button"
                onClick={stopWorkout}
                disabled={!cameraOn}
              >
                Finish Workout
              </button>
            </div>
          </>
        )}

        {workoutFinished && (
          <div className="workout-complete">
            <h2>🎉 Workout Summary</h2>

            <h1>{reps} / {target}</h1>
            <p>Completed Reps</p>

            <h3>{remaining} Reps Remaining</h3>

            <h3>
              Duration: {Math.floor(duration / 60)} min {duration % 60} sec
            </h3>

            <h3>
              Target Completion: {Math.round(percentage)}%
            </h3>

            <p>Excellent work! Keep moving forward. 💚</p>

            <div className="workout-actions">
              <button
                className="setup-button"
                onClick={() => {
                  setWorkoutFinished(false);
                  setReps(0);
                  setDuration(0);
                  setPhase("Ready");
                  setFeedback("Start your next workout");
                  setStatus("Camera not started");
                }}
              >
                Start Again
              </button>

              <button
                className="dashboard-button"
                onClick={() => navigate("/dashboard")}
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Workout;
