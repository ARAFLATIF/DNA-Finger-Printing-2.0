# 🧬 DNA Fingerprinting - Design Analysis API

> Extract and analyze the visual "DNA" of design images using advanced computer vision and color theory.

[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://github.com/yourrepo/dna-fingerprinting)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)](https://nodejs.org/)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/dna-fingerprinting.git
cd dna-fingerprinting

# Install dependencies
npm install

# Start the server
npm start

# Or start in development mode
npm run dev
```

Visit `http://localhost:3000` to access the web interface.

## 📋 Table of Contents

- [Features](#features)
- [How It Works](#how-it-works)
- [API Documentation](#api-documentation)
- [Installation](#installation)
- [Usage Examples](#usage-examples)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎨 **Color DNA Analysis**
- **Primary color extraction** using advanced color quantization
- **8-color palette generation** with hex and HSL values
- **Color relationship analysis** (complementary, analogous, triadic)
- **Saturation profiling** (vibrant, muted, mixed)
- **Brightness profiling** (dark, light, balanced)

### 📐 **Spatial DNA Analysis**
- **Whitespace distribution** mapping across all margins
- **Content aspect ratio** calculation
- **Golden ratio detection** for harmonious layouts
- **Dominant axis alignment** detection
- **Layout balance assessment**

### ✍️ **Typography DNA Analysis**
- **Smart font pairing** recommendations
- **Size hierarchy** optimization
- **Weight relationships** analysis
- **Letter spacing** recommendations
- **Style categorization** (minimalist, traditional, creative, corporate, playful)

### 🖥️ **Web Interface**
- Drag & drop image upload
- **Visual DNA Fingerprint** - radial color visualization
- **Live style transfer** to sample components
- **DNA export/import** (JSON format)
- **Design comparison** with similarity scoring

## 🔬 How It Works

1. **Image Upload**: Upload any design image (JPEG, PNG, GIF, WebP)
2. **Color Extraction**: Advanced color analysis using node-vibrant
3. **Spatial Analysis**: Pixel-level whitespace and layout detection
4. **Typography Matching**: Intelligent font recommendations based on design context
5. **DNA Generation**: Comprehensive profile combining all analysis results
6. **Style Transfer**: Apply extracted DNA to new design components

## 🛠️ API Documentation

### Base URL
```
http://localhost:3000/api
```

### Endpoints

#### `POST /api/extract`
Extract complete design DNA from an uploaded image.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: Form field `image` containing the image file (max 10MB)

**Response:**
```json
{
  "success": true,
  "designDNA": {
    "metadata": {
      "filename": "design.jpg",
      "filesize": 245760,
      "dimensions": { "width": 800, "height": 600 },
      "processingTime": 1250
    },
    "colorDNA": {
      "primary": { "hex": "#3B82F6", "hsl": [217, 91, 60] },
      "palette": [...],
      "dominantToSecondaryRelationship": "complementary",
      "saturationProfile": "vibrant",
      "brightnessProfile": "balanced"
    },
    "spatialDNA": {
      "whitespaceDistribution": { "top": 0.15, "right": 0.12, "bottom": 0.18, "left": 0.14 },
      "contentAspectRatio": 1.618,
      "usesGoldenRatio": true,
      "dominantAxisAlignment": "centered"
    },
    "typographyDNA": {
      "fontPairing": { "heading": "'Inter', sans-serif", "body": "'Inter', sans-serif" },
      "sizeHierarchy": { "base": 16, "h2Ratio": 1.75 },
      "weightRelationships": { "heading": 700, "body": 400 },
      "style": "minimalist"
    },
    "summary": {
      "colorDescription": "vibrant colors with balanced brightness",
      "layoutDescription": "centered alignment using golden ratio",
      "overallStyle": "energetic, balanced, minimalist"
    }
  }
}
```

#### `GET /api/health`
Service health check.

#### `GET /api/docs`
Complete API documentation.

## 💻 Installation

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Dependencies
```json
{
  "express": "^4.21.2",
  "multer": "^2.0.2",
  "sharp": "^0.34.3",
  "node-vibrant": "^3.1.6"
}
```

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dna-fingerprinting.git
   cd dna-fingerprinting
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   cp .env.example .env
   # Edit .env with your preferred settings
   ```

4. **Start the application**
   ```bash
   # Production
   npm start
   
   # Development (with auto-reload)
   npm run dev
   ```

## 🎯 Usage Examples

### Web Interface
1. Open `http://localhost:3000`
2. Drag & drop an image or click to upload
3. View the extracted DNA analysis
4. Click "Apply DNA" to see style transfer in action
5. Export DNA as JSON for reuse

### API Usage
```javascript
// Upload and extract DNA
const formData = new FormData();
formData.append('image', fileInput.files[0]);

const response = await fetch('/api/extract', {
    method: 'POST',
    body: formData
});

const { designDNA } = await response.json();
console.log('Primary color:', designDNA.colorDNA.primary.hex);
```

### DNA Comparison
```javascript
// Compare two designs
const similarity = compareDNA(dnaProfileA, dnaProfileB);
console.log(`Designs are ${similarity}% similar`);
```

## 🏗️ Architecture

```
DNA Fingerprinting/
├── server.js              # Main Express server
├── package.json           # Dependencies and scripts
├── lib/                   # Core analysis modules
│   ├── colorAnalysis.js   # Color DNA extraction
│   ├── spatialAnalysis.js # Spatial DNA extraction
│   ├── validation.js      # Input validation
│   └── errorHandler.js    # Error handling
├── public/                # Frontend assets
│   ├── index.html         # Main web interface
│   ├── client.js          # Frontend JavaScript
│   └── style.css          # Styling
└── uploads/               # Temporary file storage
```

### Technology Stack
- **Backend**: Node.js, Express.js
- **Image Processing**: Sharp, node-vibrant
- **Frontend**: Vanilla JavaScript, p5.js, HTML5 Canvas
- **File Handling**: Multer

## 🔧 Configuration

### Environment Variables
```bash
PORT=3000                  # Server port
NODE_ENV=development       # Environment mode
MAX_FILE_SIZE=10485760     # Maximum upload size (10MB)
CORS_ORIGIN=*             # CORS origin policy
```

### Supported File Formats
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

## 🚀 Production Deployment

### Prerequisites for Production
1. **Security headers** (helmet.js)
2. **Rate limiting** (express-rate-limit)
3. **Environment variables** properly set
4. **Error logging** configured
5. **HTTPS certificate** (recommended)

### Deployment Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Configure proper CORS origins
- [ ] Set up rate limiting
- [ ] Enable security headers
- [ ] Configure logging
- [ ] Test all endpoints
- [ ] Monitor memory usage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Add tests for new features
- Update documentation
- Ensure all tests pass

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [node-vibrant](https://github.com/Vibrant-Colors/node-vibrant) for color extraction
- [Sharp](https://sharp.pixelplumbing.com/) for image processing
- [p5.js](https://p5js.org/) for visualization
- Design theory principles from various sources

## 📞 Support

- Create an issue for bug reports
- Start a discussion for feature requests
- Check existing issues before creating new ones

---

Made with ❤️ by [Your Name]
