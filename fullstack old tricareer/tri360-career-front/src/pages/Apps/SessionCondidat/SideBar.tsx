
type SideBarProps = {
    setshowSectionMenu: (data: any) => void
    showSectionMenu: any
    ExamanSession: any
    SessionInfo: any
}


const SideBar = ({
    setshowSectionMenu,
    showSectionMenu,
    ExamanSession,
    SessionInfo }: SideBarProps) => {

    return (
        <>
            <div
                className={`overlay bg-black/60 z-[5] w-full h-full rounded-md absolute hidden ${showSectionMenu ? '!block xl:!hidden' : ''}`}
                onClick={() => setshowSectionMenu(!showSectionMenu)}
            ></div>

            <div
                className={`bg-white border-solid flex flex-col  border-r-[1px] xl:block  dark:gray-50 w-[330px] max-w-full flex-none space-y-3 xl:relative absolute z-10 xl:h-auto h-full hidden  overflow-hidden ${showSectionMenu ? '!block' : ''
                    }`}
            >
                <div className="flex flex-col h-full pb-16 bg-gray-800">
                    {SessionInfo?.length !== 0 ?
                        <div className="mt-20">
                            {(ExamanSession || []).map((section: any) => (
                                <div className="">
                                    {section?.questions.map((question: any) => (
                                        <div className="flex flex-col gap-2 mt-2">
                                            <div className="mx-[30px] px-2 py-1 bg-gray-700 rounded-[3px]" >
                                                <div key={question.idQuestion} >
                                                    <span className="text-[0.9rem] text-white font-base">{question.nameQuestion}</span>
                                                </div>
                                            </div>
                                        </div>

                                    ))}
                                </div>
                            ))}
                        </div>
                        :

                        "Session Expired"
                    }
                </div>
            </div>
        </>
    )
}
export default SideBar