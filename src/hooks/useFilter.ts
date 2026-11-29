import { useState } from "react";

export type keyType = {
    progLang: string[];
    line:string[],
    lvl:string[],
    format:string[],
    lang:string[],
    updates:string[],
}

const key: keyType={
    progLang:[],
    line:[],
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
    }

    function appliy(){
        setApplied(keys)
    }

    function reset(){
        setKeys(key);
        setApplied(keys)
    }
     

    return { keys, applied, newFil, appliy, reset};
}
