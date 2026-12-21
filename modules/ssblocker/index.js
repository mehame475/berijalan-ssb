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

  $(window).on("blur", function () {
    showBlockScreen()
  });

  $(releaseBlockScreenBtn).on("click", function () {
    blockScreenDialog.close();
  });

  document.addEventListener("keyup", function (event) {
    console.log(event.key)
    console.log(event.code)
    console.log(event.keyCode)
    console.log(event.altKey)
    if (
      event.key === "PrintScreen" ||
      event.code === "PrintScreen" ||
      event.keyCode === 44
    ) {
        showBlockScreen();
    }
  });
});
