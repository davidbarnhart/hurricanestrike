// Settings for the Ruffle Flash emulator.
window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
  allowScriptAccess: true,   // the movies open worksheets and mini-labs with javascript: links
  openUrlMode: "allow",
  autoplay: "on",
  unmuteOverlay: "visible",  // browsers require one click before sound can play
  splashScreen: false
};

// Two mini-games ask the page to close itself using Flash's "FSCommand".
window.addEventListener("load", function () {
  document.querySelectorAll("ruffle-object, ruffle-embed").forEach(function (player) {
    player.ruffle().addFSCommandHandler(function (command) {
      if (command === "closeMe" && !confirm("Exit Danger Zone?")) return;
      if (command === "closeMe" || command === "exit") window.close();
    });
  });
});
