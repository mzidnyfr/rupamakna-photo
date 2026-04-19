import json
import os
import shutil

def process_selection(json_path, source_dir, target_dir):
    """
    Membaca file JSON hasil ekspor dan menyalin file fisik ke folder baru.
    """
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)
        print(f"Membuat folder tujuan: {target_dir}")

    with open(json_path, 'r') as f:
        data = json.load(f)
        
    selected_files = data.get('selected_files', [])
    print(f"Memproses {len(selected_files)} file untuk {data.get('client')}...")

    for item in selected_files:
        filename = item['filename']
        source_path = os.path.join(source_dir, filename)
        target_path = os.path.join(target_dir, filename)

        if os.path.exists(source_path):
            shutil.copy2(source_path, target_path)
            print(f"✓ Berhasil menyalin: {filename}")
        else:
            print(f"✗ File tidak ditemukan: {filename}")

    print("\nProses selesai!")

# Contoh penggunaan:
# process_selection('selection_GAL-001.json', '/Volumes/SSD/RAW_PHOTOS', '/Volumes/SSD/SELECTED_FOR_EDIT')