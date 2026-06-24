const STORAGE_KEY = "restInPanMemorialsV2";
const OLD_STORAGE_KEY = "restInPanMemorials";
const REMOVED_DISH_NAMES = ["microwave coffee"];

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  migrateOldMemorials();

  if (page === "report") {
    initReportPage();
  }

  if (page === "memorial") {
    initMemorialPage();
  }

  if (page === "detail") {
    initDetailPage();
  }
});

function readMemorials() {
  migrateOldMemorials();

  try {
    const storedRecords = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const records = Array.isArray(storedRecords) ? storedRecords : [];
    const cleanedRecords = removeDeletedMemorials(records);

    if (cleanedRecords.length !== records.length) {
      saveMemorials(cleanedRecords);
    }

    return cleanedRecords.sort((a, b) => {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  } catch {
    return [];
  }
}

function saveMemorials(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function removeDeletedMemorials(records) {
  return records.filter((record) => {
    const name = String(record.name || "").trim().toLowerCase();
    return !REMOVED_DISH_NAMES.includes(name);
  });
}

function migrateOldMemorials() {
  const oldRecords = localStorage.getItem(OLD_STORAGE_KEY);

  if (!oldRecords) {
    return;
  }

  try {
    const parsedRecords = JSON.parse(oldRecords);
    const recordsToKeep = Array.isArray(parsedRecords) ? parsedRecords.slice(1) : [];

    if (recordsToKeep.length && !localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recordsToKeep));
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  localStorage.removeItem(OLD_STORAGE_KEY);
}

function initReportPage() {
  const form = document.querySelector("#incidentForm");
  const photoInput = document.querySelector("#dishPhoto");
  const previewBox = document.querySelector("#photoPreviewBox");
  const previewImage = document.querySelector("#photoPreview");
  let storedPhoto = "";

  photoInput.addEventListener("change", async () => {
    const file = photoInput.files && photoInput.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      photoInput.value = "";
      return;
    }

    storedPhoto = await resizeImageFile(file);
    previewImage.src = storedPhoto;
    previewBox.classList.add("has-image");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#dishName").value.trim();
    const date = document.querySelector("#deathDate").value.trim();
    const witness = document.querySelector("#witnessStatement").value.trim();
    const cause = document.querySelector("input[name='cause']:checked");

    if (!name) {
      alert("Please enter the deceased dish name.");
      return;
    }

    if (!storedPhoto) {
      alert("Please choose a photograph.");
      return;
    }

    const records = readMemorials();
    records.unshift({
      id: String(Date.now()),
      name,
      date: date || "Unknown",
      cause: cause ? cause.value : "Unknown Circumstances",
      witness: witness || "No witness statement was recorded.",
      photo: storedPhoto,
      createdAt: new Date().toISOString()
    });

    saveMemorials(records);
    window.location.href = "memorial.html";
  });
}

function initMemorialPage() {
  const gallery = document.querySelector("#gallery");
  const records = readMemorials();
  const firstExample = gallery.firstElementChild;
  const uploadedPhotos = document.createDocumentFragment();

  records.forEach((record) => {
    const link = document.createElement("a");
    link.className = "photo-frame";
    link.href = `egg.html?id=${encodeURIComponent(record.id)}`;

    const image = document.createElement("img");
    image.src = record.photo;
    image.alt = record.name;

    link.appendChild(image);
    uploadedPhotos.appendChild(link);
  });

  gallery.insertBefore(uploadedPhotos, firstExample);
}

function initDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const recordId = params.get("id");
  const example = params.get("example");
  const records = readMemorials();
  const record = records.find((item) => item.id === recordId);
  const detail = record || getExampleDetail(example);

  document.querySelector("#detailName").textContent = `[ ${detail.name} ]`;
  document.querySelector("#detailDate").textContent = detail.date;
  document.querySelector("#detailCause").textContent = detail.cause;
  document.querySelector("#detailWitness").textContent = detail.witness;
  document.querySelector("#detailStory").textContent = detail.story;
  document.querySelector("#detailImage").src = detail.photo;
  document.querySelector("#detailImage").alt = detail.name;
}

function getExampleDetail(example) {
  const examples = {
    burning: {
      name: "Burning Pan",
      date: "2025.06.03",
      cause: "Burned Beyond Recognition",
      witness: "The smoke arrived before dinner did.",
      story: "This dish gave everything it had and then slightly more than that.",
      photo: "assets/images/burning-pan.png"
    },
    brownie: {
      name: "Tray of Brownie",
      date: "2025.06.14",
      cause: "Recipe Negligence",
      witness: "It resisted the spoon with its final strength.",
      story: "A dessert with high hopes entered the oven and did not return unchanged.",
      photo: "assets/images/brownie.png"
    },
    toast: {
      name: "Burnt Toast",
      date: "2025.06.27",
      cause: "Burned Beyond Recognition",
      witness: "The toaster was silent. Too silent.",
      story: "Once golden in possibility, it crossed the line into legend.",
      photo: "assets/images/burnt-toast.png"
    },
    egg: {
      name: "Boiled Egg",
      date: "2025.02.10",
      cause: "Overcooked",
      witness: "Before I knew it, it looked like this.",
      story: "Boiled Egg began its journey with promise and optimism. Sadly, unforeseen circumstances brought that journey to an untimely end.",
      photo: "assets/images/boiled-egg.png"
    }
  };

  return examples[example] || examples.egg;
}

function resizeImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxSide = 1200;
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };

      image.onerror = reject;
      image.src = reader.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
