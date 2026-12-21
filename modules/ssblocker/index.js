$(document).ready(function () {
  const pdfModal = $("#pdfModal");
  const blockScreenDialog = document.querySelector("dialog#block-screen");
  const releaseBlockScreenBtn = $("#release-block-screen");

  function showBlockScreen() {
    const activeEl = document.activeElement;
    if (
      activeEl &&
      activeEl.tagName === "IFRAME" &&
      pdfModal.contains(activeEl)
    ) {
      return;
    }

    const isPdfOpen =
      pdfModal instanceof jQuery ? pdfModal[0].open : pdfModal.open;

    if (isPdfOpen) {
      blockScreenDialog.showModal();
    }
  }

  // user out of window
  $(window).on("blur", function () {
    showBlockScreen();
  });

  $(releaseBlockScreenBtn).on("click", function () {
    blockScreenDialog.close();
  });

  // keyboard blocker
  document.addEventListener("keyup", function (event) {
    // console.log(event.key);
    // console.log(event.code);
    // console.log(event.keyCode);
    // console.log(event.altKey);
    // console.log(event.unicode);
    const blockedKeys = ["PrintScreen", "Meta"];

    const blockedCodes = ["PrintScreen", "MetaLeft", "MetaRight"];

    const blockedKeyCodes = [44];

    const isMetaBlocked =
      blockedCodes.some((bc) => bc.toLowerCase() === "meta") ||
      blockedKeys.some((bk) => bk.toLowerCase() === "meta");

    if (
        blockedKeys.includes(event.key) || 
        blockedCodes.includes(event.code) ||
        blockedKeyCodes.includes(event.keyCode) ||
        event.metaKey === isMetaBlocked
    ) {
      showBlockScreen();
    }
  });
});
