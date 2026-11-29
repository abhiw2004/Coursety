# Complete Application Testing Guide

## Prerequisites Check

Before starting, verify:
- ✅ Backend running on http://localhost:3000
- ✅ Frontend running on http://localhost:5173
- ✅ MongoDB connected
- ✅ No errors in terminals

## Testing Flow Overview

We'll test 4 user journeys:
1. **Admin Journey** - Set up platform and approve instructors
2. **Instructor Journey** - Create course with videos
3. **Learner Journey (Free Course)** - Browse and enroll
4. **Learner Journey (Paid Course)** - Purchase with payment

---

## Phase 1: Admin Setup (5 minutes)

### Step 1.1: Create Admin Account

```bash
# In a new terminal, go to backend folder
cd backend
node scripts/makeAdmin.js admin@coursety.com
```

**Expected Output:**
```
User admin@coursety.com is now an admin.
```

### Step 1.2: Sign Up Admin User

1. Open browser: http://localhost:5173
2. Click **"Sign Up"**
3. Fill form:
   - Email: `admin@coursety.com`
   - Password: `Admin123!`
   - First Name: `Admin`
   - Last Name: `User`
4. Click **Sign Up**

**Expected Result:**
- ✅ Redirected to home page
- ✅ See "Admin" link in header
- ✅ Success message shown

### Step 1.3: Verify Admin Access

1. Click **"Admin"** in header
2. Should see Admin Dashboard with:
   - Instructor Requests
   - Users Management

**Expected Result:**
- ✅ Admin dashboard loads
- ✅ No errors
- ✅ Empty lists (no data yet)

---

## Phase 2: Instructor Setup (10 minutes)

### Step 2.1: Create Instructor Account

1. Click profile icon → **Sign Out**
2. Click **Sign Up**
3. Fill form:
   - Email: `instructor@coursety.com`
   - Password: `Instructor123!`
   - First Name: `John`
   - Last Name: `Instructor`
4. Click **Sign Up**

**Expected Result:**
- ✅ Account created
- ✅ Signed in
- ✅ No "Instructor" link yet (not approved)

### Step 2.2: Request Instructor Access

1. Click **"Become an Instructor"** (in header or home page)
2. Fill reason: `I want to teach web development courses`
3. Click **Submit Request**

**Expected Result:**
- ✅ Success message: "Request submitted"
- ✅ Status shows "Pending"

### Step 2.3: Approve Instructor (as Admin)

1. Sign out
2. Sign in as: `admin@coursety.com` / `Admin123!`
3. Go to **Admin → Instructor Requests**
4. See John Instructor's request
5. Click **Approve**

**Expected Result:**
- ✅ Request approved
- ✅ Status changes to "Approved"

### Step 2.4: Verify Instructor Access

1. Sign out
2. Sign in as: `instructor@coursety.com` / `Instructor123!`
3. Check header

**Expected Result:**
- ✅ See **"Instructor"** link in header
- ✅ Can access Instructor Dashboard

---

## Phase 3: Create Free Course with Videos (15 minutes)

### Step 3.1: Create Course

1. Go to **Instructor Dashboard**
2. Click **Create Course**
3. Fill form:
   - Title: `Introduction to Web Development`
   - Description: `Learn HTML, CSS, and JavaScript basics`
   - Price: `0` (free course)
   - Image URL: `https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800`
4. Check **Published**
5. Click **Create Course**

**Expected Result:**
- ✅ Course created
- ✅ Redirected to instructor dashboard
- ✅ Course appears in list

### Step 3.2: Add Curriculum

1. Click **Edit** on the course
2. Scroll to **Curriculum** section
3. Click **+ Add section**
4. Section title: `Getting Started`

### Step 3.3: Add Lesson with YouTube Video

1. Click **+ Add lesson**
2. Fill lesson details:
   - Title: `Welcome to the Course`
   - Description: `Introduction and course overview`
   - Video URL: `https://www.youtube.com/watch?v=UB1O30fR-EE`
   - Duration: `5` (minutes)
   - Check **Free preview** ✓
3. Add another lesson:
   - Title: `Setting Up Your Environment`
   - Video URL: `https://www.youtube.com/watch?v=VShtPwEkDD0`
   - Duration: `10`
   - Uncheck Free preview

### Step 3.4: (Optional) Test Video Upload

**Note:** Only if you've set up Cloudinary. Otherwise skip this.

1. Click **+ Add lesson**
2. Title: `HTML Basics`
3. Click **Upload Video** button
4. Select a video file from your computer
5. Watch upload progress
6. Wait for URL to auto-fill

**Expected Result:**
- ✅ Upload progress shows (percentage)
- ✅ Video URL fills automatically
- ✅ Duration auto-detected

### Step 3.5: Save Curriculum

1. Click **Save curriculum**

**Expected Result:**
- ✅ Success message
- ✅ Curriculum saved
- ✅ Lessons appear in list

---

## Phase 4: Test as Learner (Free Course) (5 minutes)

### Step 4.1: Browse as Guest

1. Sign out
2. Go to home page
3. Click **Courses**

**Expected Result:**
- ✅ See your course listed
- ✅ Price shows "Free"
- ✅ Course image displays

### Step 4.2: View Course Details

1. Click on the course
2. Review course page

**Expected Result:**
- ✅ Course title and description
- ✅ Instructor name: "John Instructor"
- ✅ "Enroll for Free" button
- ✅ Lesson count visible

### Step 4.3: Preview Free Lesson

1. Scroll down to curriculum
2. See "Getting Started" section
3. See first lesson with "Preview" badge
4. Click on the preview lesson

**Expected Result:**
- ✅ Video player opens
- ✅ YouTube video loads
- ✅ Can watch video
- ✅ Other lessons are locked

### Step 4.4: Enroll in Course

1. Go back to course page
2. Sign up new account:
   - Email: `learner@coursety.com`
   - Password: `Learner123!`
   - Name: `Jane Learner`
3. Click **Enroll for Free**

**Expected Result:**
- ✅ Enrolled successfully
- ✅ Button changes to "Start Learning"

### Step 4.5: Watch Course

1. Click **Start Learning**
2. Course player opens

**Expected Result:**
- ✅ Video player on right
- ✅ Curriculum sidebar on left
- ✅ First lesson auto-selected
- ✅ Video plays

### Step 4.6: Test Progress Tracking

1. Watch video for a few seconds
2. Click **Mark as complete**
3. Click **Next lesson** button
4. Watch second video

**Expected Result:**
- ✅ Lesson marked with ✓
- ✅ Progress bar updates
- ✅ Next lesson loads
- ✅ Can navigate between lessons

### Step 4.7: Check My Purchases

1. Go to header → **My Courses** (or My Purchases)
2. View enrolled courses

**Expected Result:**
- ✅ Course appears in list
- ✅ Can resume learning

---

## Phase 5: Create Paid Course (10 minutes)

### Step 5.1: Sign in as Instructor

1. Sign out
2. Sign in as: `instructor@coursety.com` / `Instructor123!`

### Step 5.2: Create Paid Course

1. Go to **Instructor Dashboard**
2. Click **Create Course**
3. Fill form:
   - Title: `Advanced JavaScript Masterclass`
   - Description: `Master ES6+, async/await, promises, and more`
   - Price: `999` (₹999)
   - Image URL: `https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800`
4. Check **Published**
5. Click **Create Course**

### Step 5.3: Add Curriculum

1. Click **Edit** on new course
2. Add section: `JavaScript Fundamentals`
3. Add lessons:
   - Lesson 1: `Advanced Functions` (Free preview ✓)
   - Video: `https://www.youtube.com/watch?v=gigtS_5KOqo`
   - Lesson 2: `Promises and Async/Await`
   - Video: `https://www.youtube.com/watch?v=V_Kr9OSfDeU`
   - Lesson 3: `ES6 Features`
   - Video: `https://www.youtube.com/watch?v=NCwa_xi0Uuc`
4. Click **Save curriculum**

---

## Phase 6: Test Payment Flow (5 minutes)

### Step 6.1: Browse Paid Course

1. Sign out
2. Go to **Courses**
3. Find "Advanced JavaScript Masterclass"
4. Click on it

**Expected Result:**
- ✅ Price shows ₹999
- ✅ "Buy Now" button visible
- ✅ Can preview first lesson

### Step 6.2: Attempt to Watch Locked Lesson

1. Try clicking second lesson (not preview)

**Expected Result:**
- ✅ Shows "Purchase required" message
- ✅ Cannot watch locked lessons

### Step 6.3: Sign in as Learner

1. Click **Sign In**
2. Sign in as: `learner@coursety.com` / `Learner123!`

### Step 6.4: Purchase Course

1. Go back to paid course page
2. Click **Buy Now**
3. Razorpay checkout opens

**Expected Result:**
- ✅ Razorpay modal appears
- ✅ Shows ₹999
- ✅ Course title shown

### Step 6.5: Complete Test Payment

Fill in test card details:
- **Card Number:** `4111 1111 1111 1111`
- **Expiry:** `12/25`
- **CVV:** `123`
- **Name:** `Test User`

Click **Pay**

**Expected Result:**
- ✅ Payment processing
- ✅ Success message
- ✅ Redirected to course
- ✅ Now enrolled

### Step 6.6: Access Paid Content

1. Click **Start Learning**
2. Try watching all lessons

**Expected Result:**
- ✅ All lessons unlocked
- ✅ Can watch everything
- ✅ Progress tracking works

### Step 6.7: Verify Purchase Record

1. Go to **My Courses**
2. See both courses:
   - Free course
   - Paid course

**Expected Result:**
- ✅ Both courses listed
- ✅ Can resume learning both

---

## Phase 7: Admin Features Test (5 minutes)

### Step 7.1: View All Users

1. Sign out
2. Sign in as: `admin@coursety.com` / `Admin123!`
3. Go to **Admin → Users**

**Expected Result:**
- ✅ See all 3 users:
  - admin@coursety.com (Admin)
  - instructor@coursety.com (Instructor)
  - learner@coursety.com (Learner)

### Step 7.2: Change User Role

1. Find learner user
2. Change role to "Instructor"
3. Click **Update**

**Expected Result:**
- ✅ Role updated
- ✅ Success message

### Step 7.3: Verify Role Change

1. Sign out
2. Sign in as: `learner@coursety.com` / `Learner123!`
3. Check header

**Expected Result:**
- ✅ Now see "Instructor" link
- ✅ Can access instructor features

---

## Testing Checklist

### Authentication ✓
- [ ] Sign up works
- [ ] Sign in works
- [ ] Sign out works
- [ ] Protected routes work (redirects if not logged in)

### Instructor Request ✓
- [ ] Can submit request
- [ ] Admin can view requests
- [ ] Admin can approve
- [ ] Admin can reject
- [ ] Status updates correctly

### Course Creation ✓
- [ ] Can create course
- [ ] Can edit course details
- [ ] Can delete course
- [ ] Can publish/unpublish
- [ ] Image displays correctly

### Curriculum Management ✓
- [ ] Can add sections
- [ ] Can add lessons
- [ ] Can remove sections/lessons
- [ ] Can save curriculum
- [ ] YouTube URLs work
- [ ] Vimeo URLs work
- [ ] (Optional) Video upload works

### Free Course Flow ✓
- [ ] Can browse courses
- [ ] Can preview free lessons
- [ ] Can enroll for free
- [ ] Can watch all lessons
- [ ] Progress tracking works

### Paid Course Flow ✓
- [ ] Price displays correctly
- [ ] "Buy Now" button appears
- [ ] Razorpay checkout opens
- [ ] Test payment succeeds
- [ ] Course unlocks after payment
- [ ] Purchase recorded

### Learning Experience ✓
- [ ] Video player works
- [ ] Can navigate lessons
- [ ] Can mark complete
- [ ] Progress bar updates
- [ ] "Next lesson" works
- [ ] Can resume watching

### Admin Features ✓
- [ ] Can view all users
- [ ] Can change user roles
- [ ] Can manage requests
- [ ] Dashboard accessible

---

## Common Issues & Solutions

### Videos not playing?
**Solution:** Check video URL format:
- YouTube: `https://www.youtube.com/watch?v=VIDEO_ID`
- Vimeo: `https://vimeo.com/VIDEO_ID`

### Payment fails?
**Solution:** 
- Use test card: `4111 1111 1111 1111`
- Check Razorpay keys in `.env`
- Try in incognito mode

### Upload not working?
**Solution:** 
- Add Cloudinary credentials to `.env`
- Restart backend
- Check file size (max 100MB on Cloudinary Free)

### "Not authenticated" errors?
**Solution:**
- Sign in again
- Check JWT token hasn't expired
- Clear browser cache

### Course not showing?
**Solution:**
- Check "Published" is checked
- Refresh courses page
- Check as different user

---

## Expected Time

| Phase | Time |
|-------|------|
| Admin Setup | 5 min |
| Instructor Setup | 10 min |
| Create Free Course | 15 min |
| Test as Learner (Free) | 5 min |
| Create Paid Course | 10 min |
| Test Payment | 5 min |
| Test Admin Features | 5 min |
| **Total** | **~55 minutes** |

---

## Success Criteria

You should be able to:

✅ Create admin, instructor, and learner accounts
✅ Approve instructor requests
✅ Create courses with videos
✅ Add curriculum with sections and lessons
✅ Publish courses
✅ Browse courses as guest
✅ Preview free lessons
✅ Enroll in free courses
✅ Purchase paid courses with test payment
✅ Watch videos in course player
✅ Track progress
✅ Manage users as admin

If all these work: **Your platform is 100% functional!** 🎉

---

## Next Steps After Testing

1. ✅ Set up Cloudinary for video uploads
2. ✅ Create more test courses
3. ✅ Test on mobile devices
4. ✅ Check different browsers
5. 🚀 Deploy to production (optional)

---

**Ready to test? Let's go!** 🚀
