

const kartKutusu = document.querySelector("#kartlar");
const durumYazisi = document.querySelector("#durum");


let kavramlar = [];


async function kavramlariYukle() {
  durumYazisi.textContent = "Kavramlar yükleniyor...";
  durumYazisi.classList.remove("hata");

  try {
    const cevap = await fetch("kavramlar.json");

    if (!cevap.ok) {
      throw new Error("Sunucu " + cevap.status + " kodu döndürdü");
    }

    kavramlar = await cevap.json();
    console.log(kavramlar);
    kartlariCiz(kavramlar);
  } catch (hata) {
    console.error(hata);
    durumYazisi.textContent =
      "Kavramlar yüklenemedi. Lütfen sayfayı yenileyin. (" + hata.message + ")";
    durumYazisi.classList.add("hata");
  }
}


function kartOlustur(kavram) {
  const kart = document.createElement("article");
  kart.className = "kart";

  const baslik = document.createElement("h2");
  baslik.textContent = kavram.terim + " ";

  const ingilizce = document.createElement("span");
  ingilizce.className = "ingilizce";
  ingilizce.lang = "en";
  ingilizce.textContent = kavram.ingilizce;
  baslik.appendChild(ingilizce);

  const etiket = document.createElement("p");
  etiket.className = "etiket";
  etiket.textContent = "Hafta " + kavram.hafta;

  const tanim = document.createElement("p");
  tanim.textContent = kavram.tanim;

  const ornek = document.createElement("p");
  ornek.className = "ornek";
  const ornekBaslik = document.createElement("strong");
  ornekBaslik.textContent = "Örnek: ";
  ornek.appendChild(ornekBaslik);
  ornek.append(kavram.ornek);

  kart.append(baslik, etiket, tanim, ornek);
  return kart;
}

function kartlariCiz(liste) {
  kartKutusu.innerHTML = "";

  if (liste.length === 0) {
    durumYazisi.textContent = "Aramanıza uygun kavram yok.";
    return;
  }

  durumYazisi.textContent = liste.length + " kavram gösteriliyor";
  for (const kavram of liste) {
    kartKutusu.appendChild(kartOlustur(kavram));
  }
}


kavramlariYukle();
