const $ = id => document.getElementById(id);
const says = ["Great day!", "Good mood.", "Normal day.", "Not the best day.", "Everything is annoying!", "Sad. Let's hug."];
says.forEach((text, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", text);
  b.innerHTML = `<img src="assets/moods/${i + 1}.png" alt="">`;
  b.onclick = () => {
    [...$("moods").children].forEach(x => x.setAttribute("aria-pressed", x === b));
    $("say").textContent = text;
  };
  $("moods").append(b);
});

const versions = window.VERSIONS || [];
const url = v => v.url || "versions/" + encodeURIComponent(v.file);
const name = v => v.file || decodeURIComponent(v.url.split("/").pop());
if (!versions.length) {
  $("info").textContent = "No versions available yet. They will be added soon.";
} else {
  $("latest").hidden = false;
  $("latest").href = url(versions[0]);
  $("info").textContent = [name(versions[0]), versions[0].size].filter(Boolean).join(", ");
}
versions.forEach((v, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<a class="row" download><img src="assets/banners/${i % 6 + 1}.png" alt=""><span><b></b><small></small></span></a>`;
  li.querySelector("a").href = url(v);
  li.querySelector("b").textContent = name(v);
  li.querySelector("small").textContent = [v.date, v.size].filter(Boolean).join(", ");
  $("list").append(li);
});
