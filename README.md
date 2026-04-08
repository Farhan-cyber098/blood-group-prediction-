# Deep Learning-Based Blood Group Identification Using Fingerprint Patterns

A full-stack healthcare-style web application that lets users upload a fingerprint image, preprocess it with OpenCV, estimate the most probable blood group through a CNN-ready prediction service, visualize probabilities, find compatible donors, and review analytics from an admin dashboard.

## Important medical note

This project is a preliminary prediction and decision-support tool only. It does **not** replace certified laboratory blood testing.

## Stack

- Frontend: React + Vite + Tailwind CSS + Chart.js
- Backend: Flask + SQLAlchemy + SQLite
- Image preprocessing: OpenCV
- Model layer: mock CNN predictor with a clean integration point for TensorFlow or PyTorch
- Authentication: admin token login

## Project structure

```text
project 2/
  backend/
    app/
      models/
      routes/
      services/
      utils/
      static/
    requirements.txt
    run.py
    seed.py
  frontend/
    src/
      api/
      components/
      constants/
      hooks/
      pages/
      utils/
    package.json
  README.md
```

## Backend setup

1. Create and activate a virtual environment.
2. Install dependencies:

```bash
pip install -r backend/requirements.txt
```

3. Copy `backend/.env.example` to `backend/.env` and adjust values if needed.
4. Seed the database:

```bash
cd backend
python seed.py
```

5. Run the API:

```bash
python run.py
```

API will start on `http://localhost:5000`.

## Frontend setup

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Create `frontend/.env` with:

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

3. Start the frontend:

```bash
npm run dev
```

Frontend will start on `http://localhost:5173`.

## One-click startup

You can start the database setup, backend, and frontend together from the project root:

```bash
start-app.bat
```

Or directly with PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\start-app.ps1
```

To stop both app servers:

```bash
stop-app.bat
```

The launcher will:

- run `backend/seed.py` to ensure the SQLite database exists,
- start the Flask backend,
- start the Vite frontend,
- save PID files in `runtime/`,
- write logs to `runtime/logs/`.

## Development admin credentials

- Email: `admin@deepblood.local`
- Password: `Admin@123`

Change these in backend environment variables before any non-demo use.

## Sample API routes

- `GET /api/health`
- `POST /api/uploads`
- `POST /api/preprocess`
- `POST /api/predictions`
- `GET /api/donors/match?blood_group=A+&city=Delhi&available_only=true`
- `POST /api/admin/login`
- `GET /api/admin/analytics`
- `GET /api/admin/predictions?page=1`
- `GET /api/admin/donors?search=Delhi`
- `POST /api/admin/donors`
- `PUT /api/admin/donors/<id>`
- `DELETE /api/admin/donors/<id>`

## Database entities

- `admins`
- `donors`
- `predictions`

## Model integration point

The inference entry point lives in `backend/app/services/predictor_service.py`.

- If a trained TensorFlow model exists at `backend/artifacts/models/blood_group_cnn.keras`, the backend will load it automatically.
- If no trained model artifact exists yet, the app safely falls back to the mock predictor.

You can train a real CNN using:

```bash
cd backend
python train_model.py --dataset "C:\path\to\fingerprint-bloodgroup-dataset" --epochs 20
```

Expected dataset structure:

```text
dataset/
  A+/
  A-/
  B+/
  B-/
  AB+/
  AB-/
  O+/
  O-/
```

Or:

```text
dataset/
  train/
    A+/
    ...
  val/
    A+/
    ...
  test/
    A+/
    ...
```

Training outputs:

- `backend/artifacts/models/blood_group_cnn.keras`
- `backend/artifacts/models/class_names.json`
- `backend/artifacts/models/metrics.json`

The training script uses TensorFlow and returns:

- `predicted_blood_group`
- `confidence`
- `probabilities`
- `model_name`

## Current feature coverage

- Responsive landing page with workflow explanation and CTA
- Fingerprint upload with validation, preview, and upload progress
- OpenCV preprocessing pipeline with processed image preview
- Blood group prediction response with all probabilities and disclaimer
- Compatible donor lookup using centralized blood compatibility logic
- Admin login and analytics dashboard with charts
- Donor CRUD management
- Prediction history with pagination

## Notes

- The mock predictor produces deterministic demo outputs from image content so the UI and analytics flow behave realistically.
- SQLite is used for local development and can be swapped with another SQLAlchemy-supported database later.
- A PDF download flow can be added later by introducing `jspdf` or a server-side report generator.
- No public dataset can honestly guarantee perfect or clinical-grade blood-group detection from fingerprints alone. Use laboratory-confirmed labels and subject-level splits for any serious training effort.
