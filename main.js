const uploadButton = document.querySelector("#uploadFileButton")
const output = document.querySelector("#output")
objectUrls = []

uploadButton.addEventListener("change", () =>{
    for (url in objectUrls){
        URL.revokeObjectURL(url)
        console.log("revoking", {url})
    }
    Array.from(uploadButton.files).forEach( async (file, index) => {
        const div = document.createElement("div")
        const paragraph = document.createElement("p")
        const fileName = file.name
        const fileSize = file.size
        const fileType = file.type

        paragraph.textContent = (`File name: ${fileName} | File size: ${fileSize} bytes | File type: ${fileType}`)
        div.append(paragraph)

        const image = document.createElement("img")

        const url = URL.createObjectURL(file)
        objectUrls.push(url)
        image.src = url
        //check that it has been loaded and decoded
        await image.decode()
        //apply css before creating bitmap to apply width
        div.append(image)
        output.append(div)

        const imageBitmap = await createImageBitmap(image)
        const canvas = document.createElement("canvas")
        canvas.width = imageBitmap.width
        canvas.height = imageBitmap.height
        const ctx = canvas.getContext("2d")
        ctx.beginPath
        ctx.drawImage(imageBitmap, 0, 0)
        ctx.closePath
        div.append(canvas)
        //free bitmap from memory after transferring to canvas 
        imageBitmap.close()


        console.log("bitmap height: ", imageBitmap.height)
        console.log("bitmap width: ", imageBitmap.width)
        


        
    })

    
})
