const uploadButton = document.querySelector("#uploadFileButton")
const output = document.querySelector("#output")
uploadButton.addEventListener("change", () =>{
    Array.from(uploadButton.files).forEach((file, index) => {
        const div = document.createElement("div")
        const paragraph = document.createElement("p")
        const fileName = file.name
        const fileSize = file.size
        const fileType = file.type

        paragraph.textContent = (`File name: ${fileName} | File size: ${fileSize} bytes | File type: ${fileType}`)
        div.append(paragraph)

        const image = document.createElement("img")

        const url = URL.createObjectURL(file)
        image.src = url
        
        div.append(image)

        output.append(div)
        
    })

    
})
