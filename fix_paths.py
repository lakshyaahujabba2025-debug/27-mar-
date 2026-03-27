import os

folder = '/Users/lakshyaahuja/.gemini/antigravity/playground/photonic-sagan/'
files_to_check = ['app.py', 'server.js', 'main.js', 'dashboard.html', 'index.html', 'style.css']

for file in files_to_check:
    filepath = os.path.join(folder, file)
    if os.path.exists(filepath):
        with open(filepath, 'r') as f:
            content = f.read()
            
        new_content = content.replace('assets/', '')
        
        with open(filepath, 'w') as f:
            f.write(new_content)
        
        print(f"Updated {file}")
