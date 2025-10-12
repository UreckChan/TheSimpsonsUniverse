import { IMAGE } from "../../configs/config";
import { useLenguaje } from "../../hooks/useLenguaje";
import { useUbications } from "../../hooks/useUbications";
import Template from "../template";
import ActionPages from "./components/actionPages";
import Ubication from "./components/ubication";

const Ubications = () => {
        const { dataLenguaje, lenguaje } = useLenguaje();
        const { page, setPage, ubications, numPages } = useUbications();
    return (
        <Template>
        <main
            id="ubications"
            className="pageTemplate flex flex-col items-center w-full h-full pt-[2rem] pb-[2rem]"
        >
            <div className="flex flex-col items-center w-[80vw] pt-2 pb-2">
            
            {/* Título */}
            <h1 className="text-3xl font-bold tracking-tight mb-4">
                {dataLenguaje["ubications"]["header"][lenguaje]}
            </h1>

            {/* Grid de personajes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full mb-8">
                {ubications.length > 0 ? (
                ubications.map((element, index) => (
                    <Ubication
                    key={element?.id || index}
                    image={
                        element
                        ? IMAGE({ image_path: element.image_path })
                        : "../../../../src/assets/PlaceHolder.svg"
                    }
                    name={
                        element?.name ||
                        dataLenguaje["modal"]["loading"][lenguaje]
                    }
                    info={element || {}}
                    />
                ))
                ) : (
                <p className="text-muted italic">
                    {dataLenguaje["modal"]["loading"][lenguaje]}
                </p>
                )}
            </div>

                <ActionPages
                currentPage={page}
                numPages={numPages}
                setCurrentPage={setPage}
                setPage={setPage}
                />
            </div>
        </main>
        </Template>
    )
}

export default Ubications;
