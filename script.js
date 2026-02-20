let scenes = [];
let currentSceneIndex = 0;
let isPlaying = false;
let mediaRecorder = null;
let recordedChunks = [];
let audioContext = null;

const articleInput = document.getElementById('articleInput');
const charCount = document.getElementById('charCount');
const voiceSpeed = document.getElementById('voiceSpeed');
const voiceSpeedValue = document.getElementById('voiceSpeedValue');
const generateBtn = document.getElementById('generateBtn');
const playBtn = document.getElementById('playBtn');
const recordBtn = document.getElementById('recordBtn');
const resetBtn = document.getElementById('resetBtn');
const progressBar = document.getElementById('progressBar');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const previewContainer = document.getElementById('previewContainer');
const sceneInfo = document.getElementById('sceneInfo');
const currentSceneSpan = document.getElementById('currentScene');
const totalScenesSpan = document.getElementById('totalScenes');

articleInput.addEventListener('input', () => {
  charCount.textContent = articleInput.value.length;
});

voiceSpeed.addEventListener('input', () => {
  voiceSpeedValue.textContent = parseFloat(voiceSpeed.value).toFixed(1) + 'x';
});

generateBtn.addEventListener('click', generateDocumentary);
playBtn.addEventListener('click', playPreview);
recordBtn.addEventListener('click', recordVideo);
resetBtn.addEventListener('click', reset);

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
  successMessage.classList.add('hidden');
  setTimeout(() => {
    errorMessage.classList.add('hidden');
  }, 5000);
}

function showSuccess(message) {
  successMessage.textContent = message;
  successMessage.classList.remove('hidden');
  errorMessage.classList.add('hidden');
  setTimeout(() => {
    successMessage.classList.add('hidden');
  }, 5000);
}

function showProgress(text) {
  progressBar.classList.remove('hidden');
  progressBar.querySelector('.progress-text').textContent = text;
  progressBar.querySelector('.progress-fill').style.width = '100%';
}

function hideProgress() {
  progressBar.classList.add('hidden');
  progressBar.querySelector('.progress-fill').style.width = '0%';
}

function generateDocumentary() {
  const articleText = articleInput.value.trim();

  if (articleText.length < 300) {
    showError('Article must be at least 300 characters long!');
    return;
  }

  showProgress('Generating scenes...');
  generateBtn.disabled = true;

  setTimeout(() => {
    try {
      scenes = generateScenes(articleText);

      if (scenes.length === 0) {
        throw new Error('Failed to generate scenes');
      }

      totalScenesSpan.textContent = scenes.length;
      hideProgress();
      showSuccess(`Successfully generated ${scenes.length} documentary scenes!`);

      playBtn.disabled = false;
      recordBtn.disabled = false;
      generateBtn.disabled = false;

      displayScene(0);
    } catch (error) {
      hideProgress();
      showError('Error generating documentary: ' + error.message);
      generateBtn.disabled = false;
    }
  }, 500);
}

function generateScenes(text) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

  const minSentencesPerScene = 2;
  const maxSentencesPerScene = 4;
  const generatedScenes = [];

  let i = 0;
  let sceneNumber = 1;

  while (i < sentences.length && generatedScenes.length < 6) {
    const sentencesInScene = Math.min(
      Math.floor(Math.random() * (maxSentencesPerScene - minSentencesPerScene + 1)) + minSentencesPerScene,
      sentences.length - i
    );

    const sceneText = sentences.slice(i, i + sentencesInScene).join(' ').trim();

    if (sceneText.length > 0) {
      const title = extractTitle(sceneText, sceneNumber);
      const summary = summarizeText(sceneText);

      generatedScenes.push({
        title: title,
        content: summary,
        fullText: sceneText
      });

      sceneNumber++;
    }

    i += sentencesInScene;
  }

  if (generatedScenes.length < 4 && sentences.length >= 4) {
    const scenesNeeded = 4 - generatedScenes.length;
    const sentencesPerScene = Math.floor(sentences.length / 4);

    generatedScenes.length = 0;
    for (let j = 0; j < 4 && j * sentencesPerScene < sentences.length; j++) {
      const start = j * sentencesPerScene;
      const end = Math.min(start + sentencesPerScene, sentences.length);
      const sceneText = sentences.slice(start, end).join(' ').trim();

      generatedScenes.push({
        title: extractTitle(sceneText, j + 1),
        content: summarizeText(sceneText),
        fullText: sceneText
      });
    }
  }

  return generatedScenes;
}

function extractTitle(text, sceneNumber) {
  const words = text.trim().split(/\s+/);

  const firstSentence = text.match(/^[^.!?]+/)?.[0] || '';
  const titleWords = firstSentence.split(/\s+/).slice(0, 5);

  if (titleWords.length >= 3) {
    return titleWords.join(' ').replace(/[,;:]$/, '');
  }

  return `Scene ${sceneNumber}`;
}

function summarizeText(text) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

  if (sentences.length <= 2) {
    return text.trim();
  }

  const keywordScore = (sentence) => {
    const keywords = ['important', 'significant', 'critical', 'major', 'key', 'essential', 'primary', 'main', 'fundamental', 'crucial'];
    let score = 0;
    const lowerSentence = sentence.toLowerCase();
    keywords.forEach(keyword => {
      if (lowerSentence.includes(keyword)) score += 2;
    });
    score += sentence.split(/\s+/).length * 0.1;
    return score;
  };

  const scoredSentences = sentences.map((sentence, index) => ({
    sentence,
    score: keywordScore(sentence) + (index === 0 ? 5 : 0),
    index
  }));

  scoredSentences.sort((a, b) => b.score - a.score);

  const topSentences = scoredSentences.slice(0, 2);
  topSentences.sort((a, b) => a.index - b.index);

  const summary = topSentences.map(s => s.sentence).join(' ').trim();

  if (summary.split(/\s+/).length > 50) {
    const words = summary.split(/\s+/);
    return words.slice(0, 50).join(' ') + '...';
  }

  return summary;
}

function displayScene(index) {
  if (index < 0 || index >= scenes.length) return;

  currentSceneIndex = index;
  currentSceneSpan.textContent = index + 1;
  sceneInfo.classList.remove('hidden');

  const scene = scenes[index];
  const gradientClass = `gradient-${(index % 6) + 1}`;

  previewContainer.innerHTML = `
    <div class="scene ${gradientClass}">
      <h2 class="scene-title">${escapeHtml(scene.title)}</h2>
      <p class="scene-content">${escapeHtml(scene.content)}</p>
    </div>
  `;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function playPreview() {
  if (scenes.length === 0) {
    showError('Please generate scenes first!');
    return;
  }

  if (isPlaying) {
    stopPlayback();
    return;
  }

  isPlaying = true;
  playBtn.textContent = 'Stop Preview';
  playBtn.classList.remove('btn-secondary');
  playBtn.classList.add('btn-danger');

  playScenes(0);
}

function playScenes(index) {
  if (!isPlaying || index >= scenes.length) {
    stopPlayback();
    return;
  }

  displayScene(index);

  const scene = scenes[index];
  const textToSpeak = scene.title + '. ' + scene.content;

  speakText(textToSpeak, () => {
    if (isPlaying) {
      setTimeout(() => {
        playScenes(index + 1);
      }, 500);
    }
  });
}

function speakText(text, onEnd) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = parseFloat(voiceSpeed.value);
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
      if (onEnd) onEnd();
    };

    utterance.onerror = (event) => {
      console.error('Speech error:', event);
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
  } else {
    showError('Speech synthesis not supported in this browser!');
    if (onEnd) onEnd();
  }
}

function stopPlayback() {
  isPlaying = false;
  window.speechSynthesis.cancel();
  playBtn.textContent = 'Play Preview';
  playBtn.classList.remove('btn-danger');
  playBtn.classList.add('btn-secondary');
}

async function recordVideo() {
  if (scenes.length === 0) {
    showError('Please generate scenes first!');
    return;
  }

  try {
    recordedChunks = [];

    recordBtn.disabled = true;
    playBtn.disabled = true;
    generateBtn.disabled = true;

    showProgress('Recording video...');

    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const stream = canvas.captureStream(30);

    const audioStream = await captureAudioStream();
    if (audioStream) {
      audioStream.getAudioTracks().forEach(track => {
        stream.addTrack(track);
      });
    }

    mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'video/webm;codecs=vp8,opus',
      videoBitsPerSecond: 2500000
    });

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      downloadVideo(blob);
      hideProgress();
      showSuccess('Video recorded and downloaded successfully!');

      recordBtn.disabled = false;
      playBtn.disabled = false;
      generateBtn.disabled = false;
    };

    mediaRecorder.start();

    await recordScenesToCanvas(canvas);

    mediaRecorder.stop();

    if (audioStream) {
      audioStream.getTracks().forEach(track => track.stop());
    }

  } catch (error) {
    console.error('Recording error:', error);
    hideProgress();
    showError('Error recording video: ' + error.message);

    recordBtn.disabled = false;
    playBtn.disabled = false;
    generateBtn.disabled = false;
  }
}

async function captureAudioStream() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const destination = audioContext.createMediaStreamDestination();
    return destination.stream;
  } catch (error) {
    console.error('Audio capture error:', error);
    return null;
  }
}

async function recordScenesToCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const gradients = [
    ['#667eea', '#764ba2'],
    ['#f093fb', '#f5576c'],
    ['#4facfe', '#00f2fe'],
    ['#43e97b', '#38f9d7'],
    ['#fa709a', '#fee140'],
    ['#30cfd0', '#330867']
  ];

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const colors = gradients[i % gradients.length];

    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = 'bold 60px Arial';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;

    wrapText(ctx, scene.title, canvas.width / 2, canvas.height / 2 - 100, canvas.width - 200, 70);

    ctx.font = '36px Arial';
    wrapText(ctx, scene.content, canvas.width / 2, canvas.height / 2 + 50, canvas.width - 200, 50);

    const textToSpeak = scene.title + '. ' + scene.content;
    const duration = await speakAndWait(textToSpeak);

    await new Promise(resolve => setTimeout(resolve, Math.max(duration + 500, 3000)));
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yPos = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;

    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, yPos);
      line = words[n] + ' ';
      yPos += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, yPos);
}

function speakAndWait(text) {
  return new Promise((resolve) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = parseFloat(voiceSpeed.value);
      utterance.pitch = 1;
      utterance.volume = 1;

      const startTime = Date.now();

      utterance.onend = () => {
        const duration = Date.now() - startTime;
        resolve(duration);
      };

      utterance.onerror = () => {
        const estimatedDuration = (text.length / 15) * 1000 / parseFloat(voiceSpeed.value);
        resolve(estimatedDuration);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      const estimatedDuration = (text.length / 15) * 1000 / parseFloat(voiceSpeed.value);
      resolve(estimatedDuration);
    }
  });
}

function downloadVideo(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.style.display = 'none';
  a.href = url;
  a.download = `documentary_${Date.now()}.webm`;
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
}

function reset() {
  stopPlayback();

  articleInput.value = '';
  charCount.textContent = '0';
  scenes = [];
  currentSceneIndex = 0;
  recordedChunks = [];

  previewContainer.innerHTML = '<div class="placeholder">Your documentary preview will appear here</div>';
  sceneInfo.classList.add('hidden');

  playBtn.disabled = true;
  recordBtn.disabled = true;

  errorMessage.classList.add('hidden');
  successMessage.classList.add('hidden');
  hideProgress();
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    console.log('Voices loaded');
  };
}
