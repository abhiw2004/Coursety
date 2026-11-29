import { useState, useRef } from 'react'
import { uploadVideo, type UploadProgress } from '../api'
import styles from './VideoUpload.module.css'

interface Props {
  onUploadComplete: (videoUrl: string, duration: number) => void
  currentVideoUrl?: string
}

export default function VideoUpload({ onUploadComplete, currentVideoUrl }: Props) {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState<UploadProgress | null>(null)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('video/')) {
      setError('Please select a valid video file')
      return
    }

    // Cloudinary's Free plan accepts videos up to 100MB in total.
    const maxSize = 100 * 1024 * 1024
    if (file.size > maxSize) {
      setError(`This video is ${formatBytes(file.size)}. Your Cloudinary Free plan allows up to 100MB.`)
      return
    }

    setError('')
    setUploading(true)
    setProgress({ loaded: 0, total: file.size, percentage: 0 })

    try {
      const result = await uploadVideo(file, (prog) => {
        setProgress(prog)
      })

      onUploadComplete(result.url, result.duration)
      setProgress(null)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <div className={styles.container}>
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/webm,video/ogg,video/quicktime,video/x-msvideo"
        onChange={handleFileSelect}
        disabled={uploading}
        className={styles.fileInput}
      />

      {currentVideoUrl && !uploading && (
        <div className={styles.currentVideo}>
          <span className={styles.label}>Current video:</span>
          <a href={currentVideoUrl} target="_blank" rel="noopener noreferrer" className={styles.videoLink}>
            {currentVideoUrl.length > 50 ? currentVideoUrl.substring(0, 50) + '...' : currentVideoUrl}
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={handleButtonClick}
        disabled={uploading}
        className={styles.uploadButton}
      >
        {uploading ? 'Uploading...' : currentVideoUrl ? 'Replace Video' : 'Upload Video'}
      </button>

      {progress && uploading && (
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress.percentage}%` }} />
          </div>
          <div className={styles.progressText}>
            {progress.percentage}% - {formatBytes(progress.loaded)} / {formatBytes(progress.total)}
          </div>
        </div>
      )}

      {error && <p className={styles.error}>{error}</p>}

      <p className={styles.hint}>
        Upload MP4, WebM, or MOV files. Maximum 100MB on the Cloudinary Free plan.
      </p>
    </div>
  )
}
