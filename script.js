function hitung() {
    let tinggi = document.getElementById("tinggi").valueAsNumber; 
    let berat = document.getElementById("berat").valueAsNumber; 
    let BMI = (tinggi / berat) ** 2
    let kategori = "obesitas"
    if (BMI > 15) kategori = "berat badan sangat kurang";
    else if (BMI > 18.49) kategori = "Berat badan kurang";
    else if (BMI > 23.99) kategori = "normal";
    else if (BMI > 29) kategori = "kelebihan berat badan";
    document.getElementById('kategori').textContent =
  `Nilai akhir: ${BMI.toFixed(2)} (Grade: ${kategori})`;
}