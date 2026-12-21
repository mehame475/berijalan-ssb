$(document).ready(function () {
  const pdfModal = $("#pdfModal");
  const blockScreenDialog = document.querySelector("dialog#block-screen");
  const releaseBlockScreenBtn = $("#release-block-screen");

  $(window).on("blur", function () {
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
  });

  $(releaseBlockScreenBtn).on("click", function () {
    blockScreenDialog.close();
  });

  document.addEventListener("keyup", function (event) {
    if (
      event.key === "PrintScreen" ||
      event.code === "PrintScreen" ||
      event.keyCode === 44
    ) {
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
  });
});
