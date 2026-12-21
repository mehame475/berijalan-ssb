$(document).ready(function () {
  const pdfModal = $("#pdfModal");
  const blockScreenDialog = document.querySelector("dialog#block-screen");
  const releaseBlockScreenBtn = $("#release-block-screen");

  function checkDragNDrop() {
    let isMouseDown = false;
    let isDragging = false;
    let startX, startY;
    const dragThreshold = 5; // Pixels moved before considering it a drag

    $(document).on("mousedown", function (e) {
      isMouseDown = true;
      isDragging = false;
      startX = e.pageX;
      startY = e.pageY;
    });

    $(document).on("mousemove", function (e) {
      if (!isMouseDown) {
        console.log("mouse up");
        return;
      }

      // Check if mouse moved past the threshold to avoid accidental micro-drags on click
      if (
        Math.abs(e.pageX - startX) > dragThreshold ||
        Math.abs(e.pageY - startY) > dragThreshold
      ) {
        isDragging = true;
        console.log("Dragging at:", e.pageX, e.pageY);
      }
    });

    $(document).on("mouseup", function () {
      if (isMouseDown) {
        console.log("mouse down");
        if (isDragging) {
          console.log("Drag ended");
        } else {
          console.log("Just a normal click");
        }
      }
      isMouseDown = false;
      isDragging = false;
    });
  }

  //   checkDragNDrop();

  // $('#pdfFrame').on('load', function() {
  //     console.log('Iframe and PDF finished loading!');

  //     // $(window).on("blur", function() {
  //     //     console.log("Browser window lost focus");
  //     // });

  //     $(window).on('unload', function () {
  //         console.log("unloaad")
  //     })

  //     $(document).on("visibilitychange", function() {
  //         if (document.hidden) {
  //             console.log("Tab is hidden or browser is minimized");
  //         } else {
  //             console.log("Tab is active again");
  //         }
  //     })

  //     $(document).on("mouseleave", function(e) {
  //         // Check if the mouse exited any edge of the viewport
  //         if (e.clientY <= 0 || e.clientX <= 0 || e.clientX >= $(window).width() || e.clientY >= $(window).height()) {
  //             console.log("Mouse left the browser window");
  //         }
  //     });
  //     // Add your post-load logic here (e.g., hide a loading spinner)
  // });

  $("#pdfFrame").on("load", function () {});

  $("#pdfModal").on("dialogclose", function (event, ui) {
    console.log("Dialog tertutup!");
  });

  function isDialogOpen(selector) {
    return selector.open;
  }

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

  //   document.addEventListener("keydown", onKeyDown, false);

  //   function onKeyDown(e) {
  //     var x = e.keyCode;

  //     console.log(x);
  //   }

  //   document.addEventListener("mouseover", function () {
  //     console.log("mouse over");
  //   });

  //   window.addEventListener("mouseout", function () {
  //     console.log("mouseout");

  //     // const activeEl = document.activeElement;
  //     // if (
  //     //   activeEl &&
  //     //   activeEl.tagName === "IFRAME" &&
  //     //   pdfModal.contains(activeEl)
  //     // ) {
  //     //   return;
  //     // }

  //     // const isPdfOpen =
  //     //   pdfModal instanceof jQuery ? pdfModal[0].open : pdfModal.open;

  //     // console.log(isPdfOpen)

  //     // if (isPdfOpen) {
  //     //   blockScreenDialog.showModal();
  //     // }
  //   });

  document.addEventListener("keyup", function (event) {
    // Mengecek tombol PrintScreen (standar modern & fallback keyCode 44)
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
