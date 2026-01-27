/**
 * CDN Utility for optimized image delivery
 * 
 * This utility provides functions to generate CDN URLs for images.
 * Supports Cloudinary, but can be easily adapted for other CDNs.
 * 
 * Setup:
 * 1. Sign up at https://cloudinary.com (free tier available)
 * 2. Get your Cloud Name from the dashboard
 * 3. Add VITE_CLOUDINARY_CLOUD_NAME to your .env file
 * 4. Upload your images to Cloudinary
 * 
 * For local development, set VITE_USE_CDN=false to use local images
 */

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || ''
const CLOUDINARY_FOLDER = import.meta.env.VITE_CLOUDINARY_FOLDER || ''
const USE_CDN = import.meta.env.VITE_USE_CDN !== 'false' && CLOUDINARY_CLOUD_NAME !== ''

// Debug logging (remove in production)
if (import.meta.env.DEV) {
  console.log('CDN Config:', {
    cloudName: CLOUDINARY_CLOUD_NAME || 'NOT SET',
    folder: CLOUDINARY_FOLDER || 'NOT SET',
    useCDN: USE_CDN
  })
}

/**
 * Generate a Cloudinary CDN URL with optimizations
 * @param imagePath - The image path/name (e.g., "Hero background.png")
 * @param options - Transformation options
 */
export function getCDNUrl(
  imagePath: string,
  options: {
    width?: number
    height?: number
    quality?: number | 'auto'
    format?: 'auto' | 'webp' | 'jpg' | 'png'
    fetchFormat?: 'auto'
  } = {}
): string {
  // If CDN is disabled or not configured, return local path
  if (!USE_CDN) {
    // Handle URL-encoded paths
    return imagePath.startsWith('/') ? imagePath : `/${imagePath}`
  }

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    fetchFormat = 'auto',
  } = options

  // Build transformation string
  const transformations: string[] = []
  
  if (width) transformations.push(`w_${width}`)
  if (height) transformations.push(`h_${height}`)
  if (quality) transformations.push(`q_${quality}`)
  if (format !== 'auto') transformations.push(`f_${format}`)
  if (fetchFormat === 'auto') transformations.push('f_auto')
  
  // Add default optimizations
  transformations.push('fl_progressive') // Progressive JPEG
  transformations.push('fl_immutable_cache') // Cache optimization

  const transformationString = transformations.length > 0 
    ? `${transformations.join(',')}/` 
    : ''

  // Remove leading slash and properly encode the image name
  // Cloudinary expects spaces to be encoded as %20, but keep underscores and other characters
  let imageName = imagePath.replace(/^\//, '')
  // Encode spaces and other special characters, but preserve the structure
  imageName = encodeURIComponent(imageName).replace(/%2F/g, '/') // Preserve folder slashes if any
  
  // Include folder path if specified
  const folderPath = CLOUDINARY_FOLDER ? `${CLOUDINARY_FOLDER}/` : ''
  
  const url = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformationString}${folderPath}${imageName}`
  
  // Debug logging (remove in production)
  if (import.meta.env.DEV) {
    console.log(`CDN URL for "${imagePath}":`, url)
  }
  
  return url
}

/**
 * Get optimized image URL for background images
 */
export function getBackgroundImageUrl(imagePath: string): string {
  if (!USE_CDN) {
    const localPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`
    return `url(${localPath})`
  }
  
  // For background images, we need to wrap the CDN URL in url()
  const cdnUrl = getCDNUrl(imagePath, { quality: 80, format: 'auto' })
  return `url(${cdnUrl})`
}

/**
 * Get optimized image URL for regular images
 */
export function getImageUrl(
  imagePath: string,
  width?: number,
  height?: number
): string {
  return getCDNUrl(imagePath, {
    width,
    height,
    quality: 85,
    format: 'auto',
  })
}

/**
 * Get responsive image srcset for different screen sizes
 */
export function getResponsiveImageSrcSet(
  imagePath: string,
  sizes: number[] = [640, 768, 1024, 1280, 1920]
): string {
  if (!USE_CDN) {
    return ''
  }

  return sizes
    .map((size) => `${getCDNUrl(imagePath, { width: size, quality: 80 })} ${size}w`)
    .join(', ')
}
