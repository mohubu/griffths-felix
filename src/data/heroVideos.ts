/**
 * Hero Section Video Data
 * Centralized location for all hero video URLs and metadata
 */

export interface HeroVideo {
  id: string;
  videoUrl: string;
  posterUrl: string;
  type: 'video' | 'color-block';
  colorClass?: string; // For color blocks
  description?: string;
}

export interface HeroTile {
  video?: HeroVideo;
  colorBlock?: {
    class: string;
    description: string;
  };
  overlay?: HeroVideo; // For tiles with multiple videos (e.g., Earth + Windmills)
}

// Left side tiles
export const leftHeroTiles: HeroTile[] = [
  {
    colorBlock: {
      class: 'is-light-blue',
      description: 'Light Blue Block'
    }
  },
  {
    video: {
      id: 'vr-headset',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604cc_3-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/6744423a641776fa631ee61e%2F6749d5e618d16130560f48bd_3-poster-00001.jpg',
      type: 'video',
      description: 'VR Headset'
    }
  },
  {
    colorBlock: {
      class: 'is-light-green',
      description: 'Light Green Block'
    }
  },
  {
    video: {
      id: 'earth',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604dd_earth%20(3)-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/674ae2f040dfef2424983483%2F675c2e8d3479ad3c5734d0ff_earth%20%283%29-poster-00001.jpg',
      type: 'video',
      description: 'Earth Image'
    },
    overlay: {
      id: 'windmills-overlay',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604da_wiatraki%20(1)-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/674ae2f040dfef2424983483%2F675af50110b98949cd935ee9_wiatraki%20%281%29-poster-00001.jpg',
      type: 'video',
      description: 'Windmills Overlay'
    }
  },
  {
    colorBlock: {
      class: 'is-blue',
      description: 'Dark Teal Block'
    }
  },
  {
    video: {
      id: 'wind-turbines',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604da_wiatraki%20(1)-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/674ae2f040dfef2424983483%2F675af50110b98949cd935ee9_wiatraki%20%281%29-poster-00001.jpg',
      type: 'video',
      description: 'Wind Turbines'
    }
  },
  {
    colorBlock: {
      class: 'is-light-blue',
      description: 'Light Blue Block'
    }
  },
  {
    video: {
      id: 'forest-trees',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604b1_-9358-491a-acf3-3e5b635292ea-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/6744423a641776fa631ee61e%2F6744aaaca6be4c080cbbf9d7_-9358-491a-acf3-3e5b635292ea-poster-00001.jpg',
      type: 'video',
      description: 'Forest/Trees'
    }
  },
  {
    colorBlock: {
      class: 'is-brone',
      description: 'Brown Block'
    }
  },
];

// Right side tiles
export const rightHeroTiles: HeroTile[] = [
  {
    video: {
      id: 'hand-machinery',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604d0_8928706-uhd_3840_2160_25fps-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/6744423a641776fa631ee61e%2F6749d602cf0d221a2b851900_8928706-uhd_3840_2160_25fps-poster-00001.jpg',
      type: 'video',
      description: 'Hand Operating Machinery'
    }
  },
  {
    colorBlock: {
      class: 'is-peach',
      description: 'Light Beige Block'
    }
  },
  {
    video: {
      id: 'metal-shavings',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604cb_5470126-hd_1920_1080_25fps-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/6744423a641776fa631ee61e%2F6749d5aebd1531d13263f57c_5470126-hd_1920_1080_25fps-poster-00001.jpg',
      type: 'video',
      description: 'Metal Shavings/Manufacturing'
    }
  },
  {
    colorBlock: {
      class: 'is-blue-v2',
      description: 'Dark Teal Block'
    }
  },
  {
    video: {
      id: 'person-eye',
      videoUrl: 'https://cdn.prod.website-files.com/6762ea39a0212c3307f60404/6762ea39a0212c3307f604c7_7649288-uhd_3840_2160_30fps-transcode.mp4',
      posterUrl: 'https://cdn.prod.website-files.com/6744423a641776fa631ee61e%2F6749d5a19609bd5684e3eebd_7649288-uhd_3840_2160_30fps-poster-00001.jpg',
      type: 'video',
      description: "Person's Eye/Face"
    }
  },
];

/**
 * If you want to fetch videos from an API, you can create a function like this:
 * 
 * export async function fetchHeroVideos(): Promise<{ left: HeroTile[], right: HeroTile[] }> {
 *   const response = await fetch('/api/hero-videos');
 *   const data = await response.json();
 *   return data;
 * }
 */
