import Button from "../../components/ui/button/Button";
import Filters from "../../components/catalog/filters/Filters";
import Repo from "../../components/catalog/Repo/Repo";
import catalog from "../../data/catalog.json"
import { useState, useMemo } from "react";
import useFilters from "../../hooks/useFilter";
import { useParams } from "react-router-dom";
import Input from "../../components/ui/Inputs/Input";

function Catalog(){
     const [isFil, setIsFil]=useState(false);
     const [count, setCount] = useState(5);
     const {keys, applied, newFil, reset}=useFilters()
     const { lang } = useParams();
     function goToFil(lang:string){
          newFil("progLang", lang);
     }
     if(lang!==undefined && lang!=="all" && isFil===false){
          goToFil(lang);
          setIsFil(!isFil)
     }
     
     const filtered = useMemo(() => {
          return catalog.filter(repo => {
               const okDirection = applied.progLang.length === 0 || applied.progLang.includes(repo.tech)
               const okLevel = applied.lvl.length === 0 || applied.lvl.includes(repo.level)
               const okFormat = applied.format.length === 0 || applied.format.includes(repo.format)
               const okLang = applied.lang.length === 0 || applied.lang.includes(repo.contentLanguage)
               return okDirection && okLevel && okFormat && okLang
          })
     }, [applied])

     
     // поиск 
     const [search, setSearch] = useState(filtered);
     const [isSearch, setIsSearch] = useState(false);

     const searchingList=(text:string)=>{
          const searchedList = filtered.filter((list)=>
               list.name.toLowerCase().search(text.toLowerCase())!==-1
          );
          
          setSearch(searchedList);
          setIsSearch(false);
          setCount(5);
     }

     return (
         <div className="grid items-center gap-5 mb-10">
              <div className="text-start xl:mt-40 mt-20 mb-10">
                   <h1>Каталог репозиториев <span className="text-grad text-nowrap">PROGERS HUB</span></h1>
                   <p>{isSearch ? search.length : filtered.length} репозитоориев собрано по вашему запросу</p>
              </div>
              <Input holderText="Название репо" butText="Поиск" change={searchingList} butOnclick={()=>{setIsSearch(true)}} />
              <div className="grid sm:flex gap-5">
                   <Filters draft={keys} newFil={newFil} reset={reset} />
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {isSearch 
                        ? 
                        ( search.length!==0 ? 
                         search.slice(0, count).map((elem)=>{
                         
                              return(
                                   <Repo 
                                   name={elem.name} 
                                   owner={elem.owner} 
                                   par={elem.description} 
                                   level={elem.level} 
                                   lang={elem.contentLanguage} 
                                   format={elem.format} 
                                   recomend={elem.recommended} 
                                   />
                             )
                        }) :  <Repo 
                                   name="НЕ НАЙДЕНО" 
                                   owner="НЕ НАЙДЕНО" 
                                   par="НЕ НАЙДЕНО" 
                                   level="НЕ НАЙДЕНО" 
                                   lang="НЕ НАЙДЕНО" 
                                   format="НЕ НАЙДЕНО" 
                                   recomend={false} 
                                   />
                         
                        )
                        : 
                        ( filtered.length!==0 ? filtered.slice(0, count).map((elem)=>{
                        return(
                             <Repo name={elem.name} owner={elem.owner} par={elem.description} level={elem.level} lang={elem.contentLanguage} format={elem.format} recomend={elem.recommended} />
                             )
                        })
                        : <Repo 
                                   name="НЕ НАЙДЕНО" 
                                   owner="НЕ НАЙДЕНО" 
                                   par="НЕ НАЙДЕНО" 
                                   level="НЕ НАЙДЕНО" 
                                   lang="НЕ НАЙДЕНО" 
                                   format="НЕ НАЙДЕНО" 
                                   recomend={false} 
                                   />


                         )
                        }
                   </div>
              </div>
              <Button text="Показать еще" margin='' numCSS={true} col={3} onClick={()=>{setCount(count+3)}} />
         </div>
     )
    
     
}
export default Catalog;
