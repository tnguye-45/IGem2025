function setText(id, value) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = value;
  }
}

function sanitize(value) {
  return String(value || "").replace(/[<>]/g, "").trim();
}

function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    name: sanitize(params.get("name")) || "Alex Mercer",
    unit: sanitize(params.get("unit")) || "3rd Volunteer Company",
    ref: sanitize(params.get("ref")) || "FILM-2026-001",
  };
}

function formatDate() {
  const now = new Date();
  return now.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function initLetterPage() {
  const hasLetterFields = document.getElementById("recipientName");
  if (!hasLetterFields) {
    return;
  }

  const data = getQueryParams();
  setText("recipientName", data.name);
  setText("salutationName", data.name);
  setText("unitName", data.unit);
  setText("bodyUnit", data.unit);
  setText("refId", data.ref);
  setText("issueDate", formatDate());
}

initLetterPage();
