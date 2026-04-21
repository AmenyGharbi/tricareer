import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';
import { setPageTitle } from '../../../store/themeConfigSlice';
import IconPlusCircle from '../../../components/Icon/IconPlusCircle';

// Interfaces
interface RecruitementProcess {
    RecruitementProcessId: number;
    DatePlanification: Date | null;
    applicationId: number | null;
    UserId: number | null;
    IdPosition: number | null;
    IdStatus: number | null;
    email: string | null;
    LastUpdateDate: string;
}

interface Users {
    userId: number;
    name: string | null;
    email: string | null;
    applicationId: number;
}

interface Positions {
    idPosition: number;
    namePosition: string | null;
}

interface Status {
    idStatus: number;
    nameStatus: string | null;
}

interface Application {
    applicationId: number;
    applicationDate: Date | null;
    email: string | null;
    UserId: number;
}
type AddInterviewsProps = {
    appId: any,
    posId: any,
    emaildata: any,
    idExaman : any
}
const AddInterviews = ({ appId, posId, emaildata , idExaman}: AddInterviewsProps) => {

    const [applicationId, setapplicationId] = useState<any>()
    const [positionId, setpositionId] = useState()
    

    useEffect(() => {
        if (appId) {
            setapplicationId(appId)
        } else {
            setapplicationId(appidparams)
        }
        if (posId) {
            setpositionId(posId)
        } else {
            setapplicationId(posidparams)
        }
    }, [])
    const dispatch = useDispatch();
    const location = useLocation();
    const [formData, setFormData] = useState<RecruitementProcess>({
        RecruitementProcessId: 0,
        DatePlanification: null,
        applicationId: null,
        UserId: null,
        IdPosition: null,
        IdStatus: null,
        email: null,
        LastUpdateDate: new Date().toISOString().split('T')[0], // Set to current date
    });
    const [PositionList, setPositionList] = useState<Positions[]>([]);
    const [StatusList, setStatusList] = useState<Status[]>([]);
    const [defaultStatusId, setDefaultStatusId] = useState<number | null>(null);
    const [email, setEmail] = useState<string | null>(null);
    const [userList, setUserList] = useState<Users[]>([]);
    const [position, setPosition] = useState<string | null>(null);

    const queryParams = new URLSearchParams(location.search);
    // const applicationId = queryParams.get('applicationId');
    // const positionId = queryParams.get('positionId');
    const appidparams = queryParams.get('applicationId')
    const posidparams = queryParams.get('positionId')

    useEffect(() => {
        dispatch(setPageTitle('comp'));
        const searchParams = new URLSearchParams(location.search);
        const emailFromURL = searchParams.get('email');
        setEmail(emailFromURL);
        setFormData((prevFormData) => ({
            ...prevFormData,
            applicationId: applicationId ? parseInt(applicationId) : null,
        }));
    }, [dispatch, location.search, applicationId]);

    useEffect(() => {
        if (positionId) {
            const fetchPositionDetails = async () => {
                try {
                    const response = await axios.get<Positions>(`http://localhost:5143/api/Piplines/${positionId}`);
                    setPosition(response.data.namePosition);
                    setFormData((prevFormData) => ({
                        ...prevFormData,
                        IdPosition: response.data.idPosition,
                    }));
                } catch (error) {
                    console.error('Error fetching position details:', error);
                }
            };
            fetchPositionDetails();
        }
    }, [positionId]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const searchParams = new URLSearchParams(location.search);
                const emailFromURL = searchParams.get('email');
                setFormData((prevFormData) => ({ ...prevFormData, email: emailFromURL }));

                const userResponse = await axios.get<Users[]>('http://localhost:5143/api/Users/GetUsersByRole/2');
                setUserList(userResponse.data);

                const positionResponse = await axios.get<Positions[]>('http://localhost:5143/api/Piplines');
                setPositionList(positionResponse.data);

                const statusResponse = await axios.get<Status[]>('http://localhost:5143/api/Status');
                setStatusList(statusResponse.data);

                const defaultStatus = statusResponse.data.find(status => status.nameStatus === 'En cours');
                if (defaultStatus) {
                    setDefaultStatusId(defaultStatus.idStatus);
                    setFormData((prevFormData) => ({ ...prevFormData, IdStatus: defaultStatus.idStatus }));
                }

            } catch (error) {
                console.error('Erreur lors de la récupération des données :', error);
            }
        };
        fetchData();
    }, [location.search]);

    const sendEmail = async (toEmail: string) => {
        try {
            await axios.post(
                'http://localhost:5143/api/Customer/SendMail',
                {
                    toEmail: toEmail,
                    subject: "Sujet de l'e-mail",
                    body: "Corps de l'e-mail"
                }
            );
            alert("L'e-mail a été envoyé avec succès !");
        } catch (error) {
            console.error("Erreur lors de l'envoi de l'e-mail :", error);
            alert("Une erreur s'est produite lors de l'envoi de l'e-mail.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        if (id === "Email") {
            setEmail(value);
        } else if (id === "DatePlanification") {
            setFormData({ ...formData, [id]: value ? new Date(value) : null });
        } else {
            setFormData({ ...formData, [id]: value ? parseInt(value) : null });
        }
    }

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        e.preventDefault();
        try {
            const updatedFormData = {
                ...formData,
                UserId: formData.UserId,
                IdPosition: formData.IdPosition,
                IdStatus: defaultStatusId,
                DatePlanification: formData.DatePlanification,
                applicationId: formData.applicationId,
                LastUpdateDate: new Date().toISOString().split('T')[0],
                examen : null
            };
            
            if(posId === 9){
                if(idExaman){
                    updatedFormData.examen = idExaman
                }
            }
            await axios.post('http://localhost:5143/api/RecruitementProcess', updatedFormData);

        } catch (error) {
            console.error('Erreur lors de l\'envoi de l\'e-mail :', error);
            throw error;
        }
    };

    return (
        <div className="relative py-3 max-w-4xl mx-auto">
            <div className="relative px-4 py-10 bg-white mx-8 md:mx-0 shadow rounded-3xl sm:p-10 w-full">
                <div className="max-w-full mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-5">
                        <div className="h-14 w-14 bg-danger rounded-full flex flex-shrink-0 justify-center items-center text-white text-2xl font-danger">Tri</div>
                        <div className="flex flex-col">
                            <h2 className="text-xl font-semibold text-gray-700">Créer un Entretien</h2>
                            <p className="text-sm text-gray-500 font-normal leading-relaxed">Remplissez le formulaire ci-dessous pour planifier un entretien.</p>
                        </div>
                    </div>
                    <button type="button" className="btn btn-danger shadow-danger " onClick={handleSubmit}>
                        <Link to={`/Detail/${applicationId}`} >
                            <IconPlusCircle className="ltr:mr-2 rtl:ml-2" />
                            Planifier
                        </Link>
                    </button>
                </div>
                <form className="space-y-4 p-4 mt-4 border-t">
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="DatePlanification" className="mb-0 sm:w-1/4 rtl:ml-2">
                            Date Planification
                        </label>
                        <input id="DatePlanification" type="date" className="form-input flex-1" onChange={handleChange} />
                    </div>
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="UserId" className="mb-0 sm:w-1/4 rtl:ml-2">
                            Interveweur(s)
                        </label>
                        <select id="UserId" className="form-select flex-1" onChange={handleChange}>
                            <option value="">Sélectionnez un utilisateur</option>
                            {userList.map((user: Users) => (
                                <option key={user.userId} value={user.userId}>{user.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="IdPosition" className="mb-0 sm:w-1/4 rtl:ml-2">
                            Position
                        </label>
                        <input type="text" className="form-input flex-1" value={position || ''} readOnly />
                    </div>
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="Email" className="mb-0 sm:w-1/4 rtl:ml-2">
                            E-mail
                        </label>
                        <input id="Email" type="email" className="form-input flex-1" value={email || ''} readOnly />
                    </div>
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="IdStatus" className="mb-0 sm:w-1/4 rtl:ml-2">
                            Statut entretien
                        </label>
                        <input id="IdStatus" type="text" className="form-input flex-1" value="en cours" readOnly />
                        <input type="hidden" id="IdStatusHidden" value={defaultStatusId || ''} />
                    </div>
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="IdApplication" className="mb-0 sm:w-1/4 rtl:ml-2">
                            Application
                        </label>
                        <input id="IdApplication" type="text" className="form-input flex-1" value={applicationId || ''} readOnly />
                    </div>
                    <div className="flex sm:flex-row flex-col">
                        <label htmlFor="Date" className="mb-0 sm:w-1/4 rtl:ml-2">
                            Date de creation
                        </label>
                        <input id="Date" type="date" className="form-input flex-1" value={formData.LastUpdateDate} readOnly />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddInterviews;
