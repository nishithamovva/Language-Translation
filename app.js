import { loadData, saveData } from './storage.js';
import { generateId, sanitizeHTML, formatDate } from './utils.js';

// App State
let appData = loadData();

// DOM Elements
const sourceLangSelect = document.getElementById('source-lang');
const targetLangSelect = document.getElementById('target-lang');
const sourceTextArea = document.getElementById('source-text');
const targetTextArea = document.getElementById('target-text');
const translateBtn = document.getElementById('translate-btn');
const historyList = document.getElementById('history-list');
const toggleHistoryBtn = document.getElementById('toggle-history-btn');
const historySidebar = document.getElementById('history-sidebar');

// Initialization
function init() {
  renderHistory();
  attachEventListeners();
}

function attachEventListeners() {
  translateBtn.addEventListener('click', handleTranslate);
  
  toggleHistoryBtn.addEventListener('click', () => {
    const isHidden = historySidebar.style.display === 'none';
    historySidebar.style.display = isHidden ? 'flex' : 'none';
  });

  // Simple auto-resize or clear logic if needed
  sourceTextArea.addEventListener('input', () => {
    if (sourceTextArea.value.trim() === '') {
      targetTextArea.value = '';
    }
  });
}

// Real Translation Service using Google Translate API (Unofficial free endpoint)
async function realTranslationAPI(text, sourceLang, targetLang) {
  const sl = sourceLang === 'auto' ? 'auto' : sourceLang;
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data && data[0] && data[0][0] && data[0][0][0]) {
      // The translated text is in the first array
      let translatedText = '';
      for (let i = 0; i < data[0].length; i++) {
        if (data[0][i][0]) {
          translatedText += data[0][i][0];
        }
      }
      return translatedText;
    } else {
      throw new Error('Invalid response from translation API');
    }
  } catch (err) {
    console.error('Translation error:', err);
    return `[Error]: Could not translate text.`;
  }
}

async function handleTranslate() {
  const text = sourceTextArea.value.trim();
  if (!text) return;

  const sourceLang = sourceLangSelect.value;
  const targetLang = targetLangSelect.value;

  translateBtn.disabled = true;
  translateBtn.textContent = 'Translating...';
  targetTextArea.value = '...';

  try {
    const translatedText = await realTranslationAPI(text, sourceLang, targetLang);
    targetTextArea.value = translatedText;

    saveHistoryItem({
      sourceLang,
      targetLang,
      sourceText: text,
      translatedText
    });
  } catch (error) {
    console.error('Translation failed', error);
    targetTextArea.value = 'Error during translation.';
  } finally {
    translateBtn.disabled = false;
    translateBtn.textContent = 'Translate';
  }
}

// History Management
function saveHistoryItem({ sourceLang, targetLang, sourceText, translatedText }) {
  const newItem = {
    id: generateId(),
    sourceLang,
    targetLang,
    sourceText,
    translatedText,
    createdAt: new Date().toISOString()
  };

  appData.history.unshift(newItem); // Add to beginning
  saveData(appData);
  renderHistory();
}

function deleteHistoryItem(id) {
  appData.history = appData.history.filter(item => item.id !== id);
  saveData(appData);
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = '';
  
  if (appData.history.length === 0) {
    historyList.innerHTML = '<div style="color: var(--text-muted); padding: 1rem; text-align: center;">No history yet.</div>';
    return;
  }

  appData.history.forEach(item => {
    const div = document.createElement('div');
    div.className = 'history-item';
    
    div.innerHTML = `
      <div class="history-item-langs">${sanitizeHTML(item.sourceLang)} → ${sanitizeHTML(item.targetLang)}</div>
      <div class="history-item-text" title="${sanitizeHTML(item.sourceText)}">${sanitizeHTML(item.sourceText)}</div>
      <div class="history-item-translated" title="${sanitizeHTML(item.translatedText)}">${sanitizeHTML(item.translatedText)}</div>
      <button class="btn-delete-history" aria-label="Delete history item" data-id="${item.id}">&times;</button>
    `;

    historyList.appendChild(div);
  });

  // Attach delete listeners
  const deleteBtns = historyList.querySelectorAll('.btn-delete-history');
  deleteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      deleteHistoryItem(id);
    });
  });
}

// Start app
init();
