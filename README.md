# Fitness Website

A Flask-based fitness website with workout, exercise and diet pages.

## Run locally (Windows)
Double-click `run.bat`. Then open http://127.0.0.1:5000

## Run locally (macOS/Linux)
```bash
chmod +x run.sh
./run.sh
```

## Deploy to Vercel
1. Upload the contents of this folder to the root of a GitHub repository.
2. Import that repository at https://vercel.com/new.
3. Keep the Root Directory as `./` and leave Build and Output settings at their defaults.
4. Deploy. Vercel detects the Flask app from `main.py` and `requirements.txt`.

Static assets are also copied to `public/static/` for Vercel CDN delivery.
