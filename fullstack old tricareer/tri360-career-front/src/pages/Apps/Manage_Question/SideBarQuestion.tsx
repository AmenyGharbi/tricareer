import { useEffect, useRef, useState } from 'react';
import { DeleteQuestion, NewQuestionId, PostQuestionWithAnswers } from '../../../Redux/actions';
import { IoIosCheckboxOutline, IoMdRadioButtonOn } from 'react-icons/io';
import { useDispatch, useSelector } from 'react-redux';
import { IRootState } from '../../../Redux/store';
import { IconTrash } from '@tabler/icons-react';
import Dropdown from '../../../components/Dropdown';
import { LuChevronsUpDown } from 'react-icons/lu';
import IconTrashLines from '../../../components/Icon/IconTrashLines';
import IconPlus from '../../../components/Icon/IconPlus';

type SideBarQuestionProps = {
  showSectionMenu: any;
  setshowSectionMenu: (data: any) => void;
  list: any;
  NameQuestionString: any;
  Currquestion: any;
  setCurrquestionType: (data: any) => void;
  CurrentSectionId: any;
};

const SideBarQuestion = ({ showSectionMenu, setshowSectionMenu, list, NameQuestionString, Currquestion, setCurrquestionType, CurrentSectionId }: SideBarQuestionProps) => {
  const dispatch = useDispatch();

  const ScrollCotainer = useRef<HTMLDivElement | null>(null);
  const [TopStart, setTopStart] = useState<boolean>(false);

  const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

  useEffect(() => {
    const container = ScrollCotainer.current;
    if (container) {
      const containerHeight = container.getBoundingClientRect();
      if (containerHeight.height > 250) {
        setTopStart(true);
      }
      if (containerHeight.height < 250) {
        setTopStart(false);
      }
    }
  }, [list]);

  const DeleteQuest = (idQ: number, data: any) => {
    dispatch(NewQuestionId(idQ));
    dispatch(
      DeleteQuestion({
        idQuestion: idQ,
        idSection: CurrentSectionId,
      })
    );
    setTimeout(() => {
      if (data) {
        dispatch(NewQuestionId(data.idQuestion));
      } else {
        dispatch(NewQuestionId(null));
      }
    }, 10);
  };

  const PostQuestionWithAns = (type: string) => {
    const DataQuestionWithAns = {
      question: {
        nameQuestion: '',
        durée: 0,
        score: 0,
        idSection: CurrentSectionId,
        idLevel: null,
        active: true,
      },
      answers: [
        {
          label: '',
          type: type,
          name: 'Choix 1',
          isCorrect: 1,
        },
        {
          label: '',
          type: type,
          name: 'Choix 2',
          isCorrect: 0,
        },
      ],
    };

    setCurrquestionType(type);
    dispatch(PostQuestionWithAnswers(DataQuestionWithAns));
  };

  return (
    <>
      <div className={`overlay bg-black/60 z-[5] w-full h-full rounded-md absolute hidden ${showSectionMenu ? '!block xl:!hidden' : ''}`} onClick={() => setshowSectionMenu(!showSectionMenu)}></div>

      <div
        className={`bg-white border-solid flex flex-col  border-r-[1px] xl:block  dark:gray-50 w-[400px] max-w-full flex-none space-y-3 xl:relative absolute z-10 xl:h-auto h-full hidden  overflow-hidden ${
          showSectionMenu ? '!block' : ''
        }`}
      >
        <div className=" p-5 space-y-3  h-full ">
          <div className="flex flex-col h-[calc(75vh_-_45px)]   justify-between ">
            <div ref={ScrollCotainer} className="flex flex-col overflow-auto max-h-[560px] space-y-3">
              {list.length === 0 ? (
                <div className="px-[30px] text-center">Cliquez ci-dessous pour ajouter une question</div>
              ) : (
                list.map((item: any, key: number) => (
                  <div
                    key={key}
                    className={`flex hover:bg-gray-100 w-full  ${
                      NameQuestionString.findLast((x: any) => x.idQuestion === item.idQuestion)?.nameQuestion ? 'opacity-1' : 'opacity-50'
                    } cursor-pointer group ${item.idQuestion === Currquestion && 'bg-gray-200'}`}
                    onClick={() => {
                      dispatch(NewQuestionId(item.idQuestion));
                      setCurrquestionType(item.answers[0]?.type);
                    }}
                  >
                    {item.answers[0].type === 'radio' ? (
                      <div className="flex gap-[10px] items-center p-1 w-full justify-between min-h-[50px] relative">
                        <div className="flex items-center gap-[10px]">
                          <label className="inline-flex cursor-pointer">
                            <input type="radio" name={item.idQuestion} readOnly className="form-radio w-4 h-4" defaultChecked={true} />

                            <span>{NameQuestionString.findLast((x: any) => x.idQuestion === item.idQuestion)?.nameQuestion || 'Choix unique'}</span>
                          </label>
                        </div>
                        <span
                          onClick={() => {
                            const nextItem = key === list.length - 1 ? list[key - 1] : list[key + 1];
                            DeleteQuest(item.idQuestion, nextItem);
                          }}
                        >
                          <button className="p-1 hidden group-hover:block  rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-danger-light/20 dark:hover:bg-dark/60 absolute bottom-0 right-0 ">
                            <IconTrashLines />
                          </button>
                        </span>
                      </div>
                    ) : (
                      <div className="flex gap-[10px] items-center p-1 justify-between w-full min-h-[50px] relative">
                        <div className="flex">
                          <input id={item.idQuestion} name={item.idQuestion} checked={true} readOnly={true} type={'checkbox'} className="form-checkbox w-4 h-4" />
                          <label htmlFor={item.idQuestion} className="cursor-pointer">
                            {NameQuestionString.findLast((x: any) => x.idQuestion === item.idQuestion)?.nameQuestion || 'Choix multiple'}
                          </label>
                        </div>
                        <button
                          className="p-1 hidden group-hover:block  rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-danger-light/20 dark:hover:bg-dark/60 absolute bottom-0 right-0 "
                          onClick={() => {
                            const nextItem = key === list.length - 1 ? list[key - 1] : list[key + 1];
                            DeleteQuest(item.idQuestion, nextItem);
                          }}
                        >
                          <IconTrashLines />
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="m-[20px] mx-[30px]">
              <div className="dropdown flex  ">
                <Dropdown
                  offset={[0, 8]}
                  placement={`${isRtl ? (TopStart ? 'top-start' : 'bottom-start') : TopStart ? 'top-end' : 'bottom-end'}`}
                  btnClassName="btn btn-danger w-full gap-1"
                  button={
                    <div className="flex items-center gap-1">
                      <IconPlus />
                      <div className="text-base">Ajouter question</div>
                    </div>
                  }
                >
                  <ul className=" text-dark dark:text-white-dark w-[340px]  p-0 font-semibold dark:text-white-light/90">
                    <li className="flex gap-2 items-center  p-4 hover:bg-gray-100" onClick={() => PostQuestionWithAns('radio')}>
                      <IoMdRadioButtonOn />
                      Choix unique
                    </li>
                    <li className="flex gap-2 items-center p-4 hover:bg-gray-100" onClick={() => PostQuestionWithAns('checkbox')}>
                      <IoIosCheckboxOutline />
                      Choix multiples
                    </li>
                  </ul>
                </Dropdown>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default SideBarQuestion;
