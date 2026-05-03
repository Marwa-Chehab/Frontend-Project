/* Base URL of the web-service for the current user and access token */
const backend = "https://cawrest.ensimag.fr" // replace by the backend to use
const token = "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg" //replace by your token : go to BACKEND/getjwsDeleg/caw to obtain it
const wsBase = `${backend}/bmt/chehabm/` // replace USER by your login used to obtain TOKEN
const identBase = "/whoami";

/* Shows the identity of the current user */
function setIdentity() {
    fetch(backend + identBase, {
        "headers": {
            "x-access-token": token,
        },
        "method": "GET",
    }).then((res) => res.json()).then((json) => {
        document.querySelector(".identity").innerHTML = json.data;
    }).catch(error => console.log(error));
}


/* Sets the height of <div id="#contents"> to benefit from all the remaining place on the page */
function setContentHeight() {
    let availableHeight = window.innerHeight
    availableHeight -= document.getElementById("contents").offsetTop
    availableHeight -= 2 * document.querySelector('h1').offsetTop
    availableHeight -= 4 * 1
    document.getElementById("contents").style.height = availableHeight + "px"
}


/* Selects a new object type : either "bookmarks" or "tags" */
function selectObjectType(type) {
    switch (type) {
        case "tags":
            if (!document.querySelector("#menu li.tags").classList.contains("selected")) {
                document.querySelector("#menu li.bookmarks").classList.remove("selected");
                document.querySelector("#menu li.tags").classList.add("selected");
                //Load tags
                listTags();
                document.querySelector("#add div.tag").classList.add("selected");
                document.querySelector("#add div.bookmark").classList.remove("selected");
            }
            break;

        case "bookmarks":
            if (!document.querySelector("#menu li.bookmarks").classList.contains("selected")) {
                document.querySelector("#menu li.tags").classList.remove("selected");
                document.querySelector("#menu li.bookmarks").classList.add("selected");
                //Load bookmarks
                listBookmarks();
                document.querySelector("#add div.tag").classList.remove("selected");
                document.querySelector("#add div.bookmark").classList.add("selected");
            }
            break;

        default:
            console.log("Invalid type");
    }
}

/* Loads the list of all bookmarks and displays them */
function listBookmarks() {
    console.log("listBookmarks called")
    const items = document.getElementById("items");
    items.innerHTML="";
    fetch( "https://cawrest.ensimag.fr/bmt/chehabm/bookmarks", {
        "headers": {
            "x-access-token": token,
        },
        "method": "GET",
    }).then((res) => res.json()).then((json) => {
        //Iteration sur les bookmarks recus
        for(let i = 0; i<json.data.length ; i++){
            //Clone bookmark template
            const newBookmark = document.querySelector("div.model.bookmark").cloneNode(true);
            //Set bookmark title
            newBookmark.querySelector("h2").innerHTML = "";
            newBookmark.querySelector("h2").appendChild(document.createTextNode(json.data[i].title));
            //Set bookmark hyperlink
            const alink = newBookmark.querySelector("a");
            alink.setAttribute("href",json.data[i].link);
            alink.textContent = json.data[i].link;

            //Affichage bookmarks associes
            newBookmark.querySelector("div").textContent = json.data[i].description;
            const bookmarkTags = json.data[i].tags;
            const tags = newBookmark.querySelector(".tags");

            bookmarkTags.forEach( tag => {
                const newTag = document.createElement("li");
                newTag.textContent = tag.name;
                tags.appendChild(newTag);
            })
            //Bookmark ID
            newBookmark.setAttribute("num",json.data[i].id);
            newBookmark.classList.replace("model","item");
            items.appendChild(newBookmark);
        }
    }).catch(error => console.log(error));
}

/* Loads the list of all tags and displays them */
function listTags() {
    console.log("listTags called");
    const items = document.getElementById("items");
    //Supprimer les elements enfants de items
    items.innerHTML = ""; 
    fetch( wsBase + "tags", {
        "headers": {
            "x-access-token": token,
        },
        "method": "GET",
    }).then((res) => res.json()).then((json) => {
        //Iteration sur tags recu
        for(let i = 0; i<json.data.length ; i++){
            //Clone tag template
            const newTag = document.querySelector("div.model.tag").cloneNode(true);
            newTag.querySelector("h2").innerHTML = "";
            //Set nom du tag
            newTag.querySelector("h2").appendChild(document.createTextNode(json.data[i].name));
            //Set ID du taf
            newTag.setAttribute("numero",json.data[i].id);
            newTag.classList.replace("model","item");
            items.appendChild(newTag);
        }
    }).catch(error => console.log(error));
}

/* Adds a new tag */
function addTag() {
    const tagName = document.querySelector("div.tag input[name=\"name\"]")
    if(tagName.value.trim() === "") {
        alert('Empty Tag Name');
    }
    else{
        fetch("https://cawrest.ensimag.fr/bmt/chehabm/tags", {
            "headers": {
                "Content-Type": "application/x-www-form-urlencoded",
                "x-access-token": token,
            },
            "body": `data={ "name" : "${tagName.value}" }`,
            "method": "POST",
        })
        .then( ()=> listTags())
        .catch(()=>console.log("Error Adding Tag"));
        tagName.value = "";
    }
}

/* Handles the click on a tag */
function clickTag(tag) {
    if(!tag.classList.contains("selected")){
        const selectedTag = document.querySelector("#items div.item.tag.selected");
        if(selectedTag){
            selectedTag.classList.remove("selected");
            selectedTag.querySelector("h2").style.display = '';
            selectedTag.querySelector("div").style.display = "none";
        }

        tag.classList.add("selected");

        const tagTitle = tag.querySelector("h2");
        tagTitle.style.display = "none";

        if(tag.querySelector('div')){
            tag.querySelector('div').style.display="";
            return;
        }

        const input = document.createElement("input");
        input.setAttribute('type','text');
        input.value = tagTitle.textContent;

        //Creer button de modification de Tag
        const modifyButton = document.createElement("input");
        modifyButton.setAttribute("type","button");
        modifyButton.value = "Modify name";
        modifyButton.addEventListener('click',modifyTag,false);
        //Creer button de suppression de Taf
        const removeButton = document.createElement("input");
        removeButton.setAttribute("type","button");
        removeButton.value = "Remove tag";
        removeButton.addEventListener('click',removeTag,false);

        const tagPreview = document.createElement("div");
        tagPreview.appendChild(input);
        tagPreview.appendChild(removeButton);
        tagPreview.appendChild(modifyButton);
        tag.appendChild(tagPreview);
    }
}

/* Performs the modification of a tag */
function modifyTag() {
    const selectedTag = document.querySelector("#items div.item.tag.selected");
    if(selectedTag){

        const newName = document.querySelector('#items div.item.tag.selected input[type=\'text\']');
        if(newName.value.trim() === '') {
            alert("Empty Tag name");
            return;
        }

        const tagId = selectedTag.getAttribute("numero");
        fetch("https://cawrest.ensimag.fr/bmt/chehabm/tags/" + tagId, {
            "headers": {
                "Content-Type": "application/x-www-form-urlencoded",
                "x-access-token": token,
            },
            "body": `data={ "name" : "${newName.value}" }`,
            "method": "PUT",
        })
        .then( ()=>listTags() )
        .catch(()=>console.log("Error Changing Name"));
    }
}

/* Removes a tag */
function removeTag() {
    const selectedTag = document.querySelector("#items div.item.tag.selected");
    if(selectedTag){
        const tagId = selectedTag.getAttribute("numero");
        fetch("https://cawrest.ensimag.fr/bmt/chehabm/tags/" + tagId, {
            "headers": {
                "Content-Type": "application/x-www-form-urlencoded",
                "x-access-token": token,
            },
            "method": "DELETE",
        })
        .then( ()=>listTags() )
        .catch(()=>console.log("Error Deleting Name"));
    }
}

function clickBookmark(bookmark){
    // Check if the clicked bookmark is already selected
    if(!bookmark.classList.contains("selected")){
        const selectedBookmark = document.querySelector("#items div.item.bookmark.selected");
        // Find any previously selected bookmark and reset its display
        if(selectedBookmark){
            selectedBookmark.classList.remove("selected");
            selectedBookmark.querySelector("h2").style.display = '';
            selectedBookmark.querySelector("a").style.display = '';
            selectedBookmark.querySelector("div .description").style.display = '';
            selectedBookmark.querySelector("ul.tags").style.display = "";
            selectedBookmark.querySelector("div.modification").style.display = "none";
        }

        bookmark.classList.add("selected");
        // Hide the existing display elements
        bookmark.querySelector("h2").style.display = "none";
        bookmark.querySelector("a").style.display = 'none';
        bookmark.querySelector("div .description").style.display = "none";
        bookmark.querySelector("ul.tags").style.display = "none";
        // If modification section already exists, just make it visible
        if(bookmark.querySelector('div.modification')){
            bookmark.querySelector('div.modification').style.display="";
            return;
        }
        // Create input fields for editing bookmark details
        const inputName = document.createElement("input");
        inputName.setAttribute('type','text');
        inputName.value = bookmark.querySelector("h2").textContent;
        inputName.setAttribute("name","name");

        const inputDescription = document.createElement("input");
        inputDescription.setAttribute('type','text');
        inputDescription.value = bookmark.querySelector("div.description").textContent;
        inputDescription.setAttribute("name","description");

        const inputLink = document.createElement("input");
        inputLink.setAttribute('type','text');
        inputLink.value = bookmark.querySelector("a").textContent;
        inputLink.setAttribute("name","link");

        const inputTags = document.createElement("input");
        inputTags.setAttribute('type','text');
        inputTags.setAttribute("name","tags");

        // Extract tags from existing bookmark
        const ulTags = bookmark.querySelector("ul");
        const liElems = ulTags.querySelectorAll('li');
        let text = [];
        liElems.forEach(function (li) {
            text.push(li.textContent.trim());
        })
        inputTags.value = text.join(' ,');
        
        // Create Modify button
        const modifyButton = document.createElement("input");
        modifyButton.setAttribute("type","button");
        modifyButton.value = "Modify Bookmark";
        modifyButton.addEventListener('click',modifyBookmark,false);
        //Create remove button
        const removeButton = document.createElement("input");
        removeButton.setAttribute("type","button");
        removeButton.value = "Remove Bookmark";
        removeButton.addEventListener('click',removeBookmark,false);

        const bookmarkPreview = document.createElement("div");
        bookmarkPreview.classList.add("modification");
        bookmarkPreview.appendChild(inputName);
        bookmarkPreview.appendChild(inputTags);
        bookmarkPreview.appendChild(inputDescription);
        bookmarkPreview.appendChild(inputLink);
        bookmarkPreview.appendChild(removeButton);
        bookmarkPreview.appendChild(modifyButton);
        bookmark.appendChild(bookmarkPreview);
    }
}

function removeBookmark() {
    const selectedBookmark = document.querySelector("#items div.item.bookmark.selected");
    if(selectedBookmark){
        const tagId = selectedBookmark.getAttribute("num");
        fetch("https://cawrest.ensimag.fr/bmt/chehabm/bookmarks/" + tagId, {
            "headers": {
                "Content-Type": "application/x-www-form-urlencoded",
                "x-access-token": token,
            },
            "method": "DELETE",
        }).then( ()=>listBookmarks() ).catch((error)=>console.log(error));
    }
}

/* Function to add a new bookmark to the system */
function addBookmark(){

    // Retrieve input fields from the form
    const bookmarkName = document.querySelector("div.bookmark input[name=\"name\"]");
    const bookmarkDesc = document.querySelector("div.bookmark input[name=\"description\"]");
    const bookmarkTags = document.querySelector("div.bookmark input[name=\"tags\"]");
    const bookmarkLink = document.querySelector("div.bookmark input[name=\"link\"]");
    
    // Validate that all fields are filled
    if(bookmarkName.value.trim() === "" || bookmarkLink.value.trim() === "" || bookmarkDesc.value.trim() === "" || bookmarkTags.value.trim() === "") {
        alert('Incomplete Parameters');
        bookmarkTags.value = "";
        bookmarkName.value = "";
        bookmarkLink.value = "";
        bookmarkDesc.value = "";
        return;
    }

    // Split the tag names by commas and initialize an array for tag IDs
    const tags = bookmarkTags.value.split(",");
    const tagIDS = [];

    // Fetch available tags from the backend
    fetch(wsBase + "tags", {
        "headers": {
            "x-access-token": token,
        },
        "method": "GET",
    }).then((res) => res.json()).then((json) => {
        
        // Loop through the user-input tags and match with existing ones
        for(let i = 0; i < tags.length; i++){
            const tagName = tags[i].trim();
            let k = 0;
            for(k = 0; k < json.data.length; k++){
                if(tagName === json.data[k].name) {
                    tagIDS.push(json.data[k].id);
                    break;
                }
            }
            // If no match is found, alert the user and return
            if(k === json.data.length){
                alert("Invalid Tag");
                return;
            }
        }

        // Construct the JSON string for tag association
        let tagString = "";
        for(let j = 0; j < tagIDS.length; j++){
            tagString += `{ "id" : "${tagIDS[j]}" , "name" : "${tags[j].trim()}" }`;
            if(j < tagIDS.length -1 ) tagString += ",";
        }

        // Send the new bookmark data to the backend
        fetch("https://cawrest.ensimag.fr/bmt/chehabm/bookmarks", {
            "headers": {
                "Content-Type": "application/x-www-form-urlencoded",
                "x-access-token": token
            },
            "body": `data={ "title" : "${bookmarkName.value}" , "link" : "${bookmarkLink.value}" , "description" : "${bookmarkDesc.value}", "tags" : [ ${tagString}] }`,
            "method": "POST",
            "mode": "cors"
        }).then(()=>listBookmarks()) // Refresh the bookmark list after addition
        .catch(error => console.log(error)); // Log errors if any

        // Clear input fields after successful addition
        bookmarkTags.value = "";
        bookmarkName.value = "";
        bookmarkLink.value = "";
        bookmarkDesc.value = "";

    }).catch(error => console.log(error)); // Log errors if fetching tags fails
}

function modifyBookmark(){

    const selectedBookmark = document.querySelector("#items div.item.bookmark.selected");
    if(selectedBookmark){
        const bookmarkName = document.querySelector("#items div.bookmark.selected input[name=\"name\"]");
        const bookmarkDesc = document.querySelector("#items div.bookmark.selected input[name=\"description\"]");
        const bookmarkTags = document.querySelector("#items div.bookmark.selected input[name=\"tags\"]");
        const bookmarkLink = document.querySelector("#items div.bookmark.selected input[name=\"link\"]")
        if(bookmarkName.value.trim() === "" || bookmarkLink.value.trim() === "" || bookmarkDesc.value.trim() === "" || bookmarkTags.value.trim() ==="") {
            alert('Incomplete Parameters');
            return;
        }

        const tags = bookmarkTags.value.split(",");
        const tagIDS = [];

        fetch( wsBase + "tags", {
            "headers": {
                "x-access-token": token,
            },
            "method": "GET",
        }).then((res) => res.json()).then((json) => {
            for(let i=0;i<tags.length;i++){
                const tagName = tags[i].trim();
                let k = 0;
                for(k  = 0; k<json.data.length ; k++){
                    if(tagName === json.data[k].name) {
                        tagIDS.push(json.data[k].id);
                        break;
                    }
                }
                if(k===json.data.length){
                    alert("Invalid Tag");
                    return;
                }
            }

            let tagString = "";
            for(let j = 0; j<tagIDS.length;j++){
                tagString+= `{ "id" : "${tagIDS[j]}" , "name" : "${tags[j].trim()}" }`
                if(j<tagIDS.length -1 ) tagString += ",";
            }

            const bookmarkId = selectedBookmark.getAttribute("num");
            fetch("https://cawrest.ensimag.fr/bmt/chehabm/bookmarks/" + bookmarkId, {
                "headers": {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "x-access-token": token,
                },
                "body": `data={ "title" : "${bookmarkName.value}" , "link" : "${bookmarkLink.value}" , "description" : "${bookmarkDesc.value}", "tags" : [ ${tagString}] }`,
                "method": "PUT",
            }).then( ()=>listBookmarks() ).catch((error)=>console.log(error));

            bookmarkTags.value = "";
            bookmarkName.value = "";
            bookmarkLink.value = "";
            bookmarkDesc.value = "";

        }).catch(error => console.log(error));

    }
}



/* On document loading */
function miseEnPlace() {

    /* Give access token for future ajax requests */
    // Put the name of the current user into <h1>
    setIdentity()
    // Adapt the height of <div id="contents"> to the navigator window
    setContentHeight()
    window.addEventListener("resize", setContentHeight)
    // Listen to the clicks on menu items
    for (let element of document.querySelectorAll('#menu li')) {
        element.addEventListener('click', function () {
            const isTags = this.classList.contains('tags')
            selectObjectType(isTags ? "tags" : "bookmarks")
        }, false)
    }
    // Initialize the object type to "tags"
    selectObjectType("tags")
    // Listen to clicks on the "add tag" button

    document.getElementById("addTag").addEventListener("click", addTag, false)
    document.getElementById("addBookmark").addEventListener("click",addBookmark,false);
    document.getElementById("items").addEventListener("click", (e) => {
            // Listen to clicks on the tag items
            const tag = e.target.closest(".tag.item")
            if (tag !== null) {
                clickTag(tag);
                return
            }
            // Questions 10 & 12 - Listen to clicks on bookmark items
            const bookmark = e.target.closest(".bookmark.item")
            if (bookmark !== null) {
                clickBookmark(bookmark)
            }
        }
        , false)
}

window.addEventListener('load', miseEnPlace, false)
