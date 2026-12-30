# TA-09: Euler Method Simulator — Dinamika Viralitas Video YouTube Trending
**Nama:** Sigit Miraj Permana (NIM: 301240037)  
**Mata Kuliah:** Praktikum Pemodelan dan Simulasi  
**Dataset Kaggle:** https://www.kaggle.com/datasets/canerkonuk/youtube-trending-videos-global

## Struktur Folder
```
├── data/dataset.csv
├── model/euler_model.json
├── notebooks/TA09_Euler_Viral_Simulation.ipynb
├── static/
│   ├── css/style.css
│   ├── js/app.js
│   └── images/
│       ├── grafik_1_perbandingan_euler.png
│       ├── grafik_2_error_absolut.png
│       └── grafik_3_perbandingan_step_size.png
├── templates/index.html
├── app.py
├── train_model.py
├── requirements.txt
├── vercel.json
└── README.md
```

## Cara Menjalankan Lokal
```bash
pip install -r requirements.txt
python train_model.py
python app.py
```

## Deploy ke Vercel
Upload seluruh isi folder ke GitHub, lalu import ke Vercel. `vercel.json` dan `app.py` di root sudah siap langsung dijalankan.
