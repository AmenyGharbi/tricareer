import React, { useState, useEffect, Fragment } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import Swal from 'sweetalert2';
import { IRootState } from '../../../Redux/store';
import { Transition, Dialog } from '@headlessui/react';
import IconPencilPaper from '../../../components/Icon/IconPencilPaper';
import IconX from '../../../components/Icon/IconX';
import { setPageTitle } from '../../../store/themeConfigSlice';
import { AfetchJobPosting, fetchApplicationByid, fetchREPONSEVALUEsByidApp } from '../../../Redux/actions';
import { formatDateTime } from '../../../helpers/api/apiCore';
import IconEye from '../../../components/Icon/IconEye';
import { MdOutlineQuiz } from 'react-icons/md';

import { TbPointFilled } from 'react-icons/tb';
import { RxCountdownTimer } from 'react-icons/rx';
import { CgProfile } from 'react-icons/cg';
import { Field, Form, Formik, FormikHelpers, FormikValues } from 'formik';
import IconSave from '../../../components/Icon/IconSave';
import View from './View';
import { use } from 'i18next';
import Chronologie from './Chronologie';

interface Application {
  applicationId: any;
  jobPostingId: any | null;
  applicationDate: any | null;
  userId: any | null;
  state: any | null;
  nameApplication: any | null;
  email: any | null;
  cvPath: any | null;
  phoneNumber: any | null;
  idState: any;
}
interface JobPosting {
  jobPostingId: number;
  positionTitle?: string | null;
  description?: string | null;
  requirements?: string | null;
  location?: string | null;
  datePosted?: string | null;
  applicationDeadline?: string | null;
}
interface User {
  userId: number;
  name?: string | null;
  prename?: string | null;
  email?: string | null;
  password?: string | null;
  telephone?: string | null;
  adresse?: string | null;
  roleId?: number | null;
  refreshToken?: string | null;
  tokenRdateCreation?: string | null;
  tokenRdateExpiration?: string | null;
  token?: string | null;
  etat?: string | null;
}

const Details = () => {
  const { id } = useParams<{ id: string }>();

  const dispatch = useDispatch();

  const { Applicationbyid } = useSelector((state: any) => ({
    Applicationbyid: state.ApplicationCReduce.Applicationbyid,
  }));

  const [RespValData, setRespValData] = useState<any>([]);

  const [showOverview, setShowOverview] = useState(true);

  const [application, setApplication] = useState<Application | null>(null);
  const [jobPosting, setJobPosting] = useState<JobPosting | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [ProsessList, setProsessList] = useState<any[]>([]);
  const [codeArr, setCodeArr] = useState<string[]>([]);

  useEffect(() => {
    if (id) {
      dispatch(fetchApplicationByid(parseInt(id)));
    }
  }, [id]);

  // useEffect(() => {
  //   setJobPostingD(JobPosting);
  // }, [JobPosting]);

  useEffect(() => {
    setApplication(Applicationbyid);
    setJobPosting(Applicationbyid?.jobPosting);
    setUser(Applicationbyid?.user);
    setProsessList(Applicationbyid?.recruitementProcesses);

    console.log('View');
    console.log(Applicationbyid);
    console.log(id);
  }, [Applicationbyid]);

  useEffect(() => {
    dispatch(setPageTitle('Details'));
  }, [dispatch]);

  const toggleView = (view: string) => {
    if (view === 'overview') {
      setShowOverview(true);
    } else if (view === 'timeline') {
      setShowOverview(false);
    }
  };

  const toggleCode = (name: string) => {
    if (codeArr.includes(name)) {
      setCodeArr((value) => value.filter((d) => d !== name));
    } else {
      setCodeArr([...codeArr, name]);
    }
  };

  if (!application) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex">
      <div className=" w-full">
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              toggleCode('code3');
            }}
            className="font-semibold hover:text-gray-400 dark:text-gray-400 dark:hover:text-gray-600"
          ></button>
        </div>
        <div className="mb-2 ">
          <ol className="flex text-primary font-semibold dark:text-white-dark">
            <li className="bg-dark-light dark:bg-[#1b2e4b] rounded-full overflow-hidden">
              <div className="flex items-center justify-center">
                <button
                  onClick={() => {
                    toggleView('overview');
                  }}
                  className={`p-1.5 ltr:pl-3 rtl:pr-3 ltr:pr-2 rtl:pl-2 relative font-semibold hover:text-white rounded-full ${showOverview ? 'text-white' : 'text-gray-700 dark:text-gray-300'} ${
                    showOverview ? 'bg-danger' : ''
                  }`}
                >
                  Vue d'ensemble
                </button>
                <button
                  onClick={() => {
                    toggleView('timeline');
                  }}
                  className={`p-1.5 ltr:pl-3 rtl:pr-3 ltr:pr-2 rtl:pl-2 relative font-semibold hover:text-white rounded-full ${!showOverview ? 'text-white' : 'text-gray-700 dark:text-gray-300'} ${
                    !showOverview ? 'bg-danger' : ''
                  }`}
                >
                  Chronologie
                </button>
              </div>
            </li>
          </ol>
        </div>
        {showOverview ? <View application={application} jobPosting={jobPosting} JobPostingD={jobPosting} ProsessList={ProsessList} RespValData={RespValData} user={user} /> : <Chronologie />}
      </div>
    </div>
  );
};

export default Details;
