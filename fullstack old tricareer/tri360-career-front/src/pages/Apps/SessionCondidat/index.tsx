import { useParams } from 'react-router-dom';
import { useRedux } from '../../../hooks';
import { useEffect, useState } from 'react';
import { AfetchSectionByidExaman, fetchExamanById, fetchSessionById } from '../../../Redux/actions';
import SideBar from './SideBar';
import ContainerSession from './ContainerSession';
import { Field, Form, Formik, FormikHelpers, FormikValues } from 'formik';
import ContainerSessionV2 from './ContainerSessionV2';
import { GrStatusGood } from 'react-icons/gr';
import { MdOutlineQuiz } from 'react-icons/md';

const Index = () => {
  const { SessionId } = useParams();
  const { dispatch, appSelector } = useRedux();

  const [SessionInfo, setSessionInfo] = useState<any>([]);
  const [ExamanSession, setExamanSession] = useState<any>([]);

  const [showExamen, setShowExamen] = useState<any>(undefined);

  useEffect(() => {
    dispatch(fetchSessionById(SessionId));
  }, []);

  const { SessinInf, SectionData } = appSelector((state: any) => ({
    SessinInf: state.SessionReduce,
    SectionData: state.SectionCReduce,
  }));

  useEffect(() => {
    setSessionInfo(SessinInf.SessionById);

    setShowExamen(SessinInf.SessionById.sessionState);
  }, [SessinInf]);

  useEffect(() => {
    if (SessionInfo.length !== 0) {
      dispatch(AfetchSectionByidExaman(SessionInfo.examnId));
    }
  }, [SessionInfo]);

  useEffect(() => {
    setExamanSession(SectionData.SectionByIdExaman);
  }, [SectionData.SectionByIdExaman]);

  const [showSectionMenu, setshowSectionMenu] = useState<boolean>(false);

  const fncsetshowSectionMenu = (data: any) => {
    setshowSectionMenu(data);
  };

  const onChangeCS = (data: any) => {
    setShowExamen(true);
  };

  return (
    <div className="flex panel p-0 relative h-[100vh]  border-solid border-[1px]">
      {/* <SideBar setshowSectionMenu={fncsetshowSectionMenu} showSectionMenu={showSectionMenu} ExamanSession={ExamanSession} SessionInfo={SessionInfo} /> */}
      {/* <ContainerSession ExamanSession={ExamanSession} SessionInfo={SessionInfo} /> */}
      {showExamen && showExamen === true && (
        <div className="flex justify-center w-full ">
          <div className="flex flex-col justify-center gap-3">
            <>
              <div className="flex  justify-center gap-3">
                <div className="text-2xl font-black text-green-300">Session de teste terminer.</div>
              </div>
              <div className="flex  justify-center gap-3">
                <div>
                  <MdOutlineQuiz className="w-10 h-10" color="#d9534f" />
                </div>
              </div>
              <div className="flex  justify-center gap-3">
                <div className="text-base font-extrabold"> Merci d'avoir passer notre teste. </div>
              </div>
            </>
          </div>
        </div>
      )}
      {showExamen === false && <ContainerSessionV2 ExamanSession={ExamanSession} SessionInfo={SessionInfo} onChange={onChangeCS} />}
    </div>
  );
};
export default Index;
