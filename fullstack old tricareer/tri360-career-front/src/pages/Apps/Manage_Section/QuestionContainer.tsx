import { IconMenu } from "@tabler/icons-react";
import { useState } from "react";
import { IoIosAdd } from "react-icons/io";
import { Link } from "react-router-dom";



type QuestionContainerProps = {
    list: any
    setshowSectionMenu: (data: any) => void
    setShowmodelSection: (data: any) => void
    CurrSection: any
}

type NoSubjectCreateOneProps = {
    setShowmodelSection: (data: any) => void
}

type QuestionContainerHeaderProps = {
    list: any
    CurrSection: any
    showAllAns: any
    toggleQuestion: (SA: any, SAA: any) => void
}



const NoSubjectCreateOne = ({ setShowmodelSection }: NoSubjectCreateOneProps) => {
    return (
        <div className="flex justify-center h-full">
            <div className="flex flex-col gap-4 justify-center h-full">
                <div className="text-center flex flex-col gap-1">
                    <div className="font-bold text-xl">
                        Organisez vos questions en sujets
                    </div>
                    <div>
                        <span className="text-gray-400 text-base">
                            Ajoutez un sujet pour commencer à créer votre banque de questions.
                        </span>
                    </div>
                </div>
                <div className="flex justify-center w-full">
                    <button className="btn btn-danger flex gap-1" onClick={() => setShowmodelSection(true)}>
                        <span>
                            <IoIosAdd className="w-5 h-5" />
                        </span>
                        <span>
                            Ajouter un sujet
                        </span>
                    </button>
                </div>
            </div>
        </div>
    )
}


const QuestionContainerHeader = ({
    list,
    CurrSection,
    showAllAns,
    toggleQuestion
}: QuestionContainerHeaderProps) => {
    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-col ">
                <div>
                    <span className="text-base font-bold">
                        {list.find((x: any) => x.idSection === CurrSection)?.nameSection}
                    </span>
                </div>
                <div>
                    <span className=" text-[0.6rem] font-semibold">
                        {list.find((x: any) => x.idSection === CurrSection)?.questions.length} QUESTIONS
                    </span>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button className="btn py-1 border-[1px] border-danger text-danger" onClick={() => toggleQuestion(null, !showAllAns)}>
                    {showAllAns ? 'Réduire tout' : 'Développer tout'}
                </button>
                <Link to={`/Section/AddNewQuestion/${CurrSection}`}>
                    <button className="btn py-1 btn-danger">
                        Modifier les questions
                    </button>
                </Link>
            </div>
        </div>
    )
}


const QuestionContainer = ({
    list,
    setshowSectionMenu,
    setShowmodelSection,
    CurrSection
}: QuestionContainerProps) => {

    const [showAllAns, setshowAllAns] = useState<boolean>(false)
    const [showAns, setshowAns] = useState<any>(null)

    const toggleAnswer = (idQ: number) => {
        if (showAns === idQ) {
            setshowAns(null)
        } else {
            setshowAns(idQ)
        }
    }
    const fncsetShowmodelSection = (data: any) => {
        setShowmodelSection(data)
    }
    const fnctoggleQuestion = (Sa: any, Saa: any) => {
        setshowAns(Sa);
        setshowAllAns(Saa);
    }
    return (
        <>
            {list.length !== 0 &&
                <div className="flex items-center ltr:mr-4 rtl:ml-4">
                    <button type="button" className="xl:hidden hover:text-primary block ltr:mr-3 rtl:ml-3" onClick={() => setshowSectionMenu(true)}>
                        <IconMenu />
                    </button>
                </div>
            }
            {list.length === 0 ?

                <NoSubjectCreateOne setShowmodelSection={fncsetShowmodelSection} />

                :
                <div className="h-full w-full overflow-auto">
                    {(CurrSection !== 0 && list.find((S : any)=>S.idSection === CurrSection)?.questions.length !== 0) &&
                        <div className="sticky bg-white  top-0 w-full border-solid border-b-2 py-4 px-7">
                            <QuestionContainerHeader list={list} CurrSection={CurrSection} showAllAns={showAllAns} toggleQuestion={fnctoggleQuestion} />
                        </div>
                    }
                    <div className="flex md:items-center md:flex-row flex-col mb-5 gap-5 overflow-y-auto ">
                        <div className="mt-5  w-full ml-1 ">
                            {list.map((item: any, key: number) => (
                                <div key={key} className="w-full flex gap-8">
                                    {item.idSection === CurrSection &&
                                        <>
                                            {item.questions?.length === 0 ?

                                                <div className='w-full sm:h-[calc(100vh_-_200px)] h-full '>
                                                    <div className="flex justify-center h-full">
                                                        <div className="flex flex-col gap-4 justify-center h-full">
                                                            <div className="text-center flex flex-col gap-1">
                                                                <div className="font-bold text-xl">
                                                                    Aucune question pour le moment
                                                                </div>
                                                                <div>
                                                                    <span className="text-gray-400 text-base">
                                                                        Ajoutez des questions pour compléter votre banque de questions.
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <div className="flex justify-center w-full">
                                                                <Link to={`/Section/AddNewQuestion/${CurrSection}`}>
                                                                    <button className="btn btn-danger flex gap-2" >
                                                                        <span>
                                                                            <IoIosAdd className="w-6 h-6" />
                                                                        </span>
                                                                        <span>
                                                                            Ajouter un question
                                                                        </span>
                                                                    </button>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                :

                                                <div className='w-full mx-20 p-3'>
                                                    {item.questions.map((Ques: any, index: number) => (
                                                        <div key={index} className="flex flex-col w-full p-3  pb-5 px-0 mt-5 border-solid border-b-2" onClick={() => toggleAnswer(Ques.idQuestion)}>
                                                            <div className="flex justify-between">
                                                                <div className=" gap-1 flex flex-col ">
                                                                    <div>
                                                                        <span className="text-lg font-semibold">
                                                                            {index + 1}. {Ques.nameQuestion}
                                                                        </span>
                                                                    </div>
                                                                    <div>
                                                                        <span className="ml-5 text-[0.6rem] font-semibold">
                                                                            SCORE : {Ques.score}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                                <div className="">
                                                                    <div className="">{Ques.answers[0].type === "radio" ? <span className="px-3 py-[0.1rem] text-[0.6rem] font-semibold rounded-[5px] bg-orange-200">CHOIX UNIQUE</span> : <span className="px-3 py-[0.1rem] text-[0.6rem] font-semibold rounded-[5px] bg-blue-200">CHOIX MULTIPLES</span>}</div>
                                                                </div>
                                                            </div>
                                                            <div className={`mt-4 flex items-center gap-3   ${(Ques.idQuestion === showAns && showAllAns) ? "hidden" : (Ques.idQuestion === showAns || showAllAns) ? 'block' : 'hidden'}`}>
                                                                {Ques.answers.map((Ans: any, i: number) => (
                                                                    <div key={i} className={`flex items-center gap-3  bg-gray-100 grow px-4 py-2 ${(Ans.isCorrect === 1 || Ans.isCorrect === true) && 'border-solid border-[1px] border-[#e0ffe0] rounded-[5px] bg-[#e0ffe0] '}`}>
                                                                        <div className="">
                                                                            {Ans.type === 'radio' ?
                                                                                <input
                                                                                    type="radio"
                                                                                    className={`w-5 h-5 align-middle  ${(Ans.isCorrect === 1 || Ans.isCorrect === true) && 'text-lime-500'}`}
                                                                                    checked={(Ans.isCorrect === 1 || Ans.isCorrect === true) ? true : false} />
                                                                                :
                                                                                <input
                                                                                    type="checkbox"
                                                                                    className={`w-5 h-5 align-middle rounded-[5px] ${(Ans.isCorrect === 1 || Ans.isCorrect === true) && 'text-lime-500'}`}
                                                                                    checked={(Ans.isCorrect === 1 || Ans.isCorrect === true) ? true : false} />
                                                                            }
                                                                        </div>
                                                                        <div className="">
                                                                            <span className="text-base ">
                                                                                {Ans.label ? Ans.label : 'Entrer le choix ' + (i + 1)}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))
                                                    }
                                                </div>
                                            }

                                        </>
                                    }
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            }
        </>
    )
}
export default QuestionContainer