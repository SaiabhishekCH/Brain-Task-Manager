export function random(){
    const text = "helloworld123323q3e2qjnefnsj";
    let hash = "";
    for( let i = 0 ; i < text.length ; i ++ ){
        hash += text[Math.floor(Math.random() * text.length)];
    }
    return hash;
}