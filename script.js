const dialogText = document.querySelector(".dialog p");

const noteModal = document.querySelector("#noteModal");
const lockModal = document.querySelector("#lockModal");
const closeButtons = document.querySelectorAll(".modal__close");

const hotspots = document.querySelectorAll(".hotspot");
const slots = document.querySelectorAll(".slot");

const lockDisplay = document.querySelector("#lockDisplay");
const lockButtons = document.querySelectorAll(".lock__buttons button");

let enteredCode = "";

let secretUnlocked = false;
let hasKey = false;
let hasScrewdriver = false;
let chestOpened = false;
let ventOpened = false;
let finalCodeFound = false;

let selectedItem = null;

function say(text) {
  dialogText.textContent = text;
}

function openModal(modal) {
  modal.classList.remove("hidden");
}

function closeModals() {
  document.querySelectorAll(".modal").forEach(modal => {
    modal.classList.add("hidden");
  });
}

function addItemToInventory(itemName, imageSrc, altText) {
  const emptySlot = [...slots].find(slot => !slot.hasChildNodes());

  if (!emptySlot) {
    say("Инвентарь полон. Я и так не понял, куда это класть.");
    return;
  }

  const img = document.createElement("img");
  img.src = imageSrc;
  img.alt = altText;
  img.classList.add("inventory-item");
  img.dataset.item = itemName;

  img.addEventListener("click", () => {
    selectedItem = itemName;

    document.querySelectorAll(".inventory-item").forEach(item => {
      item.classList.remove("selected");
    });

    img.classList.add("selected");

    if (itemName === "key") {
      say("Выбран ключ. Теперь главное — понять, куда его тыкать.");
    }

    if (itemName === "screwdriver") {
      say("Выбрана отвёртка. Я почти мастер на все руки.");
    }
  });

  emptySlot.appendChild(img);
}

function showSecondNote() {
  const secondNoteModal = document.createElement("div");
  secondNoteModal.className = "modal";

  secondNoteModal.innerHTML = `
    <div class="modal__content">
      <button class="modal__close">×</button>
      <img src="./assets/note-2.png" alt="Вторая записка">
    </div>
  `;

  document.body.appendChild(secondNoteModal);

  secondNoteModal.querySelector(".modal__close").addEventListener("click", () => {
    secondNoteModal.remove();
  });
}

function updateLockDisplay() {
  lockDisplay.textContent = enteredCode.padEnd(4, "0");
}

function checkCode() {
  if (enteredCode === "1023") {
    secretUnlocked = true;
    closeModals();
    say("Что-то щёлкнуло за картиной... Я не понял, но звучит важно.");
  } else if (enteredCode === "0004" && finalCodeFound) {
    closeModals();
    say("Дверь открылась! Я всё понял. Ну... понял, что можно выйти.");
    setTimeout(() => {
      alert("Победа! Глупи мальчик спасён.");
    }, 500);
  } else if (enteredCode === "0004" && !finalCodeFound) {
    say("Код вроде правильный... но я ещё не знаю, откуда он. Подозрительно.");
  } else {
    say("Не подходит. Цифры снова меня победили.");
  }

  enteredCode = "";
  updateLockDisplay();
}

lockButtons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      enteredCode = "";
      updateLockDisplay();
      return;
    }

    if (value === "OK") {
      checkCode();
      return;
    }

    if (enteredCode.length < 4) {
      enteredCode += value;
      updateLockDisplay();
    }
  });
});

hotspots.forEach(hotspot => {
  hotspot.addEventListener("click", () => {
    const object = hotspot.dataset.object;

    if (object === "note") {
      openModal(noteModal);
      say("О, записка. Сейчас я точно всё пойму. Наверное.");
    }

    if (object === "mirror") {
      say("В зеркале написано 3201... Значит наоборот — 1023? Я гений?");
    }

    if (object === "door") {
      if (selectedItem === "key") {
        say("Ключ не подходит к двери. Ну конечно. Было бы слишком просто.");
        return;
      }

      openModal(lockModal);
      say("Так, дверь с кодовым замком. Я уже устал думать.");
    }

    if (object === "picture") {
      if (!secretUnlocked) {
        say("Картина висит странно, но не двигается. Может, нужен какой-то код?");
        return;
      }

      if (!hasKey) {
        hasKey = true;
        addItemToInventory("key", "./assets/key.png", "Ключ");
        say("За картиной тайник! Там ключ. Я понял... нет, не понял.");
      } else {
        say("Тайник уже пустой. Картина больше ничего не даёт.");
      }
    }

    if (object === "chest") {
      if (selectedItem !== "key") {
        say("Сундук закрыт. Кажется, нужен ключ. Прям неожиданность.");
        return;
      }

      if (!chestOpened) {
        chestOpened = true;
        hasScrewdriver = true;
        addItemToInventory("screwdriver", "./assets/otv.png", "Отвёртка");
        say("Сундук открылся! Внутри отвёртка. Я теперь технический специалист.");
      } else {
        say("Сундук уже открыт. Там пусто, как в моей голове.");
      }
    }

    if (object === "vent") {
      if (selectedItem !== "screwdriver") {
        say("Вентиляция прикручена. Руками не открутить. Я пробовал взглядом.");
        return;
      }

      if (!ventOpened) {
        ventOpened = true;
        finalCodeFound = true;
        showSecondNote();
        say("Я открутил вентиляцию! Там записка с финальным кодом.");
      } else {
        say("Вентиляция уже открыта. Там была записка. Очень подозрительная.");
      }
    }
  });
});

closeButtons.forEach(button => {
  button.addEventListener("click", closeModals);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModals();
  }
});