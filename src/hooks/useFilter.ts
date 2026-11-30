import { useState } from "react";
import { goTo } from "../paths/paths";
import { paths } from "../paths/paths";

export type keyType = {
    progLang: string[];
    lvl:string[],
    format:string[],
    lang:string[],
    updates:string[],
}

const key: keyType={
    progLang:[],
    lvl:[],
    format:[],
    lang:[],
    updates:[],
}

export default function useFilters(){
    const [keys, setKeys]=useState<keyType>(key);
    const [applied, setApplied] = useState<keyType>(key);

    function newFil(cat: keyof keyType, chipName: string){
        setKeys(prev => {
            const arr = prev[cat]
            const next = arr.includes(chipName)
                ? arr.filter(v=>v!==chipName)
                : [...arr, chipName]
            return {...prev, [cat]:next}
        })
        setApplied(prev => {
            const arr = prev[cat]
            const next = arr.includes(chipName)
                ? arr.filter(v=>v!==chipName)
                : [...arr, chipName]
            return {...prev, [cat]:next}
        });
        
    }

    function appliy(){
        setApplied(keys);
    }

    function reset(){
        setKeys(key);
        setApplied(keys);
        goTo("/catalog/all")
    }

    return { keys, applied, newFil, appliy, reset};
}
