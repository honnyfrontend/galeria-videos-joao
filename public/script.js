const API_URL = 'http://localhost:3000/api/videos';

document.addEventListener('DOMContentLoaded', () => {
  const uploadForm = document.getElementById('uploadForm');
  const videoInput = document.getElementById('videoInput');
  const videoList = document.getElementById('videoList');
  const statusMessage = document.getElementById('statusMessage');

  // Carrega vídeos ao iniciar
  fetchVideos();

  uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const file = videoInput.files[0];
    if (!file) {
      showStatus('Por favor, selecione um arquivo de vídeo', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('video', file);

    showStatus('Enviando vídeo...', 'loading');

    try {
      const response = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao enviar vídeo');
      }

      const data = await response.json();
      showStatus('Vídeo enviado com sucesso!', 'success');
      videoInput.value = '';
      fetchVideos();
    } catch (err) {
      console.error('Upload error:', err);
      showStatus(err.message, 'error');
    }
  });

  async function fetchVideos() {
    videoList.innerHTML = '<li>Carregando vídeos...</li>';
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Erro ao carregar vídeos');
      }
      const videos = await response.json();
      
      if (videos.length === 0) {
        videoList.innerHTML = '<li>Nenhum vídeo encontrado</li>';
        return;
      }

      videoList.innerHTML = '';
      videos.forEach(video => {
        const li = document.createElement('li');
        li.className = 'video-item';
        
        const vid = document.createElement('video');
        vid.src = video.url;
        vid.controls = true;
        vid.width = 400;
        
        const p = document.createElement('p');
        p.textContent = video.filename;
        
        li.appendChild(vid);
        li.appendChild(p);
        videoList.appendChild(li);
      });
    } catch (err) {
      console.error('Fetch videos error:', err);
      videoList.innerHTML = `<li>Erro ao carregar vídeos: ${err.message}</li>`;
    }
  }

  function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status-${type}`;
    setTimeout(() => {
      statusMessage.textContent = '';
      statusMessage.className = '';
    }, 5000);
  }
});