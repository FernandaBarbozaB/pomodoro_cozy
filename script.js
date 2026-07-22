// ==========================================
// 1. DADOS DAS RECEITAS COM TEXTOS DETALHADOS
// ==========================================
const ALL_RECIPES = [
  { id: 1, name: "🍵 Matcha Latte Aconchegante", cost: 20, recipeDetails: "adicione a receita aqui" },
  { id: 2, name: "🍞 Torrada com Geleia de Morango", cost: 20, recipeDetails: "adicione a receita aqui" },
  { id: 3, name: "☕ Café de Baunilha e Canela", cost: 25, recipeDetails: "adicione a receita aqui" },
  { id: 4, name: "🍪 Biscoitos de Aveia e Mel", cost: 25, recipeDetails: "adicione a receita aqui" },
  { id: 5, name: "🥞 Panquecas Fluffy Japonesas", cost: 30, recipeDetails: "adicione a receita aqui" },
  { id: 6, name: "🥐 Croissant de Amêndoas", cost: 30, recipeDetails: "adicione a receita aqui" },
  { id: 7, name: "🥧 Torta Doce de Maçã", cost: 35, recipeDetails: "adicione a receita aqui" },
  { id: 8, name: "🍵 Chá Verde Florido", cost: 35, recipeDetails: "adicione a receita aqui" },
  { id: 9, name: "🧋 Bubble Tea de Taro", cost: 40, recipeDetails: "adicione a receita aqui" },
  { id: 10, name: "🧁 Cupcake de Mirtilo", cost: 40, recipeDetails: "adicione a receita aqui" },
  { id: 11, name: "🍫 Chocolate Quente com Marshmallow", cost: 45, recipeDetails: "adicione a receita aqui" },
  { id: 12, name: "🍰 Bolo de Cenoura com Brigadeiro", cost: 45, recipeDetails: "adicione a receita aqui" },
  { id: 13, name: "🍮 Pudim de Leite Suave", cost: 50, recipeDetails: "adicione a receita aqui" },
  { id: 14, name: "🧇 Waffle com Frutas Vermelhas", cost: 50, recipeDetails: "adicione a receita aqui" },
  { id: 15, name: "🍡 Mochi de Chá Verde", cost: 55, recipeDetails: "adicione a receita aqui" },
  { id: 16, name: "🥖 Pão Caseiro Quentinho", cost: 55, recipeDetails: "adicione a receita aqui" },
  { id: 17, name: "🍲 Sopa Cremosa de Abóbora", cost: 60, recipeDetails: "adicione a receita aqui" },
  { id: 18, name: "☕ Espresso Duplo com Cream", cost: 60, recipeDetails: "adicione a receita aqui" },
  { id: 19, name: "🍌 Cinnamon Roll Fresquinho", cost: 65, recipeDetails: "adicione a receita aqui" },
  { id: 20, name: "🍓 Cheesecake de Frutas da Estação", cost: 65, recipeDetails: "adicione a receita aqui" },
  { id: 21, name: "🫐 Muffin de Amora e Limão", cost: 70, recipeDetails: "adicione a receita aqui" },
  { id: 22, name: "🍯 Fatias Rabanada de Leite", cost: 70, recipeDetails: "adicione a receita aqui" },
  { id: 23, name: "🍵 Hojicha Latte", cost: 75, recipeDetails: "adicione a receita aqui" },
  { id: 24, name: "🍰 Red Velvet Mini Cake", cost: 75, recipeDetails: "adicione a receita aqui" },
  { id: 25, name: "🧇 Stroopwafel com Café", cost: 80, recipeDetails: "adicione a receita aqui" },
  { id: 26, name: "🍎 Crumble de Pêra e Nozes", cost: 85, recipeDetails: "adicione a receita aqui" },
  { id: 27, name: "🍵 Chá Camomila & Lavanda", cost: 90, recipeDetails: "adicione a receita aqui" },
  { id: 28, name: "🍩 Donuts Caseiro de Açúcar", cost: 90, recipeDetails: "adicione a receita aqui" },
  { id: 29, name: "🍮 Soufflé de Chocolate", cost: 95, recipeDetails: "adicione a receita aqui" },
  { id: 30, name: "👑 Banquete de Chá da Tarde", cost: 100, recipeDetails: "adicione a receita aqui" }
];

// ==========================================
// 2. VARIÁVEIS DE ESTADO
// ==========================================
let timerInterval = null;
let totalSeconds = 25 * 60;
let isRunning = false;

let coins = parseInt(localStorage.getItem('cozy_coins')) || 0;
let unlockedRecipes = JSON.parse(localStorage.getItem('cozy_unlocked_recipes')) || [];
let historyLogs = JSON.parse(localStorage.getItem('cozy_history')) || [];
let savedNotes = JSON.parse(localStorage.getItem('cozy_saved_notes_list')) || [];

// ==========================================
// 3. ELEMENTOS DO DOM
// ==========================================
const timerDisplay = document.getElementById('timer-display');
const timerStatus = document.getElementById('timer-status');
const coinCountDisplay = document.getElementById('coin-count');
const unlockedCountDisplay = document.getElementById('unlocked-count');
const historyList = document.getElementById('history-list');
const recipesGrid = document.getElementById('recipes-grid');
const notesList = document.getElementById('notes-list');

const noteTitleInput = document.getElementById('note-title-input');
const noteTextInput = document.getElementById('note-text-input');

const leftPanel = document.getElementById('left-panel');
const rightPanel = document.getElementById('right-panel');

const recipeModal = document.getElementById('recipe-modal');
const modalTitle = document.getElementById('modal-recipe-title');
const modalText = document.getElementById('modal-recipe-text');

// ==========================================
// 4. CONTROLE DOS PAINÉIS
// ==========================================
function toggleLeftPanel() { leftPanel.classList.toggle('collapsed'); }
function toggleRightPanel() { rightPanel.classList.toggle('collapsed'); }

// ==========================================
// 5. BLOCO DE NOTAS
// ==========================================
function addNote() {
  const title = noteTitleInput.value.trim();
  const text = noteTextInput.value.trim();

  if (!title && !text) {
    alert("Escreva um título ou texto para sua nota!");
    return;
  }

  const newNote = { id: Date.now(), title: title || "Sem título", text: text };
  savedNotes.unshift(newNote);
  saveData('cozy_saved_notes_list', savedNotes);
  
  noteTitleInput.value = "";
  noteTextInput.value = "";
  renderNotes();
}

function deleteNote(noteId) {
  savedNotes = savedNotes.filter(note => note.id !== noteId);
  saveData('cozy_saved_notes_list', savedNotes);
  renderNotes();
}

function renderNotes() {
  notesList.innerHTML = "";
  if (savedNotes.length === 0) {
    notesList.innerHTML = `<p style="font-size:0.8rem; color:#888; text-align:center;">Nenhuma nota salva ainda ✨</p>`;
    return;
  }

  savedNotes.forEach(note => {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'note-item';
    noteDiv.innerHTML = `
      <h4>${note.title}</h4>
      <p>${note.text}</p>
      <button class="delete-note-btn" onclick="deleteNote(${note.id})">✕</button>
    `;
    notesList.appendChild(noteDiv);
  });
}

// ==========================================
// 6. TIMER POMODORO
// ==========================================
function updateTimerDisplay() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timerStatus.textContent = "Focando no momento... 🌿";

  timerInterval = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      updateTimerDisplay();
    } else {
      completeTimer();
    }
  }, 1000);
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  timerStatus.textContent = "Timer pausado ☕";
}

function resetTimer() {
  pauseTimer();
  totalSeconds = 25 * 60;
  updateTimerDisplay();
  timerStatus.textContent = "Hora de focar ✨";
}

function completeTimer() {
  pauseTimer();
  totalSeconds = 25 * 60;
  updateTimerDisplay();
  
  coins += 25;
  saveData('cozy_coins', coins);
  
  const now = new Date();
  const dateStr = `${now.toLocaleDateString('pt-BR')} - ${now.toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}`;
  historyLogs.unshift(`Ciclo concluído (+25 🪙) - ${dateStr}`);
  saveData('cozy_history', historyLogs);

  alert("Parabéns! Você concluiu 25 minutos de foco e ganhou 25 moedas! 🪙");
  renderAll();
}

// ==========================================
// 7. ABAS E RECEITAS MODAL
// ==========================================
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  event.target.classList.add('active');
}

function unlockRecipe(id, cost, event) {
  event.stopPropagation(); // Impede de abrir o modal ao clicar em comprar
  if (coins >= cost) {
    coins -= cost;
    unlockedRecipes.push(id);
    
    saveData('cozy_coins', coins);
    saveData('cozy_unlocked_recipes', unlockedRecipes);
    
    renderAll();
  } else {
    alert("Moedas insuficientes! Complete mais ciclos de foco para juntar moedas. 🪙");
  }
}

function openRecipeModal(recipe) {
  modalTitle.textContent = recipe.name;
  modalText.textContent = recipe.recipeDetails;
  recipeModal.style.display = 'flex';
}

function closeRecipeModal() {
  recipeModal.style.display = 'none';
}

// ==========================================
// 8. FUNÇÕES DE TESTE / CHEATS (DEV)
// ==========================================
function cheatAddCoins() {
  coins += 100;
  saveData('cozy_coins', coins);
  renderAll();
}

function cheatResetAll() {
  if (confirm("Tem certeza que deseja apagar o saldo, notas e receitas desbloqueadas?")) {
    localStorage.clear();
    coins = 0;
    unlockedRecipes = [];
    historyLogs = [];
    savedNotes = [];
    renderAll();
    alert("Tudo zerado com sucesso! ✨");
  }
}

// ==========================================
// 9. RENDERIZAÇÃO GERAL E PERSISTÊNCIA
// ==========================================
function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function renderAll() {
  coinCountDisplay.textContent = coins;
  unlockedCountDisplay.textContent = unlockedRecipes.length;

  // Renderizar Histórico
  historyList.innerHTML = "";
  historyLogs.forEach(log => {
    const li = document.createElement('li');
    li.textContent = log;
    historyList.appendChild(li);
  });

  // Renderizar Receitas
  recipesGrid.innerHTML = "";
  ALL_RECIPES.forEach(recipe => {
    const isUnlocked = unlockedRecipes.includes(recipe.id);
    const card = document.createElement('div');
    card.className = `recipe-card ${isUnlocked ? 'unlocked' : ''}`;
    
    // Se estiver desbloqueado, adiciona evento de clique para abrir a receita
    if (isUnlocked) {
      card.onclick = () => openRecipeModal(recipe);
    }
    
    card.innerHTML = `
      <div>
        <strong>${recipe.name}</strong><br>
        <small>${isUnlocked ? 'Clique para ver 📖' : `Custo: ${recipe.cost} 🪙`}</small>
      </div>
      ${!isUnlocked ? `<button onclick="unlockRecipe(${recipe.id}, ${recipe.cost}, event)">Trocar</button>` : '<span>✅</span>'}
    `;
    recipesGrid.appendChild(card);
  });

  renderNotes();
}

// LISTENERS DOS BOTÕES
document.getElementById('btn-start').addEventListener('click', startTimer);
document.getElementById('btn-pause').addEventListener('click', pauseTimer);
document.getElementById('btn-reset').addEventListener('click', resetTimer);

// Fechar modal ao clicar fora dele
window.onclick = function(event) {
  if (event.target === recipeModal) {
    closeRecipeModal();
  }
}

// INICIALIZAÇÃO
updateTimerDisplay();
renderAll();
