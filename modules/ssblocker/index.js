$(document).ready(function() {
    // $('button').on('click', function() {
    //     $('#pdfModal').on('load', function() {
    //         console.log('loaded')
    //     })
    // })

    function checkDragNDrop() {
        let isMouseDown = false;
        let isDragging = false;
        let startX, startY;
        const dragThreshold = 5; // Pixels moved before considering it a drag

        $(document).on("mousedown", function(e) {
            isMouseDown = true;
            isDragging = false;
            startX = e.pageX;
            startY = e.pageY;
        });

        $(document).on("mousemove", function(e) {
            if (!isMouseDown) return;

            // Check if mouse moved past the threshold to avoid accidental micro-drags on click
            if (Math.abs(e.pageX - startX) > dragThreshold || Math.abs(e.pageY - startY) > dragThreshold) {
                isDragging = true;
                console.log("Dragging at:", e.pageX, e.pageY);
            }
        });

        $(document).on("mouseup", function() {
            if (isMouseDown) {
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

    $('#pdfFrame').on('load', function() {
        console.log('Iframe and PDF finished loading!');

        // $(window).on("blur", function() {
        //     console.log("Browser window lost focus");
        // });

        $(window).on('unload', function () {
            console.log("unloaad")
        })

        $(document).on("visibilitychange", function() {
            if (document.hidden) {
                console.log("Tab is hidden or browser is minimized");
            } else {
                console.log("Tab is active again");
            }
        })

        $(document).on("mouseleave", function(e) {
            // Check if the mouse exited any edge of the viewport
            if (e.clientY <= 0 || e.clientX <= 0 || e.clientX >= $(window).width() || e.clientY >= $(window).height()) {
                console.log("Mouse left the browser window");
            }
        });
        // Add your post-load logic here (e.g., hide a loading spinner)
    });

    $(window).on("blur", function() {
        // console.log(document.activeElement)
        // console.log(document.querySelector('iframe'))
    
        if (document.activeElement === document.querySelector('iframe')) {
            console.log('clicked on iframe')
        } else {
            $('#block-screen').show();
        }
        console.log("Browser window lost focus");
    });

    $(window).on("focus", function() {
        $('#block-screen').hide();
        console.log("Browser window on focus")
    })

    checkDragNDrop();
})
