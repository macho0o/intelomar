const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector("#mobile-menu");

menuButton?.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelector("#lookup-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#lookup-input");
  const results = document.querySelector("#profile-results");
  const title = document.querySelector("#results-title");
  const help = document.querySelector("#results-help");
  const username = input?.value.trim().replace(/^@/, "");

  if (!input || !results || !title || !help) {
    return;
  }

  results.replaceChildren();
  if (!username || !/^[a-zA-Z0-9._-]{1,64}$/.test(username)) {
    title.textContent = "Enter a valid username";
    help.textContent = "Use 1–64 letters, numbers, periods, underscores, or hyphens.";
    input.focus();
    return;
  }

  const handle = encodeURIComponent(username);
  const profiles = [
    { name: "Instagram", url: `https://www.instagram.com/${handle}/` },
    { name: "X", url: `https://x.com/${handle}` },
    { name: "TikTok", url: `https://www.tiktok.com/@${handle}` },
    { name: "Reddit", url: `https://www.reddit.com/user/${handle}/` },
    { name: "YouTube", url: `https://www.youtube.com/@${handle}` },
    { name: "Snapchat · profile", url: `https://www.snapchat.com/add/${handle}` },
  ];

  title.textContent = `Profile links for @${username}`;
  help.textContent = "These links use the same username on each site. Open them to check availability; matches are not verified or confirmed as the same person.";

  for (const profile of profiles) {
    const link = document.createElement("a");
    link.className = "profile-link";
    link.href = profile.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const label = document.createElement("span");
    label.textContent = profile.name;
    const external = document.createElement("span");
    external.className = "external";
    external.textContent = "↗";
    external.setAttribute("aria-hidden", "true");

    link.append(label, external);
    results.append(link);
  }

  const searchLink = document.createElement("a");
  searchLink.className = "profile-link web-search-link";
  searchLink.href = `https://www.google.com/search?q=${encodeURIComponent(`site:snapchat.com/add ${username}`)}`;
  searchLink.target = "_blank";
  searchLink.rel = "noopener noreferrer";

  const searchLabel = document.createElement("span");
  searchLabel.textContent = "Search public Snapchat results with Google";
  const searchIcon = document.createElement("span");
  searchIcon.className = "external";
  searchIcon.textContent = "↗";
  searchIcon.setAttribute("aria-hidden", "true");
  searchLink.append(searchLabel, searchIcon);
  results.append(searchLink);
});
