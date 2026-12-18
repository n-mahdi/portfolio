#!/usr/bin/env python3
"""
Quick video processing - just remove audio
"""

from moviepy import VideoFileClip

def main():
    # Process beach video - just remove audio
    print("Processing beach video - removing audio...")
    video = VideoFileClip("my-portfolio/public/photography/IMG_5155.MOV")
    video = video.without_audio()
    
    print("Saving...")
    video.write_videofile(
        "my-portfolio/public/photography/IMG_5155_cinematic.MOV",
        codec='libx264',
        audio=False,
        fps=video.fps,
        preset='fast',
        threads=4
    )
    video.close()
    print("✓ Beach video saved (no audio)")
    
    # Create simple thumbnails
    print("\nCreating thumbnails...")
    
    # Beach thumbnail
    video = VideoFileClip("my-portfolio/public/photography/IMG_5155_cinematic.MOV")
    frame = video.get_frame(2)
    import imageio
    imageio.imwrite("my-portfolio/public/photography/thumbnail_beach.jpg", (frame * 255).astype('uint8'))
    video.close()
    print("✓ Beach thumbnail created")
    
    # New Year thumbnail
    video = VideoFileClip("my-portfolio/public/photography/v1c044g50000d5b8kffog65mkvmql13g.MP4")
    frame = video.get_frame(2)
    imageio.imwrite("my-portfolio/public/photography/thumbnail_newyear.jpg", (frame * 255).astype('uint8'))
    video.close()
    print("✓ New Year thumbnail created")
    
    print("\nDone!")

if __name__ == "__main__":
    main()
