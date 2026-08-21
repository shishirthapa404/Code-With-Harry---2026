/* =================================
   LIKE BUTTON
================================= */

const likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        button.classList.toggle("liked");

        if (button.classList.contains("liked")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});


/* =================================
   SAVE BUTTON
================================= */

const saveButtons = document.querySelectorAll(".save-btn");

saveButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        button.classList.toggle("saved");

        if (button.classList.contains("saved")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

        }

    });

});


/* =================================
   FOLLOW BUTTON
================================= */

const followButtons = document.querySelectorAll(".suggestion button");

followButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (button.innerText === "Follow") {

            button.innerText = "Following";

            button.style.color = "#737373";

        } else {

            button.innerText = "Follow";

            button.style.color = "#0095f6";

        }

    });

});


/* =================================
   COMMENT SYSTEM
================================= */

const commentInputs = document.querySelectorAll(".comment-input");

commentInputs.forEach((commentBox) => {

    const input = commentBox.querySelector("input");
    const postButton = commentBox.querySelector("button");

    function addComment() {

        const comment = input.value.trim();

        if (comment === "") {
            return;
        }

        const commentElement = document.createElement("p");

        commentElement.style.padding = "0 15px";
        commentElement.style.marginBottom = "8px";

        commentElement.innerHTML = `
            <strong>shishir_thapa</strong>
            ${comment}
        `;

        commentBox.parentElement
            .querySelector(".post-content")
            .appendChild(commentElement);

        input.value = "";

    }

    postButton.addEventListener("click", addComment);

    input.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            addComment();
        }

    });

});


/* =================================
   DARK MODE
================================= */

const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeButton.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});


/* =================================
   SEARCH
================================= */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    const posts = document.querySelectorAll(".post");

    posts.forEach((post) => {

        const username =
            post.querySelector(".user-info h3")
                .innerText
                .toLowerCase();

        if (username.includes(searchValue)) {

            post.style.display = "block";

        } else {

            post.style.display = "none";

        }

    });

});


/* =================================
   NAVBAR ACTIVE ICON
================================= */

const navIcons = document.querySelectorAll(".nav-icon");

navIcons.forEach((icon) => {

    icon.addEventListener("click", () => {

        navIcons.forEach((item) => {
            item.classList.remove("active");
        });

        icon.classList.add("active");

    });

});


/* =================================
   DOUBLE CLICK TO LIKE
================================= */

const postImages = document.querySelectorAll(".post-image");

postImages.forEach((image) => {

    image.addEventListener("dblclick", () => {

        const post = image.closest(".post");

        const likeButton =
            post.querySelector(".like-btn");

        likeButton.classList.add("liked");

        const icon =
            likeButton.querySelector("i");

        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");

    });

});