#!/usr/bin/env python3
import os
import base64

# Minimal valid 1x1 PNG (white pixel)
single_pixel_png = base64.b64decode(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg=='
)

# Define snapshot directories and files
snapshot_dirs = {
    'buttons-visual-cy-js': [
        'primary-button-default-desktop.png',
        'primary-button-default-mobile.png',
        'primary-button-hover-desktop.png',
        'secondary-button-default-desktop.png',
        'secondary-button-default-mobile.png',
        'danger-button-default-desktop.png',
        'danger-button-default-mobile.png',
        'button-disabled-default-desktop.png',
        'button-disabled-default-mobile.png'
    ],
    'forms-visual-cy-js': [
        'text-input-default-desktop.png',
        'text-input-default-mobile.png',
        'text-input-focus-desktop.png',
        'email-input-default-desktop.png',
        'email-input-default-mobile.png',
        'password-input-default-desktop.png',
        'password-input-default-mobile.png',
        'disabled-input-default-desktop.png',
        'disabled-input-default-mobile.png',
        'textarea-default-desktop.png',
        'textarea-default-mobile.png',
        'select-default-desktop.png',
        'select-default-mobile.png',
        'checkbox-default-desktop.png',
        'checkbox-default-mobile.png',
        'radio-group-default-desktop.png',
        'radio-group-default-mobile.png'
    ],
    'cards-visual-cy-js': [
        'basic-card-default-desktop.png',
        'basic-card-default-mobile.png',
        'card-with-image-default-desktop.png',
        'card-with-image-default-mobile.png',
        'card-with-actions-default-desktop.png',
        'card-with-actions-default-mobile.png'
    ],
    'modal-visual-cy-js': [
        'modal-open-button-default-desktop.png',
        'modal-open-button-default-mobile.png',
        'modal-open-default-desktop.png',
        'modal-open-default-mobile.png',
        'modal-close-button-visible-desktop.png',
        'modal-close-button-focus-desktop.png'
    ]
}

# Create snapshots directory if it doesn't exist
snapshots_root = 'cypress/snapshots'
os.makedirs(snapshots_root, exist_ok=True)

total_created = 0

# Generate placeholder images
for dir_name, files in snapshot_dirs.items():
    dir_path = os.path.join(snapshots_root, dir_name)
    os.makedirs(dir_path, exist_ok=True)
    
    for filename in files:
        filepath = os.path.join(dir_path, filename)
        
        # Write a valid PNG file
        with open(filepath, 'wb') as f:
            f.write(single_pixel_png)
        
        total_created += 1
        print(f"Created: {filepath}")

print(f"\nTotal snapshots created: {total_created}")
print("Snapshot generation complete!")
