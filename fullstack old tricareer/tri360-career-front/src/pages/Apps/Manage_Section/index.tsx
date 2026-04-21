import { useEffect, useRef, useState } from 'react';
import { IoCloseSharp, IoDocumentTextOutline } from 'react-icons/io5';
import { useRedux } from '../../../hooks';
import { AfetchSection, SectionResponseSuccess } from '../../../Redux/actions';
import SideBar from './SideBarSujet';
import QuestionContainer from './QuestionContainer';
import { SectionActionTypes } from '../../../Redux/SectionC/constants';

const HeaderSectionInfo = () => {
  return (
    <div className="flex items-center bg-white py-[20px] px-[30px] w-full mb-2 justify-between rounded-[5px]">
      <div className="flex items-center gap-10">
        <div className="h-10 w-10 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-xl font-danger">Tri</div>
        <div className="flex flex-col gap-1">
          <div>
            <span className="font-bold text-lg">Gestion Des Sujets</span>
          </div>
        </div>
      </div>
      <div className=""></div>
    </div>
  );
};

const Index = () => {
  const [showSectionMenu, setshowSectionMenu] = useState<boolean>(false);
  const [EditSujet, setEditSujet] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [showModelSection, setShowmodelSection] = useState<boolean>(false);
  const [list, setlist] = useState<any[]>([]);

  const { dispatch, appSelector } = useRedux();

  const { GetSections } = appSelector((state) => ({
    GetSections: state.SectionCReduce,
  }));
  const [CurrSection, setCurrSection] = useState<any>(GetSections.CurrentSectionId);

  useEffect(() => {
    dispatch(AfetchSection());
  }, []);

  useEffect(() => {
    setlist(GetSections.Section);
    setCurrSection(GetSections.CurrentSectionId);
  }, [GetSections]);

  const FNcsetEditSujet = (data: any) => {
    setEditSujet(data);
  };
  // const FncsetCurrSection = (data: any) => {
  //     setCurrSection(data)
  // }
  const fncshowmenu = (data: any) => {
    setshowSectionMenu(data);
  };
  const FncsetshowSectionMenu = (data: any) => {
    setshowSectionMenu(data);
  };
  const fncsetShowmodelSection = (data: any) => {
    setShowmodelSection(data);
    0;
  };

  return (
    <div className="pl-5">
      <HeaderSectionInfo />

      <div className="flex panel p-0 relative  h-[calc(100vh_-_250px)]   border-solid border-[1px]">
        <SideBar
          scrollContainerRef={scrollContainerRef}
          list={list}
          EditSujet={EditSujet}
          CurrSection={CurrSection}
          setEditSujet={FNcsetEditSujet}
          showModelSection={showModelSection}
          showSectionMenu={showSectionMenu}
          setshowMenu={fncshowmenu}
        />

        <div className="h-full w-full overflow-hidden relative ">
          <QuestionContainer list={list} setshowSectionMenu={FncsetshowSectionMenu} setShowmodelSection={fncsetShowmodelSection} CurrSection={CurrSection} />
        </div>
      </div>
    </div>
  );
};
export default Index;
