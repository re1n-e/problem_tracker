// content.js
// Author:
// Author URI: https://
// Author Github URI: https://www.github.com/
// Project Repository URI: https://github.com/
// Description: Handles all the webpage level activities (e.g. manipulating page data, etc.)
// License: MIT

const bookmarkImgUrl = chrome.runtime.getURL("assets/bookmark.png");

window.addEventListener("load", addBookmarkButton);

function addBookmarkButton() {
    const layoutBttn = document.getElementsByClassName("jsx-f0928b4da1e5c2c8 inline-flex")[0];
    const bookmarkButton = document.createElement('img');
    bookmarkButton.id = "add-bookmark-button";
    bookmarkButton.src = bookmarkImgUrl;

    bookmarkButton.style.height = "30px";
    bookmarkButton.style.width = "30px";

    layoutBttn.parentNode.insertAdjacentElement("afterend", bookmarkButton);
}