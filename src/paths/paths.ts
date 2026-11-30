export const paths = {
    home: ()=> "/",
    language: ()=>"/languages",
    catalog: ()=>"/catalog/all",
    repo: (owner:string, name:string)=>
        `/repo/${encodeURIComponent(owner)}/${encodeURIComponent(name)}`,
    profile: ()=>"/profile",
    apiLab: ()=>"/apiLab",
    compare: ()=>"/comapre"
    

} as const;

export function goTo(path: string, replace = false) {
    if (replace) {
        window.history.replaceState({}, "", path);
    } else {
        window.history.pushState({}, "", path);
    }
    
    // Обязательно отправляем событие, чтобы React Router (если он есть) 
    // понял, что адрес изменился, и перерисовал нужный компонент
    window.dispatchEvent(new PopStateEvent("popstate"));
}