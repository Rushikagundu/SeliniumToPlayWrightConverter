const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files from 'public' directory

// Ensure 'converted' directory exists
const convertedDir = path.join(__dirname, 'converted');
if (!fs.existsSync(convertedDir)) {
    fs.mkdirSync(convertedDir);
}

// Handshake endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend is running' });
});

// Convert endpoint
app.post('/api/convert', async (req, res) => {
    const { javaCode, fileName } = req.body;

    if (!javaCode) {
        return res.status(400).json({ error: 'No Java code provided' });
    }

    try {
        const { JavaToPlaywrightConverter } = require('./tools/ollama_converter');
        console.log('Received conversion request');

        const converter = new JavaToPlaywrightConverter(javaCode);
        const tsCode = await converter.convert();

        // Output file handling
        let outputFileName = fileName ? fileName.replace('.java', '.spec.ts') : `converted_${Date.now()}.spec.ts`;
        const outputPath = path.join(convertedDir, outputFileName);

        fs.writeFileSync(outputPath, tsCode);

        res.json({
            success: true,
            tsCode: tsCode,
            filePath: outputPath
        });
    } catch (error) {
        console.error('Conversion error:', error);
        res.status(500).json({ error: 'Conversion failed', details: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
