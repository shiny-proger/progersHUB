import Button from "../button/Button"
import type { ChangeEvent } from "react";

type InputProp = {
    butText: string,
    holderText: string,
    change: (text: string) => void;
    butOnclick: ()=>void,
}



export default function({butText, holderText, change, butOnclick}:InputProp){

    function changeText(e: ChangeEvent<HTMLInputElement>): void{
        const text = e.target.value.trim();
        change(text);
    }

    return (
        <div className="relative w-full ">
            <input onChange={changeText} className="text-start text-2xl focus:border-(--osn-or) w-full border-2 focus:border-3 mb-0 mx-0 rounded-lg h-15" placeholder={holderText} type="text" />
            <Button onClick={butOnclick} text={butText} margin="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md px-7 py-3 text-sm" numCSS={true} col={1} />
        </div>
    )
}