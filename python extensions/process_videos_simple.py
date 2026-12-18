#!/usr/bin/env python3
"""
Video processing with moviepy - simple approach
"""

from moviepy import VideoFileClip, ImageClip
import numpy as np

def enhance_frame(frame):
    """Apply simple cinematic enhancements to frame"""
    # Increase contrast
    frame = np.clip((frame - 0.5) * 1.25 + 0.5, 0, 1)
    # Increase saturation slightly
    frame = np.clip(frame * 1.15, 0, 1)
    # Warm tint - boost reds slightly, reduce blues
    frame[:, :, 0] = np.clip(frame[:, :, 0] * 1.08, 0, 1)  # Red
    frame[:, :, 2] = np.clip(frame[:, :, 2] * 0.92, 0, 1)  # Blue
    return frame

def process_beach_video():
    """Process beach video - remove audio, add cinematic look"""
    input_path = "my-portfolio/public/photography/IMG_5155.MOV"
    output_path = "my-portfolio/public/photography/IMG_5155_cinematic.MOV"
    
    print("Loading beach video...")
    video = VideoFileClip(input_path)
    
    print("Applying cinematic color grading (contrast, saturation, warm tones)...")
    
    # Apply enhancement to each frame
    def process_frame(get_frame, t):
        frame = get_frame(t)
        return enhance_frame(frame)
    
    processed_video = video.transform(process_frame)
    
    # Remove audio
    processed_video = processed_video.without_audio()
    
    print("Saving cinematic beach video (this may take a few minutes)...")
    processed_video.write_videofile(
        output_path,
        codec='libx264',
        audio=False,  # No audio
        fps=video.fps,
        preset='medium',
        threads=4
    )
    
    video.close()
    processed_video.close()
    print(f"✓ Beach video saved: {output_path}")
    return output_path

def create_thumbnail(video_path, output_path, timestamp=2):
    """Create thumbnail from video at timestamp (seconds)"""
    print(f"Creating thumbnail from {video_path} at {timestamp}s...")
    video = VideoFileClip(video_path)
    
    # Get frame at timestamp
    frame = video.get_frame(timestamp)
    
    # Save frame as image
    import imageio
    imageio.imwrite(output_path, (frame * 255).astype(np.uint8))
    
    video.close()
    print(f"✓ Thumbnail saved: {output_path}")

def main():
    print("=" * 60)
    print("VIDEO PROCESSING - CINEMATIC EDITION")
    print("=" * 60)
    
    # Process beach video
    try:
        processed_video = process_beach_video()
        
        # Create thumbnail from processed video
        if processed_video:
            create_thumbnail(processed_video, "my-portfolio/public/photography/thumbnail_beach.jpg", 2)
    except Exception as e:
        print(f"Error processing beach video: {e}")
    
    # Create thumbnail for New Year video
    try:
        create_thumbnail(
            "my-portfolio/public/photography/v1c044g50000d5b8kffog65mkvmql13g.MP4",
            "my-portfolio/public/photography/thumbnail_newyear.jpg",
            2
        )
    except Exception as e:
        print(f"Error creating New Year thumbnail: {e}")
    
    print("\n" + "=" * 60)
    print("DONE!")
    print("=" * 60)

if __name__ == "__main__":
    main()
