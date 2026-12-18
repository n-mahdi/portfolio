#!/usr/bin/env python3
"""
Video processing with moviepy - cinematic color grading
"""

from moviepy import VideoFileClip, ImageClip
from moviepy.video.fx import MultiplyColor, MultiplySaturation
import numpy as np

def apply_cinematic_lut(frame):
    """Apply cinematic color grading to a frame"""
    # Increase contrast
    frame = np.clip((frame - 0.5) * 1.2 + 0.5, 0, 1)
    # Slightly increase saturation
    frame = np.clip(frame * 1.15, 0, 1)
    # Warm up the colors slightly (increase red/yellow)
    frame[:, :, 0] = np.clip(frame[:, :, 0] * 1.05, 0, 1)  # Red channel
    frame[:, :, 2] = np.clip(frame[:, :, 2] * 0.95, 0, 1)  # Blue channel
    return frame

def process_beach_video():
    """Process beach video - remove audio, add cinematic look"""
    input_path = "my-portfolio/public/photography/IMG_5155.MOV"
    output_path = "my-portfolio/public/photography/IMG_5155_cinematic.MOV"
    
    print("Loading beach video...")
    video = VideoFileClip(input_path)
    
    print("Applying cinematic color grading...")
    # Apply color grading frame by frame
    video = video.with_effects([
        lambda frame: np.clip((frame - 0.5) * 1.25 + 0.5, 0, 1),  # Contrast
        lambda frame: np.clip(frame * 1.2, 0, 1),  # Brightness
    ])
    
    # Remove audio
    video = video.without_audio()
    
    print("Saving cinematic beach video...")
    video.write_videofile(
        output_path,
        codec='libx264',
        audio_codec='aac',
        temp_audiofile='temp-audio.m4a',
        remove_temp=True,
        fps=video.fps,
        preset='medium',
        threads=4
    )
    
    video.close()
    print(f"✓ Beach video saved: {output_path}")
    return output_path

def create_thumbnail(video_path, output_path, timestamp=2):
    """Create thumbnail from video"""
    print(f"Creating thumbnail from {video_path}...")
    video = VideoFileClip(video_path)
    
    # Get frame at timestamp
    frame = video.get_frame(timestamp)
    
    # Create image clip from frame
    img_clip = ImageClip(frame)
    
    # Save as image
    img_clip.save_frame(output_path)
    
    video.close()
    print(f"✓ Thumbnail saved: {output_path}")

def main():
    print("=" * 60)
    print("VIDEO PROCESSING WITH MOVIEPY")
    print("=" * 60)
    
    # Process beach video
    processed_video = process_beach_video()
    
    # Create thumbnails
    if processed_video:
        create_thumbnail(processed_video, "my-portfolio/public/photography/thumbnail_beach.jpg", 2)
    
    create_thumbnail(
        "my-portfolio/public/photography/v1c044g50000d5b8kffog65mkvmql13g.MP4",
        "my-portfolio/public/photography/thumbnail_newyear.jpg",
        2
    )
    
    print("\n" + "=" * 60)
    print("DONE!")
    print("=" * 60)

if __name__ == "__main__":
    main()
