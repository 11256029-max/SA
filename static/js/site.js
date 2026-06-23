// site.js - small UI helpers
document.addEventListener('DOMContentLoaded', function(){
    // Initialize AOS if present
    if(window.AOS){ AOS.init({ duration: 650, once: true, easing: 'ease-out-cubic' }); }

    // Ensure Bootstrap carousels with data-bs-ride attribute start
    var carousels = document.querySelectorAll('.carousel[data-bs-ride]');
    carousels.forEach(function(c){
        // no-op: bootstrap auto init via data attributes when bundle loaded
    });

    /* Horizontal drag-to-scroll and wheel-to-horizontal for .books-scroll-wrapper or .scroll-wrapper */
    var booksWrappers = document.querySelectorAll('.books-scroll-wrapper, .scroll-wrapper');
    booksWrappers.forEach(function(wrapper){
        var isDown = false, startX, scrollLeft;
        wrapper.addEventListener('mousedown', function(e){
            isDown = true;
            wrapper.classList.add('dragging');
            startX = e.pageX - wrapper.offsetLeft;
            scrollLeft = wrapper.scrollLeft;
            wrapper.style.cursor = 'grabbing';
            e.preventDefault();
        });
        document.addEventListener('mouseup', function(){
            if(isDown){ isDown = false; wrapper.classList.remove('dragging'); wrapper.style.cursor = 'grab'; }
        });
        document.addEventListener('mousemove', function(e){
            if(!isDown) return;
            var x = e.pageX - wrapper.offsetLeft;
            var walk = (x - startX) * 1; // scroll-fast factor
            wrapper.scrollLeft = scrollLeft - walk;
        });

        // Translate vertical wheel into horizontal scroll when hovering
        wrapper.addEventListener('wheel', function(e){
            if(Math.abs(e.deltaY) > Math.abs(e.deltaX)){
                e.preventDefault();
                wrapper.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    });
});
