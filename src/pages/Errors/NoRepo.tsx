export default function NoRepo(){
    return(
        <div className="mt-50 mb-50">
            <h1>Упс... Произошла <span className="text-(--error)">ошибка</span>, ТАКОГО РЕПОЗИТОРИЯ НЕ СУЩЕСТВУЕТ</h1>
            <h4 className="text-(--text) text-wrap">Скорее всего ты нажал туда, куда <span className="text-(--right)"> нет смысла нажимать</span>, вернись на прошлую страницу!</h4>
        </div>
    )
}