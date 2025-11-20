const items = [
    {
        name: "Black Umbrella",
        desc: "Left in Gym, Section B",
        img: "images/black umbrella.jfif"
    },
    {
        name: "Tumbler",
        desc: "Found in Library",
        img: "images/tumbler.jfif"
    },
    {
        name: "Notebook",
        desc: "Found near Gate 2",
        img: "images/notebook.jfif"
    }
];

const container = document.getElementById("itemsContainer");

items.forEach(item => {
    container.innerHTML += `
        <div class="item-card">
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
        </div>
    `;
});