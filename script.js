document.addEventListener("DOMContentLoaded", () => {
    // 1. Sayfa Yüklenme Olayı
    alert("PortCity Tanıtım Sitesine Hoş Geldiniz");

    // 2 & 3. Menü Etkileşimi ve Aktif Sayfa
    const navLinks = document.querySelectorAll(".nav-link");
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {
        // Aktif Sayfayı Vurgula
        if (link.getAttribute("href") === currentPath) {
            link.classList.add("active");
        }

        // Mouseover
        link.addEventListener("mouseover", () => {
            link.style.color = "orange";
        });
        // Mouseout
        link.addEventListener("mouseout", () => {
            link.style.color = link.classList.contains("active") ? "navy" : "";
        });
    });

    // 4. Tema Değiştirme
    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
        });
    }

    // 7. Beğeni Sayacı (Sadece Index'te çalışır)
    let count = 0;
    const likeBtn = document.getElementById("likeBtn");
    const likeDisplay = document.getElementById("likeCount");
    if (likeBtn) {
        likeBtn.addEventListener("click", () => {
            count++;
            likeDisplay.innerText = count;
        });
    }

    // 8. İletişim Formu Kontrolü
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const ad = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            if (ad === "" || email === "") {
                alert("Lütfen boş alanları doldurun!");
            } else {
                alert("Mesajınız başarıyla gönderildi");
                contactForm.reset();
            }
        });
    }

    // 9. Görsel Etkileşimi
    const zoomImg = document.getElementById("mainImage");
    if (zoomImg) {
        zoomImg.addEventListener("click", () => {
            zoomImg.classList.toggle("zoom");
        });
    }

    // 5 & 6. Dinamik Aktivite Listesi ve Bilgi Kutusu (Sadece Services sayfasında)
    const activityContainer = document.getElementById("dynamicActivities");
    if (activityContainer) {
        const activities = [
            { name: "Tekne Turu", info: "PortCity koylarını keşfedin" },
            { name: "Dalış Deneyimi", info: "Sualtı dünyasına yolculuk yapın" },
            { name: "Marina Restoranları", info: "Eşsiz lezzetleri tadın" },
            { name: "Gün Batımı Yürüyüşü", info: "Romantik anlar yaşayın" }
        ];

        activities.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `<b>${item.name}</b> <span class="info-text" style="display:none;"> -> ${item.info}</span>`;
            
            li.addEventListener("mouseover", () => {
                li.querySelector(".info-text").style.display = "inline";
            });
            li.addEventListener("mouseout", () => {
                li.querySelector(".info-text").style.display = "none";
            });
            
            activityContainer.appendChild(li);
        });
    }
});