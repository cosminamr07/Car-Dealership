from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import easyocr
import datetime
import re
import cv2
import numpy as np

app = FastAPI(
    title="License OCR API",
    description="Verifică valabilitatea permisului după poză",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

reader = easyocr.Reader(['ro', 'en'], gpu=False)

def preprocess_image_bytes(image_bytes):
    file_bytes = np.asarray(bytearray(image_bytes), dtype=np.uint8)
    img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Nu s-a putut citi imaginea")
    img = cv2.resize(img, None, fx=1.5, fy=1.5)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    return gray

def extract_categories(text):
    corrected = text.replace('|', '1').replace('I', '1').replace('8', 'B')
    matches = re.findall(r'\b(AM|B1|B|C|D|A|E)\b', corrected)
    return " ".join(set(matches)) if matches else "n/a"

def extract_expiry_date(lines):
    for i, line in enumerate(lines):
        if re.search(r'4\s*[6bB8]', line.lower()):
            candidate = line
            if i + 1 < len(lines):
                candidate += " " + lines[i + 1]
            match = re.search(r'(\d{2})[./,-](\d{2})[./,-](20\d{2})', candidate)
            if match:
                try:
                    return datetime.datetime.strptime(
                        f"{match.group(1)}.{match.group(2)}.{match.group(3)}", "%d.%m.%Y"
                    ).date()
                except:
                    continue
    all_dates = []
    for line in lines:
        match = re.findall(r'(\d{2})[./,-](\d{2})[./,-](20\d{2})', line)
        for d in match:
            try:
                all_dates.append(datetime.datetime.strptime(f"{d[0]}.{d[1]}.{d[2]}", "%d.%m.%Y").date())
            except:
                continue
    if len(all_dates) >= 2:
        return all_dates[1]
    elif len(all_dates) == 1:
        return all_dates[0]
    return None

def analyze_license(image):
    results = reader.readtext(image, detail=0, paragraph=False)
    lines = [line.strip() for line in results if len(line.strip()) > 0]
    print("\n[ Text extras:")
    for l in lines:
        print(l)
    full_text = " ".join(lines)
    categories = extract_categories(full_text)
    has_b = 'B' in categories or 'B1' in categories
    exp_date = extract_expiry_date(lines)
    if exp_date:
        if has_b and exp_date > datetime.date.today():
            status = "VALID"
        elif has_b and exp_date <= datetime.date.today():
            status = "EXPIRAT"
        else:
            status = "INVALID (fără B)"
        return {"status": status, "categories": categories, "expires": exp_date.isoformat()}
    else:
        return {"status": " NU e permis", "categories": categories, "expires": "n/a"}

@app.post("/license/check")
async def check_license(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        gray = preprocess_image_bytes(image_bytes)
        result = analyze_license(gray)
        print(result)
        return result
    except Exception as e:
        return {"error": str(e)}
