# Video Upload Implementation - Complete Guide

## Overview

Your CourseTy platform now has **professional video upload functionality** similar to Udemy and Coursera! Instructors can upload videos directly to Cloudinary, with real-time progress tracking and automatic video optimization.

## What Was Added

### Backend Changes

1. **New Dependencies**
   - `cloudinary` - Cloudinary SDK for Node.js
   - `multer` - Multipart form data handling for file uploads

2. **New Files**
   - `backend/utils/cloudinary.js` - Cloudinary configuration and helpers
   - `backend/routes/upload.js` - Video upload endpoints

3. **API Endpoints**
   - `POST /api/v1/upload/video` - Upload video file (instructors only)
   - `GET /api/v1/upload/signature` - Get upload signature for client-side uploads

4. **Environment Variables** (add to `.env`)
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### Frontend Changes

1. **New Components**
   - `VideoUpload.tsx` - Video upload component with progress bar
   - `VideoUpload.module.css` - Styling for upload component

2. **Updated Components**
   - `CurriculumBuilder.tsx` - Now includes video upload option
   - `api.ts` - Added `uploadVideo()` function with progress tracking

3. **Features**
   - Real-time upload progress (percentage and size)
   - File type validation (MP4, WebM, MOV, etc.)
   - File size validation (100MB max on Cloudinary Free)
   - Automatic duration detection
   - Error handling with user-friendly messages

## How It Works

### For Instructors

1. **Create/Edit a Course**
   - Go to Instructor Dashboard
   - Create a new course or edit existing one
   - Navigate to curriculum section

2. **Add Video to Lesson**
   - Create a lesson in a section
   - Two options available:
     - **Click "Upload Video"** - Upload from your computer
     - **Paste URL** - Use YouTube/Vimeo URL

3. **Upload Process**
   - Select video file from your computer
   - Watch real-time upload progress
   - Video URL is automatically filled in
   - Duration is automatically detected
   - Video is immediately playable

4. **Save Curriculum**
   - Click "Save curriculum"
   - Video is now part of the course

### For Learners

- Videos play seamlessly in the course player
- Same experience whether video is uploaded or from YouTube/Vimeo
- Fast loading from Cloudinary's global CDN
- Automatic quality optimization

## Technical Details

### Upload Flow

```
Instructor selects video
       ↓
Frontend validates file (type, size)
       ↓
Upload starts with progress tracking (XMLHttpRequest)
       ↓
Backend receives file (multer)
       ↓
Backend uploads to Cloudinary
       ↓
Cloudinary returns video URL + metadata
       ↓
Frontend receives URL and duration
       ↓
Curriculum is updated with video URL
       ↓
Instructor saves curriculum
       ↓
Video is now accessible to learners
```

### Security Features

1. **Authentication Required** - Only authenticated users can access upload
2. **Role-Based Access** - Only instructors and admins can upload
3. **File Type Validation** - Only video files accepted
4. **File Size Limits** - 100MB maximum on Cloudinary's Free plan
5. **Secure Storage** - Videos stored on Cloudinary's secure CDN
6. **Automatic Cleanup** - Temporary files deleted after upload

### Performance Optimizations

1. **Chunked Upload** - Large files uploaded in 6MB chunks
2. **Async Processing** - Cloudinary processes videos asynchronously
3. **CDN Delivery** - Videos served from nearest CDN edge location
4. **Automatic Format** - Cloudinary serves optimal format per browser
5. **Lazy Loading** - Videos only load when needed

## Cloudinary Features Used

### Storage & Delivery
- **Secure URLs** - HTTPS delivery by default
- **Global CDN** - Fast delivery worldwide
- **Automatic Backup** - Videos backed up automatically

### Video Processing
- **Format Conversion** - Automatic format optimization
- **Quality Adjustment** - Adaptive quality based on connection
- **Thumbnail Generation** - Automatic poster image creation
- **HLS Streaming** - Configured for adaptive bitrate streaming

### Management
- **Asset Organization** - Videos stored in `coursety/videos/` folder
- **Public IDs** - Each video has unique identifier
- **Easy Deletion** - Videos can be deleted programmatically

## Configuration Options

### Upload Limits (Customizable)

In `backend/routes/upload.js`:

```javascript
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // Cloudinary Free plan limit
  },
  // ...
});
```

### Video Quality Settings

In `backend/utils/cloudinary.js`:

```javascript
async function uploadVideo(filePath, folder = "coursety/videos") {
  const result = await cloudinary.uploader.upload(filePath, {
    resource_type: "video",
    folder: folder,
    chunk_size: 6000000, // Adjust chunk size
    eager: [
      { streaming_profile: "hd", format: "m3u8" }, // Change quality
    ],
    // ...
  });
}
```

## Cost Considerations

### Cloudinary Free Tier
- **Storage**: 25 GB
- **Bandwidth**: 25 GB/month
- **Transformations**: 25,000/month
- **Good for**: ~50-100 course videos

### Typical Video Sizes
- 10-min 720p video: ~200-300 MB
- 10-min 1080p video: ~500-800 MB
- 1-hour course (6 videos): ~2-3 GB

### When to Upgrade
- If you exceed 25GB storage
- If monthly bandwidth exceeds 25GB
- When you have 100+ courses with videos

### Alternative: Hybrid Approach
- Use Cloudinary for premium courses
- Use YouTube for free courses
- Gives instructors flexibility

## Troubleshooting

### "Not authenticated" error
- User must be signed in
- User must have instructor or admin role
- Check JWT token is valid

### "File size too large" error
- Files over 100MB rejected on Cloudinary's Free plan
- Compress video before upload
- Or increase limit in backend code

### Upload is very slow
- Large files take time
- Check internet connection
- Consider compressing video first

### "Failed to upload video to Cloudinary"
- Check Cloudinary credentials in .env
- Verify Cloudinary account is active
- Check you haven't exceeded plan limits

### Video URL not updating
- Check browser console for errors
- Verify backend is running
- Check network tab in dev tools

## Future Enhancements (Optional)

### Potential Additions
1. **Video Compression** - Compress videos before upload
2. **Thumbnail Selection** - Let instructors choose video thumbnail
3. **Subtitles/Captions** - Upload VTT subtitle files
4. **Video Preview** - Preview video before saving
5. **Batch Upload** - Upload multiple videos at once
6. **Drag & Drop** - Drag videos directly into curriculum
7. **Video Trimming** - Basic editing in-platform
8. **Analytics** - Track video watch time and completion

### Advanced Features
- **Adaptive Bitrate Streaming** - Already configured with HLS
- **Video Watermarking** - Add course/instructor watermark
- **DRM Protection** - Prevent unauthorized downloads
- **Video Transcription** - Auto-generate transcripts
- **Multi-language** - Multiple audio tracks

## Testing Checklist

- [ ] Cloudinary credentials added to .env
- [ ] Backend restarted after adding credentials
- [ ] Can sign up as instructor
- [ ] Can create a course
- [ ] Can add curriculum sections and lessons
- [ ] "Upload Video" button appears
- [ ] Can select video file
- [ ] Upload progress shows correctly
- [ ] Video URL updates after upload
- [ ] Can save curriculum successfully
- [ ] Video plays in course player
- [ ] Non-instructors cannot access upload endpoint

## Comparison with Competitors

### Udemy
✅ Similar upload interface
✅ Progress tracking
✅ Automatic quality optimization
✅ CDN delivery

### Coursera
✅ Professional video hosting
✅ Secure delivery
✅ Fast global access
✅ Instructor-friendly workflow

### Your Advantage
✅ **Lower cost** - Cloudinary free tier vs custom infrastructure
✅ **Easier to maintain** - No video servers to manage
✅ **Better performance** - Global CDN out of the box
✅ **More flexible** - Also supports YouTube/Vimeo

## Summary

Your CourseTy platform is now a **fully functional course marketplace** with professional-grade video hosting! 🎉

**What you can do now:**
1. Sign up for a free Cloudinary account
2. Add credentials to backend .env
3. Restart the backend
4. Create courses as an instructor
5. Upload videos directly from the platform
6. Sell courses with professionally hosted videos

**What your users get:**
- Fast video loading from global CDN
- Smooth playback experience
- Automatic quality optimization
- Secure video delivery
- Professional learning experience

You now have a platform that can compete with Udemy, Coursera, and other major course marketplaces! 🚀
