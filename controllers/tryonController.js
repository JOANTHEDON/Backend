const faceapi = require('face-api.js');
const canvas = require('canvas');
const { Canvas, Image, ImageData } = canvas;
const path = require('path');
const fs = require('fs');

// Configure face-api to use node-canvas
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

let modelsLoaded = false;

const loadModels = async () => {
    if (modelsLoaded) return;
    const modelPath = path.join(__dirname, '../models/vision');
    
    // Check if models exist
    if (!fs.existsSync(path.join(modelPath, 'tiny_face_detector_model-weights_manifest.json'))) {
        console.warn('Vision models not found in backend/models/vision. CV features will be disabled.');
        return;
    }

    try {
        await faceapi.nets.tinyFaceDetector.loadFromDisk(modelPath);
        await faceapi.nets.faceLandmark68Net.loadFromDisk(modelPath);
        modelsLoaded = true;
        console.log('Vision models loaded successfully');
    } catch (error) {
        console.error('Error loading vision models:', error);
    }
};

// Start loading models
loadModels();

exports.analyzeImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No image uploaded' });
        }

        if (!modelsLoaded) {
            // Fallback to manual if models aren't ready/found
            return res.json({ 
                success: true, 
                message: 'Models not loaded. Falling back to manual positioning.',
                detected: false,
                position: { x: 150, y: 200 } // Default center-ish
            });
        }

        const { category } = req.body;
        console.log(`Analyzing image for category: ${category} (Path: ${req.file.path})`);
        const img = await canvas.loadImage(req.file.path);
        console.log(`Image loaded: ${img.width}x${img.height}`);
        
        const detections = await faceapi.detectSingleFace(img, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks();

        if (!detections) {
            console.log('No face detected in capture.');
            return res.json({ 
                success: true, 
                message: 'No face detected. Using default position.',
                detected: false,
                position: { x: img.width * 0.5, y: img.height * 0.4 } // Better default for necklaces/earrings
            });
        }
        
        console.log('Face detected successfully.');

        const landmarks = detections.landmarks;
        
        let position = { x: 150, y: 200 };
        
        if (category === 'Necklaces') {
            // Point 8 is the bottom center of the jaw (chin)
            // We shift further down to the neck area
            const jaw = landmarks.getJawOutline();
            const chin = jaw[8]; 
            position = { x: chin.x, y: chin.y + (jaw[16].y - jaw[8].y) * 0.2 + 20 };
        } else if (category === 'Earrings') {
            const jaw = landmarks.getJawOutline();
            const leftEar = jaw[0];
            const rightEar = jaw[16];
            // Return left ear as primary for now, but we can send both
            position = { 
                x: leftEar.x, 
                y: leftEar.y,
                leftEar: { x: leftEar.x, y: leftEar.y },
                rightEar: { x: rightEar.x, y: rightEar.y }
            };
        } else if (category === 'Rings') {
            // Placeholder for hands: Bottom right corner for web mostly, so users see it's separate from face
            position = { x: img.width * 0.8, y: img.height * 0.8 };
        }
 else if (category === 'Bangles' || category === 'Bracelets') {
            // Placeholder for wrist: Middle of image
            position = { x: img.width * 0.3, y: img.height * 0.6 };
        }

        res.json({
            success: true,
            detected: true,
            position
        });

    } catch (error) {
        console.error('Image analysis error:', error);
        res.status(500).json({ success: false, message: 'Internal server error during analysis' });
    }
};
