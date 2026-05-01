let count=0;
function increment() {
    count++;document.getElementById('counter').innerHTML=count
}
function openLightbox(src) {
    let lb=document.getElementById('lightbox');
    lb.style.display='block';
    lb.innerHTML='<img src="'+src+'">'
}
function closeLightbox() {
    document.getElementById('lightbox').style.display='none'
}
fetch('data.json').then(r=>r.json()).then(data=> {
    if(document.getElementById('dynamicText')) {
        document.getElementById('dynamicText').innerHTML=data.author;
    }
});