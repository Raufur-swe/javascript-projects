const promptInput = document.getElementById("prompt");
const styleSelect = document.getElementById("style");
const resolutionSelect = document.getElementById("resolution");
const qualitySelect = document.getElementById("quality");
const countSelect = document.getElementById("count");
const generationBtn = document.getElementById("generateBtn");
const resultDiv = document.getElementById("results");
const loadingSpinner = document.querySelectorAll(".loading-spinner")
const btnText = document.querySelectorAll(".btn-text")

// initial state;
let isGenerating = false;

generationBtn.addEventListener("click", generateImg); // callish the img genarate function,

// if user hit enter  btn
promptInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
        generateImg()
    }
})

// img genaraton function

function generateImg() {

    const prompt = promptInput.value.trim();

    if (!prompt) {
        alert("error , please enter prompt");
        return;
    }
    if (isGenerating) return; // if isgenerate is true then return 

    isGenerating = true;
    generationBtn.disabled = true;
    loadingSpinner.style.display = "inline-block";
    btnText.textContent = "genarating...."

    resultDiv.innerHTML = "";
    showStatusmessage("info", "genarating your image....... this may take a while");

    setTimeout(() => {
        const imgCount = parseInt(countSelect.value);
        const resolution = resolutionSelect.value;
        const style = styleSelect.value;
        const quality = qualitySelect.value;

        generateImgCard(prompt, imgCount, resolution, style, quality)
        // when img is genarate
        isGenerating = false;
        generationBtn.disabled = false;
        loadingSpinner.style.display = "none";
        btnText.textContent = "Generate Image"
    }, 2000);
}

async function generateimgCard(prompt, count, resolution, style, quality) {
    const imgGrid = document.createElement("div");
    imgGrid.className = "img-grid";

    for (i = 0; i < count; i++) {
        const imgcard = document.createElement("div");
        imgcard.className = 'img-card';

        const enhancedPrompt = `${prompt} , ${style} style , high quality , detailed`;

        const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}?width=${resolution.split('x')[0]}&height=${resolution.split('x')[1]}&seed=${Date.now() + i}&nologo=true`;

        imgcard.innerHTML = `
                    <div class="image-container" style="position: relative; overflow: hidden;">
                        <img src="${imageUrl}" 
                             alt="Generated image: ${prompt}" 
                             style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px 8px 0 0; transition: transform 0.3s ease;"
                             onload="this.style.opacity='1'"
                             onerror="this.parentElement.innerHTML='<div class=\\'image-placeholder\\'>Failed to generate image</div>'"
                             loading="lazy">
                        <div class="image-overlay" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); opacity: 0; transition: opacity 0.3s ease; display: flex; align-items: center; justify-content: center; color: white; font-size: 0.9rem;">
                            Click to view full size
                        </div>
                    </div>
                    <div class="image-info">
                        <div class="image-prompt">"${prompt}"</div>
                        <div class="image-details">
                            <span>${resolution}</span>
                            <span>${style} style</span>
                            <span>${quality} quality</span>
                        </div>
                        <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem;">
                            <button onclick="downloadImage('${imageUrl}', '${prompt.substring(0, 30)}')" 
                                    style="flex: 1; padding: 0.5rem; background: #4a9eff; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                                Download
                            </button>
                            <button onclick="openImageModal('${imageUrl}', '${prompt}')" 
                                    style="flex: 1; padding: 0.5rem; background: #333; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                                View Full
                            </button>
                        </div>
                    </div>
                `;
                imgcard.addEventListener('mouseenter',()=>{
                    const overlay = imgcard.querySelector(".img-overlay");
                    if(overlay) overlay.style.opacity = "1";
                })
                imgcard.addEventListener('mouseleave',()=>{
                    const overlay = imgcard.querySelector(".img-overlay");
                    if(overlay) overlay.style.opacity = "0";
                })
                imgGrid.appendChild(imgcard)
    }
    resultDiv.appendChild(imgGrid);

}

function showStatusMessage(type, message) {
            const existingMessage = document.querySelector('.status-message');
            if (existingMessage) {
                existingMessage.remove();
            }

            const statusDiv = document.createElement('div');
            statusDiv.className = `status-message status-${type}`;
            statusDiv.textContent = message;

            resultsDiv.insertBefore(statusDiv, resultDiv.firstChild);

            // Auto-remove success/info messages after 5 seconds
            if (type === 'success' || type === 'info') {
                setTimeout(() => {
                    if (statusDiv.parentNode) {
                        statusDiv.remove();
                    }
                }, 5000);
            }
        }