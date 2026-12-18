#!/usr/bin/env python3
"""
Video editing script to reduce background noise in the beach video
Uses moviepy to apply audio filters
"""

from moviepy import VideoFileClip
import numpy as np

def normalize_audio(audio_array):
    """Normalize audio to prevent clipping"""
    max_val = np.max(np.abs(audio_array))
    if max_val > 0:
        return audio_array / max_val * 0.9
    return audio_array

def reduce_noise(audio_array, fps, strength=0.3):
    """
    Simple noise reduction by applying a noise gate
    Reduces constant background hum/noise
    """
    # Calculate the threshold based on audio levels
    threshold = np.std(audio_array) * strength
    
    # Apply noise gate - sounds below threshold are reduced
    mask = np.abs(audio_array) < threshold
    audio_array[mask] *= 0.15  # Reduce volume of quiet parts
    
    return audio_array

def process_beach_video():
    input_path = "my-portfolio/public/photography/IMG_5155.MOV"
    output_path = "my-portfolio/public/photography/IMG_5155_edited.MOV"
    
    print("Loading beach video...")
    video = VideoFileClip(input_path)
    
    print("Processing audio (reducing background noise)...")
    
    # Get the audio
    audio = video.audio
    
    # Convert to array
    audio_array = audio.to_soundarray()
    
    # Normalize audio first
    audio_array = normalize_audio(audio_array)
    
    # Apply noise reduction
    audio_array = reduce_noise(audio_array, audio.fps, strength=0.2)
    
    # Normalize again after noise reduction
    audio_array = normalize_audio(audio_array)
    
    print("Audio processing complete")
    
    # Create new audio clip
    from moviepy.audio.AudioClip import AudioArrayClip
    new_audio = AudioArrayClip(audio_array, fps=audio.fps)
    
    # Set the processed audio back to video
    video = video.with_audio(new_audio)
    
    # Write the result
    print("Saving edited video (this may take a few minutes)...")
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
    print(f"Done! Saved to: {output_path}")

if __name__ == "__main__":
    process_beach_video()
