# Dark Phoenix - AI Video Clip Generation Platform

   [![Deployment Status](https://img.shields.io/badge/status-deployed-success)](https://dark-phoenix-submitted.vercel.app)
   [![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
   [![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)](https://nodejs.org)
   [![Python](https://img.shields.io/badge/python-%3E%3D3.11-green)](https://www.python.org)

## Overview

Dark Phoenix is a state-of-the-art AI-powered video processing platform that automatically generates viral short-form clips from long-form video content. Using advanced speech recognition, face detection, and generative AI, the platform identifies the most engaging moments and transforms them into perfectly formatted vertical videos with burned-in captions and watermarks.

**Live Demo:** [https://dark-phoenix-submitted.vercel.app](https://dark-phoenix-submitted.vercel.app)

## Key Features

- **🎯 Intelligent Clip Detection** - AI identifies the best moments using Gemini API
- **🎬 Vertical Video Generation** - Automatic 9:16 aspect ratio conversion with intelligent framing
- **📝 Real-time Transcription** - WhisperX-powered speech-to-text with word-level timestamps
- **✨ Burned-in Captions** - FFmpeg subtitle rendering with custom Anton font styling
- **👤 Face Detection & Tracking** - Columbia TalkNet for speaker identification and framing
- **🔥 LUNARTECH Watermark** - Automatic watermark embedding in all output clips
- **⚡ Scalable GPU Processing** - Modal GPU backend for parallel video processing
- **💳 Credit-based System** - Stripe integration for monetization
- **🗄️ S3 Storage** - Secure cloud storage for videos and clips
- **📊 Analytics Dashboard** - Real-time processing status and clip management

## Technology Stack

### Frontend
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **State:** React Hooks
- **Auth:** NextAuth.js v5
- **Database ORM:** Prisma
- **UI Components:** Radix UI

### Backend
- **API:** FastAPI (Python)
- **GPU Processing:** NVIDIA CUDA 12.4
- **Video Processing:** FFmpeg, OpenCV, ffmpegcv
- **Speech Recognition:** WhisperX (OpenAI)
- **Face Detection:** Columbia TalkNet
- **AI Moments:** Google Gemini API
- **Cloud Functions:** Modal
- **Job Queue:** Inngest
- **Database:** PostgreSQL (Neon)
- **Storage:** AWS S3
- **Auth:** NextAuth.js

### Deployment
- **Frontend:** Vercel
- **Backend:** Modal GPU (L40S)
- **Database:** Neon PostgreSQL
- **Queue:** Inngest Cloud
- **Storage:** AWS S3

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Vercel Frontend                              │
│              (Next.js 15 + Tailwind + shadcn/ui)                │
│                                                                  │
│  • Dashboard: Upload & Manage Videos                            │
│  • Clip Gallery: View Generated Clips                           │
│  • Credit Shop: Purchase Processing Credits                     │
│  • Real-time Status: Track Processing Progress                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ↓
                     Neon PostgreSQL
                   (User, Video, Clip Data)
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    AWS S3 Buckets                                │
│                                                                  │
│  • Original Videos (MP4)                                        │
│  • Generated Clips (MP4 with watermarks & captions)             │
│  • Processing Artifacts (frames, subtitles, tracks)            │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│              Server Action (Next.js)                             │
│                                                                  │
│  1. Generate Signed S3 URL                                      │
│  2. Create DB Record                                            │
│  3. Trigger Inngest Event                                       │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│           Inngest Event Queue                                    │
│                                                                  │
│  - process-video-events                                         │
│  - Deduplication & Retry Logic                                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│         Modal GPU Backend (L40S GPU)                             │
│                                                                  │
│  Step 1: Download video from S3                                │
│  Step 2: Audio Extraction (FFmpeg)                             │
│  Step 3: Speech Recognition (WhisperX)                         │
│  Step 4: Word-level Alignment (Alignment Model)                │
│  Step 5: Moment Identification (Gemini API)                    │
│  Step 6: For Each Clip:                                        │
│    a) Video Segmentation                                       │
│    b) Face Detection & Tracking (Columbia TalkNet)             │
│    c) Vertical Video Generation (1080x1920)                    │
│    d) Caption Rendering (FFmpeg + ASS subtitles)              │
│    e) Watermark Embedding                                      │
│  Step 7: Upload clips to S3                                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ↓
                    ✅ Clips Ready for Download
```

## Quick Start

### Prerequisites
- Node.js >= 18.0.0
- Python >= 3.11
- Git
- AWS Account (S3)
- Modal Account
- Neon PostgreSQL Account
- Inngest Account
- Google Gemini API Key
- Stripe Account (optional)

### Frontend Setup

```bash
# Clone repository
git clone https://github.com/harsh0641/dark-phoenix-submitted.git
cd dark-phoenix/ai-podcast-clipper-frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local

# Required variables:
# DATABASE_URL=postgresql://...
# AWS_ACCESS_KEY_ID=AKIA...
# AWS_SECRET_ACCESS_KEY=...
# GEMINI_API_KEY=...
# INNGEST_EVENT_KEY=...
# PROCESS_VIDEO_ENDPOINT=https://...

# Run dev server
npm run dev

# Visit http://localhost:3000
```

### Backend Setup

```bash
# Navigate to backend
cd dark-phoenix/ai-podcast-clipper-backend

# Create virtual environment
python -m venv .venv

# Activate venv
# Windows: .venv\Scripts\activate
# Mac/Linux: source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup Modal
modal setup

# Deploy to Modal
modal deploy main.py

# Copy endpoint URL and update frontend .env
```

### Inngest Dev Server (Local Development)

```bash
cd dark-phoenix/ai-podcast-clipper-frontend

npx inngest-cli@latest dev
```

## API Reference

### Frontend Endpoints

#### Generate Upload URL
```bash
POST /api/upload
Content-Type: application/json

{
  "filename": "video.mp4",
  "contentType": "video/mp4"
}

Response:
{
  "success": true,
  "signedUrl": "https://s3.amazonaws.com/...",
  "uploadedFileId": "uuid"
}
```

#### Get Clips
```bash
GET /api/clips

Response:
{
  "clips": [
    {
      "id": "uuid",
      "s3Key": "uploads/uuid/clip_0.mp4",
      "createdAt": "2024-06-24T10:00:00Z"
    }
  ]
}
```

### Backend Endpoint

#### Process Video (Modal)
```bash
POST https://{modal-endpoint}/process_video
Authorization: Bearer {AUTH_TOKEN}
Content-Type: application/json

{
  "s3_key": "uploads/uuid/original.mp4"
}

Response:
{
  "status": "success",
  "clips_generated": 3
}
```

## Environment Variables

```bash
# Database
DATABASE_URL=postgresql://user:password@host/dbname

# AWS S3
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_REGION=us-east-1
S3_BUCKET_NAME=dark-phoenix-harsh

# AI & APIs
GEMINI_API_KEY=...
PROCESS_VIDEO_ENDPOINT=https://username--ai-podcast-clipper-aipodcastclipper-process-video.modal.run
PROCESS_VIDEO_ENDPOINT_AUTH=secret-token

# Event Queue
INNGEST_EVENT_KEY=signkey-prod-...
INNGEST_SIGNING_KEY=...

# Authentication
AUTH_SECRET=random-32-character-string

# Payment
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Deployment
BASE_URL=https://dark-phoenix-submitted.vercel.app
```

## Database Schema

### User
```prisma
model User {
  id: String @id @default(cuid())
  email: String @unique
  password: String?
  credits: Int @default(10)
  uploadedFiles: UploadedFile[]
  clips: Clip[]
}
```

### UploadedFile
```prisma
model UploadedFile {
  id: String @id @default(cuid())
  userId: String
  s3Key: String
  displayName: String?
  status: String @default("pending")
  uploaded: Boolean @default(false)
  clips: Clip[]
  createdAt: DateTime @default(now())
}
```

### Clip
```prisma
model Clip {
  id: String @id @default(cuid())
  userId: String
  uploadedFileId: String
  s3Key: String
  createdAt: DateTime @default(now())
  updatedAt: DateTime @updatedAt
}
```

## Processing Pipeline Details

### 1. Speech Recognition
- **Model:** WhisperX (large-v2)
- **Language:** English
- **Output:** Word-level timestamps with 16kHz audio
- **Time:** ~2-3 mins for 30-min video

### 2. Face Detection & Tracking
- **Model:** Columbia TalkNet (demoTalkNet.py)
- **Output:** Speaker bounding boxes + confidence scores
- **Purpose:** Intelligent frame selection and cropping

### 3. Moment Identification
- **Model:** Google Gemini 3-Flash
- **Criteria:** Q&A pairs, stories, engaging moments
- **Duration:** 30-60 seconds per clip
- **Output:** JSON array with start/end timestamps

### 4. Vertical Video Generation
- **Aspect Ratio:** 9:16 (1080x1920)
- **Encoding:** H.264 codec
- **Framing Logic:**
  - If speaker detected: Crop to speaker face
  - If no speaker: Center content with blurred background

### 5. Caption Rendering
- **Font:** Anton (custom TTF)
- **Size:** 140pt
- **Color:** White with black shadow
- **Format:** ASS subtitles
- **Max Words:** 5 words per subtitle

### 6. Watermark Embedding
- **Text:** "LUNARTECH.AI"
- **Position:** Bottom right
- **Method:** FFmpeg drawtext filter
- **Opacity:** Fully opaque

## Performance Metrics

- **Upload Time:** < 30 seconds (29MB)
- **Processing Time:** 5-8 minutes per video
- **Clip Generation:** 3-5 clips per 30-min video
- **GPU Utilization:** L40S NVIDIA GPU
- **Concurrent Limit:** 1 per user (Inngest concurrency)
- **Timeout:** 3600 seconds (1 hour)

## Deployment

### Frontend (Vercel)
```bash
# Push to GitHub
git push origin main

# Vercel auto-deploys on push
# URL: https://dark-phoenix-submitted.vercel.app
```

### Backend (Modal)
```bash
cd ai-podcast-clipper-backend
modal deploy main.py
```

### Database Migrations
```bash
cd ai-podcast-clipper-frontend
npx prisma migrate deploy
```

## Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'whisperx'"
**Solution:** Force Modal image rebuild
```bash
modal deploy main.py --force
```

### Issue: "SDK version denied" (Inngest)
**Solution:** Restart Inngest dev server
```bash
npx inngest-cli@latest dev
```

### Issue: S3 Upload Hanging
**Solution:** Check AWS credentials and CORS configuration
```bash
aws s3api get-bucket-cors --bucket dark-phoenix-harsh
```

### Issue: Clips Not Generating
**Solution:** Verify Modal endpoint and auth token
```bash
curl -X POST https://{endpoint}/process_video \
  -H "Authorization: Bearer {TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"s3_key": "test.mp4"}'
```

## Security Considerations

- ✅ Environment variables never committed
- ✅ AWS credentials rotated after exposure
- ✅ NextAuth.js for session management
- ✅ Modal secret management
- ✅ S3 CORS restrictions
- ✅ Signed URLs for file uploads
- ✅ Bearer token for backend API

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Contact

- **Author:** Harsh Vora
- **Email:** harsh.vora@umassd.edu
- **GitHub:** [@harsh0641](https://github.com/harsh0641)
- **LinkedIn:** [harshvora14](https://linkedin.com/in/harshvora14)

## Acknowledgments

- LUNARTECH for the assignment
- OpenAI WhisperX for speech recognition
- Google Gemini for AI moment detection
- Modal for GPU infrastructure
- Vercel for frontend hosting

---

**Last Updated:** June 24, 2026  
**Status:** Production Deployment
