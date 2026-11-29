# CourseTy

A full-featured course marketplace where learners browse and purchase courses, watch video lessons, and track progress. Instructors build curricula and manage courses. Admins approve instructor requests and manage roles.

## Live Demo and Source

- **Live application:** [coursety-web-abhiw2004.onrender.com](https://coursety-web-abhiw2004.onrender.com)
- **API health:** [coursety-api-abhiw2004.onrender.com/health](https://coursety-api-abhiw2004.onrender.com/health)
- **GitHub:** [github.com/abhiw2004/Coursety](https://github.com/abhiw2004/Coursety)

The live URLs become available after creating the Render Blueprint described in the deployment section below.

## Features

- Single user model with three roles: `learner`, `instructor`, `admin`.
- Email + password auth (bcrypt + JWT, 7-day expiry).
- **Razorpay payments** for paid courses; free enrollment when price is ₹0.
- **Course curriculum** with sections, lessons, and video playback (YouTube, Vimeo, direct MP4, or **Cloudinary upload**).
- **Video upload** with Cloudinary integration - upload videos directly with progress tracking.
- **Learning experience** with video player, lesson sidebar, progress tracking, and completion.
- Learners can browse published courses, purchase/enroll, and watch from My Courses.
- Learners can request instructor access; admins approve or reject requests.
- Instructors can create, edit, publish/unpublish, delete courses and build curricula.
- Admins can list users and change roles directly.
- Hardened backend: `helmet`, CORS allowlist, rate-limited auth, request validation with `zod`.

## Tech Stack

- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, zod, Razorpay
- Frontend: React 18, Vite, TypeScript, React Router

## Project structure

```
coursety/
  backend/
    index.js
    db.js                   # User, Course, Purchase, Order, LessonProgress
    utils/access.js
    middleware/auth.js
    routes/
      auth.js
      course.js             # courses, curriculum, lessons, progress
      payment.js            # Razorpay create-order + verify
      instructor.js
      admin.js
  frontend/
    src/
      api.ts
      utils/format.ts, video.ts
      components/CurriculumBuilder.tsx, Layout.tsx
      pages/CourseLearn.tsx, CourseDetail.tsx, ...
```

## API overview

Base URL: `/api/v1`

### Auth
- `POST /auth/signup` → `{ token, user }`
- `POST /auth/signin` → `{ token, user }`
- `GET  /auth/me` → `{ user }` (auth)

### Upload (Instructor/Admin only)
- `POST /upload/video` → upload video file → `{ url, publicId, duration }`
- `GET  /upload/signature` → get Cloudinary upload signature for client-side uploads

### Courses
- `GET  /courses` → published courses with lesson counts
- `GET  /courses/:id` → course detail + enrolled status
- `GET  /courses/:id/curriculum` → sections/lessons (preview lessons public)
- `GET  /courses/:id/lessons/:lessonId` (auth) → lesson with video URL
- `POST /courses/:id/lessons/:lessonId/complete` (auth) → mark complete
- `POST /courses/:id/enroll` (auth) → free courses only
- `GET  /courses/:id/access` (auth) → `{ access: boolean }`
- `GET  /courses/me/purchases` (auth)

### Payments (Razorpay)
- `POST /payments/create-order` (auth) body `{ courseId }`
- `POST /payments/verify` (auth) body `{ razorpay_order_id, razorpay_payment_id, razorpay_signature }`

### Instructor
- `POST /instructor/request` (auth)
- `GET  /instructor/request` (auth)
- `GET  /instructor/courses` (instructor/admin)
- `POST /instructor/courses` (instructor/admin)
- `PUT  /instructor/courses/:id` (instructor/admin)
- `PUT  /instructor/courses/:id/curriculum` (instructor/admin)
- `DELETE /instructor/courses/:id`

### Admin
- `GET  /admin/instructor-requests?status=pending|approved|rejected`
- `POST /admin/instructor-requests/:id/approve`
- `POST /admin/instructor-requests/:id/reject`
- `GET  /admin/users`
- `POST /admin/users/:id/role` body `{ role }`
- `GET  /admin/courses`

## Setup

### Prerequisites
- Node.js 20.19+ (Node 22 recommended)
- MongoDB (local or Atlas)
- Razorpay test account ([dashboard.razorpay.com](https://dashboard.razorpay.com))
- **Cloudinary account** ([cloudinary.com](https://cloudinary.com)) - for video uploads (optional but recommended)

### Backend

```bash
cd backend
cp .env.example .env
# fill MONGODB_URL, JWT_SECRET, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
# AND CLOUDINARY credentials (see CLOUDINARY_SETUP.md)
npm install
npm run dev
```

API listens on `http://localhost:3000`.

#### Environment variables
| Variable | Required | Purpose |
|----------|----------|---------|
| `MONGODB_URL` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | JWT signing secret |
| `RAZORPAY_KEY_ID` | For paid courses | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | For paid courses | Razorpay key secret |
| `CLOUDINARY_CLOUD_NAME` | For video uploads | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | For video uploads | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | For video uploads | Cloudinary API secret |
| `PORT` | No | Default `3000` |
| `CORS_ORIGIN` | No | e.g. `http://localhost:5173` |

📖 **See [CLOUDINARY_SETUP.md](CLOUDINARY_SETUP.md) for detailed Cloudinary setup instructions**

#### Promoting your first admin

```bash
cd backend
node scripts/makeAdmin.js you@example.com
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite runs on `http://localhost:5173` and proxies `/api` to the backend.

## Deployment

The repository includes a root-level [`render.yaml`](render.yaml) that deploys:

- `coursety-api-abhiw2004` as a Node web service from `backend/`.
- `coursety-web-abhiw2004` as a Vite static site from `frontend/`.
- A React Router rewrite from `/*` to `/index.html`.

To deploy:

1. Push the latest code to the `master` branch on GitHub.
2. In Render, select **New → Blueprint** and connect this repository.
3. Enter the environment variables marked `sync: false` when prompted.
4. After the API service is created, add its outbound IP ranges to MongoDB Atlas Network Access.
5. Confirm the API health URL returns `status: "ok"`, then test signup, course creation, payment test mode, and video upload from the live frontend.

The Blueprint uses predictable service names because the production API and CORS URLs are compiled into the frontend and backend configuration. If you rename either Render service, update `VITE_API_BASE_URL`, `CORS_ORIGIN`, and the links above before redeploying.

## Typical flow

1. Sign up at `/signup` as a learner.
2. Browse `/courses`, preview free lessons, then enroll (free) or buy via Razorpay (paid).
3. Watch lessons at `/courses/:id/learn` with progress tracking.
4. To teach: `/become-instructor` → admin approves at `/admin/requests`.
5. Instructors create courses at `/instructor`, add curriculum in the edit page, publish.
6. Use Razorpay **test mode** keys and test card `4111 1111 1111 1111` for payments.

## Video URLs

Instructors have **three options** for adding videos to lessons:

### Option 1: Upload Videos (Recommended)
- Click "Upload Video" button in the curriculum builder
- Upload MP4, WebM, or MOV files (up to 100MB on Cloudinary Free)
- Videos are automatically hosted on Cloudinary CDN
- Requires Cloudinary credentials (free tier: 25GB storage)

### Option 2: YouTube
- Paste YouTube URL: `https://www.youtube.com/watch?v=VIDEO_ID`
- Also supports shorts: `https://youtube.com/shorts/VIDEO_ID`

### Option 3: Vimeo or Direct MP4
- Vimeo: `https://vimeo.com/VIDEO_ID`
- Direct MP4: `https://example.com/video.mp4`

Mark lessons as **Free preview** so non-enrolled users can watch them from the course page.

## License

MIT — see [LICENSE](LICENSE).
