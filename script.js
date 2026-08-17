document.addEventListener("DOMContentLoaded", function () {


    /* ==================================================
       MOBILE MENU
       ================================================== */

    const menuButton =
        document.querySelector(".mobile-menu-button");


    const mobileNavigation =
        document.querySelector(".mobile-navigation");


    if (menuButton && mobileNavigation) {


        menuButton.addEventListener("click", function () {


            mobileNavigation.classList.toggle("active");


            const isOpen =
                mobileNavigation.classList.contains("active");


            menuButton.setAttribute(
                "aria-expanded",
                isOpen
            );


        });



        /* ==========================================
           CLOSE MENU AFTER CLICKING A LINK
           ========================================== */

        const mobileLinks =
            mobileNavigation.querySelectorAll("a");


        mobileLinks.forEach(function (link) {


            link.addEventListener("click", function () {


                mobileNavigation.classList.remove("active");


                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );


            });


        });


    }



    /* ==================================================
       LAZY VIDEO LOADING
       ================================================== */

    const lazyVideos =
        document.querySelectorAll(".lazy-video");


    lazyVideos.forEach(function (video) {


        const loadButton =
            video.parentElement.querySelector(
                ".video-load-button"
            );


        if (!loadButton) {

            return;

        }



        /* ==========================================
           LOAD VIDEO ONLY AFTER USER CLICK
           ========================================== */

        loadButton.addEventListener(
            "click",
            function () {


                /*
                 * Check whether the video has
                 * already been loaded.
                 */

                if (!video.dataset.loaded) {


                    const videoSource =
                        video.getAttribute("data-video");


                    if (videoSource) {


                        /*
                         * Add the real video URL
                         * only after user interaction.
                         */

                        video.src = videoSource;


                        video.dataset.loaded = "true";


                        /*
                         * Ask browser to load
                         * the video.
                         */

                        video.load();

                    }

                }



                /*
                 * Hide custom play button.
                 */

                loadButton.classList.add("hidden");



                /*
                 * Start playback.
                 */

                const playPromise =
                    video.play();


                /*
                 * Some browsers may reject
                 * programmatic playback.
                 */

                if (
                    playPromise !== undefined
                ) {


                    playPromise.catch(
                        function () {

                            /*
                             * Native video controls
                             * remain available.
                             */

                        }
                    );

                }


            }
        );



        /* ==========================================
           NATIVE VIDEO PLAY
           ========================================== */

        video.addEventListener(
            "play",
            function () {


                loadButton.classList.add(
                    "hidden"
                );


            }
        );


    });


});