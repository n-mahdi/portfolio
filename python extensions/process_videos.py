#!/usr/bin/env python3
"""
Video processing script to:
1. Remove audio from beach video
2. Apply cinematic color grading
3. Create thumbnails for both videos
"""

import subprocess
import os

def process_beach_video():
    """Process beach video - remove audio, add cinematic color grading"""
    input_path = "my-portfolio/public/photography/IMG_5155.MOV"
    output_path = "my-portfolio/public/photography/IMG_5155_cinematic.MOV"
    
    print("Processing beach video...")
    print("- Removing audio")
    print("- Applying cinematic color grading")
    print("- Enhancing contrast and saturation")
    
    # FFmpeg command for cinematic look:
    # - Remove audio (-an)
    # - Increase contrast and saturation for cinematic look
    # - Slight gamma adjustment
    # - Sharpening
    cmd = [
        'ffmpeg',
        '-i', input_path,
        '-an',  # Remove audio
        '-vf', 
        'eq=contrast=1.2:saturation=1.3:brightness=0.05:gamma=1.1,'  # Color grading
        'unsharp=3:3:1.5:3:3:0.0,'  # Sharpening
        'fade=t=in:st=0:d=1,'  # Fade in
        'fade=t=out:st=duration-1:d=1',  # Fade out
        '-c:v', 'libx264',
        '-preset', 'slow',  # Better quality encoding
        '-crf', '18',  # High quality
        '-pix_fmt', 'yuv420p',
        '-movflags', '+faststart',
        output_path
    ]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
        if result.returncode == 0:
            print(f"✓ Beach video processed: {output_path}")
            return True
        else:
            print(f"Error: {result.stderr}")
            return False
    except Exception as e:
        print(f"Error processing beach video: {e}")
        return False

def create_thumbnail(video_path, output_path, timestamp="00:00:03"):
    """Create thumbnail from video at specific timestamp"""
    print(f"Creating thumbnail: {output_path}")
    
    cmd = [
        'ffmpeg',
        '-i', video_path,
        '-ss', timestamp,  # Take frame at 3 seconds
        '-vframes', '1',
        '-vf', 'scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:black',
        '-q:v', '2',
        output_path
    ]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        if result.returncode == 0:
            print(f"✓ Thumbnail created: {output_path}")
            return True
        else:
            print(f"Error: {result.stderr}")
            return False
    except Exception as e:
        print(f"Error creating thumbnail: {e}")
        return False

def enhance_newyear_thumbnail():
    """Create enhanced thumbnail for New Year video"""
    video_path = "my-portfolio/public/photography/v1c044g50000d5b8kffog65mkvmql13g.MP4"
    output_path = "my-portfolio/public/photography/thumbnail_newyear.jpg"
    
    print("Creating New Year video thumbnail...")
    
    cmd = [
        'ffmpeg',
        '-i', video_path,
        '-ss', '00:00:02',
        '-vframes', '1',
        '-vf', 
        'scale=1280:720:force_original_aspect_ratio=decrease,'
        'pad=1280:720:(ow-iw)/2:(oh-ih)/2:black,'
        'eq=contrast=1.3:saturation=1.4:brightness=0.1',  # Enhance for night scene
        '-q:v', '2',
        output_path
    ]
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        if result.returncode == 0:
            print(f"✓ New Year thumbnail created: {output_path}")
            return True
        else:
            print(f"Error: {result.stderr}")
            return False
    except Exception as e:
        print(f"Error: {e}")
        return False

def main():
    print("=" * 60)
    print("VIDEO PROCESSING")
    print("=" * 60)
    
    # Process beach video
    if process_beach_video():
        # Create thumbnail from processed beach video
        create_thumbnail(
            "my-portfolio/public/photography/IMG_5155_cinematic.MOV",
            "my-portfolio/public/photography/thumbnail_beach.jpg",
            "00:00:02"
        )
    
    # Create thumbnail for New Year video
    enhance_newyear_thumbnail()
    
    print("\n" + "=" * 60)
    print("DONE!")
    print("=" * 60)

if __name__ == "__main__":
    main()
