document.addEventListener("DOMContentLoaded", function () {    
    const form = document.getElementById("qrForm");    
    const input = document.getElementById("qrText");    
    const container = document.getElementById("qrcode");    
    const placeholder = document.getElementById("qrPlaceholder");    
    const status = document.getElementById("statusMessage");    
    const sizeInput = document.getElementById("qrSize");    
    const darkInput = document.getElementById("darkColor");    
    const lightInput = document.getElementById("lightColor");    
    const downloadBtn = document.getElementById("downloadBtn");    
    console.log("QuickQR : script chargé.");    
    console.log("QRCode.js :", typeof QRCode);    
    if (!form || !input || !container) {        
        console.error("Erreur : un élément HTML essentiel est introuvable.");        
        return;    
    }    
    form.addEventListener("submit", function (event) {        
        event.preventDefault();        
        const content = input.value.trim();        
        if (!content) {            
            status.textContent = "Entre un texte ou une URL.";            
            return;        
        }        
        if (typeof QRCode === "undefined") {            
            status.textContent = "La bibliothèque QRCode.js ne se charge pas. Vérifie ta connexion Internet.";            
            console.error("QRCode.js est indisponible.");            
            return;        
        }        
        try {            
            container.innerHTML = "";            
            const size = Number(sizeInput?.value) || 220;            
            new QRCode(container, {                
                text: content, width: size, height: size, colorDark: darkInput?.value || "#172033", colorLight: lightInput?.value || "#ffffff", correctLevel: QRCode.CorrectLevel.H 
            });            
            if (placeholder) {                
                placeholder.hidden = true;            
            }            
            container.hidden = false;            
            status.textContent = "QR code généré avec succès.";            
            if (downloadBtn) {                
                downloadBtn.disabled = false;            
            }            
            console.log("QR code généré.");        
        } 
        catch (error) {            
            status.textContent = "Erreur pendant la génération du QR code.";            
            console.error("Erreur QR code :", error);        
        }    
    });
});

