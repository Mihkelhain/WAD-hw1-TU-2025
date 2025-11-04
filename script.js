/*fetch("https://jsonkeeper.com/b/LAVD1")*/
fetch("posts.json")
    .then(response => response.json())
    .then(posts => {
        const mainPostDiv = document.querySelector(".mainpost");


        posts.forEach(post => {
            const postDiv = document.createElement("div");
            postDiv.classList.add("post");

            const topLine = document.createElement("div");
            topLine.classList.add("topLine");

            const avatarImg = document.createElement("img");
            avatarImg.id = "posterProf";
            avatarImg.src = post.avatar;
            avatarImg.alt = `${post.author} avatar`;

            const authorSpan = document.createElement("span");
            authorSpan.textContent = post.author;
            authorSpan.classList.add("author");

            const dateDiv = document.createElement("span");
            dateDiv.classList.add("post-date");
            dateDiv.textContent = post.date;

            topLine.appendChild(avatarImg);
            topLine.appendChild(authorSpan);
            topLine.appendChild(dateDiv);

            const postContent = document.createElement("div");
            postContent.classList.add("post-content");

            if (post.postImage && post.postImage !== "null") {
                const postImg = document.createElement("img");
                postImg.src = post.postImage;
                postImg.alt = "Post image";
                postImg.classList.add("post-image");
                postContent.appendChild(postImg);
            }

            const textP = document.createElement("p");
            textP.textContent = post.text;
            postContent.appendChild(textP);

            const postFooter = document.createElement("div");
            postFooter.classList.add("post-footer");

            const likeImg = document.createElement("img");
            likeImg.id = "likeImg";
            likeImg.src = "images/tothewall.png";
            likeImg.alt = "Like icon";

            const likesDiv = document.createElement("span");
            likesDiv.textContent = `${post.likes} likes`;
            likesDiv.classList.add("likes-count");

            postFooter.appendChild(likeImg);
            postFooter.appendChild(likesDiv);

            postDiv.appendChild(topLine);
            postDiv.appendChild(postContent);
            postDiv.appendChild(postFooter);

            mainPostDiv.appendChild(postDiv);
        });
    })
    .catch(error => console.error("Error fetching JSON:", error));

// ---------------- HEADER JAVASCRIPT -----------------------
document.addEventListener('DOMContentLoaded', function() {
    const profilePic = document.getElementById('profilePic');
    const dropdownMenu = document.querySelector('.dropdownMenu');
    profilePic.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
    });
    dropdownMenu.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // UNCOMPLETED LOGOUT BLOCK
    const logoutItem = document.querySelector('.logout');
    logoutItem.addEventListener('click', function() {
        console.log('clicked logout');
        window.location.replace("login.html");
        //TODO ADD LOGIC FOR LOGGING OUT
    });
});