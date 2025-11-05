interface ImageData{
    src:string,
    alt:string,
    width:number,
    height:number
}

function Image(){
    let Image:ImageData = {
        src: "https://store-images.s-microsoft.com/image/apps.36727.14127010465288187.f9de4a96-0ee4-4da3-bf66-d4132b38c599.3a295a7f-8111-4af1-a656-6e38b7195edc?q=90&w=480&h=270",
        alt: "Image",
        width: 200,
        height: 200
    }
    return <img src ={Image.src} alt = {Image.alt} height={Image.height}  width={ Image.width}></img>; 
}
export default Image;