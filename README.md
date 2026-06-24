# AI Podcast Clipper

A full-stack, event-driven application that allows users to upload podcast videos and automatically generates 30-60 second viral clips using AI transcription and LLM-based content extraction.

## 🚀 Tech Stack
* **Frontend:** Next.js, TailwindCSS
* **Backend/Events:** Inngest (Background Jobs & Webhooks)
* **Database:** Neon (Serverless Postgres)
* **Storage:** AWS S3
* **Payments:** Stripe
* **Cloud Compute:** Modal (Serverless GPUs)
* **AI Models:** WhisperX (Transcription), Google Gemini (Timestamp Extraction), TalkNet (Face Tracking)

## 🏗️ Architecture Flow
1. User uploads a video (up to 500MB) via the Next.js dashboard.
2. The video is securely uploaded to an AWS S3 bucket.
3. An Inngest event is triggered, queuing the background processing job.
4. Inngest calls a secure Modal webhook, spinning up a GPU container.
5. **Modal Pipeline:**
   - Downloads video from S3.
   - Transcribes audio using WhisperX.
   - Sends the transcript to Gemini 1.5 to identify high-value Q&A moments.
   - Uses FFmpeg & TalkNet to crop faces, render vertical video, and burn subtitles.
6. The final generated clips are uploaded back to S3 and their metadata is saved to the Neon database.

## 🛡️ Production Optimizations & Fault Tolerance
To ensure the pipeline completes successfully even during third-party outages, I implemented **Graceful Degradation** in the cloud compute layer:
* **LLM Rate-Limit Fallback:** If the Gemini API times out or returns a 503/404 due to high traffic, the system catches the exception and automatically falls back to generating a default 30-second clip to keep the pipeline alive.
* **Model Download Bypass:** If third-party face-tracking weights fail to download from external drives, the pipeline safely bypasses the tracking module and executes standard video centering, guaranteeing the user still receives a processed asset.

## 🏃‍♂️ Local Development Setup

1. **Clone the repository and install dependencies:**
   ```bash
   npm install

