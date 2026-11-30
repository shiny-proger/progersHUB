import { useState } from "react";
import type { keyType } from "../../../hooks/useFilter";
import Chip from "../../ui/chip/Chip"
import { CheckBox } from "../../ui/CheckBox/CheckBox"
import Button from "../../ui/button/Button";
import { NavLink } from "react-router-dom";

type filType={
    draft: keyType
    newFil: (cat: keyof keyType, chipName: string)=>void
    appliy: ()=>void
    reset: ()=>void
}

export default function Filters({draft, newFil, appliy, reset}: filType){
    const [isArchive, setIsArchive] = useState<boolean>(false)
    const [isIssue, setIsIssue] = useState<boolean>(false)

    return (
        <div className="border-2 h-fit border-(--text) text-start p-5 rounded-md mb-10 grid gap-3 sm:gap-5 sm:w-1/4">
            <h2>Фильтры:</h2>
            <div className="grid ">
                <h4>Язык</h4>
                <div className="flex gap-3 flex-wrap">
                    <Chip text="Python" col={1} isActive={draft.progLang.includes("Python")} onclick={()=>{newFil("progLang", "Python")}} />
                    <Chip text="JavaScript" col={1} isActive={draft.progLang.includes("JavaScript")} onclick={()=>{newFil("progLang", "JavaScript")}}  />
                    <Chip text="TypeScript" col={1} isActive={draft.progLang.includes("TypeScript")} onclick={()=>{newFil("progLang", "TypeScript")}} />
                    <Chip text="Golange" col={2} isActive={draft.progLang.includes("Go")} onclick={()=>{newFil("progLang", "Go")}} />
                    <Chip text="Java" col={1} isActive={draft.progLang.includes("Java")} onclick={()=>{newFil("progLang", "Java")}} />
                    <Chip text="C++" col={1} isActive={draft.progLang.includes("C++")} onclick={()=>{newFil("progLang", "C++")}} /> 
                    <Chip text="C" col={1} isActive={draft.progLang.includes("C")} onclick={()=>{newFil("progLang", "C")}}  />
                    <Chip text="C#" col={1} isActive={draft.progLang.includes("C#")} onclick={()=>{newFil("progLang", "C#")}}  />
                    <Chip text="Swift" col={1} isActive={draft.progLang.includes("Swift")} onclick={()=>{newFil("progLang", "Swift")}}  />
                    <Chip text="Kotlin" col={1} isActive={draft.progLang.includes("Kotlin")} onclick={()=>{newFil("progLang", "Kotlin")}} />
                    <Chip text="HTML и CSS" col={1} isActive={draft.progLang.includes("HTML и CSS")} onclick={()=>{newFil("progLang", "HTML и CSS")}}  />
                    <Chip text="Dart" col={1} isActive={draft.progLang.includes("Dart")} onclick={()=>{newFil("progLang", "Dart")}}  />
                    <Chip text="Php" col={1} isActive={draft.progLang.includes("Php")} onclick={()=>{newFil("progLang", "Php")}}  />
                    <Chip text="Git\Github" col={2} isActive={draft.progLang.includes("Git и GitHub")} onclick={()=>{newFil("progLang", "Git и GitHub")}}  />
                </div>
            </div>
            {/* <div className="grid ">
                <h4>Направление</h4>
                <div className="flex gap-3 flex-wrap" >
                    <Chip text="Web" col={1} />
                    <Chip text="Data\ML" col={2} />
                    <Chip text="GameDEV" col={1} />
                    <Chip text="DevOps" col={1} />
                    <Chip text="Mobile" col={2} />
                    <Chip text="Алгоритмы" col={1} /> 
                    <Chip text="Безопасность" col={1} />
                </div> 
            </div> */}
            <div className="grid ">
                <h4>Уровень</h4>
                <div className="flex gap-3 flex-wrap"> 
                    <Chip text="Начальный" col={1} isActive={draft.lvl.includes("начальный")} onclick={()=>{newFil("lvl", "начальный")}} />
                    <Chip text="Средний" col={2} isActive={draft.lvl.includes("средний")} onclick={()=>{newFil("lvl", "средний")}} />
                    <Chip text="Продвинутый" col={1} isActive={draft.lvl.includes("продвинутый")} onclick={()=>{newFil("lvl", "продвинутый")}} />
                </div> 
            </div>
            <div className="grid ">
                <h4>Формат</h4>
                <div className="flex gap-3 flex-wrap">
                    <Chip text="Курс" col={2} isActive={draft.format.includes("курс")} onclick={()=>{newFil("format", "курс")}} /> 
                    <Chip text="Книга" col={1} isActive={draft.format.includes("книга")} onclick={()=>{newFil("format", "книга")}} />
                    <Chip text="Шпаргалка" col={1} isActive={draft.format.includes("шпаргалка")} onclick={()=>{newFil("format", "шпаргалка")}} /> 
                    <Chip text="Шаблон проекта" col={1} isActive={draft.format.includes("шаблон проекта")} onclick={()=>{newFil("format", "шаблон проекта")}} />
                    <Chip text="Примеры и практика" col={2} isActive={draft.format.includes("примеры и практика")} onclick={()=>{newFil("format", "примеры и практика")}} /> 
                    <Chip text="Тренажёр" col={2} isActive={draft.format.includes("тренажёр")} onclick={()=>{newFil("format", "тренажёр")}} />
                    <Chip text="awesome-список" col={1} isActive={draft.format.includes("awesome-список")} onclick={()=>{newFil("format", "awesome-список")}} />
                    <Chip text="Документация" col={1} isActive={draft.format.includes("документация")} onclick={()=>{newFil("format", "документация")}} /> 
                </div>
            </div>
            <div className="grid ">
                <h4>Язык материала</h4>
                <div className="flex gap-3 flex-wrap">
                    <Chip text="RU" col={1} isActive={draft.lang.includes("ru")} onclick={()=>{newFil("lang", "ru")}} /> 
                    <Chip text="EN" col={1} isActive={draft.lang.includes("en")} onclick={()=>{newFil("lang", "en")}} />  
                </div>
            </div>
            {/* <div className="grid ">
                <h4>Обновлялся</h4>
                <div className="flex gap-3 flex-wrap">
                    <Chip text="За месяц" col={1} /> 
                    <Chip text="За 6 месяцев" col={1} /> 
                    <Chip text="За год" col={1} /> 
                </div>
            </div> */}
            <div className="flex justify-between items-center ">
                <h4>Скрыть архивные →</h4>
                <CheckBox 
                checked={isArchive}
                onChange={()=>{setIsArchive(!isArchive)}} 
                
            />
            </div>
            <div className="flex justify-between items-center ">
                <h4>Есть good first issue →</h4>
                <CheckBox 
                checked={isIssue} 
                onChange={()=>{setIsIssue(!isIssue)}} 
            />
            </div>
            <div className="grid gap-3 items-center ">
                <Button text='Сбросить фильтры' col={1} margin="" numCSS={true} onClick={reset} >
                    <NavLink to={window.location.host + "/catalog"}></NavLink>
                </Button>
            </div>
        </div>
    )
}
