const zones = [
{ label: "Saheeli Rai", top:2.4, left:0.7, width:7.4, height:15.1,image:"https://cards.scryfall.io/large/front/b/0/b09eed2a-bfa5-41a7-9dfa-f462148be474.jpg?1740185729"},
{ label: "Basri Ket (qui a remporté la course d'Aetherdrift)", top:10.6, left:8.7, width:8.2, height:10.9,image:"https://cards.scryfall.io/large/front/2/c/2ca2334d-6da2-4c8c-9364-53b41216e95a.jpg?1740186147"},
{ label: "Zurgo Brisecasque", top:22.3, left:0.2, width:11.8, height:18.7,image:"https://cards.scryfall.io/large/front/6/0/60ba1860-c1c5-4497-886a-3c9708367eec.jpg?1744555117"},
{ label: "Elspeth Tirel", top:42.3, left:0.1, width:7.6, height:22.2,image:"https://cards.scryfall.io/large/front/b/5/b55b9963-28c1-4685-af82-7b7c456b9983.jpg?1744674176"},
{ label: "Narset", top:33.2, left:12.1, width:6, height:21.3,image:"https://cards.scryfall.io/large/front/b/b/bb7f087e-cced-4ab7-b89f-902d20fbcafe.jpg?1744678567"},
{ label: "Shiko", top:38.9, left:18.8, width:6.4, height:9,image:"https://cards.scryfall.io/large/front/d/b/db8716ed-3b84-433f-bc3d-5d59b09c85c9.jpg?1744678893"},
{ label: "Passaurouge", top:0.3, left:22.1, width:7.6, height:6.1,image:"https://cards.scryfall.io/large/front/d/5/d5eb1947-c2fc-460e-98c9-dd838ee54d79.jpg?1740193558"},
{ label: "Jace Beleren", top:20.9, left:24.3, width:7.2, height:22.7,image:"https://cards.scryfall.io/large/front/b/8/b84f73b6-0483-4714-8e0a-6520f7a4b722.jpg?1740189107"},
{ label: "Ugin", top:58.3, left:17.6, width:4.3, height:9.4,image:"https://cards.scryfall.io/large/front/1/a/1a47aaa1-de2c-47a1-99ce-08d093ab4fab.jpg?1744673986"},
{ label: "Eshki Griffedragon", top:46.5, left:22.9, width:24, height:14.6,image:"https://cards.scryfall.io/large/front/7/6/76d8e967-f5aa-40f3-be50-6eafb4e8c82f.jpg?1744677980"},
{ label: "Sarkhan Vol", top:68.8, left:5.5, width:10.2, height:21.3,image:"https://cards.scryfall.io/large/front/f/5/f5a61ef0-7b59-4598-a1cd-505ca50368fe.jpg?1744676608"},
{ label: "Tezzeret", top:3.4, left:33.5, width:9.4, height:16.2,image:"https://cards.scryfall.io/large/front/e/3/e317d466-d6f5-4cd9-8ae2-2a832af79f23.jpg?1762511945"},
{ label: "Liliana Vess", top:19.7, left:39.4, width:7, height:22.2,image:"https://cards.scryfall.io/large/front/7/2/72b483ff-b727-4e7b-8c36-1790ac8b3597.jpg?1663237767"},
{ label: "Porteur de gloire", top:0, left:43.6, width:16.5, height:16.9,image:"https://cards.scryfall.io/large/front/a/5/a5dad029-6000-4e5b-a895-7cf768ce3730.jpg?1744674048"},
{ label: "Voix de la victoire", top:17.8, left:46.9, width:11.4, height:13.8,image:"https://cards.scryfall.io/large/front/a/f/af081a0f-da66-4429-819a-4495c9403ab3.jpg?1744674651"},
{ label: "Pia Nalaar", top:32.6, left:53.1, width:9.3, height:19,image:"https://cards.scryfall.io/large/front/4/0/409eb4f6-4658-4c22-ab0f-0f1beee64a4a.jpg?1740185701"},
{ label: "Chien pirateur de code", top:17.2, left:58.8, width:10.8, height:6.5,image:"https://cards.scryfall.io/large/front/3/0/305a3630-1c52-449d-a98b-06c5556f4379.jpg?1762512433"},
{ label: "Syr Vondam", top:24.2, left:62.2, width:11, height:15.7,image:"https://cards.scryfall.io/large/front/c/5/c5155974-7060-4565-9970-6a3ccb76f24a.jpg?1762514334"},
{ label: "Chandra Nalaar", top:41.6, left:68, width:8.8, height:19.2,image:"https://cards.scryfall.io/large/front/1/1/11f9b98e-48a1-491e-bdab-6e94e4ec747a.jpg?1739031957"},
{ label: "Mu Yanling", top:52.2, left:48.5, width:11.8, height:21.3,image:"https://cards.scryfall.io/large/front/d/c/dcf2edfa-0d7f-45ca-add7-c66cae24e4a0.jpg?1740188348"},
{ label: "Nissa Revane", top:52.2, left:60.9, width:7.3, height:20.3,image:"https://cards.scryfall.io/large/front/1/f/1fc83d6d-6b05-46d4-9e30-3ef9b55d6de3.jpg?1740185948"},
{ label: "Ketramose", top:71.4, left:45.5, width:5.3, height:9.8,image:"https://cards.scryfall.io/large/front/d/f/dfa2587f-b345-4178-a395-fecdb573601e.jpg?1740193390"},
{ label: "Sami", top:33.3, left:80.8, width:9.5, height:19.7,image:"https://cards.scryfall.io/large/front/f/0/f07ec788-ffab-48c8-8d32-82afbf6b65d9.jpg?1762514298"},
{ label: "Alpharael", top:25.4, left:90.8, width:7.7, height:20.3,image:"https://cards.scryfall.io/large/front/f/f/ff18e1a0-514d-43e9-9a04-84e5ab927214.jpg?1762512891"},
{ label: "Rapine", top:62.8, left:74.8, width:8.9, height:12,image:"https://cards.scryfall.io/large/front/9/e/9e0754f2-8ede-45bb-a95d-3d799f1b73dd.jpg?1740193446"},
{ label: "Capitaine Beuglard", top:46.7, left:90.5, width:9.4, height:26.4,image:"https://cards.scryfall.io/large/front/a/f/af14b076-9f0f-46ed-a296-c0a5dd3a4688.jpg?1740193091"},
{ label: "Frimas", top:74.6, left:86, width:13.6, height:20.7,image:"https://cards.scryfall.io/large/front/d/7/d77b386b-5bc3-4642-8853-c3f592df72a1.jpg?1740193741"},
{ label: "L'Étincelle Éthérique (la récompense des gagnants de la courses d'Aetherdrift, elle permettait de devenir planeswalker)", top:74.9, left:69.9, width:5.4, height:10.1,image:"https://cards.scryfall.io/large/front/d/c/dc6c23a7-5298-4dfe-865f-7d3775571f14.jpg?1740193798"},
{ label: "Sab-Sunen", top:82.8, left:75.4, width:4.1, height:8.5,image:"https://cards.scryfall.io/large/front/e/e/eefe4e3f-f5e6-4a97-ab32-8eb7c79d566b.jpg?1740193615"},
{ label: "Zahur (qui a remporté la course d'Aetherdrift)", top:6.7, left:17.2, width:13, height:11.3,image:"https://cards.scryfall.io/large/front/6/7/67d120e8-cb94-427e-b2cc-d5ee8484e148.jpg?1740193761"},
{ label: "Ouroboroïde", top:91.3, left:14.1, width:10.2, height:8.7,image:"https://cards.scryfall.io/large/front/e/2/e2bb4e5c-03ff-4b61-87e0-e8d42b1b035c.jpg?1762514131"},
{ label: "L'ombre de Nicol Bolas", top:85.8, left:26, width:16.7, height:14.2,image:"https://cards.scryfall.io/large/front/2/f/2fcfca00-8803-4db0-b6e9-073dced8a112.jpg?1730249873"},

];

const scene = document.getElementById("scene");
const tooltip = document.getElementById("tooltip");
const imageOverlay = document.getElementById("image-overlay");

zones.forEach(z => {
  const el = document.createElement("div");
  el.className = "zone";

  // POSITION ET TAILLE (OBLIGATOIRE)
  el.style.top = z.top + "%";
  el.style.left = z.left + "%";
  el.style.width = z.width + "%";
  el.style.height = z.height + "%";

  // TOOLTIP
el.addEventListener("mouseenter", () => {
  tooltip.textContent = z.label;
  tooltip.style.display = "block";

  // Image
  imageOverlay.style.display = "block";
  imageOverlay.innerHTML = "";

  const img = document.createElement("img");
  img.src = z.image;
  imageOverlay.appendChild(img);

  // Dimensions scène
  const sceneRect = scene.getBoundingClientRect();

  // Position zone en pixels
  const zoneLeftPx = (z.left / 100) * sceneRect.width;
  const zoneTopPx  = (z.top / 100) * sceneRect.height;
  const zoneWidthPx = (z.width / 100) * sceneRect.width;

  // On force le calcul de la taille de l’overlay
  requestAnimationFrame(() => {
    const overlayRect = imageOverlay.getBoundingClientRect();

    let leftPx = zoneLeftPx + zoneWidthPx + 10; // à droite par défaut

    // 🔥 SI ÇA DÉPASSE À DROITE → ON PASSE À GAUCHE
    if (leftPx + overlayRect.width > sceneRect.width) {
      leftPx = zoneLeftPx - overlayRect.width - 10;
    }

if (zoneTopPx + overlayRect.height > sceneRect.height) {
  imageOverlay.style.top =
    sceneRect.height - overlayRect.height - 10 + "px";
}

    imageOverlay.style.left = leftPx + "px";
    imageOverlay.style.top  = zoneTopPx + "px";
  });
});


  el.addEventListener("mousemove", e => {
    tooltip.style.left = e.pageX + 10 + "px";
    tooltip.style.top = e.pageY + 10 + "px";
  });

  el.addEventListener("mouseleave", () => {
    tooltip.style.display = "none";
    imageOverlay.style.display = "none"; // Cache l'image au survol
  });

  scene.appendChild(el);
});