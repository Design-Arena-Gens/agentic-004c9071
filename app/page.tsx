'use client'

import { useRef, useEffect } from 'react'
import styles from './page.module.css'

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = 800
    canvas.height = 400

    // Clear canvas
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw Mount Fuji silhouette
    ctx.fillStyle = '#667eea'
    ctx.beginPath()
    ctx.moveTo(400, 80)
    ctx.lineTo(320, 200)
    ctx.lineTo(480, 200)
    ctx.closePath()
    ctx.fill()

    // Draw snow cap on Fuji
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.moveTo(400, 80)
    ctx.lineTo(380, 120)
    ctx.lineTo(420, 120)
    ctx.closePath()
    ctx.fill()

    // Draw secondary mountain peaks
    ctx.fillStyle = '#764ba2'
    ctx.beginPath()
    ctx.moveTo(280, 200)
    ctx.lineTo(220, 250)
    ctx.lineTo(340, 250)
    ctx.closePath()
    ctx.fill()

    ctx.beginPath()
    ctx.moveTo(520, 200)
    ctx.lineTo(460, 250)
    ctx.lineTo(580, 250)
    ctx.closePath()
    ctx.fill()

    // Draw van silhouette (Vellfire/Alphard)
    ctx.fillStyle = '#333333'

    // Van body
    ctx.fillRect(300, 260, 200, 60)
    ctx.fillRect(320, 240, 160, 20)

    // Windows
    ctx.fillStyle = '#667eea'
    ctx.fillRect(330, 245, 40, 12)
    ctx.fillRect(380, 245, 40, 12)
    ctx.fillRect(430, 245, 40, 12)

    // Wheels
    ctx.fillStyle = '#222222'
    ctx.beginPath()
    ctx.arc(340, 320, 20, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(460, 320, 20, 0, Math.PI * 2)
    ctx.fill()

    // Wheel rims
    ctx.fillStyle = '#888888'
    ctx.beginPath()
    ctx.arc(340, 320, 10, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(460, 320, 10, 0, Math.PI * 2)
    ctx.fill()

    // Draw text "FUJI TOUR GUIDE"
    ctx.fillStyle = '#667eea'
    ctx.font = 'bold 48px Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('FUJI', 400, 370)

    ctx.font = 'bold 32px Arial, sans-serif'
    ctx.fillText('TOUR GUIDE', 400, 395)

    // Draw tagline
    ctx.fillStyle = '#764ba2'
    ctx.font = '16px Arial, sans-serif'
    ctx.fillText('Premium Mt. Fuji Day Tours', 400, 180)

  }, [])

  const handleDownload = (format: string) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `fujitourguide-logo.${format}`

    if (format === 'svg') {
      // For SVG, we'll create a simple SVG version
      const svg = `
<svg width="800" height="400" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="400" fill="white"/>

  <!-- Mount Fuji -->
  <polygon points="400,80 320,200 480,200" fill="#667eea"/>
  <polygon points="400,80 380,120 420,120" fill="white"/>

  <!-- Side mountains -->
  <polygon points="280,200 220,250 340,250" fill="#764ba2"/>
  <polygon points="520,200 460,250 580,250" fill="#764ba2"/>

  <!-- Van body -->
  <rect x="300" y="260" width="200" height="60" fill="#333333"/>
  <rect x="320" y="240" width="160" height="20" fill="#333333"/>

  <!-- Windows -->
  <rect x="330" y="245" width="40" height="12" fill="#667eea"/>
  <rect x="380" y="245" width="40" height="12" fill="#667eea"/>
  <rect x="430" y="245" width="40" height="12" fill="#667eea"/>

  <!-- Wheels -->
  <circle cx="340" cy="320" r="20" fill="#222222"/>
  <circle cx="460" cy="320" r="20" fill="#222222"/>
  <circle cx="340" cy="320" r="10" fill="#888888"/>
  <circle cx="460" cy="320" r="10" fill="#888888"/>

  <!-- Text -->
  <text x="400" y="370" font-family="Arial" font-size="48" font-weight="bold" fill="#667eea" text-anchor="middle">FUJI</text>
  <text x="400" y="395" font-family="Arial" font-size="32" font-weight="bold" fill="#667eea" text-anchor="middle">TOUR GUIDE</text>
  <text x="400" y="180" font-family="Arial" font-size="16" fill="#764ba2" text-anchor="middle">Premium Mt. Fuji Day Tours</text>
</svg>`
      const blob = new Blob([svg], { type: 'image/svg+xml' })
      link.href = URL.createObjectURL(blob)
    } else {
      link.href = canvas.toDataURL(`image/${format}`)
    }

    link.click()
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Fuji Tour Guide Logo</h1>
        <p className={styles.subtitle}>Premium Mt. Fuji Day Tours with Toyota Vellfire & Alphard</p>

        <div className={styles.logoContainer}>
          <canvas ref={canvasRef} className={styles.canvas} />
        </div>

        <div className={styles.info}>
          <p><strong>Website:</strong> fujitourguide.com</p>
          <p><strong>Vehicles:</strong> Toyota Vellfire & Alphard</p>
          <p><strong>Color Scheme:</strong> Purple/Blue gradient (#667eea, #764ba2)</p>
        </div>

        <div className={styles.downloadSection}>
          <h2>Download Logo</h2>
          <div className={styles.buttons}>
            <button onClick={() => handleDownload('png')} className={styles.button}>
              Download PNG
            </button>
            <button onClick={() => handleDownload('svg')} className={styles.button}>
              Download SVG
            </button>
          </div>
        </div>

        <div className={styles.variations}>
          <h2>Logo Features</h2>
          <ul>
            <li>Mount Fuji silhouette with snow cap</li>
            <li>Toyota Vellfire/Alphard luxury van illustration</li>
            <li>Purple-blue gradient color scheme matching fujitourguide.com</li>
            <li>Clean, modern design suitable for web and print</li>
            <li>Scalable vector format available</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
