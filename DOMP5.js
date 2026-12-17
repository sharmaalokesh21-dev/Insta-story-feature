let arr=[
    { dp:"https://i.pinimg.com/originals/1a/12/67/1a12674b9f6d09c5d2cd40f1a92c3f73.jpg", 
        story: "https://i.pinimg.com/736x/f9/28/9c/f9289c2326ad5ab8af822dc0993a4e87.jpg"
    },
    { dp:"https://i.pinimg.com/originals/44/33/29/4433293ba494ebd3506d2a268345bfe0.png", 
        story: "https://i.pinimg.com/736x/52/9a/69/529a695e1534a087006bbadd3aef36a7.jpg"
    },
    { dp:"https://i.pinimg.com/736x/30/5b/82/305b82dc50f56f962a8a7114403a5544.jpg", 
        story: "https://i.pinimg.com/736x/f9/28/9c/f9289c2326ad5ab8af822dc0993a4e87.jpg"
    },
     { dp:"https://i.pinimg.com/736x/f1/15/a0/f115a0e3a133c646db46decbac2dbdbf.jpg", 
        story: "https://i.pinimg.com/736x/06/33/fe/0633fe77f999b74dd53eb62ea913cbd4.jpg"
    },
     { dp:"https://i.pinimg.com/1200x/17/f9/39/17f939d9611fbbf3b5635c263bc80845.jpg", 
        story: "https://i.pinimg.com/1200x/9b/62/8e/9b628ebd6db720f605328c72f4ee0040.jpg"
    },
]

let stories= document.querySelector("#stories")
let clutter = ""
arr.forEach(function(elem,idx) {
    clutter += ` <div class="story">
                <img id= "${idx}" src="${elem.dp}" alt="">
            </div>`
})

stories.innerHTML = clutter

stories.addEventListener("click", (dets)=> {
    document.querySelector("#full-screen").style.display="block"
    document.querySelector("#full-screen").style.backgroundImage = `url(${arr[dets.target.id].story})`

    setTimeout(() => {
        document.querySelector("#full-screen").style.display="none"
    }, 3000);
})

