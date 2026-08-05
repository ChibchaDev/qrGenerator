export function saveTemplate(template){
    localStorage.setItem(
        "selectedTemplate",
        JSON.stringify(template)
    );
}

export function getTemplate(){
    return JSON.parse(
        localStorage.getItem("selectedTemplate")
    );
}

export function removeTemplate(){
    localStorage.removeItem("selectedTemplate");
}