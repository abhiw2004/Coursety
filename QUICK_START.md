# Quick Start Guide - CourseTy Platform

## 🎯 Goal
Get your course marketplace running in under 10 minutes!

## ✅ Current Status

Your app is **already running**:
- ✅ Backend: http://localhost:3000 (Connected to MongoDB)
- ✅ Frontend: http://localhost:5173
- ✅ Database: MongoDB Atlas (connected)
- ✅ Payment: Razorpay configured
- ⚠️ Video Upload: Needs Cloudinary setup

## 🚀 Next Steps

### Step 1: Set Up Cloudinary (5 minutes)

1. **Create Account**
   - Go to https://cloudinary.com/users/register/free
   - Sign up (completely free)

2. **Get Credentials**
   - After signup, go to: https://console.cloudinary.com/
   - Copy these three values:
     - Cloud Name
     - API Key
     - API Secret

3. **Add to .env**
   - Open `backend/.env` file
   - Add these lines:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name_here
   CLOUDINARY_API_KEY=your_api_key_here
   CLOUDINARY_API_SECRET=your_api_secret_here
   ```

4. **Restart Backend**
   - Backend will automatically restart (nodemon)
   - Or press Ctrl+C and run `npm run dev` again

📖 Detailed guide: See [CLOUDINARY_SETUP.md](CLOUDINARY_SETUP.md)

### Step 2: Create Your First Admin User (2 minutes)

```bash
cd backend
node scripts/makeAdmin.js your_email@example.com
```

### Step 3: Test the Platform (3 minutes)

1. **Open Frontend**: http://localhost:5173

2. **Sign Up as a User**
   - Click "Sign Up"
   - Use email: `instructor@test.com`
   - Password: `Test123!`

3. **Request Instructor Access**
   - Go to "Become an Instructor"
   - Submit request

4. **Approve as Admin**
   - Sign out
   - Sign in with admin account
   - Go to Admin → Instructor Requests
   - Approve the request

5. **Create a Course**
   - Sign in as instructor
   - Go to Instructor Dashboard
   - Click "Create Course"
   - Fill in details and publish

6. **Add Videos**
   - Edit the course
   - Add curriculum (sections + lessons)
   - Click "Upload Video" to upload from computer
   - Or paste YouTube/Vimeo URL
   - Save curriculum

7. **Test as Learner**
   - Sign out
   - Create new account or browse as guest
   - View course
   - Enroll (free) or Purchase (if paid)
   - Watch videos!

## 📚 What You Have Now

### For Learners
- Browse courses
- Preview free lessons
- Purchase courses (Razorpay)
- Watch videos
- Track progress
- Mark lessons complete
- View purchases

### For Instructors
- Create courses
- Upload videos (Cloudinary) OR paste YouTube/Vimeo URLs
- Build curriculum (sections + lessons)
- Set prices
- Publish/unpublish courses
- Delete courses
- View their courses

### For Admins
- Approve/reject instructor requests
- Manage user roles
- View all users
- Full system access

## 🎨 Platform URLs

| Page | URL | Access |
|------|-----|--------|
| Home | http://localhost:5173 | Public |
| Courses | http://localhost:5173/courses | Public |
| Sign In | http://localhost:5173/signin | Public |
| Sign Up | http://localhost:5173/signup | Public |
| My Purchases | http://localhost:5173/purchases | Learner |
| Become Instructor | http://localhost:5173/become-instructor | Learner |
| Instructor Dashboard | http://localhost:5173/instructor | Instructor |
| Admin Dashboard | http://localhost:5173/admin | Admin |
| Course Detail | http://localhost:5173/courses/:id | Public |
| Course Player | http://localhost:5173/courses/:id/learn | Enrolled |

## 💡 Quick Tips

### Test Payments (Razorpay Test Mode)
- Use test card: `4111 1111 1111 1111`
- Any future expiry date
- Any CVV

### Video Formats Supported
- **Upload**: MP4, WebM, MOV (up to 100MB on Cloudinary Free)
- **YouTube**: Any YouTube video URL
- **Vimeo**: Any Vimeo video URL

### Free vs Paid Courses
- Set price to `0` for free courses
- Free courses: direct enrollment
- Paid courses: Razorpay checkout

### Preview Lessons
- Mark lessons as "Free preview"
- Non-enrolled users can watch them
- Good for marketing!

## 🐛 Troubleshooting

### Backend not connecting to MongoDB?
- Check MongoDB Atlas cluster is resumed (not paused)
- Verify connection string in `.env`
- Check IP whitelist in MongoDB Atlas

### Upload not working?
- Add Cloudinary credentials to `.env`
- Restart backend
- Check you're signed in as instructor

### Can't become instructor?
- Make sure admin has approved your request
- Check Admin → Instructor Requests

### Videos not playing?
- Check video URL is correct
- For YouTube: use full URL with video ID
- For uploads: ensure Cloudinary is configured

### Payment failing?
- Use Razorpay test keys (not live keys)
- Use test card: `4111 1111 1111 1111`
- Check RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in `.env`

## 📖 Additional Documentation

- [CLOUDINARY_SETUP.md](CLOUDINARY_SETUP.md) - Detailed Cloudinary setup
- [VIDEO_UPLOAD_IMPLEMENTATION.md](VIDEO_UPLOAD_IMPLEMENTATION.md) - Technical details
- [README.md](README.md) - Full project documentation

## 🎉 You're Ready!

Your platform is now fully functional and ready to sell courses! 

Next steps:
1. ✅ Set up Cloudinary (5 min)
2. ✅ Create admin user
3. ✅ Create test course with videos
4. ✅ Test the entire flow
5. 🚀 Deploy to production (optional)

Need help? Check the documentation files or the code comments!
