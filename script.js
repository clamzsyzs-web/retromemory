const button =
document.getElementById("startBtn");

const title =
document.getElementById("title");

const text =
document.getElementById("text");

const content =
document.querySelector(".content");

button.addEventListener("click",()=>{

    title.innerText =
    "ACCESSING FILES...";

    text.innerText =
    "Decrypting emotional memories...";

    setTimeout(()=>{

        content.innerHTML = `

        <h1>MEMORY FILES</h1>

        <div class="files">

            <div class="file">
                📼 MEMORY_01
            </div>

            <div class="file">
                💾 SECRET.txt
            </div>

            <div class="file">
                🌻 HER_SMILE.png
            </div>

            <div class="file">
                🎵 SONG.mp3
            </div>

        </div>

        <div class="messageBox">
            Click any file...
        </div>

        `;

        activateFiles();

    },2000);
});

function activateFiles(){

    const files =
    document.querySelectorAll(".file");

    files.forEach((file,index)=>{

        file.addEventListener("click",()=>{

            openPopup(index);
        });
    });
}

function openPopup(index){

    const oldPopup =
    document.querySelector(".popup");

    if(oldPopup){

        oldPopup.remove();
    }

    const popup =
    document.createElement("div");

    popup.classList.add("popup");

    // MEMORY
    if(index === 0){

        popup.innerHTML = `

        <h2>📼 MEMORY_01</h2>

        <p>
        I still remember the way she looked at me that night.
        </p>

        <img src="assets/memory.jpg">

        <button class="closeBtn">
        CLOSE
        </button>

        `;
    }

    // SECRET
    if(index === 1){

        popup.innerHTML = `

        <h2>💾 SECRET.txt</h2>

        <p>
        My biggest secret is that,
        despite everything...
        I still haven't been able
        to stop thinking about her
        every single day.
        </p>

        <button class="closeBtn">
        CLOSE
        </button>

        `;
    }

    // HER SMILE
    if(index === 2){

        popup.innerHTML = `

        <h2>🌻 HER_SMILE.png</h2>

        <img src="assets/smile.jpg">

        <button class="closeBtn">
        CLOSE
        </button>

        `;
    }

    // SONG
    if(index === 3){

        popup.innerHTML = `

        <h2>🎵 SONG.mp3</h2>

        <p>
        Every song somehow reminds me of her.
        </p>

        <audio controls autoplay>

            <source
            src="assets/song.mp3"
            type="audio/mp3">

        </audio>

        <br><br>

        <button class="closeBtn">
        CLOSE
        </button>

        `;
    }

    document.body.appendChild(popup);

    popup
    .querySelector(".closeBtn")
    .addEventListener("click",()=>{

        popup.remove();
    });
}