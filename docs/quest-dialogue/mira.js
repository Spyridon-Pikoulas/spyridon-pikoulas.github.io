(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const offer = byId("offer");
  const accept = byId("accept");
  const decline = byId("decline");
  const download = byId("download");
  const restart = byId("restart");
  const feedback = byId("feedback");

  const answer = {
    declined: "Another time, then.",
    accepted: "Thank you! It's silver, you can't miss it.",
    waiting: "Any luck by the well?",
    thanks: "You found it! Thank you."
  };

  function script() {
    return `speaker Mira: Mira
if Ring is completed -> thanks
if Ring is active -> waiting
Mira: ${offer.value}
* ${accept.value} -> yes
* ${decline.value}
Mira: ${answer.declined}
end

== yes
do start Ring
Mira: ${answer.accepted}
end

== waiting
Mira: ${answer.waiting}
end

== thanks
Mira: ${answer.thanks}
`;
  }

  function problem(text) {
    if (!text.replace(/\p{Cf}/gu, "").trim()) return "Write a line here.";
    if (/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(text))
      return "Remove line breaks, tabs or control characters.";
    if (text !== text.trim()) return "Remove spaces at the start or end. Unreal trims them.";
    if (text.includes("->")) return "Remove the arrow (->). It changes where the reply goes.";
    if (/&(?:quot|lt|gt|amp);/.test(text)) return "Remove HTML entities. Unreal can display them as different characters.";
    if (/[{}<>|]/.test(text)) return "Remove { } < > or |. Variables, styles and voice cues need the full script editor.";
    return "";
  }

  function valid() {
    let first;
    for (const field of [offer, accept, decline]) {
      const error = problem(field.value);
      field.setAttribute("aria-invalid", String(Boolean(error)));
      byId(field.id + "-error").textContent = error;
      if (error && !first) first = field;
    }
    download.disabled = Boolean(first);
    feedback.textContent = first ? first.labels[0].textContent + " — " + problem(first.value) : "";
    return !first;
  }

  function show(scene, focus = true) {
    const ready = valid();
    const actions = byId("actions");
    actions.replaceChildren();
    restart.disabled = scene === "offer";
    byId("speaker").textContent = scene === "found" ? "At the well" : "Mira";
    byId("state").textContent = "Ring · " + ({
      offer: "Not started", declined: "Not started", accepted: "Active",
      waiting: "Active", found: "Completed", thanks: "Completed"
    })[scene];

    function action(text, next) {
      const button = document.createElement("button");
      button.textContent = text;
      button.dir = "auto";
      button.onclick = () => show(next);
      actions.append(button);
    }

    byId("line").textContent = answer[scene] ?? offer.value;
    if (!ready) {
      byId("line").textContent = "Check your text to play and download.";
    } else if (scene === "offer") {
      action(accept.value, "accepted");
      action(decline.value, "declined");
    } else if (scene === "declined") {
      action("Talk to Mira again", "offer");
    } else if (scene === "accepted" || scene === "waiting") {
      if (scene === "accepted") action("Talk to Mira again", "waiting");
      action("Find the ring at the well", "found");
    } else if (scene === "found") {
      byId("line").textContent = "You found Mira’s silver ring.";
      action("Return to Mira", "thanks");
    }
    if (focus) byId("speech").focus();
  }

  for (const field of [offer, accept, decline]) {
    field.addEventListener("input", () => show("offer", false));
  }
  restart.onclick = () => show("offer");
  download.onclick = () => {
    if (!valid()) return;
    const file = new Blob([script()], {type: "text/plain;charset=utf-8"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Mira.qds";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    feedback.textContent = "Look for Mira.qds in your downloads.";
  };
  show("offer", false);
  byId("exercise").hidden = false;
  function openSample() {
    if (location.hash === "#try-mira") byId("try-mira").open = true;
  }
  openSample();
  addEventListener("hashchange", openSample);
})();
