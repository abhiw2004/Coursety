# Cloudinary Setup Guide

This guide will help you set up Cloudinary for video hosting in your CourseTy platform.

## Step 1: Create a Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com/users/register/free)
2. Sign up for a free account
3. The free tier includes:
   - 25 GB storage
   - 25 GB bandwidth per month
   - Up to 1000 transformations per month

## Step 2: Get Your Credentials

1. After signing up, go to your [Cloudinary Console Dashboard](https://console.cloudinary.com/)
2. You'll see your **Account Details** section with:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

## Step 3: Add to Environment Variables

Add these credentials to your `backend/.env` file:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name_here
CLOUDINARY_API_KEY=your_api_key_here
CLOUDINARY_API_SECRET=your_api_secret_here
```

**Example:**
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Step 4: Restart Your Backend

After adding the credentials:

1. Stop your backend server (Ctrl+C in the terminal)
2. Start it again: `npm run dev`
3. The backend should now connect to Cloudinary

## Step 5: Test Video Upload

1. Sign in as an instructor
2. Create or edit a course
3. Add a lesson in the curriculum
4. Click "Upload Video" button
5. Select a video file (MP4, WebM, or MOV)
6. Watch the upload progress
7. Video URL will be automatically filled in

## Features Included

✅ **Direct Video Upload** - Upload videos directly from the instructor dashboard
✅ **Progress Tracking** - Real-time upload progress with percentage and size
✅ **Automatic Duration** - Video duration is automatically detected
✅ **Secure Hosting** - Videos are securely stored on Cloudinary's CDN
✅ **Fast Delivery** - Cloudinary's global CDN ensures fast video loading
✅ **Multiple Formats** - Supports MP4, WebM, MOV, and other video formats
✅ **Fallback Support** - Still supports YouTube/Vimeo URLs if preferred

## Usage Tips

- **Free Tier Limits**: 25GB storage and 25GB bandwidth/month is enough for ~50-100 course videos
- **Video Size**: Maximum 100MB per video on Cloudinary's Free plan
- **Best Format**: MP4 with H.264 codec for best browser compatibility
- **Optimization**: Cloudinary automatically optimizes videos for web delivery

## Troubleshooting

### "Failed to upload video to Cloudinary"
- Check that your credentials are correct
- Verify your Cloudinary account is active
- Check that you haven't exceeded your plan limits

### Upload is very slow
- Large video files take time to upload
- Consider compressing videos before upload
- Check your internet connection speed

### Video doesn't play
- Ensure the video format is supported (MP4 is most compatible)
- Check browser console for errors
- Verify the video URL is accessible

## Alternative: YouTube/Vimeo

If you prefer not to use Cloudinary, instructors can still:
1. Upload videos to YouTube or Vimeo
2. Paste the video URL in the "Or paste YouTube/Vimeo URL" field
3. The platform will automatically embed the video

## Upgrading Cloudinary

If you need more storage/bandwidth:
- **Plus Plan**: $89/month - 155GB storage, 155GB bandwidth
- **Advanced Plan**: $224/month - 500GB storage, 500GB bandwidth
- **Custom Plans**: Available for large-scale platforms

For most course platforms starting out, the free tier is sufficient!
