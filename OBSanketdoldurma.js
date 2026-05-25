(function autoFillSurveyRandomly() {
    // 1. Radyo Butonları (Tüm grupları bul ve rastgele birine tıkla)
    const radioGroups = {};
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        if (!radioGroups[radio.name]) {
            radioGroups[radio.name] = [];
        }
        radioGroups[radio.name].push(radio);
    });

    Object.values(radioGroups).forEach(group => {
        if (group.length > 0) {
            // Şık sayısı kadar rastgele bir sayı üret ve o şıkkı seç
            const randomIndex = Math.floor(Math.random() * group.length);
            const targetOption = group[randomIndex];
            
            // Seçeneğe tıkla ve sistemin algılaması için olayları tetikle
            targetOption.click(); 
            targetOption.checked = true;
            targetOption.dispatchEvent(new Event('change', { bubbles: true }));
            targetOption.dispatchEvent(new Event('input', { bubbles: true }));
        }
    });

    // 2. Açılır Menüler (<select> etiketleri varsa rastgele seç)
    document.querySelectorAll('select').forEach(select => {
        if (select.options.length > 1) {
            // 0. indeks genelde "Seçiniz" olduğu için 1 ile son şık arasında rastgele seç
            const randomIndex = Math.floor(Math.random() * (select.options.length - 1)) + 1;
            select.selectedIndex = randomIndex;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });

    // 3. Metin Kutuları (Açık uçlu sorular)
    document.querySelectorAll('textarea, input[type="text"]').forEach(input => {
        if (!input.value.trim() && input.type !== 'hidden') {
            input.value = "Belirtmek istemiyorum.";
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });

    console.log("Anket rastgele seçeneklerle tamamen dolduruldu. Gönder butonuna basabilirsiniz.");
})();