const imageOverlay = {
    // This function will be called when the "Image Overlay" button is clicked
    addImageOverlay: function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = async e => {
            const file = e.target.files[0];
            if (!file) return;
            try {
                const imageUrl = await app.uploadFile(file);
                const currentPage = app.currentForm.pages[app.activePageIndex];
                if (!currentPage.imageOverlays) {
                    currentPage.imageOverlays = [];
                }
                const newOverlay = {
                    src: imageUrl,
                    rect: { x: 10, y: 10, width: 30, height: 30 } // Default position and size
                };
                currentPage.imageOverlays.push(newOverlay);
                app.renderAll();
            } catch (error) {
                console.error('Error adding image overlay:', error);
                alert('Could not add the image overlay: ' + error.message);
            }
        };
        input.click();
    },

    // This function will render the image overlays on the canvas
    renderImageOverlays: function(overlays, container) {
        (overlays || []).forEach((overlay, index) => {
            if (!overlay || !overlay.rect) return;
            const box = document.createElement('div');
            box.className = 'image-overlay-box interactive';
            box.dataset.index = index;
            box.dataset.type = 'imageOverlay';
            box.style.left = `${overlay.rect.x}%`;
            box.style.top = `${overlay.rect.y}%`;
            box.style.width = `${overlay.rect.width}%`;
            box.style.height = `${overlay.rect.height}%`;
            box.style.backgroundImage = `url(${overlay.src})`;

            app.makeElementDraggable(box, index, 'imageOverlay');
            
            ['nw', 'ne', 'sw', 'se', 'n', 's', 'w', 'e'].forEach(dir => {
                const handle = document.createElement('div');
                handle.className = `resize-handle ${dir}`;
                handle.style.backgroundColor = '#8a2be2'; // BlueViolet for image handles
                box.appendChild(handle);
                app.makeElementResizable(box, handle, index, 'imageOverlay');
            });

            container.appendChild(box);
        });
    },

    // This function will be called when the "Video Overlay" button is clicked
    addVideoOverlay: function() {
        const videoInput = prompt("Enter YouTube video URL or embed code:");
        if (videoInput) {
            const videoId = app.getYoutubeVideoId(videoInput);

            if (!videoId) {
                alert("Could not find a valid YouTube video ID in the provided URL or embed code. Please use a standard YouTube link.");
                return;
            }
            
            const originalUrl = `https://www.youtube.com/watch?v=${videoId}`;
            const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

            const currentPage = app.currentForm.pages[app.activePageIndex];
            if (!currentPage.videoOverlays) {
                currentPage.videoOverlays = [];
            }
            const newOverlay = {
                src: originalUrl,
                thumbnail: thumbnailUrl,
                rect: { x: 15, y: 15, width: 40, height: 30 }
            };
            currentPage.videoOverlays.push(newOverlay);
            app.renderAll();
        }
    },

    // This function will render the video overlays on the canvas
    renderVideoOverlays: function(overlays, container) {
        (overlays || []).forEach((overlay, index) => {
            if (!overlay || !overlay.rect) return;
            const box = document.createElement('div');
            box.className = 'video-overlay-box interactive';
            box.dataset.index = index;
            box.dataset.type = 'videoOverlay';
            box.style.left = `${overlay.rect.x}%`;
            box.style.top = `${overlay.rect.y}%`;
            box.style.width = `${overlay.rect.width}%`;
            box.style.height = `${overlay.rect.height}%`;
            box.style.backgroundImage = `url(${overlay.thumbnail})`;

            // Add a play icon overlay to indicate it's a video
            const playIcon = document.createElement('div');
            playIcon.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 40px;
                height: 40px;
                background-color: rgba(0, 0, 0, 0.6);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                pointer-events: none;
            `;
            playIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>`;
            box.appendChild(playIcon);

            app.makeElementDraggable(box, index, 'videoOverlay');
            
            ['nw', 'ne', 'sw', 'se', 'n', 's', 'w', 'e'].forEach(dir => {
                const handle = document.createElement('div');
                handle.className = `resize-handle ${dir}`;
                handle.style.backgroundColor = '#ff4500'; // OrangeRed for video handles
                box.appendChild(handle);
                app.makeElementResizable(box, handle, index, 'videoOverlay');
            });

            container.appendChild(box);
        });
    }
};