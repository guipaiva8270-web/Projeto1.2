
/* =====================================================
   ÁLBUM DIGITAL — GUI & BIA
   JavaScript organizado e corrigido
===================================================== */


/* =====================================================
   1. CONFIGURAÇÕES
===================================================== */

const CONFIG = {
  coupleTitle: "Gui & Bia",
  recipientName: "Bianca Lais Kirk--Meu Amor",
  senderName: "Guilherme de Paiva",

  startDate: "2024-05-20T12:00:00",
  sinceLabel: "desde 20 de Maio de 2024, às 12:00",

  letterPlace: "Recanto das Emas, DF, 18 de Setembro 2026",

  letterBody:
    "Tem dias que eu olho pra você e penso: como eu tive tanta sorte? Não é exagero. É só que, com você, tudo faz sentido. Até o caos do mundo parece mais leve quando estou do seu lado.",

  moonDate: "27 DE SETEMBRO DE 2026 • SUA CASA",

  songTitle: "Gorilla Roxo",
  songArtist: "Matuê",

  moments: [
    {
      img: "fotos/jornada1.jpeg",
      title: "Roda gigante",
      date: "O dia que o seu sorriso estava MAGNÍFICO"
    },
    {
      img: "fotos/jornada2.jpeg",
      title: "Eu e Você",
      date: "Em outro Universo"
    },
    {
      img: "fotos/jornada3.jpeg",
      title: "Nosso Primeiro Jogo Juntos",
      date: "Ao seu lado, vendo seu time"
    },
    {
      img: "fotos/jornada4.jpeg",
      title: "Nosso Filho",
      date: "Stitch"
    }
  ],

  reasons: [
    "Porque o seu cheiro ainda me tira do sério.",
    "Porque qualquer lugar vira casa quando você está comigo.",
    "Porque você ri das minhas piadas sem graça.",
    "Porque seu abraço acalma até o meu pior dia.",
    "Porque eu amo o jeito que você me olha."
  ],

  destinations: [
    {
      name: "Chapada dos Veadeiros",
      info: "A 2.321 km de Goiás",
      status: "Próximo sonho juntos ♥"
    },
    {
      name: "Paris",
      info: "A 9.442 km • cidade luz",
      status: "Na minha lista para levar você!"
    },
    {
      name: "Rio de Janeiro",
      info: "A 920 km • praia e sol",
      status: "Quando você estiver pronta"
    },
    {
      name: "Caldas Novas",
      info: "Nossa primeira viagem em casal?",
      status: "Quero ir com você ♥"
    }
  ]
};


/* =====================================================
   2. FUNÇÕES AUXILIARES
===================================================== */

function getElement(id) {
  return document.getElementById(id);
}

function addEvent(element, event, callback) {
  if (element) {
    element.addEventListener(event, callback);
  }
}


/* =====================================================
   3. NAVEGAÇÃO ENTRE PÁGINAS
===================================================== */

let pages = document.querySelectorAll(".page");
let currentPage = 0;

const prevBtn = getElement("prevBtn");
const nextBtn = getElement("nextBtn");
const pageIndicator = getElement("pageIndicator");
const topSection = getElement("topSection");
const progressBars = getElement("progressBars");


function updateProgressBars() {
  if (!progressBars) return;

  progressBars.innerHTML = "";

  pages.forEach(() => {
    const bar = document.createElement("span");
    progressBars.appendChild(bar);
  });
}


function showPage(index) {
  if (!pages.length) return;

  currentPage = Math.max(
    0,
    Math.min(index, pages.length - 1)
  );

  pages.forEach((page, i) => {
    page.classList.toggle("active", i === currentPage);
  });

  const title = pages[currentPage].dataset.title || "";

  if (topSection) {
    topSection.textContent = title;
  }

  if (pageIndicator) {
    pageIndicator.textContent =
      `${currentPage + 1} de ${pages.length}`;
  }

  if (prevBtn) {
    prevBtn.disabled = currentPage === 0;
  }

  if (nextBtn) {
    nextBtn.disabled = currentPage === pages.length - 1;
  }

  if (progressBars) {
    [...progressBars.children].forEach((bar, i) => {
      bar.classList.toggle("active", i === currentPage);
    });
  }
}


addEvent(prevBtn, "click", () => {
  showPage(currentPage - 1);
});

addEvent(nextBtn, "click", () => {
  showPage(currentPage + 1);
});


// Sumário
document.querySelectorAll("#tocList li").forEach(li => {
  addEvent(li, "click", () => {
    const destination = Number(li.dataset.goto);

    if (Number.isInteger(destination)) {
      showPage(destination);
    }
  });
});


/* =====================================================
   4. TEXTOS DO ÁLBUM
===================================================== */

const textElements = {
  topCouple: CONFIG.coupleTitle,
  coverName: CONFIG.recipientName,
  summaryKicker: `O ÁLBUM DE ${CONFIG.coupleTitle.toUpperCase()}`,
  sinceDateLabel: CONFIG.sinceLabel,
  letterPlace: CONFIG.letterPlace,
  letterGreeting: `Para ${CONFIG.recipientName},`,
  letterTo: CONFIG.recipientName,
  letterFrom: CONFIG.senderName,
  moonDate: CONFIG.moonDate,
  songTitle: CONFIG.songTitle,
  songArtist: CONFIG.songArtist
};

Object.entries(textElements).forEach(([id, value]) => {
  const element = getElement(id);

  if (element) {
    element.textContent = value;
  }
});

const letterBody = getElement("letterBody");

if (letterBody) {
  letterBody.textContent = CONFIG.letterBody;
}


/* =====================================================
   5. CONTADOR DO RELACIONAMENTO
===================================================== */

function updateCounter() {
  const start = new Date(CONFIG.startDate);
  const now = new Date();

  if (Number.isNaN(start.getTime())) return;

  const diff = Math.max(0, now - start);

  const totalMinutes = Math.floor(diff / 60000);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  const years = Math.floor(totalDays / 365);
  const days = totalDays % 365;
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;

  const values = {
    cYears: years,
    cDays: days,
    cHours: hours,
    cMins: minutes
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = getElement(id);

    if (element) {
      element.textContent = value;
    }
  });

  // Relógio decorativo
  const hourHand = getElement("hourHand");
  const minuteHand = getElement("minuteHand");

  const hourDegrees =
    (now.getHours() % 12) * 30 +
    now.getMinutes() * 0.5;

  const minuteDegrees = now.getMinutes() * 6;

  if (hourHand) {
    hourHand.style.transform = `rotate(${hourDegrees}deg)`;
  }

  if (minuteHand) {
    minuteHand.style.transform = `rotate(${minuteDegrees}deg)`;
  }
}

updateCounter();
setInterval(updateCounter, 10000);


/* =====================================================
   6. CABINE DE FOTOS
===================================================== */

const boothCurtain = getElement("boothCurtain");

addEvent(boothCurtain, "click", () => {
  boothCurtain.classList.toggle("open");
});


/* =====================================================
   7. DICIONÁRIO DO AMOR
===================================================== */

const dictBook = getElement("dictBook");
const magnifier = getElement("magnifier");

addEvent(dictBook, "mousemove", event => {
  if (!magnifier) return;

  const rect = dictBook.getBoundingClientRect();

  magnifier.style.display = "block";
  magnifier.style.left = `${event.clientX - rect.left}px`;
  magnifier.style.top = `${event.clientY - rect.top}px`;
});

addEvent(dictBook, "mouseleave", () => {
  if (magnifier) {
    magnifier.style.display = "none";
  }
});


/* =====================================================
   8. POLAROIDS DA NOSSA JORNADA
===================================================== */

const polaroidGrid = getElement("polaroidGrid");

if (polaroidGrid) {
  polaroidGrid.innerHTML = "";

  CONFIG.moments.forEach(moment => {
    const card = document.createElement("div");
    card.className = "polaroid";

    const image = document.createElement("img");
    image.src = moment.img;
    image.alt = moment.title;

    image.onerror = () => {
      image.onerror = null;
      image.src =
        "https://via.placeholder.com/180x140/7d2238/f7efe0?text=Foto";
    };

    const title = document.createElement("strong");
    title.textContent = moment.title;

    const date = document.createElement("span");
    date.textContent = moment.date;

    card.append(image, title, date);
    polaroidGrid.appendChild(card);
  });
}


/* =====================================================
   9. POTE DOS MOTIVOS
===================================================== */

let reasonIndex = 0;

const jarBtn = getElement("jarBtn");
const reasonNum = getElement("reasonNum");
const reasonText = getElement("reasonText");

addEvent(jarBtn, "click", () => {
  if (!CONFIG.reasons.length) return;

  reasonIndex =
    (reasonIndex + 1) % CONFIG.reasons.length;

  if (reasonNum) {
    reasonNum.textContent = `MOTIVO Nº ${reasonIndex + 1}`;
  }

  if (reasonText) {
    reasonText.textContent = CONFIG.reasons[reasonIndex];
  }
});


/* =====================================================
   10. QUEBRA-CABEÇA
===================================================== */


/* =====================================================
   10. QUEBRA-CABEÇA — NOSSAS FOTOGRAFIAS
===================================================== */

const easelBoard = getElement("easelBoard");
const puzzleTray = getElement("puzzleTray");

const puzzleImage = getElement("puzzleImage");
const puzzleTitle = getElement("puzzleTitle");
const puzzleNextBtn = getElement("puzzleNextBtn");
const puzzleMessage = getElement("puzzleMessage");

// Fotografias disponíveis
const puzzlePhotos = [
  {
    image: "fotos/foto7.jpeg",
    title: "Nossa primeira lembrança"
  },
  {
    image: "fotos/foto9.jpeg",
    title: "Um momento especial"
  },
  {
    image: "fotos/foto10.jpeg",
    title: "Eu e você"
  },
  {
    image: "fotos/foto11.jpeg",
    title: "Nosso amor"
  },
  {
    image: "fotos/foto12.jpeg",
    title: "Mais uma memória"
  }
];

let currentPuzzle = 0;
let completedPieces = 0;

function createPuzzle(index) {
  if (!easelBoard || !puzzleTray) return;

  const selectedPhoto = puzzlePhotos[index];

  if (!selectedPhoto) return;

  currentPuzzle = index;
  completedPieces = 0;

  easelBoard.innerHTML = "";
  puzzleTray.innerHTML = "";

  if (puzzleTitle) {
    puzzleTitle.textContent = selectedPhoto.title;
  }

  if (puzzleMessage) {
    puzzleMessage.textContent =
      "Monte a fotografia e descubra nossa lembrança! ❤️";
  }

  if (puzzleNextBtn) {
    puzzleNextBtn.hidden = true;
  }

  // Cria os espaços do tabuleiro
  for (let i = 0; i < 9; i++) {
    const slot = document.createElement("div");

    slot.className = "puzzle-slot";
    slot.dataset.piece = i;

    easelBoard.appendChild(slot);
  }

  // Embaralha as peças
  const pieces = Array.from(
    { length: 9 },
    (_, index) => index
  );

  for (let i = pieces.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));

    [pieces[i], pieces[random]] =
      [pieces[random], pieces[i]];
  }

  // Cria as peças
  pieces.forEach(pieceIndex => {
    const piece = document.createElement("button");

    piece.type = "button";
    piece.className = "puzzle-piece";

    piece.dataset.piece = pieceIndex;

    piece.style.backgroundImage =
      `url('${selectedPhoto.image}')`;

    piece.style.backgroundSize = "300% 300%";

    const row = Math.floor(pieceIndex / 3);
    const column = pieceIndex % 3;

    piece.style.backgroundPosition =
      `${column * 50}% ${row * 50}%`;

    piece.setAttribute(
      "aria-label",
      `Peça ${pieceIndex + 1}`
    );

    piece.addEventListener("click", () => {
      const slot = easelBoard.querySelector(
        `[data-piece="${pieceIndex}"]`
      );

      if (!slot || slot.classList.contains("filled")) {
        return;
      }

      slot.style.backgroundImage =
        piece.style.backgroundImage;

      slot.style.backgroundSize = "300% 300%";

      slot.style.backgroundPosition =
        piece.style.backgroundPosition;

      slot.classList.add("filled");

      piece.remove();

      completedPieces++;

      if (completedPieces === 9) {
        finishPuzzle();
      }
    });

    puzzleTray.appendChild(piece);
  });

  // Mostra a fotografia selecionada
  if (puzzleImage) {
    puzzleImage.src = selectedPhoto.image;
    puzzleImage.alt = selectedPhoto.title;
  }
}


// Quando terminar o quebra-cabeça
function finishPuzzle() {
  if (puzzleMessage) {
    puzzleMessage.textContent =
      "Você conseguiu! Mais uma lembrança nossa montada. ❤️";
  }

  if (puzzleNextBtn) {
    puzzleNextBtn.hidden = false;
  }
}


// Próxima fotografia
addEvent(puzzleNextBtn, "click", () => {
  const nextIndex =
    (currentPuzzle + 1) % puzzlePhotos.length;

  createPuzzle(nextIndex);
});


// Iniciar
createPuzzle(0);


/* =====================================================
   11. MÚSICA
===================================================== */

const playSongBtn = getElement("playSongBtn");
const bgAudio = getElement("bgAudio");

addEvent(playSongBtn, "click", async () => {
  if (!bgAudio) return;

  if (bgAudio.paused) {
    try {
      await bgAudio.play();
      playSongBtn.textContent = "⏸ Pausar música";
    } catch (error) {
      console.error("Erro ao tocar música:", error);
      playSongBtn.textContent = "▶ Tocar música";
    }
  } else {
    bgAudio.pause();
    playSongBtn.textContent = "▶ Tocar música";
  }
});

addEvent(bgAudio, "ended", () => {
  if (playSongBtn) {
    playSongBtn.textContent = "▶ Tocar música";
  }
});


/* =====================================================
   12. LANTERNA DOS SEGREDOS
===================================================== */

const secretPage = getElement("secretPage");
const darkOverlay = getElement("darkOverlay");

function moveLantern(x, y) {
  if (!secretPage || !darkOverlay) return;

  const rect = secretPage.getBoundingClientRect();

  const px = ((x - rect.left) / rect.width) * 100;
  const py = ((y - rect.top) / rect.height) * 100;

  darkOverlay.style.background =
    `radial-gradient(circle 95px at ${px}% ${py}%, transparent 0%, rgba(5, 6, 15, 0.94) 100%)`;
}

addEvent(secretPage, "mousemove", event => {
  moveLantern(event.clientX, event.clientY);
});

addEvent(secretPage, "touchmove", event => {
  if (event.touches[0]) {
    moveLantern(
      event.touches[0].clientX,
      event.touches[0].clientY
    );
  }
});


/* =====================================================
   13. DESTINOS DOS NOSSOS SONHOS
===================================================== */

document.querySelectorAll(".sign-btn").forEach(button => {
  addEvent(button, "click", () => {
    document.querySelectorAll(".sign-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const destinationIndex = Number(button.dataset.dest);
    const destination = CONFIG.destinations[destinationIndex];

    if (!destination) return;

    const destName = getElement("destName");
    const destInfo = getElement("destInfo");
    const destStatus = getElement("destStatus");

    if (destName) {
      destName.textContent = destination.name;
    }

    if (destInfo) {
      destInfo.textContent = destination.info;
    }

    if (destStatus) {
      destStatus.textContent = `Status: ${destination.status}`;
    }
  });
});


/* =====================================================
   14. CARTINHA SURPRESA
===================================================== */

const revealFinalBtn = getElement("revealFinalBtn");
const finalLetter = getElement("finalLetter");

addEvent(revealFinalBtn, "click", () => {
  if (!finalLetter) return;

  const isHidden = finalLetter.hidden;
  finalLetter.hidden = !isHidden;

  revealFinalBtn.textContent = isHidden
    ? "💌 Fechar minha cartinha"
    : "💌 Abrir minha última cartinha";
});


/* =====================================================
   15. GALERIA DE LEMBRANÇAS — INDEXEDDB
===================================================== */

(function albumV2() {

  // Mantido para preservar os dados já salvos.
  const DB_NAME = "edu-ana-album-v2";
  const STORE = "memories";

  let db = null;

  /* ---------------------------------------------------
     15.1. ABRIR BANCO LOCAL
  --------------------------------------------------- */

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) {
        reject(new Error("IndexedDB indisponível"));
        return;
      }

      const request = indexedDB.open(DB_NAME, 1);

      request.onupgradeneeded = () => {
        const database = request.result;

        if (!database.objectStoreNames.contains(STORE)) {
          database.createObjectStore(STORE, {
            keyPath: "id",
            autoIncrement: true
          });
        }
      };

      request.onsuccess = () => {
        db = request.result;
        resolve(db);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }


  /* ---------------------------------------------------
     15.2. BUSCAR LEMBRANÇAS
  --------------------------------------------------- */

  function allMemories() {
    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE, "readonly")
        .objectStore(STORE)
        .getAll();

      request.onsuccess = () => {
        resolve(request.result || []);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }


  /* ---------------------------------------------------
     15.3. SALVAR LEMBRANÇA
  --------------------------------------------------- */

  function saveMemory(data) {
    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE, "readwrite")
        .objectStore(STORE)
        .add(data);

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }


  /* ---------------------------------------------------
     15.4. EXCLUIR LEMBRANÇA
  --------------------------------------------------- */

  function deleteMemory(id) {
    return new Promise((resolve, reject) => {
      const request = db
        .transaction(STORE, "readwrite")
        .objectStore(STORE)
        .delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }


  /* ---------------------------------------------------
     15.5. CRIAR PÁGINA DA GALERIA
  --------------------------------------------------- */

  const galleryPage = document.createElement("section");

  galleryPage.className = "page";
  galleryPage.dataset.title = "Nossas lembranças";

  galleryPage.innerHTML = `
    <div class="paper-page memory-page">

      <p class="kicker">
        NOSSA HISTÓRIA EM FOTOGRAFIAS
      </p>

      <h2 class="page-title">
        Nossas lembranças
      </h2>

      <div class="flourish">❦</div>

      <p class="hint-text">
        Cada fotografia guarda um pedacinho da nossa história.
        Aqui ficam os momentos que queremos guardar para sempre.
      </p>

      <div class="memory-actions">

        <button type="button" id="openMemoryBtn">
          + Adicionar lembrança ❤️
        </button>

        <button type="button" id="randomMemoryBtn">
          ✨ Lembrança surpresa
        </button>

        <button type="button" id="backupBtn">
          ↓ Fazer backup
        </button>

        <label class="restore-label">
          ↥ Restaurar backup
          <input type="file" id="restoreInput" accept=".json">
        </label>

      </div>

      <div class="memory-gallery-content">
        <h3>Momentos especiais</h3>
      </div>

    </div>
  `;


  // Cria a galeria apenas UMA vez.
  const gallery = document.createElement("section");

  gallery.className = "added-memory-gallery";

  gallery.setAttribute(
    "aria-label",
    "Lembranças adicionadas"
  );

  galleryPage
    .querySelector(".memory-gallery-content")
    .appendChild(gallery);


  /* ---------------------------------------------------
     15.6. ORGANIZAR AS PÁGINAS
  --------------------------------------------------- */

  const bookFrame = getElement("bookFrame");

  const finalPage = document.querySelector(
    '.page[data-title="Para sempre"]'
  );

  const mazePage = document.querySelector(
    '.page[data-title="Encontre o caminho até mim"]'
  );

  if (bookFrame) {

    // A galeria fica antes do labirinto.
    if (mazePage && mazePage.parentNode === bookFrame) {
      bookFrame.insertBefore(galleryPage, mazePage);

    } else if (finalPage && finalPage.parentNode === bookFrame) {
      bookFrame.insertBefore(galleryPage, finalPage);

    } else {
      bookFrame.appendChild(galleryPage);
    }

    // O labirinto fica antes da página final.
    if (
      mazePage &&
      finalPage &&
      mazePage.parentNode === bookFrame
    ) {
      bookFrame.insertBefore(mazePage, finalPage);
    }
  }


  // Atualiza a lista depois de criar a nova página.
  pages = document.querySelectorAll(".page");

  updateProgressBars();


  /* ---------------------------------------------------
     15.7. VISUALIZADOR DE FOTOS
  --------------------------------------------------- */

  function showViewer(memory) {
    const viewerImage = getElement("viewerImage");
    const viewerTitle = getElement("viewerTitle");
    const viewerCaption = getElement("viewerCaption");
    const viewerDialog = getElement("viewerDialog");

    if (!viewerDialog || !memory) return;

    if (viewerImage) {
      viewerImage.src = memory.image;
      viewerImage.alt = memory.title || "Lembrança";
    }

    if (viewerTitle) {
      viewerTitle.textContent = memory.title || "";
    }

    if (viewerCaption) {
      viewerCaption.textContent = memory.caption || "";
    }

    if (!viewerDialog.open) {
      viewerDialog.showModal();
    }
  }


  /* ---------------------------------------------------
     15.8. RENDERIZAR GALERIA
  --------------------------------------------------- */

  async function render() {
    const items = await allMemories();

    gallery.innerHTML = "";

    // Mensagem quando ainda não existem fotografias.
    if (items.length === 0) {
      gallery.innerHTML = `
        <p class="memory-empty">
          Ainda não temos lembranças adicionadas.
          Que tal guardar a primeira? ❤️
        </p>
      `;

      return;
    }

    // Cria os cartões das fotografias.
    items.forEach(memory => {
      const card = document.createElement("article");

      card.className = "memory-card";

      const image = document.createElement("img");

      image.src = memory.image;
      image.alt = memory.title || "Lembrança";

      const title = document.createElement("h4");

      title.textContent = memory.title || "";

      const caption = document.createElement("p");

      caption.textContent = memory.caption || "";

      const date = document.createElement("time");

      date.textContent = memory.date || "";

      const deleteButton = document.createElement("button");

      deleteButton.type = "button";
      deleteButton.className = "delete-memory";
      deleteButton.setAttribute(
        "aria-label",
        "Excluir lembrança"
      );

      deleteButton.textContent = "×";

      // Abre a fotografia.
      addEvent(image, "click", () => {
        showViewer(memory);
      });

      // Exclui a fotografia.
      addEvent(deleteButton, "click", async () => {
        if (!confirm("Deseja excluir esta lembrança?")) {
          return;
        }

        try {
          await deleteMemory(memory.id);
          await render();

        } catch (error) {
          console.error(error);
          alert("Não foi possível excluir esta lembrança.");
        }
      });

      card.append(
        deleteButton,
        image,
        title,
        caption,
        date
      );

      gallery.appendChild(card);
    });
  }


  /* ---------------------------------------------------
     15.9. ABRIR E FECHAR JANELAS
  --------------------------------------------------- */

  const memoryDialog = getElement("memoryDialog");

  const memoryForm = getElement("memoryForm");

  addEvent(getElement("openMemoryBtn"), "click", () => {
    if (memoryDialog && !memoryDialog.open) {
      memoryDialog.showModal();
    }
  });

  addEvent(getElement("closeMemoryBtn"), "click", () => {
    if (memoryDialog && memoryDialog.open) {
      memoryDialog.close();
    }
  });

  addEvent(getElement("closeViewerBtn"), "click", () => {
    const viewerDialog = getElement("viewerDialog");

    if (viewerDialog && viewerDialog.open) {
      viewerDialog.close();
    }
  });


  /* ---------------------------------------------------
     15.10. ADICIONAR NOVA LEMBRANÇA
  --------------------------------------------------- */

  addEvent(memoryForm, "submit", event => {
    event.preventDefault();

    const imageInput = getElement("memoryImage");
    const titleInput = getElement("memoryTitle");
    const captionInput = getElement("memoryCaption");
    const dateInput = getElement("memoryDate");

    const file = imageInput?.files?.[0];

    if (!file) {
      alert("Escolha uma foto para guardar.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Selecione um arquivo de imagem.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      alert("A foto deve ter até 8 MB.");
      return;
    }

    const title = titleInput?.value.trim() || "";

    if (!title) {
      alert("Digite um título para a lembrança.");
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => {
      alert("Não foi possível ler a imagem.");
    };

    reader.onload = async () => {
      try {
        await saveMemory({
          title,
          caption: captionInput?.value.trim() || "",
          date: dateInput?.value || "",
          image: reader.result,
          createdAt: new Date().toISOString()
        });

        memoryForm.reset();

        if (memoryDialog?.open) {
          memoryDialog.close();
        }

        await render();

        // Abre automaticamente a página da galeria.
        const galleryIndex = Array.from(pages).findIndex(
          page => page.dataset.title === "Nossas lembranças"
        );

        if (galleryIndex !== -1) {
          showPage(galleryIndex);
        }

        alert("Lembrança guardada neste navegador! ♥");

      } catch (error) {
        console.error("Erro ao salvar:", error);

        alert(
          "Não foi possível salvar. Tente uma foto menor ou verifique o armazenamento do navegador."
        );
      }
    };

    reader.readAsDataURL(file);
  });


  /* ---------------------------------------------------
     15.11. ALTERAR TEMA
  --------------------------------------------------- */

  addEvent(getElement("themeBtn"), "click", () => {
    document.body.classList.toggle("theme-light");

    localStorage.setItem(
      "album-theme",
      document.body.classList.contains("theme-light")
        ? "light"
        : "dark"
    );
  });

  if (localStorage.getItem("album-theme") === "light") {
    document.body.classList.add("theme-light");
  }


  /* ---------------------------------------------------
     15.12. LEMBRANÇA SURPRESA
  --------------------------------------------------- */

  addEvent(getElement("randomMemoryBtn"), "click", async () => {
    try {
      const items = await allMemories();

      if (items.length > 0) {
        const randomIndex = Math.floor(
          Math.random() * items.length
        );

        showViewer(items[randomIndex]);
        return;
      }

      const moments = CONFIG.moments || [];

      if (moments.length > 0) {
        const randomIndex = Math.floor(
          Math.random() * moments.length
        );

        const moment = moments[randomIndex];

        alert(
          "Uma lembrança da história de vocês: " +
          moment.title +
          " — " +
          moment.date
        );

      } else {
        alert("Adicione uma lembrança para receber uma surpresa ♥");
      }

    } catch (error) {
      console.error(error);
      alert("Não foi possível carregar suas lembranças.");
    }
  });


  /* ---------------------------------------------------
     15.13. FAZER BACKUP
  --------------------------------------------------- */

  addEvent(getElement("backupBtn"), "click", async () => {
    try {
      const items = await allMemories();

      const data = {
        format: "edu-ana-album-backup-v2",
        exportedAt: new Date().toISOString(),
        memories: items,
        theme: localStorage.getItem("album-theme") || "dark"
      };

      const blob = new Blob(
        [JSON.stringify(data)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "backup-album-gui-e-bia.json";

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);

      alert("Backup criado! Guarde o arquivo em um lugar seguro.");

    } catch (error) {
      console.error(error);
      alert("Não foi possível criar o backup.");
    }
  });


  /* ---------------------------------------------------
     15.14. RESTAURAR BACKUP
  --------------------------------------------------- */

  addEvent(getElement("restoreInput"), "change", event => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onerror = () => {
      alert("Não foi possível ler o arquivo de backup.");
      event.target.value = "";
    };

    reader.onload = async () => {
      try {
        const data = JSON.parse(reader.result);

        if (
          data.format !== "edu-ana-album-backup-v2" ||
          !Array.isArray(data.memories)
        ) {
          throw new Error("Arquivo inválido");
        }

        for (const memory of data.memories) {
          if (memory.image && memory.title) {
            await saveMemory({
              title: memory.title,
              caption: memory.caption || "",
              date: memory.date || "",
              image: memory.image,
              createdAt:
                memory.createdAt || new Date().toISOString()
            });
          }
        }

        await render();

        if (data.theme === "light" || data.theme === "dark") {
          document.body.classList.toggle(
            "theme-light",
            data.theme === "light"
          );

          localStorage.setItem("album-theme", data.theme);
        }

        alert("Backup restaurado! Lembranças foram adicionadas.");

      } catch (error) {
        console.error(error);

        alert(
          "Não foi possível restaurar: arquivo inválido ou armazenamento cheio."
        );

      } finally {
        event.target.value = "";
      }
    };

    reader.readAsText(file);
  });


  /* ---------------------------------------------------
     15.15. INICIAR GALERIA
  --------------------------------------------------- */

  openDB()
    .then(async () => {
      await render();
    })
    .catch(error => {
      console.error("Erro no IndexedDB:", error);

      const galleryError = document.createElement("p");

      galleryError.className = "memory-empty";

      galleryError.textContent =
        "Não foi possível carregar a galeria neste navegador.";

      gallery.appendChild(galleryError);
    });

})();


/* =====================================================
   16. MINIGAME — ENCONTRE O CAMINHO ATÉ MIM
===================================================== */

(() => {

  const board = getElement("mazeBoard");

  if (!board) return;

  // 0 = caminho livre
  // 1 = parede

  const maze = [
    [0, 0, 1, 0, 0, 0, 0],
    [1, 0, 1, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 0, 0, 0],
    [1, 1, 0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0]
  ];

  const start = {
    row: 0,
    col: 0
  };

  const goal = {
    row: 6,
    col: 6
  };

  let player = { ...start };
  let finished = false;

  const message = getElement("mazeMessage");
  const victory = getElement("mazeVictory");
  const restart = getElement("mazeRestart");
  const playAgain = getElement("mazePlayAgain");


  /* ---------------------------------------------------
     DESENHAR LABIRINTO
  --------------------------------------------------- */

  function drawMaze() {
    board.innerHTML = "";

    maze.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        const square = document.createElement("div");

        square.className = "maze-cell";

        if (cell === 1) {
          square.classList.add("wall");
        }

        if (
          rowIndex === player.row &&
          colIndex === player.col
        ) {
          square.classList.add("player");
          square.textContent = "👩🏻";

        } else if (
          rowIndex === goal.row &&
          colIndex === goal.col
        ) {
          square.classList.add("goal");
          square.textContent = "💗";
        }

        board.appendChild(square);
      });
    });
  }


  /* ---------------------------------------------------
     MOVIMENTAR PERSONAGEM
  --------------------------------------------------- */

  function move(direction) {
    if (finished) return;

    let row = player.row;
    let col = player.col;

    if (direction === "up") row--;
    if (direction === "down") row++;
    if (direction === "left") col--;
    if (direction === "right") col++;

    // Limites do tabuleiro
    if (
      row < 0 ||
      row >= maze.length ||
      col < 0 ||
      col >= maze[0].length
    ) {
      return;
    }

    // Paredes
    if (maze[row][col] === 1) {
      if (message) {
        message.textContent =
          "Ops! Esse caminho está bloqueado. ❤️";
      }

      return;
    }

    player.row = row;
    player.col = col;

    drawMaze();

    // Vitória
    if (
      player.row === goal.row &&
      player.col === goal.col
    ) {
      finished = true;

      if (victory) {
        victory.hidden = false;
      }

      if (message) {
        message.textContent =
          "Você chegou ao seu destino! ❤️";
      }

    } else if (message) {
      message.textContent =
        "Continue! Seu destino está esperando. 💗";
    }
  }


  /* ---------------------------------------------------
     REINICIAR JOGO
  --------------------------------------------------- */

  function resetGame() {
    player = { ...start };
    finished = false;

    if (victory) {
      victory.hidden = true;
    }

    if (message) {
      message.textContent =
        "Use as setas para encontrar seu caminho!";
    }

    drawMaze();
  }


  /* ---------------------------------------------------
     CONTROLES PARA CELULAR
  --------------------------------------------------- */

  document.querySelectorAll(".maze-control").forEach(button => {
    addEvent(button, "click", () => {
      move(button.dataset.move);
    });
  });


  /* ---------------------------------------------------
     CONTROLES PELO TECLADO
  --------------------------------------------------- */

  document.addEventListener("keydown", event => {

    const mazeIsActive = board
      .closest(".page")
      ?.classList.contains("active");

    if (!mazeIsActive) return;

    const keys = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right"
    };

    if (keys[event.key]) {
      event.preventDefault();
      move(keys[event.key]);
    }
  });


  /* ---------------------------------------------------
     BOTÕES DE REINÍCIO
  --------------------------------------------------- */

  addEvent(restart, "click", resetGame);
  addEvent(playAgain, "click", resetGame);

  resetGame();

})();


/* =====================================================
   17. INICIALIZAÇÃO FINAL
===================================================== */

// Atualiza todas as páginas, incluindo a galeria criada.
pages = document.querySelectorAll(".page");

updateProgressBars();

// Começa na capa.
showPage(0);
