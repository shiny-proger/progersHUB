import BlockPL from "../../components/language/blockPL/BlockPL"
import js from "../../assets/langs/js.png"
import ts from "../../assets/langs/ts.png"
import python from "../../assets/langs/python.png"
import java from "../../assets/langs/java.png"
import cpp from "../../assets/langs/C++.png"
import c from "../../assets/langs/C.png"
import csharp from "../../assets/langs/csharp.png"
import golang from "../../assets/langs/golang.png"
import github from "../../assets/langs/github.png"
import web from "../../assets/langs/web.png"
import dart from "../../assets/langs/dart.png"
import php from "../../assets/langs/php.png"
import swift from "../../assets/langs/swift.png"
import kotlin from "../../assets/langs/kotlin.png"
import { Link } from "react-router-dom"
import { NavLink } from "react-router-dom"


import { motion } from "motion/react"
const cards = [
     { src: js, head: "JavaScript", parag: "Изучаем JavaScript по GitHub-репозиториям!",count: 26 },
     { src: ts, head: "TypeScript", parag: "Грокаем TypeScript по GitHub-репозиториям!", count: 15 },
     { src: python, head: "Python", parag: "Изучаем Python по GitHub-репозиториям!", count: 41 },
     { src: c, head: "C", parag: "Осваиваем язык C по GitHub-репозиториям!", count: 9 },
     { src: cpp, head: "C++", parag: "Исследуем C++ по GitHub-репозиториям!", count: 8 },
     { src: csharp, head: "C#", parag: "Зарываемся в C++ по GitHub-репозиториям!", count: 10},
     { src: java, head: "Java", parag: "Препарируем Java по GitHub-репозиториям!", count:10 },
     { src: golang, head: "Golange", parag: "Ковыряем Golange по GitHub-репозиториям!", count: 18 },
     { src: github, head: "Git и GitHub", parag: "Эксперементируем с GitHub по GitHub-репозиториям!", count:14},
     { src: web, head: "HTML и CSS", parag: "Разбираемся в вебе по GitHub-репозиториям!", count: 17 },
     
     { src: dart, head: "Dart", parag: "Обкатываем Dart по GitHub-репозиториям!", count:14 },
     { src: php, head: "Php", parag: "Курим php по лучшим GitHub-репозиториям!", count:10 },
     { src: swift, head: "Swift", parag: "Анализируем swift по GitHub-репозиториям!", count:9 },
     { src: kotlin, head: "Kotlin", parag: "Тестим Kotlin по GitHub-репозиториям!", count:12 },
]


function Languages(){
     
     return (
          <>
               {/* <div className="text-center xl:mt-80 mt-50">
                    <h1>Каталог ЯП <span className="text-grad text-nowrap">PROGERS HUB</span></h1>
               </div>
               <div className="flex justify-center mt-20">
                    <button className="signUp md:mx-20 mx-3">Смотреть Roadmap</button>
                    <button className="login md:mx-20 mx-3">Как сделать первый PR</button>
               </div> */}
               <h2 className="lg:mt-40  mt-20 mb-10">Выбирай язык программирования</h2>
               <div className="flex justify-center ">
                    <div className="inline-grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 md:gap-10 gap-3 items-center lg:mb-10 mb-10">
                         {cards.map((elem, index) => (
                              <NavLink to={window.location.origin +"/catalog/"+elem.head} end>
                                   <motion.div
                                   key={elem.head}
                                   initial={{ opacity: 0, y: 20 }}
                                   whileInView={{
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.5, delay: index * 0.15 },
                                   }}
                                   viewport={{ once: true }}
                                   whileHover={{ scale: 1.05 }}
                                   >
                                        <BlockPL 
                                             src={elem.src} 
                                             head={elem.head} 
                                             parag={elem.parag} 
                                             count={elem.count}
                                             
                                             />
                                   </motion.div>
                              </NavLink>
                         ))}
                    </div>
               </div>
               <div className="text-center border-2 border-(--osn-or) border-dashed rounded-md mb-10">
                    <Link to="/catalog">
                         <h3 className="text-(--osn-or) sm:p-5 p-3 text-[clamp(10px,3.5vw,18px)]">Не нашёл свой язык? Открыть весь каталог →</h3>
                    </Link>
               </div>
          </>

     )
}
export default Languages;