import Button from "../../components/ui/button/Button";
import Filters from "../../components/catalog/filters/Filters";
import Repo from "../../components/catalog/Repo/Repo";
import catalog from "../../data/catalog.json"
import { useState, useMemo } from "react";
import useFilters from "../../hooks/useFilter";
import { useParams } from "react-router-dom";

function Catalog(){
     const [isFil, setIsFil]=useState(false);
     const [count, setCount] = useState(5);
     const {keys, applied, newFil, appliy, reset}=useFilters()
     const { lang } = useParams();
     function goToFil(lang:string){
          newFil("progLang", lang);
     }
     if(lang!==undefined && lang!=="all" && isFil===false){
          goToFil(lang);
          setIsFil(!isFil)
     }
     
     console.log(keys, applied)
     const filtered = useMemo(() => {
          return catalog.filter(repo => {
               const okDirection = applied.progLang.length === 0 || applied.progLang.includes(repo.tech)
               const okLevel = applied.lvl.length === 0 || applied.lvl.includes(repo.level)
               const okFormat = applied.format.length === 0 || applied.format.includes(repo.format)
               const okLang = applied.lang.length === 0 || applied.lang.includes(repo.contentLanguage)
               return okDirection && okLevel && okFormat && okLang
          })
     }, [applied])
     
     return (
         <div className="grid items-center gap-5 mb-10">
              <div className="text-start xl:mt-40 mt-20 mb-10">
                   <h1>Каталог репозиториев <span className="text-grad text-nowrap">PROGERS HUB</span></h1>
                   <p>{filtered.length} репозитоориев собрано по вашему запросу</p>
              </div>
              <div className="grid sm:flex gap-5">
                   <Filters draft={keys} newFil={newFil} appliy={appliy} reset={reset} />
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {filtered.slice(0, count).map((elem)=>{
                        return(
                             <Repo name={elem.name} owner={elem.owner} par={elem.description} level={elem.level} lang={elem.contentLanguage} format={elem.format} recomend={elem.recommended} />
                             )
                        })
                        }
                   </div>
              </div>
              <Button text="Показать еще" margin='' numCSS={true} col={3} onClick={()=>{setCount(count+3)}} />
         </div>
     )
    
     
}
export default Catalog;
