import { Form, Formik, FormikHelpers } from 'formik';
import { useEffect, useState } from 'react';
import { DisplayCVACTION, PutApplication } from '../../../Redux/actions';
import IconSave from '../../../components/Icon/IconSave';
import IconPencilPaper from '../../../components/Icon/IconPencilPaper';
import { useDispatch, useSelector } from 'react-redux';
import { formatDateTime } from '../../../helpers/api/apiCore';

import Remarque from './component/Remarque';
import Entretiens from './component/Entretiens';
import { useRedux } from '../../../hooks';

type ViewProps = {
  application: any;
  jobPosting: any;
  JobPostingD: any;
  ProsessList: any;
  RespValData: any;
  user: any;
};

type BaseInfoProps = {
  application: any;
  jobPosting: any;
  JobPostingD: any;
};

const BaseInfo = ({ application, jobPosting, JobPostingD }: BaseInfoProps) => {
  // console.log(application);
  const [pdfUrl, setPdfUrl] = useState(null);
  const { dispatch, appSelector } = useRedux();
  const { cvUrl } = appSelector((state: any) => ({
    cvUrl: state.ApplicationCReduce.cvUrl,
  }));

  useEffect(() => {
    if (application) {
      dispatch(DisplayCVACTION(application.cvPath));
    }
  }, [application]);

  useEffect(() => {
    // console.log(cvUrl);
    setPdfUrl(cvUrl);
  }, [cvUrl]);

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-2">
        <div className="panel lg:col-span-7 rounded-lg overflow-hidden shadow-lg bg-white border border-gray-200">
          <div className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-semibold text-lg text-red-500">Informations de base</h5>

              <div className="btn btn-danger p-2 rounded-full cursor-pointer">
                <IconPencilPaper />
              </div>
            </div>
            <hr className="mb-2" />
            <div className="grid  grid-cols-1 sm:grid-cols-2  md:grid-cols-5  gap-4">
              <div className="">
                <div className="text-sm font-medium text-[#e95f2b]">Application Name :</div>
                <div className="text-sm font-medium text-gray-600">{application.nameApplication}</div>
              </div>

              <div className="">
                <div className="ext-sm font-medium text-[#e95f2b]">Job Posting :</div>

                <div className="text-sm  font-medium text-gray-600">{jobPosting?.positionTitle}</div>
              </div>

              <div className="">
                <div className="text-sm font-medium text-[#e95f2b]">Application Date:</div>
                <div className="text-sm font-medium text-gray-600">{formatDateTime(application.applicationDate)}</div>
              </div>
              <div className="">
                <div className="text-sm  font-medium text-[#e95f2b]">Email :</div>
                <div className="text-sm font-medium text-gray-600">{application.email}</div>
              </div>
              {/* <div className="">
                <div className="text-sm font-medium text-[#e95f2b]">Cv :</div>
                <div className="text-sm font-medium text-gray-600">{application.cvPath}</div>
              </div> */}
              <div className="">
                <div className="text-sm font-medium text-[#e95f2b]">Phone Number :</div>
                <div className="text-sm font-medium text-gray-600">{application.phoneNumber}</div>
              </div>
            </div>
          </div>

          <div className="p-5">{pdfUrl ? <embed src={pdfUrl} type="application/pdf" width="100%" height="600px" /> : <p> {pdfUrl} Loading PDF...</p>}</div>
        </div>
      </div>
    </div>
  );
};

const View = ({ application, jobPosting, JobPostingD, ProsessList, RespValData, user }: ViewProps) => {
  return (
    <div className="overview-section">
      {/* Informations de base */}
      <BaseInfo application={application} jobPosting={jobPosting} JobPostingD={JobPostingD} />

      {/* Entretien */}
      <div className="pt-5">{/* <Entretiens ProsessList={ProsessList} application={application} /> */}</div>
      {ProsessList.length > 0 && <Entretiens ProsessList={ProsessList} application={application} />}

      {/* Remarques */}
      <div className="pt-5">
        <Remarque user={user} />
      </div>
    </div>
  );
};
export default View;
